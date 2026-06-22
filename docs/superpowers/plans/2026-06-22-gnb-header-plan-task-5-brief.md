# Task 5 – Create Header Component

**Goal:** Build the sticky, glass‑morphed `Header` component that composes the logo text, `LoginButton`, `LogoutButton`, and `ReputationOrb` into a single row header.

**Files to create:**
- `src/components/layout/Header.tsx`
- `tests/components/layout/Header.test.tsx`

**Steps (TDD style):**
1. Write a failing Jest test that renders `<Header />` within a `SessionProvider` mock:
   - When `session` is `null`, verify the `LoginButton` is present and the `LogoutButton`/`ReputationOrb` are absent.
   - When a mock session with a user (e.g., `{ name: 'Ada', reputation: 275 }`) is provided, verify the `ReputationOrb` and `LogoutButton` appear and the `LoginButton` is absent.
   - Check the header element has the Tailwind classes for the glass‑morphed sticky bar (`sticky top-0 bg-white/5 backdrop-blur-md border-b border-white/10`).
2. Run the test (it should fail because `Header` does not exist).
3. Implement `Header` component:
   - Import `LoginButton`, `LogoutButton`, `ReputationOrb`.
   - Use `useSession` from `next-auth/react` to determine auth state.
   - Render the logo text (`<span className="font-display text-xl font-bold text-white">Polaris</span>`) as a link to `/`.
   - Render the appropriate auth UI (login or logout+orb) in a flex container.
   - Apply the sticky, glass‑morphed Tailwind classes.
   - Export the component.
4. Re‑run the test (should now pass).
5. Commit the new component and its test.

**Interfaces:**
- Consumes: `useSession` from `next-auth/react` and the previously built `LoginButton`, `LogoutButton`, `ReputationOrb`.
- Produces: `Header` for use in the app layout (Task 6).

**Global Constraints:** Follow Tailwind styling conventions, keep a single‑row layout on all viewports, include appropriate ARIA roles (`role="banner"`).
