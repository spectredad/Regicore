export type LeadSourceBucket =
  | "google_maps"
  | "google_search"
  | "chatgpt"
  | "gemini"
  | "perplexity"
  | "claude"
  | "linkedin"
  | "x"
  | "facebook"
  | "youtube"
  | "referral"
  | "other"
  | "unspecified";

const RULES: ReadonlyArray<readonly [RegExp, LeadSourceBucket]> = [
  [/\b(google\s*maps?|gmb|gbp|google\s*business\s*profile)\b|^maps$/, "google_maps"],
  [/\b(chatgpt|chat\s*gpt|openai|gpt)\b/, "chatgpt"],
  [/\b(gemini|bard)\b/, "gemini"],
  [/\bperplexity\b/, "perplexity"],
  [/\b(claude|anthropic)\b/, "claude"],
  [/\bgoogle(\s*search)?\b/, "google_search"],
  [/\b(linkedin|linked\s*in)\b/, "linkedin"],
  [/^(x|x\.com)$|\b(twitter|x\.com)\b/, "x"],
  [/\b(facebook|fb)\b/, "facebook"],
  [/\b(youtube|yt)\b/, "youtube"],
  [/\b(referral|referred|friend|colleague|word\s*of\s*mouth|client|partner)\b/, "referral"],
];

export function classifyLeadSource(raw?: string | null): LeadSourceBucket {
  const normalized = raw?.trim().toLowerCase() ?? "";
  if (!normalized) return "unspecified";
  if (/\S+@\S+\.\S+/.test(normalized)) return "other";

  for (const [pattern, bucket] of RULES) {
    if (pattern.test(normalized)) return bucket;
  }

  return "other";
}
