# Task 6 – Integrate Header into application layout

**Goal:** Render the newly‑created `<Header />` on every page by inserting it into the global Next.js layout (`pages/_app.tsx`).

**Files to modify / create:**
- Modify `pages/_app.tsx` to import and render `<Header />` before the page component.
- Add a test `tests/pages/_app.test.tsx` that renders the app (using a mock `Component`) and asserts that an element with `role="banner"` (the Header) is present.

**Steps (TDD style):**
1. Write a failing Jest test (`tests/pages/_app.test.tsx`) that renders the custom `<App>` component (from `_app.tsx`) with a dummy page component and checks for the header via `getByRole('banner')`.
2. Run the test – it should fail because the Header isn’t rendered yet.
3. Update `pages/_app.tsx`:
   ```tsx
   import Header from '@/components/layout/Header';
   export default function App({ Component, pageProps }: AppProps) {
     return (
       <>
         <Header />
         <Component {...pageProps} />
       </>
     );
   }
   ```
4. Re‑run the test – it should now pass.
5. Commit the changes with a clear message (e.g., "feat: add Header to app layout").

**Interfaces:**
- Consumes: `Header` component from Task 5.
- Produces: Updated global layout for the entire application.

**Global Constraints:** Keep the Header as a single‑row sticky glass‑morphed bar on all viewports; ensure the import path respects the project’s alias configuration (`@/components/...`).
