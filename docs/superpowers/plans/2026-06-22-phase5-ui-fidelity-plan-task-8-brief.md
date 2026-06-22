# Task 8 – Discussion Thread Feature (Optional/Extension)

**Goal:** Add a comment/discussion thread to each question page (`pages/question/[id].tsx`). This includes:
1. Adding a `comments` table to the Supabase schema.
2. Implementing a UI component that lists comments, shows nested threads, and renders a "Constellation Map" visual (dashed lines with 10% opacity linking replies).
3. Providing a form for users to add new comments.

**Files to modify / create:**
- `DATABASE_SCHEMA.sql` – add `comments` table definition.
- `src/components/CommentItem.tsx` – renders a single comment, including its children (replies) with an indented layout and a left‑hand dashed line (`border-l border-dashed border-white/10 opacity-10`).
- `src/components/CommentSection.tsx` – fetches comments for a given `question_id` using Supabase, maps them into a tree, and renders a list of `CommentItem`s. Includes a textarea + submit button to add a comment.
- Modify `pages/question/[id].tsx` – import and render `<CommentSection questionId={id} />` below the existing prediction UI.
- Add tests:
  * `tests/components/CommentItem.test.tsx` – verifies correct rendering of a comment and its hierarchy styling.
  * `tests/components/CommentSection.test.tsx` – shallow renders the section with mocked Supabase client and checks that comments are displayed.

**Steps (TDD style):**
1. Write failing tests for `CommentItem` and `CommentSection` (use Jest + React Testing Library, mock Supabase client).
2. Run tests – they will fail because the components do not exist.
3. Implement `CommentItem`:
   - Props: `{ comment: { id, author, content, created_at, parent_id? }, children?: Comment[] }`.
   - Render author name, timestamp, content.
   - If `children` exist, recursively render them with increased left margin (`ml-4`) and a left border (`border-l border-dashed border-white/10 opacity-10`).
4. Implement `CommentSection`:
   - Props: `{ questionId: string }`.
   - Use Supabase client (`supabase.from('comments').select('*').eq('question_id', questionId)`) to fetch comments.
   - Transform flat list into a tree based on `parent_id`.
   - Render list of `CommentItem`s.
   - Provide a textarea and submit button; on submit, call `supabase.from('comments').insert({question_id: questionId, author: user.name, content, parent_id: null})` then refresh list.
5. Update `pages/question/[id].tsx` to import and render `<CommentSection questionId={id} />` after the existing UI.
6. Run full test suite – all new tests should now pass.
7. Commit all changes with a clear commit message (e.g., `feat: add discussion thread with constellation map`).

**Interfaces:**
- `CommentItem` consumes a comment object and optional child comments.
- `CommentSection` consumes a `questionId` and communicates with Supabase.
- `pages/question/[id].tsx` consumes the Supabase `question` data and passes the `id` to `CommentSection`.

**Global Constraints:** Use Tailwind utility classes only (no custom CSS files). The left‑hand connector line must be a dashed border with `border-white/10` and `opacity-10`. Ensure accessibility: each comment should have an `aria-label` summarising author and timestamp.
