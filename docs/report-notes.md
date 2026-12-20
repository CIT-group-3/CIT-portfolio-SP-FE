# Report notes

Short notes for the SP3 report: changes we made and why.

## Changes to earlier subprojects

- **SP1: anonymous search.** `string_search` and `string_search_person` only write to `search_log` when a user id is given. This lets visitors search without logging in; logged-in searches are still recorded (1-D.2).
- **SP2: optional auth on search.** `/titles/search` and `/people/search` use a new `optionalAuth` middleware instead of `requireAuth`. Search is the main feature, so it should not be hidden behind login.
- **SP2: title details.** `GET /titles/:id` returns `genres` and `ratings` (`TitleDetailsDto`). The title page needs them. `ratings` is a list per platform (IMDb, application users), so our own users' average from `rate()` is visible (1-D.3) and no platform is hard-coded.
- **SP2: title summaries in search.** Title search results include `releaseYear`, `poster` and IMDb `rating` (`TitleSummaryDto`), so lists can show a poster card like the wireframe.
- **SP2: episodes.** New `GET /titles/:id/episodes` (paged, season and episode order). `EpisodeDto` extends `TitleSummaryDto` with `season` and `episode`, so an episode is shown like any other title.
- **SP2: shared DTOs.** Added `src/dto/api.ts` as the API contract. The frontend keeps a copy in `src/types/api.ts`, so a contract change breaks the build on both sides (3-D).
- **SP2: error details typed.** `ErrorResponse.details` is `ValidationIssue[]` instead of `unknown`, so forms can show field errors.

## Frontend design decisions

- **Layers:** `pages/` + `components/` (presentation), `models/` (internal representation + mappers), `services/` (data access).
- **Auth:** JWT in an httpOnly cookie set by the backend; the frontend never touches the token. `fetch` uses `credentials: "include"`. Login state is shared with `useContext` (`AuthProvider`, `useAuth`) and checked with `GET /users/me` on start. `RequireAuth` guards private routes and returns the user to the page they came from after login.
- **Data loading:** custom `useAsync` hook (ignores results from outdated requests).
- **Search in the URL** (`/search?q=…&peoplePage=…&titlesPage=…`) so results can be bookmarked and the back button works. People and titles are two sections, each with its own pagination.
- **Reusable cards:** `TitleCard` (poster, title, year, rating) and `PersonCard` (round TMDB photo, name) show titles and people the same way across the site. `TitleListItem` and `PersonListItem` are the row versions (image left, text right), used for the search results as in the wireframe. Titles use the poster from our database; people get their photo from TMDB.
- **Generic `Page<T>` model** + `toPage` and one `PaginationBar` for every paged list (3-E.3).
- **1-D features shown:** "Popular actors" on the title page (1-D.8) and "Often works with" (co-players, 1-D.6) on the person page, each with its own pagination. Series also show an "Episodes" section; it is hidden for other titles.
- **Known limitation:** the popular-actors and co-players endpoints look up the title or person by name, not id, so two titles or people with the same name get mixed results.
- **Known limitation: search history.** One logged-in search creates several records: the search page calls both `/titles/search` and `/people/search`, each SP1 search function writes to `search_log`, StrictMode sends every request twice in development, and changing page logs again. The time is also wrong, because `search_log.timestamp` is a `date` column, so only the day is stored and `new Date()` shows it as 01:00.
- **Known limitation: bookmark button.** The API has no endpoint to check a single bookmark, so the button looks through the newest 100 bookmarks (the max page size). Older bookmarks show as not bookmarked.
- **What we learned:** a GET request should not change data, because it can be sent many times (StrictMode, pagination, reload, back button). The fix would be to remove logging from search and add a `POST /search-history` called once from the search bar's submit handler, and to change the column to `timestamptz`.

## Wireframe vs. result

The wireframe was a first idea. We simplified it to fit the time and a group of two:

- Skipped: home page rows (top rated, trending), cast, person bio, burger menu, character names in people search results.
- Routes changed to follow the API: `/titles/:id`, `/people/:id`, `/login`, `/my-page`.
- Added: register page, which the wireframe only had as a "sign up" button.

## Future work

Similar titles, person words, structured search, account settings, deleting search history.
