# AGENTS.md

Notes for anyone, human or AI, changing this repository. Setup, structure and conventions are in [README.md](README.md).

## This is a live client site

`juanruiz.work` is deployed by Netlify from the `production` branch. Page copy, photographs, the client's name and likeness, and logos are client content: do not change them without the client asking. Work lands on `development` through a pull request; CI must be green.

## Frozen dependencies (do not bump)

| Package | Pinned at | Why |
|---|---|---|
| `primereact` | `10.9.9` (exact) | Last MIT release. Version 11 is under the PrimeUI License (Community tier with revenue, headcount and funding limits, renewed yearly; otherwise paid) and is a different product: unstyled primitives with no theme CSS, no `Menubar`, and `Sidebar` replaced by `Drawer`. |
| `primeicons` | `7.0.0` (exact) | Last MIT release. Version 8 is under the same PrimeUI License. |
| `primeflex` | `3.3.1` (exact) | Version 4 writes colour utilities against `--p-*` variables that PrimeReact 10 themes do not define, so `text-gray-*`, `bg-gray-*` and similar resolve to nothing (grey text renders white). Issue [#14](https://github.com/XYIANSoftware/ruiz-sourcing/issues/14). |

Dependabot ignores these packages (`.github/dependabot.yml`). An "outdated" report for them is expected, not staleness to fix.

Re-evaluate only if a security advisory lands on PrimeReact 10 with no MIT fix, a React or Next.js major drops compatibility with it, or the client asks for a redesign. Tracking issue: [#8](https://github.com/XYIANSoftware/ruiz-sourcing/issues/8).
