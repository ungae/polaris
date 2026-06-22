# Task 7 – Desktop Grid Layout & Sidebar (Star Charts)

**Goal:** Refactor the home page (`pages/index.tsx`) to a two‑column desktop layout with a central content area (col‑span‑8) for the prediction cards and a right sidebar (col‑span‑4) containing a Star Charts leaderboard and user streak/progression components.

**Files to modify / create:**
- Modify: `pages/index.tsx`
- Create: `src/components/StarCharts.tsx`
- Create: `src/components/UserStreak.tsx`
- Create: `src/components/ProgressBar.tsx`
- Add: tests for the new components (`tests/components/StarCharts.test.tsx`, `tests/components/UserStreak.test.tsx`, `tests/components/ProgressBar.test.tsx`).

**Steps (TDD style):**
1. Write failing tests for each new component:
   * `StarCharts` renders a list of top‑scoring users (mocked data) with proper Tailwind classes.
   * `UserStreak` shows the current user's streak count.
   * `ProgressBar` visualises the percentage to the next reputation tier.
2. Run the tests – they should fail because the components do not exist.
3. Implement the components:
   - `StarCharts` receives a `users` prop (array of `{ name, reputation }`) and maps the top 3‑5 entries to a simple list with Tailwind styling.
   - `UserStreak` receives `streak` prop (number) and displays it.
   - `ProgressBar` receives `percentage` prop (0‑100) and renders a Tailwind‑styled bar (`bg-primary/20` background, `bg-primary` filled portion).
4. Refactor `pages/index.tsx`:
   ```tsx
   <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
     <section className="col-span-8">
       {/* existing PredictionCard list */}
     </section>
     <aside className="col-span-4">
       <StarCharts users={topUsers} />
       <UserStreak streak={userStreak} />
       <ProgressBar percentage={nextTierProgress} />
     </aside>
   </div>
   ```
   - Use the existing `supabase` client to fetch top users and the current user's streak when the page loads (can be mocked in tests).
5. Run the full test suite; all new tests should now pass.
6. Commit the changes with a clear commit message (e.g., `feat: add desktop grid layout with sidebar star charts`).

**Interfaces:**
- `StarCharts` consumes an array of top users.
- `UserStreak` consumes the logged‑in user’s streak count.
- `ProgressBar` consumes a numeric percentage.
- All three components are imported by `pages/index.tsx`.

**Global Constraints:** Use Tailwind utility classes only (`bg-white/5`, `border-white/10`, `grid`, `col-span-*`, etc.). Ensure the layout remains a single‑row header (already handled in Task 5) and does not collapse to a column on mobile (the grid stays `lg:grid-cols-12`).
