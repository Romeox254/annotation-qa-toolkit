// qaEngine.js — pure functions, no DOM dependencies
const VAGUE_WORDS = ["good", "bad", "nice", "fine"];

export function checkLength(text, minWords = 15) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length < minWords) {
    return {
      rule: "rationale-length",
      severity: "warn",
      message: `Rationale is short (${words.length}/${minWords} words).`,
    };
  }
  return null;
}

export function checkVagueFiller(text) {
  const lower = String(text || "").toLowerCase();
  const hits = VAGUE_WORDS.filter((w) => new RegExp(`\\b${w}\\b`).test(lower));
  if (hits.length > 0) {
    return {
      rule: "vague-filler",
      severity: "warn",
      message: `Uses vague filler without specifics: ${hits.join(", ")}.`,
    };
  }
  return null;
}