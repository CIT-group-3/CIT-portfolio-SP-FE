# CIT-portfolio-SP-FE

Frontend for the RUC CIT portfolio project (Subproject 3). Talks to the backend from [CIT-portfolio-SP-BE](https://github.com/CIT-group-3/CIT-portfolio-SP-BE) and fetches person pictures from TMDB.

Built with React, TypeScript and Vite.

## Setup

```sh
npm install
cp .env.example .env   # then fill in your TMDB API key
npm run dev            # http://localhost:5173
```

| Variable | What it is |
|---|---|
| `VITE_API_URL` | URL of the SP-BE backend (default `http://localhost:3030`) |
| `VITE_TMDB_API_KEY` | Your TMDB API key (the short API Key, not the Read Access Token) |

Read them in code with `import.meta.env.VITE_...`. `.env` is gitignored, so keys never get pushed (this repo is public).

The backend must be running for the frontend to get data. Its `CORS_ORIGIN` is already set to `http://localhost:5173`.

## Shared API types

`src/types/api.ts` holds the types for every backend response and request body. It is a copy of `src/dto/api.ts` in [CIT-portfolio-SP-BE](https://github.com/CIT-group-3/CIT-portfolio-SP-BE), where the routes are checked against the same types.

Don't edit it here. Change the backend file, merge it to `main`, then run:

```sh
npm run sync:dto                  # copy from SP-BE main
npm run sync:dto -- some-branch   # or from a backend branch, before it is merged
```

Then `npm run build` shows anything in the frontend the change breaks.

## About the project setup

Created with `npm create vite@latest -- --template react-ts` (create-vite 9.4.1), unchanged except for `.env.example` and the env lines in `.gitignore`.

- TypeScript 7, same version as SP-BE.
- Linting is **oxlint** (`.oxlintrc.json`, `npm run lint`), not ESLint: `typescript-eslint` does not support TypeScript 7 yet, which is why the Vite template switched.
- Vite 8, React 19, `@vitejs/plugin-react` 6.

`main` is protected: work on a branch and open a PR.

---

## React + TypeScript + Vite (template notes)

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

### React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
