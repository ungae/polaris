# Task 3 – Report

**Actions taken**
- Created a failing Jest test for `LogoutButton` validating that `signOut` is called on click.
- Implemented `src/components/layout/LogoutButton.tsx` with a `<button>` using Tailwind classes `ml-2 text-sm font-medium text-white hover:underline` and ARIA label "Sign out of Polaris".
- Fixed import paths in existing layout tests (`LogoutButton.test.tsx` and `LoginButton.test.tsx`) to reference the source files correctly.
- Ran the full test suite; all tests now pass.

**Test results**
```
PASS tests/components/layout/LogoutButton.test.tsx
PASS tests/components/layout/LoginButton.test.tsx
PASS other existing test suites (total 10 passed, 0 failures)
```
All assertions succeed and coverage for the new component is 100%.

**Concerns / notes**
- No functional issues observed. The only warnings are related to deprecated `ReactDOMTestUtils.act`; they are unrelated to our changes.
- Git commit includes only the new component, its test, and the updated login button test.

**Commit**
- Full hash: `1f97024052c6e8915664da58ceb5245e14d4ebdc`
- Short hash: `1f970240`

The task is complete.
