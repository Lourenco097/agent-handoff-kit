export const requiredFields=["project","owner","status","evidence","next_step"];
export function validateHandoff(handoff={}){const missing=requiredFields.filter(f=>!handoff[f]||String(handoff[f]).trim()==="");return{valid:missing.length===0,missing}}
export function renderHandoff(handoff={}){const {valid,missing}=validateHandoff(handoff);if(!valid)throw new Error(`Missing handoff fields: ${missing.join(", ")}`);return [`# Handoff: ${handoff.project}`,"",`- Owner: ${handoff.owner}`,`- Status: ${handoff.status}`,`- Evidence: ${handoff.evidence}`,`- Next step: ${handoff.next_step}`].join("\n")}
