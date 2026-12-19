# Endpoint Engineering Portfolio

A public portfolio of independently built, reproducible endpoint engineering projects. The portfolio demonstrates Windows administration, Configuration Manager/SCCM packaging, PowerShell automation, Intune/Autopilot, Citrix/VDI troubleshooting, defensive security, Linux administration, and technical documentation.

> **Public data boundary:** All examples are independently created and use synthetic data. This repository is not affiliated with any employer and contains no production exports, credentials, internal configurations, customer/employee records, proprietary packages, or private operational details.

## Project status

Every project page is labeled Planned, Design Only, Simulated, or Live Lab. Planned or Design Only content is a roadmap—not proof of implementation. Live Lab status is reserved for work with reproducible instructions and verifiable test evidence.

## Technology

- Astro 7.5 static site
- TypeScript
- Tailwind CSS 4.3
- Node.js 26 LTS (Node.js 22.22 or newer is the minimum supported by this starter)
- GitHub Actions for checks and GitHub Pages deployment

The site is content-first and server-rendered/static by default. Client-side JavaScript should be added only when a real interaction requires it.

## Local development

1. Install Node.js 26.13 LTS or a supported Node.js 22 release at or above 22.22.
2. Install dependencies: `npm install`.
3. Start development: `npm run dev`.
4. Validate project metadata: `npm run validate:content`.
5. Run tests: `npm test`.
6. Run Astro checks: `npm run check`.
7. Build the static site: `npm run build`.

The first dependency install creates package-lock.json. Commit that lockfile, then use `npm ci` in local and CI workflows for reproducible installs.

## Repository map

- `src/content/projects/` — project descriptions and case studies.
- `src/components/` — reusable UI components.
- `src/layouts/` — shared site layout.
- `src/pages/` — static routes and project detail pages.
- `src/styles/` — global tokens and responsive styles.
- `scripts/` and `tests/` — content validation and tests.
- `.github/workflows/` — quality checks and GitHub Pages deployment.

## Projects

| Project | Primary skills | Status |
|---|---|---|
| Windows and ConfigMgr package engineering | Windows 11, AD/GPO, SCCM, detection, packaging | Planned |
| PowerShell endpoint automation | PowerShell 7, Pester, logging, CI | Planned |
| Intune co-management and Autopilot | Entra ID, Intune, Win32 apps, provisioning | Planned |
| Citrix / VDI troubleshooting | Workspace, StoreFront, brokering, VDA diagnosis | Design Only |
| Vulnerability prioritization | Python, CISA KEV, EPSS, patch verification | Planned |
| Service-desk shift-left | Ticket triage, knowledge articles, escalation | Planned |
| Linux baseline hardening | Ubuntu Server, Bash, SSH, firewall, updates | Planned |
| Defensive Python security tooling | Python, schema validation, security reporting | Planned |
| Endpoint platform engineering | GitOps, Graph API design, CI/CD, drift analysis | Stretch |

## Publication review

Use [`docs/publication-checklist.md`](docs/publication-checklist.md) before publishing code, screenshots, logs, or case studies. See [`IMPORTING.md`](IMPORTING.md) for GitHub Pages setup.

## Accuracy standard

No fictional production deployment, fleet size, savings, or business result is presented as fact. Synthetic metrics are labeled illustrative. A lab exercise is not described as enterprise ownership.

## License

Unless a file states otherwise, no license is granted for reuse. Third-party dependencies retain their own licenses.
