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

export function checkEvidence(rationale, response) {
  const stopWords = new Set([
    "the", "and", "for", "that", "this", "with", "from",
    "have", "does", "because", "into", "your", "about", "what"
  ]);

  const getKeywords = (str) =>
    String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9_\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !stopWords.has(w));

  const responseWords = new Set(getKeywords(response));
  const rationaleWords = getKeywords(rationale);
  const overlap = rationaleWords.filter((w) => responseWords.has(w));

  if (responseWords.size > 0 && overlap.length === 0) {
    return {
      rule: "missing-evidence",
      severity: "warn",
      message: "Rationale does not reference specific terms from the response.",
    };
  }
  return null;
}

export function checkPromptEcho(rationale, prompt) {
  const normalize = (str) =>
    String(str || "").toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();

  const r = normalize(rationale);
  const p = normalize(prompt);

  if (p.length >= 15 && r.includes(p)) {
    return {
      rule: "prompt-echo",
      severity: "info",
      message: "Rationale copies the prompt verbatim instead of evaluating the response.",
    };
  }
  return null;
}

export function lintCase(item) {
  const flags = [
    checkLength(item.rationale),
    checkVagueFiller(item.rationale),
    checkEvidence(item.rationale, item.response),
    checkPromptEcho(item.rationale, item.prompt),
  ].filter(Boolean);

  return {
    id: item.id,
    pass: flags.length === 0,
    flags,
  };
}