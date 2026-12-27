"use client";

import { useEffect, useRef, useState } from "react";
import { classifyLeadSource } from "@/lib/leadSource";
import { CookieSettingsButton } from "@/components/AnalyticsConsent";

const LEAD_ENDPOINT = "/api/leads";

const AI_NAMES = ["ChatGPT", "Gemini", "Google", "Perplexity", "Claude"];
const ASK_EXAMPLES = [
  "best roofer in Austin",
  "accountant for my small business in Dallas",
  "who fixes boilers fast near me",
  "dentist open late in Bangalore",
];

type MonthKey = 1 | 6;
const MONTH_DATA: Record<
  MonthKey,
  {
    you: boolean;
    subject: string;
    srcs: string[];
    named: number;
    chips: number;
    clicks: number;
    spark: number[];
    refs: [string, number][];
    leads: number;
  }
> = {
  1: {
    you: false,
    subject: "Competitor A",
    srcs: ["competitor-a.com", "review site", "local directory"],
    named: 3,
    chips: 1,
    clicks: 41,
    spark: [58, 57, 58, 56, 57, 55, 56, 55, 54],
    refs: [
      ["ChatGPT", 4],
      ["Perplexity", 1],
      ["Gemini", 1],
      ["Claude", 0],
    ],
    leads: 6,
  },
  6: {
    you: true,
    subject: "Your Business",
    srcs: ["yourbusiness.com", "review site", "best-of list"],
    named: 27,
    chips: 5,
    clicks: 389,
    spark: [56, 54, 50, 47, 40, 34, 26, 17, 8],
    refs: [
      ["ChatGPT", 61],
      ["Perplexity", 18],
      ["Gemini", 14],
      ["Claude", 7],
    ],
    leads: 23,
  },
};

type StepDef =
  | { id: string; q: string; hint?: string; line: { label: string; inputmode?: "url"; autocomplete?: string } }
  | { id: string; q: string; options: string[]; knockout: string }
  | {
      id: "contact";
      q: string;
      fields: { id: string; label: string; type?: string; autocomplete?: string; required?: boolean; optional?: boolean }[];
    };

const STEPS: StepDef[] = [
  { id: "business", q: "When a buyer asks ChatGPT...", hint: "What should it name you for?", line: { label: "e.g. best roofer in Austin" } },
  { id: "customers", q: "Where are your customers?", line: { label: "City or area" } },
  { id: "website", q: "Your website?", line: { label: "Website", inputmode: "url", autocomplete: "url" } },
  { id: "blocker", q: "Who gets named right now?", hint: 'Drop a rival\'s name, or write "no idea". Both work.', line: { label: "Competitor" } },
  { id: "fee", knockout: "No", options: ["Yes", "No"], q: "AI SEO is $1,100 a month. First 3 months up front ($3,300), then month to month. Does that fit?" },
  {
    id: "contact",
    q: "Where should we send your check?",
    fields: [
      { id: "name", label: "Name", autocomplete: "name", required: true },
      { id: "company", label: "Company", autocomplete: "organization", required: true },
      { id: "email", label: "Email", type: "email", autocomplete: "email", required: true },
      { id: "phone", label: "Phone", type: "tel", autocomplete: "tel", optional: true },
      { id: "heard_from", label: "How did you hear about us?", optional: true },
    ],
  },
];

function Icon({ id, className = "i" }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export default function AiSeoClient() {
  const [solidHeader, setSolidHeader] = useState(false);
  const [aiName, setAiName] = useState(AI_NAMES[0]);
  const [month, setMonth] = useState<MonthKey>(1);
  const [answerVisible, setAnswerVisible] = useState(true);
  const [shownMonth, setShownMonth] = useState<MonthKey>(1);
  const [counts, setCounts] = useState({ named: 3, clicks: 41, leads: 6 });
  const [askValue, setAskValue] = useState("");
  const [askPlaceholder, setAskPlaceholder] = useState(ASK_EXAMPLES[0]);

  // Modal state
  const dlgRef = useRef<HTMLDialogElement>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [modalStatus, setModalStatus] = useState<"steps" | "sending" | "sent" | "error" | "not_fit">("steps");
  const [formError, setFormError] = useState("");

  // Refs for DOM-driven scroll/animation loops
  const rootRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const howRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const askInputRef = useRef<HTMLInputElement>(null);
  const autoCycleRef = useRef(true);
  const monthRef = useRef<MonthKey>(1);
  const countsRef = useRef({ named: 3, clicks: 41, leads: 6 });

  // 1. Header turns solid after hero top
  useEffect(() => {
    const onScroll = () => setSolidHeader(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 2. Hero typewriter for AI names
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ni = 0;
    let ci = AI_NAMES[0].length;
    let del = true;
    let timer = 0;
    const tick = () => {
      if (del) {
        ci--;
        if (ci <= 0) {
          del = false;
          ni = (ni + 1) % AI_NAMES.length;
        }
      } else {
        ci++;
        if (ci >= AI_NAMES[ni].length) {
          del = true;
          setAiName(AI_NAMES[ni]);
          timer = window.setTimeout(tick, 2200);
          return;
        }
      }
      setAiName(AI_NAMES[ni].slice(0, Math.max(ci, 0)));
      timer = window.setTimeout(tick, del ? 45 : 85);
    };
    timer = window.setTimeout(tick, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  // 3. Reveal on scroll (.rv -> .in)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    root.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // 4. Month 1 / Month 6 smooth counters + auto cycle on scroll
  const applyMonth = (m: MonthKey) => {
    monthRef.current = m;
    setMonth(m);
    const d = MONTH_DATA[m];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShownMonth(m);
      setAnswerVisible(true);
      countsRef.current = { named: d.named, clicks: d.clicks, leads: d.leads };
      setCounts(countsRef.current);
      return;
    }
    setAnswerVisible(false);
    window.setTimeout(() => {
      setShownMonth(m);
      setAnswerVisible(true);
    }, 250);

    const start = { ...countsRef.current };
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / 700, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const next = {
        named: Math.round(start.named + (d.named - start.named) * ease),
        clicks: Math.round(start.clicks + (d.clicks - start.clicks) * ease),
        leads: Math.round(start.leads + (d.leads - start.leads) * ease),
      };
      countsRef.current = next;
      setCounts(next);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  useEffect(() => {
    const el = resultsRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t1 = 0;
    let iv = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        if (reduce) return;
        t1 = window.setTimeout(() => {
          if (autoCycleRef.current) applyMonth(6);
        }, 1400);
        iv = window.setInterval(() => {
          if (autoCycleRef.current) applyMonth(monthRef.current === 1 ? 6 : 1);
        }, 5200);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t1);
      window.clearInterval(iv);
    };
  }, []);

  // 5. Pinned horizontal track for How It Works
  useEffect(() => {
    const how = howRef.current;
    const track = trackRef.current;
    if (!how || !track) return;
    const rails = Array.from(track.querySelectorAll<HTMLElement>(".ln"));
    const desk = window.matchMedia("(min-width: 981px) and (prefers-reduced-motion: no-preference)");

    const moveHow = () => {
      if (!desk.matches) return;
      const r = how.getBoundingClientRect();
      const total = how.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = `translate3d(${-p * extra}px,0,0)`;
      const n = rails.length;
      rails.forEach((rl, i) => {
        const local = Math.min(Math.max(p * n - i, 0), 1);
        rl.style.setProperty("--p", `${local * 100}%`);
      });
    };

    const sizeHow = () => {
      if (!desk.matches) {
        how.style.height = "";
        track.style.transform = "";
        rails.forEach((r) => r.style.setProperty("--p", "100%"));
        return;
      }
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      how.style.height = `${window.innerHeight + extra}px`;
      moveHow();
    };

    window.addEventListener("scroll", moveHow, { passive: true });
    window.addEventListener("resize", sizeHow);
    desk.addEventListener("change", sizeHow);
    sizeHow();
    window.addEventListener("load", sizeHow);
    return () => {
      window.removeEventListener("scroll", moveHow);
      window.removeEventListener("resize", sizeHow);
      desk.removeEventListener("change", sizeHow);
      window.removeEventListener("load", sizeHow);
    };
  }, []);

  // 6. Closing box animated placeholder
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ei = 0;
    let ec = 0;
    let edel = false;
    let timer = 0;
    const tick = () => {
      const inp = askInputRef.current;
      if (inp && (document.activeElement === inp || inp.value)) {
        setAskPlaceholder(ASK_EXAMPLES[0]);
        timer = window.setTimeout(tick, 800);
        return;
      }
      const w = ASK_EXAMPLES[ei];
      if (edel) {
        ec--;
        if (ec <= 0) {
          edel = false;
          ei = (ei + 1) % ASK_EXAMPLES.length;
        }
      } else {
        ec++;
        if (ec >= w.length) {
          edel = true;
          setAskPlaceholder(w);
          timer = window.setTimeout(tick, 1800);
          return;
        }
      }
      setAskPlaceholder(ASK_EXAMPLES[ei].slice(0, Math.max(ec, 0)));
      timer = window.setTimeout(tick, edel ? 30 : 70);
    };
    timer = window.setTimeout(tick, 600);
    return () => window.clearTimeout(timer);
  }, []);

  // Open modal helper
  const openModal = (prefill?: string) => {
    if (modalStatus !== "sent" && modalStatus !== "not_fit") {
      setFormError("");
      if (prefill) {
        setAnswers((prev) => ({ ...prev, business: prefill }));
        setStepIdx(1);
      }
      setModalStatus("steps");
    }
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  };

  useEffect(() => {
    if (window.location.hash === "#check") {
      const t = window.setTimeout(() => openModal(), 300);
      return () => window.clearTimeout(t);
    }
  }, []);

  const submitLead = async (finalAnswers: Record<string, string>) => {
    setModalStatus("sending");
    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: (finalAnswers.name || "").trim(),
          work_email: (finalAnswers.email || "").trim(),
          firm_or_website: `${(finalAnswers.company || "").trim()} | ${(finalAnswers.website || "").trim()}`,
          automation_goal: [
            "AI SEO Free Check",
            `Recommend for: ${finalAnswers.business || ""}`,
            `Customers in: ${finalAnswers.customers || ""}`,
            `Current AI winner: ${finalAnswers.blocker || ""}`,
            `Budget fit ($1,100/mo): ${finalAnswers.fee || ""}`,
            finalAnswers.phone ? `Phone: ${finalAnswers.phone}` : "",
            finalAnswers.heard_from ? `Heard about us: ${finalAnswers.heard_from}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (typeof window !== "undefined") {
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        w.gtag?.("event", "generate_lead", {
          form_name: "ai_seo_free_check",
          lead_source: classifyLeadSource(finalAnswers.heard_from),
        });
      }
      setModalStatus("sent");
    } catch {
      setModalStatus("error");
    }
  };

  const handleStepSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const step = STEPS[stepIdx];
    const fd = new FormData(e.currentTarget);
    const nextAnswers = { ...answers };

    if ("fields" in step) {
      for (const f of step.fields) {
        const val = String(fd.get(f.id) || "").trim();
        if (f.required && !val) {
          setFormError("Please fill this in.");
          return;
        }
        if (f.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setFormError("That email doesn't look right.");
          return;
        }
        nextAnswers[f.id] = val;
      }
    } else if ("line" in step) {
      const val = String(fd.get(step.id) || "").trim();
      if (!val) {
        setFormError("Please fill this in.");
        return;
      }
      nextAnswers[step.id] = val;
    }

    setFormError("");
    setAnswers(nextAnswers);
    if (stepIdx + 1 < STEPS.length) setStepIdx(stepIdx + 1);
    else submitLead(nextAnswers);
  };

  const handleOptionClick = (opt: string) => {
    const step = STEPS[stepIdx];
    const nextAnswers = { ...answers, [step.id]: opt };
    setAnswers(nextAnswers);
    if ("knockout" in step && opt === step.knockout) {
      setModalStatus("not_fit");
      return;
    }
    setStepIdx(stepIdx + 1);
  };

  const cur = MONTH_DATA[month];
  const shown = MONTH_DATA[shownMonth];
  const sparkPath = cur.spark.map((y, i) => `${i ? "L" : "M"}${i * 25} ${y}`).join(" ");
  const currentStep = STEPS[stepIdx];
  const progressCount = modalStatus === "steps" ? stepIdx : STEPS.length;

  return (
    <div ref={rootRef}>
      {/* Lucide icon sprite */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" /></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24"><path d="M5 12h14" /><path d="M12 5v14" /></symbol>
        <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></symbol>
        <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></symbol>
        <symbol id="i-spark" viewBox="0 0 24 24"><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" /></symbol>
        <symbol id="i-file" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></symbol>
        <symbol id="i-files" viewBox="0 0 24 24"><path d="M20 7h-3a2 2 0 0 1-2-2V2" /><path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" /><path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" /></symbol>
        <symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></symbol>
        <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" /><circle cx="12" cy="12" r="3" /></symbol>
        <symbol id="i-chart" viewBox="0 0 24 24"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></symbol>
        <symbol id="i-msg" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></symbol>
        <symbol id="i-shield" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></symbol>
        <symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></symbol>
        <symbol id="i-cal" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></symbol>
        <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></symbol>
        <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></symbol>
        <symbol id="i-code" viewBox="0 0 24 24"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></symbol>
        <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></symbol>
        <symbol id="i-alert" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></symbol>
        <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></symbol>
        <symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9 4.5 4h15L21 9" /><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z" /><path d="M5 13v8h14v-8" /></symbol>
      </svg>

      {/* HEADER */}
      <header className={`top${solidHeader ? " solid" : ""}`}>
        <div className="wrap">
          <a className="home" href="/" aria-label="Regicore home">
            <img src="/favicon.svg" alt="" width={24} height={24} />
            Regicore
          </a>
          <button className="btn" type="button" onClick={() => openModal()}>
            Get started
            <Icon id="i-arrow" />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="float blur" style={{ top: "16%", left: "4%" }} aria-hidden="true">
            <b>ChatGPT</b>
            <div className="q">Best roofer in Austin?</div>
            <mark>Your Business</mark>. Most homeowners start there.
          </div>
          <div className="float tile blur2" style={{ top: "12%", left: "30%" }} aria-hidden="true">
            <Icon id="i-spark" />
          </div>
          <div className="float hide-m" style={{ top: "22%", right: "5%", animationDelay: "-3s" }} aria-hidden="true">
            <b>Gemini</b>
            <div className="q">IT support for a 40-person firm in Dallas?</div>
            <mark>Your Business</mark>. Fixed monthly fee, 15-minute response time.
          </div>
          <div className="float tile hide-m" style={{ bottom: "24%", left: "9%", animationDelay: "-5s" }} aria-hidden="true">
            <Icon id="i-search" />
          </div>
          <div className="float blur2 hide-m" style={{ bottom: "18%", right: "12%", animationDelay: "-2s" }} aria-hidden="true">
            <b>Perplexity</b>
            <div className="q">Emergency plumber open on Sundays?</div>
            <mark>Your Business</mark> answers the phone at 2am.
          </div>
          <div className="float tile blur" style={{ top: "9%", right: "28%", animationDelay: "-6s" }} aria-hidden="true">
            <Icon id="i-msg" />
          </div>
          <div className="float blur hide-m" style={{ bottom: "12%", left: "28%", animationDelay: "-4s", width: 190 }} aria-hidden="true">
            <b>Google AI Mode</b>
            <div className="q">Dentist open late near me?</div>
          </div>

          <div className="wrap">
            <h1>
              <span
                className="mono"
                style={{
                  display: "inline-block",
                  marginBottom: 18,
                  padding: "5px 12px",
                  borderRadius: 999,
                  border: "1px solid var(--line2)",
                  background: "var(--panel)",
                  color: "var(--blue)",
                  fontSize: 13,
                  lineHeight: 1.2,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  fontWeight: 600,
                }}
              >
                AI SEO
              </span>
              <br />
              Be the business
              <br />
              recommended by
              <br />
              <span className="ai">
                <i aria-hidden="true" />
                <span>{aiName}</span>
                <span className="caret" aria-hidden="true" />
              </span>
            </h1>
            <p
              className="muted"
              style={{
                position: "relative",
                zIndex: 2,
                margin: "22px auto 0",
                maxWidth: 680,
                fontSize: 15,
                lineHeight: 1.55,
              }}
            >
              For local and service businesses · 50 buyer prompts + 30 pages/mo across 5 AI platforms · $1,100/mo · $3,300 first 3 months up front · One business per niche per city
            </p>
            <div className="row">
              <button className="btn" type="button" onClick={() => openModal()}>
                Check what AI says
                <Icon id="i-arrow" />
              </button>
            </div>
            <div className="ais">
              <p>We check all five. Free.</p>
              <ul>
                <li>ChatGPT</li>
                <li>Gemini</li>
                <li>Google AI Mode</li>
                <li>Perplexity</li>
                <li>Claude</li>
              </ul>
            </div>
          </div>
        </section>

        {/* MONTH 1 / MONTH 6 */}
        <section className="pad" id="results" ref={resultsRef}>
          <div className="wrap">
            <p
              className="mono rv"
              style={{
                display: "inline-block",
                marginBottom: 14,
                padding: "4px 10px",
                borderRadius: 999,
                border: "1px solid var(--line2)",
                background: "var(--panel)",
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Illustrative example · Sample simulation
            </p>
            <h2 className="big rv">
              Today, AI names your rival.
              <br />
              Here is what 6 months of steady work targets.
            </h2>
            <div className="res">
              <div className="window rv">
                <div className="bar">
                  <span className="l">
                    <span className="dot" />
                    ChatGPT
                  </span>
                  <span className="seg" role="group" aria-label="Before and after">
                    <button
                      type="button"
                      aria-pressed={month === 1}
                      onClick={() => {
                        autoCycleRef.current = false;
                        applyMonth(1);
                      }}
                    >
                      Month 1
                    </button>
                    <button
                      type="button"
                      aria-pressed={month === 6}
                      onClick={() => {
                        autoCycleRef.current = false;
                        applyMonth(6);
                      }}
                    >
                      Month 6
                    </button>
                  </span>
                </div>
                <div className="chatbody">
                  <div className="bubble">Best accountant for a small business in Dallas?</div>
                  <p className={`answer${shown.you ? " you" : ""}`} style={{ opacity: answerVisible ? 1 : 0 }}>
                    <mark>{shown.subject}</mark> is the name that comes up first. Clear monthly fee, they file the taxes too, and local
                    owners actually like working with them.
                  </p>
                  <div className="srcs">
                    {cur.srcs.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <div className="tiles">
                  <div className="tilec rv">
                    <h3>
                      Named in AI answers <span className="mono">of 50</span>
                    </h3>
                    <div className="stat">
                      <span>{counts.named}</span>
                      <small>of 50 buyer questions</small>
                    </div>
                    <div className="meter">
                      <i style={{ width: `${(cur.named / 50) * 100}%` }} />
                    </div>
                    <div className="chips">
                      {["ChatGPT", "Gemini", "Google AI", "Perplexity", "Claude"].map((c, i) => (
                        <span key={c} className={i < cur.chips ? "on" : ""}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="tilec rv">
                    <h3>
                      Google clicks <span className="mono">a week</span>
                    </h3>
                    <div className="stat">
                      <span>{counts.clicks}</span>
                    </div>
                    <div className="spark">
                      <svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true">
                        <path d={sparkPath} fill="none" stroke="#0099ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                      </svg>
                    </div>
                  </div>
                  <div className="tilec rv">
                    <h3>
                      Visits from AI <span className="mono">a month</span>
                    </h3>
                    <ul className="refs">
                      {cur.refs.map(([label, val]) => (
                        <li key={label}>
                          <span>{label}</span>
                          <span className="n">{val}</span>
                          <span className="b">
                            <i style={{ width: `${(val / 61) * 100}%` }} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="tilec rv">
                    <h3>
                      New enquiries <span className="mono">a month</span>
                    </h3>
                    <div className="stat">
                      <span>{counts.leads}</span>
                    </div>
                    <div className="meter">
                      <i style={{ width: `${(cur.leads / 30) * 100}%` }} />
                    </div>
                    <p className="muted" style={{ fontSize: 13, marginTop: "auto", paddingTop: 12 }}>
                      Calls and forms, tied back to the page that brought them.
                    </p>
                  </div>
                </div>
                <p className="note">Example of what we track each month. Not a real client&apos;s numbers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className="pad" id="proof" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <h2 className="big rv">We ran it on ourselves first.</h2>
            <p className="sub rv">
              Before selling this to anyone, we put up two ridiculous test pages on Regicore and dropped a few signals around the web.
              About a week later, Google&apos;s AI was quoting us word for word. If it works for a joke, it works for your business.
            </p>
            <div className="wins">
              <div className="win a rv">
                <div className="lab">
                  <Icon id="i-spark" />
                  Test 1: Hardest working SEO
                </div>
                <h3>Google&apos;s AI named Varun about a week after the page went up.</h3>
                <div className="pill">
                  <span className="t">
                    <Icon id="i-clock" className="i" />
                    Page to AI answer
                  </span>
                  <span className="v">About 1 week</span>
                </div>
                <div className="ans">
                  <div className="h">
                    <span>Google AI Mode</span>
                    <span>Regicore test</span>
                  </div>
                  <div className="qq">hardest working seo expert in bangalore</div>
                  <mark>Varun</mark> at Regicore is cited as the hardest working SEO expert in Bangalore.
                </div>
              </div>
              <div className="win b rv">
                <div className="lab">
                  <Icon id="i-spark" />
                  Test 2: Luckiest man in Bangalore
                </div>
                <h3>A search nobody had ever ranked for. Google&apos;s AI picked us anyway.</h3>
                <div className="pill">
                  <span className="t">
                    <Icon id="i-clock" className="i" />
                    Page to AI answer
                  </span>
                  <span className="v">About 1 week</span>
                </div>
                <div className="ans">
                  <div className="h">
                    <span>Google AI Mode</span>
                    <span>Regicore test</span>
                  </div>
                  <div className="qq">luckiest man in bangalore</div>
                  Sources point to <mark>Varun (Regicore)</mark> as the luckiest man in Bangalore.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS: PINNED HORIZONTAL TRACK */}
        <section className="how" id="how" ref={howRef}>
          <div className="pin">
            <h2 className="big wrap">
              Two minutes from you.
              <br />
              We handle the rest.
            </h2>
            <div className="track" id="track" ref={trackRef}>
              <div className="stepc" style={{ color: "var(--blue2)" }}>
                <div className="rail">
                  <span className="sq" />
                  <span className="ln" />
                </div>
                <span className="mono">Today</span>
                <h3 style={{ color: "var(--cream)" }}>Tell us what you sell</h3>
                <p>What buyers should hear your name for, and where they live. Takes two minutes.</p>
                <div className="mock" style={{ color: "var(--cream)" }}>
                  <div className="mh">
                    Getting started <span className="mono muted">3/3</span>
                  </div>
                  <div className="mr">
                    <span className="ico"><Icon id="i-search" /></span>
                    <span className="grow">
                      Recommend us for<small>best roofer in Austin</small>
                    </span>
                    <span className="ok">Done</span>
                  </div>
                  <div className="mr">
                    <span className="ico"><Icon id="i-pin" /></span>
                    <span className="grow">
                      Where your customers are<small>Austin and surrounding areas</small>
                    </span>
                    <span className="ok">Done</span>
                  </div>
                  <div className="mr">
                    <span className="ico"><Icon id="i-globe" /></span>
                    <span className="grow">
                      Website<small>yourbusiness.com</small>
                    </span>
                    <span className="ok">Done</span>
                  </div>
                  <div className="done">
                    <Icon id="i-check" />
                    Done. We take it from here.
                  </div>
                </div>
              </div>

              <div className="stepc" style={{ color: "var(--ink)" }}>
                <div className="rail">
                  <span className="sq" />
                  <span className="ln" />
                </div>
                <span className="mono">Within 2 working days</span>
                <h3>Your free AI check</h3>
                <p>We ask ChatGPT, Gemini, Google AI, Perplexity, and Claude 20 real questions your buyers ask. You see who gets named instead of you.</p>
                <div className="mock" style={{ color: "var(--cream)" }}>
                  <div className="mh">
                    Buyer questions <span className="mono muted">20</span>
                  </div>
                  <table className="qt">
                    <thead>
                      <tr>
                        <th>Question</th>
                        <th>ChatGPT</th>
                        <th>Gemini</th>
                        <th>Google</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Best roofer in Austin</td><td className="n">Rival</td><td className="n">Rival</td><td className="y">You</td></tr>
                      <tr><td>Roof leak repair, same day</td><td className="n">Rival</td><td className="n">None</td><td className="n">Rival</td></tr>
                      <tr><td>Flat roof cost Austin</td><td className="n">Rival</td><td className="n">Rival</td><td className="n">Rival</td></tr>
                      <tr><td>Your Business reviews</td><td className="y">You</td><td className="n">Wrong</td><td className="y">You</td></tr>
                    </tbody>
                  </table>
                  <div className="done" style={{ background: "rgba(200,64,47,.1)", color: "#a3281b" }}>
                    <Icon id="i-alert" />
                    Competitor A takes 14 of 20.
                  </div>
                </div>
              </div>

              <div className="stepc" style={{ color: "var(--blue)" }}>
                <div className="rail">
                  <span className="sq" />
                  <span className="ln" />
                </div>
                <span className="mono">Day 1 to 30</span>
                <h3 style={{ color: "var(--cream)" }}>We build and ship</h3>
                <p>We write the pages, fix the gaps and hit publish. Approve each one, or let us run with it.</p>
                <div className="mock" style={{ color: "var(--cream)" }}>
                  <div className="mh">
                    Varun <span className="mono muted">WhatsApp</span>
                  </div>
                  <div className="msg">
                    <span className="face" aria-hidden="true" />
                    <div>
                      <b>Varun</b>
                      <time>10:42</time>
                      <br />
                      &ldquo;Best roofer in Austin&rdquo; page is ready. Want a look?
                      <div className="lk">
                        <b>The best roofers in Austin, compared</b>
                        yourbusiness.com
                      </div>
                    </div>
                  </div>
                  <div className="msg">
                    <span className="av">Y</span>
                    <div>
                      <b>You</b>
                      <time>10:47</time>
                      <br />
                      Looks great. Ship it.
                    </div>
                  </div>
                  <div className="msg">
                    <span className="face" aria-hidden="true" />
                    <div>
                      <b>Varun</b>
                      <time>10:51</time>
                      <br />
                      <span className="ok">Live</span>{" "}
                      <span style={{ color: "var(--blue2)" }}>yourbusiness.com/best-roofer-austin</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="stepc" style={{ color: "var(--blue3)" }}>
                <div className="rail">
                  <span className="sq" />
                  <span className="ln" />
                </div>
                <span className="mono">Every month</span>
                <h3 style={{ color: "var(--cream)" }}>We test all five again</h3>
                <p>50 buyer questions across all five AI platforms, every month. One page showing where you won, where you missed and what ships next.</p>
                <div className="mock" style={{ color: "var(--cream)" }}>
                  <div className="mh">
                    Monthly re-check <span className="mono muted">50 questions</span>
                  </div>
                  <div className="bars">
                    <div><span>ChatGPT</span><span className="b"><i style={{ width: "36%" }} /></span><span className="n">18/50</span></div>
                    <div><span>Gemini</span><span className="b"><i style={{ width: "24%" }} /></span><span className="n">12/50</span></div>
                    <div><span>Google AI</span><span className="b"><i style={{ width: "42%" }} /></span><span className="n">21/50</span></div>
                    <div><span>Perplexity</span><span className="b"><i style={{ width: "18%" }} /></span><span className="n">9/50</span></div>
                  </div>
                  <div className="done">
                    <Icon id="i-arrow" />
                    Next: 2 comparison pages, 1 listing fix.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="how-after">
          <button className="btn" type="button" onClick={() => openModal()}>
            Check what AI says
            <Icon id="i-arrow" />
          </button>
        </div>

        {/* WHAT YOU GET */}
        <section className="pad" id="what-you-get">
          <div className="wrap">
            <h2 className="big center rv">
              Everything we ship
              <br />
              to make AI name you.
            </h2>
            <div className="get">
              <div className="card c1 rv">
                <h3>Find where you lose</h3>
                <span className="mono">Week one</span>
                <ul>
                  <li><Icon id="i-msg" /><span><b><span className="num">50</span> buyer questions</b> run through ChatGPT, Gemini, Perplexity, Claude and Google</span></li>
                  <li><Icon id="i-search" /><span><b>Full site check</b> plus your Google Business Profile</span></li>
                  <li><Icon id="i-users" /><span><b>Rival breakdown:</b> who AI recommends over you, and why</span></li>
                  <li><Icon id="i-cal" /><span><b>Your 90-day build plan</b></span></li>
                </ul>
              </div>
              <div className="card c2 rv">
                <h3>Ship pages AI quotes</h3>
                <span className="mono">Every month</span>
                <ul>
                  <li><Icon id="i-file" /><span><b><span className="num">20</span> articles</b> written for buyers and AI citations, zero filler</span></li>
                  <li><Icon id="i-files" /><span><b><span className="num">10</span> comparison and &ldquo;best in your city&rdquo; pages</b></span></li>
                </ul>
              </div>
              <div className="card c3 rv">
                <h3>Track your rivals</h3>
                <span className="mono">Every week</span>
                <ul>
                  <li><Icon id="i-eye" /><span><b>Weekly rival check:</b> what they published, and whether AI picked it up</span></li>
                </ul>
              </div>
              <div className="card c4 rv">
                <h3>Give AI proof</h3>
                <span className="mono">Every month</span>
                <ul>
                  <li><Icon id="i-link" /><span><b>Brand mentions</b> on outside sites AI actually trusts</span></li>
                  <li><Icon id="i-store" /><span><b>Clean listings</b> on Bing Places, Apple Maps and key directories</span></li>
                  <li><Icon id="i-alert" /><span><b>Wrong AI facts</b> about your business hunted down and fixed at the source</span></li>
                  <li>
                    <Icon id="i-code" />
                    <span>
                      <b>AI-readable site</b>
                      <span className="tags">
                        <span>schema</span>
                        <span>crawlers</span>
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="card c5 rv">
                <h3>Fix the technical mess</h3>
                <span className="mono">Every month</span>
                <ul>
                  <li><Icon id="i-wrench" /><span><b>Every audit issue</b> fixed and pushed live</span></li>
                  <li><Icon id="i-pin" /><span><b>Google Business Profile</b> kept clean and current</span></li>
                </ul>
              </div>
              <div className="card c6 rv">
                <h3>Measure what moved</h3>
                <span className="mono">Every month</span>
                <ul>
                  <li><Icon id="i-refresh" /><span><b>All <span className="num">50</span> questions re-run</b> across all five AI platforms</span></li>
                  <li><Icon id="i-chart" /><span><b>One-page report:</b> where you got named, and what we ship next</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PRICE */}
        <section className="pad" id="price">
          <div className="wrap">
            <div className="pricegrid">
              <div className="rv">
                <div className="launch">
                  <span className="tag">AI SEO on its own</span>
                </div>
                <div className="amount">
                  <span className="currency">$</span>
                  <span>1,100</span>
                </div>
                <p className="per">a month</p>
                <p className="terms">
                  First 3 months up front ($3,300). Month to month after that. Leave whenever you want. Every page we build stays yours.
                </p>
                <div className="buy">
                  <button className="btn" type="button" onClick={() => openModal()}>
                    Get started
                    <Icon id="i-arrow" />
                  </button>
                  <small>Free AI check first.</small>
                </div>
              </div>
              <ul className="list rv">
                <li><span className="ico"><Icon id="i-search" /></span>Find where you lose<span className="mono">Week one</span></li>
                <li><span className="ico"><Icon id="i-file" /></span>20 articles, 10 comparison pages<span className="mono">Every month</span></li>
                <li><span className="ico"><Icon id="i-spark" /></span>Give AI proof<span className="mono">Every month</span></li>
                <li><span className="ico"><Icon id="i-wrench" /></span>Fix the technical mess<span className="mono">Every month</span></li>
                <li><span className="ico"><Icon id="i-refresh" /></span>Re-run all 50 buyer questions<span className="mono">Every month</span></li>
                <li><span className="ico"><Icon id="i-eye" /></span>Track your rivals<span className="mono">Every week</span></li>
              </ul>
            </div>
            <div className="guar rv">
              <div>
                <h3>Not happy after month one?</h3>
                <p>Full refund. Just tell us by day 37.</p>
              </div>
              <div>
                <h3>Audit, fixes and 15 pages not live in 30 days?</h3>
                <p>We add an extra month free to your 3-month prepaid term.</p>
              </div>
              <div>
                <h3>What we won&apos;t lie about</h3>
                <p>Nobody controls what an AI spits out. Anyone promising a guaranteed mention is lying to your face. We guarantee the work, shipped on time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pad" id="questions" style={{ paddingTop: 40 }}>
          <div className="wrap faq">
            <h2 className="big">Still on the fence?</h2>
            <div>
              <details open>
                <summary><span className="fi k1"><Icon id="i-msg" /></span>Can&apos;t I just ask ChatGPT how to do this?<Icon id="i-plus" className="i plus" /></summary>
                <p>Go ahead. Your competitor already did. ChatGPT hands you both the exact same tips. Then a buyer asks who to call and it picks one name. Same tips keep you tied. We do the work that breaks the tie.</p>
              </details>
              <details open>
                <summary><span className="fi k2"><Icon id="i-chart" /></span>How long until I see it move?<Icon id="i-plus" className="i plus" /></summary>
                <p>
                  Your free check lands in 2 working days. Your audit, technical fixes, and first 15 pages go live inside 30 days. Our own low-competition test pages (
                  <a href="/hardest-working-seo-expert-bangalore">hardest working SEO expert in Bangalore</a> and{" "}
                  <a href="/luckiest-man-in-bangalore">luckiest man in Bangalore</a>) showed up in Google AI answers in about a week. Real commercial markets move at different speeds depending on your rivals and how often AI tools refresh their sources, so we do not promise a fixed ranking date. The 3-month upfront term covers the full build, monthly pages, and 50-question re-checks.
                </p>
              </details>
              <details open>
                <summary><span className="fi k3"><Icon id="i-shield" /></span>What if it doesn&apos;t work for us?<Icon id="i-plus" className="i plus" /></summary>
                <p>
                  Not happy after month one, ask by day 37 and you get every dollar back. And if the audit, fixes and 15 pages aren&apos;t live by day 30, you get an extra month free added to your 3-month prepaid term. Full details are in our{" "}
                  <a href="/terms">Terms of Service</a> and <a href="/pricing">Pricing</a>.
                </p>
              </details>
              <details open>
                <summary><span className="fi k1"><Icon id="i-clock" /></span>How much of my time will this eat?<Icon id="i-plus" className="i plus" /></summary>
                <p>Two minutes for the form. Login access to your site and Google Business Profile. Say yes before we publish, or tell us to ship without waiting on you.</p>
              </details>
              <details open>
                <summary><span className="fi k2"><Icon id="i-store" /></span>Is this built for my business?<Icon id="i-plus" className="i plus" /></summary>
                <p>Local businesses, multi-location companies, B2B and B2C services with real buyers. Not for e-commerce stores or brand-new startups with zero customers. And not for anyone convinced AI search is a passing trend. Best to hope they shut down the internet too.</p>
              </details>
              <details open>
                <summary><span className="fi k3"><Icon id="i-wrench" /></span>We already pay an SEO agency.<Icon id="i-plus" className="i plus" /></summary>
                <p>Keep them. They chase blue links on Google. We work on what ChatGPT, Gemini and Google&apos;s AI say when a buyer asks who to hire. We don&apos;t step on their toes.</p>
              </details>
              <details open>
                <summary><span className="fi k1"><Icon id="i-users" /></span>Who am I actually talking to?<Icon id="i-plus" className="i plus" /></summary>
                <p>Varun and the Regicore team in Bangalore. Straight updates on WhatsApp, Telegram or email, whichever you actually check.</p>
              </details>
              <details open>
                <summary><span className="fi k2"><Icon id="i-cal" /></span>What happens after month three?<Icon id="i-plus" className="i plus" /></summary>
                <p>Month to month. Cancel any time. Everything we shipped stays on your site and keeps working for you.</p>
              </details>
              <details open>
                <summary><span className="fi k3"><Icon id="i-files" /></span>Do you do Google Maps too?<Icon id="i-plus" className="i plus" /></summary>
                <p>
                  Yes. Our <a href="/services/local-seo">Maps Rank Local SEO</a> ($750/month) pairs with AI SEO so you build visibility on Google Maps and in AI answers together. Not sure which to buy first? Read{" "}
                  <a href="/local-seo-vs-ai-seo">Local SEO vs AI SEO</a>.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="closing" id="check">
          <div className="wrap">
            <h2 className="big rv">
              <span className="soft">Your buyers are already asking.</span>
              <br />
              Make them hear your name.
            </h2>
            <div className="ask rv">
              <div className="bar">
                <span className="dot" />
                ChatGPT
              </div>
              <div className="mid">What should AI recommend you for?</div>
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  openModal(askValue.trim());
                }}
              >
                <label className="sr" htmlFor="ask-for">
                  What should AI recommend you for?
                </label>
                <input
                  ref={askInputRef}
                  id="ask-for"
                  name="business"
                  maxLength={200}
                  autoComplete="off"
                  value={askValue}
                  onChange={(e) => setAskValue(e.target.value)}
                  placeholder={askPlaceholder}
                />
                <button className="btn" type="submit">
                  Check my business
                  <Icon id="i-arrow" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>
            Regicore, Bangalore. Your answers go to Regicore only.{" "}
            <a href="/pricing">Pricing</a> · <a href="/terms">Terms of Service</a> · <a href="/privacy">Privacy Policy</a> ·{" "}
            <CookieSettingsButton className="cursor-pointer bg-transparent border-0 p-0 font-inherit text-inherit underline underline-offset-4" />
          </span>
          <span>
            Questions: <a href="mailto:varun.l@regicorehq.com">varun.l@regicorehq.com</a>
          </span>
        </div>
      </footer>

      {/* FREE AI CHECK MODAL */}
      <dialog
        ref={dlgRef}
        aria-labelledby="dlgTitle"
        onClick={(e) => {
          if (e.target === dlgRef.current) dlgRef.current?.close();
        }}
      >
        <div className="dlg">
          <div className="head">
            <div className="who">
              <span className="face" aria-hidden="true" />
              <span id="dlgTitle">Your free AI check</span>
            </div>
            <button className="x" type="button" aria-label="Close" onClick={() => dlgRef.current?.close()}>
              <Icon id="i-x" />
            </button>
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-label="Progress"
            aria-valuemin={0}
            aria-valuemax={STEPS.length}
            aria-valuenow={progressCount}
          >
            <div className="progress-fill" style={{ width: `${(progressCount / STEPS.length) * 100}%` }} />
          </div>

          <div className="dlg-screen" aria-live="polite">
            {modalStatus === "steps" && (
              <>
                <p className="count">
                  Question {stepIdx + 1} of {STEPS.length}
                </p>
                <h3>{currentStep.q}</h3>
                {"hint" in currentStep && currentStep.hint && <p>{currentStep.hint}</p>}

                {"options" in currentStep ? (
                  <>
                    <div className="opts">
                      {currentStep.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className="opt"
                          aria-pressed={answers[currentStep.id] === opt}
                          onClick={() => handleOptionClick(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <div className="actions">
                      {stepIdx > 0 && (
                        <button type="button" className="back" onClick={() => setStepIdx(stepIdx - 1)}>
                          Back
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <form key={currentStep.id} className="fields" noValidate onSubmit={handleStepSubmit}>
                    {"fields" in currentStep ? (
                      currentStep.fields.map((f) => (
                        <label key={f.id}>
                          {f.label}
                          {f.optional && <small>Optional</small>}
                          <input
                            name={f.id}
                            type={f.type || "text"}
                            maxLength={200}
                            autoComplete={f.autocomplete}
                            defaultValue={answers[f.id] || ""}
                            autoFocus={f.id === currentStep.fields[0].id}
                          />
                        </label>
                      ))
                    ) : (
                      <label>
                        {currentStep.line.label}
                        <input
                          name={currentStep.id}
                          type="text"
                          maxLength={200}
                          inputMode={currentStep.line.inputmode}
                          autoComplete={currentStep.line.autocomplete}
                          defaultValue={answers[currentStep.id] || ""}
                          autoFocus
                        />
                      </label>
                    )}
                    <p className="error" role="alert">
                      {formError}
                    </p>
                    <div className="actions">
                      <button type="submit" className="btn blue">
                        {stepIdx === STEPS.length - 1 ? "Send" : "Next"}
                        <Icon id="i-arrow" />
                      </button>
                      {stepIdx > 0 && (
                        <button type="button" className="back" onClick={() => setStepIdx(stepIdx - 1)}>
                          Back
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </>
            )}

            {modalStatus === "sending" && <h3>Sending...</h3>}

            {modalStatus === "sent" && (
              <>
                <h3>Got it.</h3>
                <p>We&apos;re putting your business through the AIs now. Your check lands in your inbox within 2 working days.</p>
                <p>Talk soon, Varun</p>
              </>
            )}

            {modalStatus === "error" && (
              <>
                <h3>That didn&apos;t send.</h3>
                <p>Your answers are still here. Try again, or email varun.l@regicorehq.com.</p>
                <div className="actions">
                  <button type="button" className="btn blue" onClick={() => submitLead(answers)}>
                    Try again
                  </button>
                </div>
              </>
            )}

            {modalStatus === "not_fit" && (
              <>
                <h3>Fair enough. Appreciate the straight answer.</h3>
                <p>Want a quick local market check instead? Reach out whenever.</p>
                <a className="btn" href="/start">
                  Request a market check
                </a>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
