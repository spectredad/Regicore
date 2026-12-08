import { getCloudflareContext } from "@opennextjs/cloudflare";

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<unknown>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

interface RateLimitLike {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

interface LeadsEnv {
  DB?: D1DatabaseLike;
  LEAD_RATE_LIMITER?: RateLimitLike;
  DISCORD_WEBHOOK_URL?: string;
}

const ALLOWED_ORIGINS = new Set([
  "https://www.regicore.com",
  "https://regicore.com",
]);

const MAX_BODY_BYTES = 8192;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CREATE_LEADS_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    full_name TEXT NOT NULL,
    work_email TEXT NOT NULL,
    firm_or_website TEXT NOT NULL,
    automation_goal TEXT NOT NULL
  )
`;

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed.length <= max ? trimmed : "";
}

async function insertLead(
  db: D1DatabaseLike,
  name: string,
  email: string,
  business: string,
  goal: string
) {
  const runInsert = () =>
    db
      .prepare(
        "INSERT INTO leads (full_name, work_email, firm_or_website, automation_goal) VALUES (?, ?, ?, ?)"
      )
      .bind(name, email, business, goal)
      .run();

  try {
    await runInsert();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (!message.includes("no such table")) throw err;
    await db.prepare(CREATE_LEADS_TABLE_SQL).run();
    await runInsert();
  }
}

export async function GET() {
  return json({ ok: true, message: "Lead handler is running." });
}

export async function POST(request: Request) {
  const origin = request.headers.get("Origin");
  if (origin) {
    const requestOrigin = new URL(request.url).origin;
    if (origin !== requestOrigin && !ALLOWED_ORIGINS.has(origin)) {
      return json({ message: "Origin not allowed" }, 403);
    }
  }

  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return json({ message: "Invalid content type" }, 415);
  }

  let rawText: string;
  try {
    const buffer = await request.arrayBuffer();
    if (buffer.byteLength === 0) {
      return json({ message: "Missing request body" }, 400);
    }
    if (buffer.byteLength > MAX_BODY_BYTES) {
      return json({ message: "Request too large" }, 413);
    }
    rawText = new TextDecoder().decode(buffer);
  } catch {
    return json({ message: "Unable to read request body" }, 400);
  }

  let data: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ message: "Invalid request" }, 400);
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return json({ message: "Invalid request" }, 400);
  }

  const name = clean(data.full_name, 150);
  const email = clean(data.work_email, 254);
  const business = clean(data.firm_or_website, 250);
  const goal = clean(data.automation_goal, 1500);

  if (!name || !business || !goal || !EMAIL_RE.test(email)) {
    return json({ message: "Please check your details" }, 400);
  }

  try {
    const { env, ctx } = await getCloudflareContext({ async: true });
    const leadsEnv = env as unknown as LeadsEnv;

    if (leadsEnv.LEAD_RATE_LIMITER) {
      const ip =
        request.headers.get("CF-Connecting-IP") ||
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        "unknown";
      const { success } = await leadsEnv.LEAD_RATE_LIMITER.limit({ key: ip });
      if (!success) {
        return json({ message: "Please try again later" }, 429);
      }
    }

    if (!leadsEnv.DB) {
      console.error("D1 binding DB is not configured.");
      return json({ message: "Database not configured" }, 500);
    }

    await insertLead(leadsEnv.DB, name, email, business, goal);

    if (leadsEnv.DISCORD_WEBHOOK_URL) {
      ctx.waitUntil(
        fetch(leadsEnv.DISCORD_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: "New Regicore lead received. Check the leads table in Cloudflare.",
            allowed_mentions: { parse: [] },
          }),
        })
          .then((res) => {
            if (!res.ok) console.error("Discord alert failed:", res.status);
          })
          .catch(() => {
            console.error("Discord alert failed.");
          })
      );
    }

    return json({ ok: true, message: "Lead received" }, 201);
  } catch (err) {
    console.error("Lead submission failed:", err);
    return json({ message: "Unable to submit. Please try again." }, 500);
  }
}
