export const requiredFields = ["project", "owner", "status", "evidence", "next_step"];
export const optionalFields = ["blocker", "date", "author"];

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function inline(value) {
  return clean(value).replace(/[\s\u2028\u2029]+/g, " ");
}

export function validateHandoff(handoff = {}) {
  const missing = requiredFields.filter((field) => clean(handoff[field]) === "");
  return { valid: missing.length === 0, missing };
}

export function renderHandoff(handoff = {}) {
  const { valid, missing } = validateHandoff(handoff);
  if (!valid) throw new Error(`Missing handoff fields: ${missing.join(", ")}`);

  const lines = [
    `# Handoff: ${inline(handoff.project)}`,
    "",
    `- Owner: ${inline(handoff.owner)}`,
    `- Status: ${inline(handoff.status)}`,
    `- Evidence: ${inline(handoff.evidence)}`,
    `- Next step: ${inline(handoff.next_step)}`,
  ];

  if (clean(handoff.blocker)) lines.push(`- Blocker: ${inline(handoff.blocker)}`);
  if (clean(handoff.date)) lines.push(`- Date: ${inline(handoff.date)}`);
  if (clean(handoff.author)) lines.push(`- Author: ${inline(handoff.author)}`);

  return lines.join("\n");
}
