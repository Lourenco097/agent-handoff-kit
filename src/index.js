export const requiredFields = ["project", "owner", "status", "evidence", "next_step"];
export const optionalFields = ["blocker", "date", "author"];

function clean(value) {
  return value == null ? "" : String(value).trim();
}

export function validateHandoff(handoff = {}) {
  const missing = requiredFields.filter((field) => clean(handoff[field]) === "");
  return { valid: missing.length === 0, missing };
}

export function renderHandoff(handoff = {}) {
  const { valid, missing } = validateHandoff(handoff);
  if (!valid) throw new Error(`Missing handoff fields: ${missing.join(", ")}`);

  const lines = [
    `# Handoff: ${clean(handoff.project)}`,
    "",
    `- Owner: ${clean(handoff.owner)}`,
    `- Status: ${clean(handoff.status)}`,
    `- Evidence: ${clean(handoff.evidence)}`,
    `- Next step: ${clean(handoff.next_step)}`,
  ];

  if (clean(handoff.blocker)) lines.push(`- Blocker: ${clean(handoff.blocker)}`);
  if (clean(handoff.date)) lines.push(`- Date: ${clean(handoff.date)}`);
  if (clean(handoff.author)) lines.push(`- Author: ${clean(handoff.author)}`);

  return lines.join("\n");
}
