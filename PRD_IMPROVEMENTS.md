# PRD Improvements for Polaris Prediction Detail Page

## Current Scope
- Display a single prediction question with statistics, AI‑generated summary, and interactive prediction controls.
- Data stored in Supabase (questions, predictions, user_predictions, users).
- Locking mechanism prevents predictions after deadline.

## Suggested Improvements
1. **Real‑time voting updates**
   - Use Supabase realtime channels to broadcast vote count changes to all viewers.
   - Display a live updating bar instead of static stats on page load.
2. **Optimistic UI for prediction submission**
   - Immediately reflect the user's confidence/value in the UI while the API request is pending.
   - Rollback on error.
3. **Accessibility audit**
   - Add `aria-live` region for live‑updating stats.
   - Ensure focus order when the lock overlay appears.
4. **Error handling UI**
   - Show toast notifications for API failures (prediction submit, lock errors).
5. **Feature flag for AI summary**
   - Allow toggling the `AIOracleSummary` component via a query param (`?summary=off`).

## Next Steps
- Prioritize #1 & #2 for the MVP.
- Add unit tests for the new realtime subscription logic.
- Update design system documentation accordingly.
