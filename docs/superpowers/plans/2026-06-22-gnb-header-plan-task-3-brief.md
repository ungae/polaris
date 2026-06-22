# Task 3 – Create LogoutButton Component

**Goal:** Implement a small `LogoutButton` component that calls `signOut()` from `next-auth/react` when clicked, styled to match the header design.

**Files to create:**
- `src/components/layout/LogoutButton.tsx`
- `tests/components/layout/LogoutButton.test.tsx`

**Steps (TDD):**
1. Write a failing Jest test that renders `<LogoutButton />`, simulates a click, and expects `signOut` to be called.
2. Run the test – it should fail because the component does not exist.
3. Implement `LogoutButton` with a `<button>` element, `onClick={() => signOut()}`, Tailwind classes `ml-2 text-sm font-medium text-white hover:underline`, and ARIA label "Sign out of Polaris".
4. Re‑run the test – it should now pass.
5. Commit the new component and test.

**Interfaces:**
- Consumes: `signOut` from `next-auth/react`.
- Produces: `LogoutButton` for use in `Header`.

**Global Constraints:** Follow Tailwind styling conventions and include appropriate ARIA attributes for accessibility.
