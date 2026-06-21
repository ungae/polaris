# Task 1 – Add Layout Utilities (Tailwind animations & colors)

**Goal:** Extend the Tailwind configuration to include the custom keyframe animations (`pulse`, `spin`, `glow`, `shimmer`) and tier colors (`comet`, `nebula`, `supernova`, `oracle`).

**Files to modify:**
- `tailwind.config.js`

**Steps (TDD style):**
1. Write a failing test that checks the Tailwind config contains the new animation names.
2. Run the test – it should fail.
3. Add the animation definitions and color extensions to `tailwind.config.js`.
4. Re‑run the test – it should pass.
5. Commit the changes.

**Interfaces:**
- No other task consumes these utilities, but later tasks (Header, ReputationOrb) will rely on the new color classes and animation utilities.
