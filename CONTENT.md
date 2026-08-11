# Editing content

Articles and issues are served by a real backend now —
[`my_Journal_BE`](https://github.com/ROHINTH375/my_Journal_BE) (Express/Mongoose,
deployed separately on Render). This repo fetches them at `next build` time via
`src/lib/content.ts`, so a new/edited article only appears on the live site after
the frontend rebuilds (the backend's `POST /api/admin/rebuild-site` triggers that).

The editorial board is still plain static data — it wasn't in scope for the backend
move.

## Where things live

| Content | Source | Notes |
| --- | --- | --- |
| Issues (volumes/numbers) | `my_Journal_BE` `Issue` model, via `GET /api/issues` | Exactly one issue has `isCurrent: true` — drives `/issue/current` and the homepage teaser. Create issues via `POST /api/admin/issues` (editor auth) or the admin UI. |
| Articles | `my_Journal_BE` `Article` model, via `GET /api/articles` | Created by publishing an accepted `Submission` (`POST /api/admin/submissions/:id/publish`) — see that repo's README for the editorial workflow. |
| Editorial board | `src/data/board.ts` | `role` must be one of `"editor-in-chief" \| "associate-editor" \| "board-member"` — the `/board` page groups by this field. Still edited directly in this repo. |
| Shared types | `src/data/types.ts` | Shape of `Article`, `Issue`, `BoardMember` as consumed on the frontend. |

## Data access helpers

Don't `fetch()` the backend directly in pages/components — use the getters in
`src/lib/content.ts` (`getArticles`, `getArticleBySlug`, `getIssues`,
`getCurrentIssue`, `getArticlesByIssue`, `getBoard`, `getBoardByRole`). They read
`NEXT_PUBLIC_API_URL` and do the fetching/error-handling in one place.

## Manuscript submissions

`src/app/submit/page.tsx` → `src/components/submission-form.tsx` posts real
multipart data (manuscript PDF + form fields) to
`${NEXT_PUBLIC_API_URL}/api/submissions` and shows the server-issued
`referenceId`. Editors review/accept/publish submissions via the `/admin` UI in
this repo, backed by `my_Journal_BE`'s editor-auth endpoints.

## Environment

`NEXT_PUBLIC_API_URL` must point at the deployed backend (e.g.
`https://my-journal-be.onrender.com`) — set locally in `.env.local` and as a
build-time variable in `.github/workflows/deploy.yml` for the GitHub Pages build.
