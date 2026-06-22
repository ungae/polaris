# Task 4 – ReputationOrb Implementation Report

**Actions performed**
- Created a Jest test `tests/components/layout/ReputationOrb.test.tsx` that renders `ReputationOrb` with a mock user (name *Ada*, reputation *275*) and asserts nickname, score, and the Tailwind background class `bg-secondary/70` for the Nebula tier.
- Implemented `src/lib/reputation.ts` with `getReputationTier` returning tier name and Tailwind color class based on the reputation score (Comet <100, Nebula 100‑299, Supernova 300‑599, Oracle ≥600).
- Implemented `src/components/layout/ReputationOrb.tsx` component that uses the helper, applies the appropriate background color and tier‑specific animation (`animate-pulse`, `animate-spin`, `animate-glow`, `animate-shimmer`), and includes an `aria-label` for accessibility.
- Ran the test suite; the new test initially failed (component missing) and passed after implementation.
- Initialized a Git repository, added the new files, and committed them.

**Test results**
```
PASS tests/components/layout/ReputationOrb.test.tsx (32.405 s)
```
All test suites now pass (12 total tests).

**Concerns / notes**
- Tailwind animation classes (`animate-pulse`, `animate-spin`, `animate-glow`, `animate-shimmer`) assume those utilities are configured in the project's Tailwind setup. If any are missing, the component will render without the intended effect.
- The component currently exports as default; future barrel exports can be added if required.

**Commit**
- Full commit hash: `7b22245c05b0ac4efdd582d30639c7c761478a14`
- Short hash: `7b22245c`

The implementation satisfies the brief and passes all tests.