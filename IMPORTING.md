# Importing and maintaining this portfolio

The repository is `bahim22/endpoint-engineering-portfolio` and its current default branch is `dev`.

## First publication

The source package is intended for the empty public repository created for this portfolio. Publish the repository contents (not the enclosing ZIP directory) to `dev`. Do not create a nested `endpoint-engineering-portfolio/` directory and do not add production or employer data.

## Local development

1. Install Node.js 26.13 LTS (or Node.js 22.22 or newer, as required by this Astro release).
2. Run `npm install` once to resolve dependencies and generate `package-lock.json`.
3. Commit `package-lock.json` so dependency resolution is reproducible.
4. In both workflows under `.github/workflows/`, change the install command from `npm install --no-audit --no-fund` to `npm ci --no-audit --no-fund` after the lockfile is committed.
5. Run `npm run validate:content`, `npm test`, `npm run check`, and `npm run build`.

## GitHub Pages

1. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.
2. The deployment workflow currently watches the `dev` branch to match the repository's default branch.
3. A successful deployment should publish at `https://bahim22.github.io/endpoint-engineering-portfolio/`.
4. Review the Actions run and visit the published URL after deployment. Do not mark projects Live Lab merely because the website has been deployed.

## Updating content

- Add project records under `src/content/projects/` and use the required validated frontmatter fields.
- Keep statuses accurate: Planned, Design Only, Simulated, or Live Lab.
- Run the content validator, unit tests, type/Astro checks, and production build before publishing.
- Review `docs/publication-checklist.md` for ownership, synthetic data, secret scanning, evidence, and accuracy requirements.

## Security

This is a public repository. Do not commit credentials, environment files, production logs, exported configurations, real asset/device identifiers, tenant identifiers, internal URLs, or employer-owned source code. The `.env.example` file is a template only; actual `.env` files are ignored.
