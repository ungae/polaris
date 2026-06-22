# Task 4 – Create ReputationOrb Component

**Goal:** Implement a reusable `ReputationOrb` component that displays the logged‑in user’s nickname, reputation score, and a tier‑based visual badge (color and animation) according to the reputation tier.

**Files to create:**
- `src/lib/reputation.ts` – helper `getReputationTier(score)` returning `{ tier: string, color: string }` with the four tiers (Comet, Nebula, Supernova, Oracle) and the corresponding Tailwind background color classes (e.g., `bg-primary/70`, `bg-secondary/70`, `bg-tertiary/70`, `bg-surface-container-high/70`).
- `src/components/layout/ReputationOrb.tsx` – component rendering the badge and nickname, applying the color class and an appropriate animation (`pulse`, `spin`, `glow`, `shimmer`) based on tier.
- `tests/components/layout/ReputationOrb.test.tsx` – Jest test that renders the component with a mock user object and asserts:
  * The nickname text is present.
  * The reputation score is displayed.
  * The badge element has the correct Tailwind background class for the given tier.

**Steps (TDD style):**
1. Write a failing test (`ReputationOrb.test.tsx`) that renders the component with a mock user of a specific reputation (e.g., 275 → Nebula tier) and checks the above assertions.
2. Run the test – it should fail because the component and helper do not exist.
3. Implement `getReputationTier` in `src/lib/reputation.ts` with the tier logic.
4. Implement `ReputationOrb` using the helper, applying Tailwind classes and the appropriate animation (`pulse` for Comet, `spin` for Nebula, `glow` for Supernova, `shimmer` for Oracle).
5. Re‑run the test – it should now pass.
6. Commit the new files with a clear commit message.

**Interfaces:**
- Consumes: A user object `{ name: string; reputation: number }` passed as a prop.
- Produces: `ReputationOrb` component for use in the `Header` (Task 5).

**Global Constraints:** Follow existing Tailwind styling conventions, use `aria-label` for accessibility (e.g., `aria-label="Reputation ${tier}, score ${user.reputation}"`). Ensure the component is exported from `src/components/layout/index.ts` for easy imports.
