---
date: 2026-11-30
status: accepted
---

# 0001: Keep the process separate from the product

The development process lives in `docs/sdlc/` and stays project-agnostic. Product artifacts live elsewhere in the repo. The goal is a reusable "software factory": once the process is proven on this product, `docs/sdlc/` together with `.claude/` seeds the next project without needing to be untangled.

## Consequences

- `docs/sdlc/` links only to files inside itself. Paths to product artifacts are written as plain text, not links.
- Examples in process docs are generic, never taken from this product.
- Retros are product records (`docs/retros/`). The process lessons in them get promoted into `docs/sdlc/`.
