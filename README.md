# agent-handoff-kit

MIT templates and a small validator for evidence-based handoffs between AI agents and humans.

The goal is simple: a handoff should name the project, owner, current status, evidence, and next step. No vague "done" without proof.

## Usage

```js
import { renderHandoff } from "agent-handoff-kit";

console.log(renderHandoff({
  project: "catalogo-whatsapp-utils",
  owner: "Lucas",
  status: "published",
  evidence: "tests pass, repository public",
  next_step: "triage issues"
}));
```

## Canonical note format

See `docs/canonical-note.md`.

## License

MIT
