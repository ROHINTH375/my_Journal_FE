# Editing content

All journal content is static data — there is no CMS or database yet. Everything
lives in `src/data/` and is plain TypeScript, so edits are type-checked.

**Everything in these files right now is placeholder content**, written to be
readable rather than literal "Lorem ipsum," but it is not real research and
should be replaced before launch.

## Where things live

| Content | File | Notes |
| --- | --- | --- |
| Issues (volumes/numbers) | `src/data/issues.ts` | Exactly one issue should have `isCurrent: true` — that one drives `/issue/current` and the homepage teaser. |
| Articles | `src/data/articles.ts` | Each article's `issueSlug` must match an `Issue.slug` from `issues.ts`. |
| Editorial board | `src/data/board.ts` | `role` must be one of `"editor-in-chief" \| "associate-editor" \| "board-member"` — the `/board` page groups by this field. |
| Shared types | `src/data/types.ts` | Shape of `Article`, `Issue`, `BoardMember`. Edit here if you add/rename a field. |

## Adding a new article

1. Add an entry to the `articles` array in `src/data/articles.ts`.
2. `slug` must be unique — it becomes the URL at `/article/<slug>`.
3. `issueSlug` must reference an existing issue in `issues.ts`.
4. That's it — the archive, current-issue page, and article page all read
   from this array automatically via the helpers in `src/lib/content.ts`.

## Adding a new issue

1. Add an entry to `issues.ts`.
2. If it's the new current issue, set `isCurrent: true` on it and change the
   previous current issue's flag to `false` (only one should be `true` at a
   time).
3. Add its articles to `articles.ts` with a matching `issueSlug`.

## Data access helpers

Don't import from `src/data/*` directly in pages/components — use the
getters in `src/lib/content.ts` (`getArticles`, `getArticleBySlug`,
`getIssues`, `getCurrentIssue`, `getArticlesByIssue`, `getBoard`,
`getBoardByRole`). If the data source ever moves to a real API or CMS, only
`src/lib/content.ts` needs to change.

## Wiring up a real backend later

- **Submissions**: `src/app/submit/page.tsx` has a client-side-only form.
  The spot for a real API call is marked with a `// TODO: real submission API call goes here`
  comment in the submit handler.
- **Articles/issues/board**: swap the array-based getters in
  `src/lib/content.ts` for `fetch`/CMS calls. Since the site is statically
  exported (`output: 'export'` in `next.config.ts`), any dynamic-at-request-time
  data source means dropping static export for that route (or keeping export
  and re-generating the static site on every content change via CI).
