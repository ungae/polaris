---
name: phase4-deployment-ci-design
description: Design specification for deploying Polaris to Vercel (new project) and setting up a simple GitHub Actions CI pipeline.
metadata:
  type: project
---

# Phase 4 – Deployment & CI/CD Design Spec

**Goal**: Deploy the Polaris Next.js 14 + Supabase application to a brand‑new Vercel project (production) and establish a lightweight CI pipeline that runs on every push/PR to `main`.

## 1. Prerequisites
- Vercel CLI installed (`npm i -g vercel` or use `npx vercel`). Already available in the repo as a dev‑dependency.
- Local `.env.local` contains the **actual** Supabase credentials and `NEXTAUTH_SECRET`.
- GitHub repository is connected to Vercel (link will be created during project initialization).

## 2. Vercel Project Creation (CLI)
1. **Login to Vercel** (once per machine):
   ```bash
   vercel login
   ```
   – Follow the email link to authenticate.
2. **Initialize the project** in the repository root:
   ```bash
   npx vercel
   ```
   - Accept the defaults (framework: Next.js, link to the current GitHub repo).
   - When prompted for *Project name*, keep the suggested name or enter a custom one.
   - Choose **Create a new project** when asked to link an existing Vercel project.
3. **Add production environment variables** from `.env.local`:
   ```bash
   # Read from .env.local and add each key to the Production scope
   vercel env add NEXT_PUBLIC_SUPABASE_URL production < .env.local
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production < .env.local
   vercel env add SUPABASE_SERVICE_ROLE_KEY production < .env.local
   vercel env add NEXTAUTH_SECRET production < .env.local
   ```
   - The CLI will prompt for the value; piping the file ensures the exact value is used.
4. **Deploy to production**:
   ```bash
   npx vercel --prod
   ```
   - Vercel will build the app, allocate a production URL, and mark the deployment as *Production*.
   - Verify the URL (e.g., `https://my-polaris.vercel.app`) loads without errors.

## 3. GitHub Actions CI Workflow (`ci.yml`)
Create the file **`.github/workflows/ci.yml`** with the following content:
```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install dependencies
        run: npm ci
      - name: Lint code
        run: npm run lint
      - name: Build
        run: npm run build
```
- This workflow installs dependencies, runs the project’s lint script (`npm run lint`), and builds the Next.js app (`npm run build`).
- It runs on every push or PR targeting `main`.

## 4. Post‑Deployment Checklist
- Verify Vercel dashboard shows the **Production** deployment and that the environment variables are listed under *Settings → Environment Variables → Production*.
- Confirm that the CI workflow passes on the next push to `main` (e.g., by committing a trivial change).
- Optionally, enable Vercel’s *Automatic Deployments* for preview branches; the CLI setup already configures this.

## 5. Optional Future Enhancements (not included now)
- Add Lighthouse/axe‑core checks to the workflow.
- Integrate Sentry or Vercel Analytics for error tracking.
- Split CI into separate jobs (test, lint, build) for parallelism.

---

**Design Summary**
- Use the Vercel CLI to bootstrap a fresh project and auto‑sync env vars from the existing `.env.local`.
- Keep CI minimal: lint + build on `main`.
- All steps are reproducible via CLI commands, enabling future automation.

Please review this spec. Let me know if any changes are needed before we generate the implementation plan.
