# Screen Specification for Polaris Prediction Detail Page

## 1. Prediction Detail Page (`/question/[id]`)
- **Hero Section** – displays category badge, deadline, and the question headline with nebula background animation.
- **Stats Panel** – shows total votes, YES/NO percentages, and the user's confidence bar.
- **AI Summary** – renders markdown AI‑generated analysis; first heading is extracted for accessibility.
- **Locked Overlay** – appears over the whole page when the question is locked, dimming background and offering a "Predict Now" button to unlock (if applicable).
- **Prediction Action Box** – sticky right‑hand panel with YES/NO buttons, confidence slider, and submit button. Disabled when locked or during submission.

## 2. Admin Dashboard (`/admin` – future)
- List of questions with status (live/locked), vote counts, and edit links.
- Forms to create/edit questions, set deadlines, and view AI summaries.
- User management table (reputation, email, activity).

## Interaction Flow
1. Page loads server‑side data via `getServerSideProps`.
2. Realtime Supabase channel listens for `locked` flag updates.
3. User selects prediction and confidence, clicks submit → `/api/predict`.
4. Upon successful submit, the page reloads to fetch updated stats.
5. When deadline passes, `/api/lockPrediction` can be called (admin or automated).
6. After a prediction resolves, `/api/updateReputation` adjusts the user's reputation.

## Accessibility
- All interactive elements have `focus-visible:ring-2` and appropriate ARIA labels.
- Stats panel uses `aria-label="Prediction statistics"`.
- Nebula animation respects `prefers-reduced-motion`.
- Heading hierarchy is preserved via extracted first markdown heading.

## Responsive Layout
- **Mobile (<640px)** – hero, stats, summary stack vertically; action box becomes a bottom‑sheet.
- **Tablet (640‑1024px)** – hero and stats side‑by‑side; action box sticks on the right.
- **Desktop (>1024px)** – three‑column layout with sticky action box.
