# MVP Implementation Order for Polaris Prediction Detail

1. **Core Data Model & Supabase Schema** (already in `DATABASE_SCHEMA.sql`).
2. **Server‑side Data Fetch (`getServerSideProps`)** – pulls question, stats, AI summary.
3. **UI Components** – HeroQuestion, PredictionStats, AIOracleSummary, PredictionActionBox, GradientButton, Slider, Badge.
4. **Prediction API (`/api/predict`)** – stores user vote and confidence.
5. **Locking API (`/api/lockPrediction`)** – enforce deadline.
6. **Realtime Lock Subscription** – update UI when a question becomes locked.
7. **Basic End‑to‑End Flow** – integrate API calls with `PredictionActionBox` and reload on success.
8. **Testing** – unit tests for components (already passing) and Playwright E2E (next step).
9. **Admin Dashboard** – simple UI to view and manually lock questions.
10. **Accessibility & Reduced‑Motion** – verify focus rings, ARIA labels, and disable nebula animation when `prefers-reduced-motion`.
11. **Storybook Integration** – add stories for new components (to be done next).

All items above are ordered to enable a functional, testable MVP before polishing secondary features such as optimistic UI, real‑time vote updates, and toast notifications.
