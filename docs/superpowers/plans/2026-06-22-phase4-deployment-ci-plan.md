# Phase 4 Implementation Plan — Vercel Deployment & GitHub Actions CI

## Goal
Establish a reliable production deployment to Vercel and set up a basic GitHub Actions CI workflow to run lint and build checks.

## Proposed Steps

### Task 1: Initialize Vercel Project
- Run `npx vercel` to link the repository and create a new project.
- Choose defaults (Next.js framework, root directory).

### Task 2: Configure Environment Variables
- Read credentials from `.env.local` and add them to Vercel Production environment variables:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `NEXTAUTH_SECRET`
- Command format:
  ```bash
  npx vercel env add NEXT_PUBLIC_SUPABASE_URL production <value_from_env>
  npx vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production <value_from_env>
  npx vercel env add SUPABASE_SERVICE_ROLE_KEY production <value_from_env>
  npx vercel env add NEXTAUTH_SECRET production <value_from_env>
  ```

### Task 3: Deploy to Production
- Run `npx vercel --prod` to perform the initial deployment.
- Verify the live URL is operational.

### Task 4: Verify CI Pipeline
- Commit and push changes, verifying that the `.github/workflows/ci.yml` pipeline runs and passes successfully on GitHub.
