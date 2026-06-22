# Task 2 – Create LoginButton Component

**Goal:** Implement a reusable `LoginButton` component that displays a "Sign In" link when the user is not authenticated.

**Files to create:**
- `src/components/layout/LoginButton.tsx`
- `tests/components/layout/LoginButton.test.tsx`

**Steps (TDD style):**
1. Write a failing Jest test that renders `<LoginButton />` and asserts that a link with text "Sign In" exists and points to `/auth/signin`.
2. Run the test – it should fail because the component does not exist.
3. Implement `LoginButton` with the required markup and Tailwind styling (`text-sm font-medium text-white hover:underline`).
4. Re‑run the test – it should now pass.
5. Commit the new component and test with a proper commit message.

**Interfaces:**
- No other task consumes this component directly, but later tasks (Task 3 – Header) will import `LoginButton`.

**Global Constraints:** Follow the project's Tailwind styling conventions and include the ARIA label "Sign in to Polaris" for accessibility.
