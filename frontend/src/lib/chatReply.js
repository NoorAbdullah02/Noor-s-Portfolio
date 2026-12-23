const SECTIONS = ["about", "skills", "research", "projects", "github", "contact"];

// Separates the visible answer from the GOTO / FOLLOWUPS lines the model appends.
export function parseReply(raw) {
  const goto = raw.match(/^\s*GOTO:\s*(\w+)/m)?.[1]?.toLowerCase();
  const followups = raw.match(/^\s*FOLLOWUPS:\s*(.+)$/m)?.[1];
  return {
    // Also hides a marker that is still being streamed ("\nFOLL").
    text: raw.replace(/\n\s*(GOTO|FOLLOWUPS):[\s\S]*$/, "").replace(/\n\s*(G|GO|GOT|GOTO|F|FO|FOL|FOLL|FOLLO|FOLLOW|FOLLOWU|FOLLOWUP|FOLLOWUPS)$/, "").trim(),
    goto: SECTIONS.includes(goto) ? goto : null,
    followups: followups ? followups.split("|").map((q) => q.trim()).filter(Boolean).slice(0, 3) : [],
  };
}
