## Task 6 – Header integration report

**Actions performed**
- Added a Jest test `tests/pages/_app.test.tsx` that renders the app with a dummy page component and asserts the presence of the Header (`role="banner"`).
- Modified `pages/_app.tsx`:
  - Imported `Header` using a relative path.
  - Inserted `<Header />` into the component tree before the page component.
  - Wrapped the global CSS import in a conditional `require` to avoid Jest parsing the CSS in the test environment.
- Updated the test to remove an unnecessary mock of the CSS import.
- Ran the full test suite; all tests now pass.
- Created a git commit with message `feat: add Header to app layout`.

**Test results**
- `npm test` passes all 13 test suites (16 tests total).
- The new `_app.test.tsx` confirms the Header is rendered in the global layout.

**Concerns / notes**
- The conditional CSS import ensures Jest does not attempt to parse CSS files, but production builds still load the stylesheet as before.
- Alias `@/components/...` was not resolved by Jest, so a relative import was used.
- No other files were modified beyond the necessary changes.

**Commit**
- Hash: `a20d073b`
