# Report notes

Short notes for the SP3 report: changes we made and why.

## Changes to earlier subprojects

- **SP1: anonymous search.** `string_search` and `string_search_person` only write to `search_log` when a user id is given. This lets visitors search without logging in; logged-in searches are still recorded (1-D.2).
- **SP2: optional auth on search.** `/titles/search` and `/people/search` use a new `optionalAuth` middleware instead of `requireAuth`. Search is the main feature, so it should not be hidden behind login.
- **SP2: title details.** `GET /titles/:id` returns `genres` and `ratings` (`TitleDetailsDto`). The title page needs them. `ratings` is a list per platform (IMDb, application users), so our own users' average from `rate()` is visible (1-D.3) and no platform is hard-coded.
- **SP2: shared DTOs.** Added `src/dto/api.ts` as the API contract. The frontend keeps a copy in `src/types/api.ts`, so a contract change breaks the build on both sides (3-D).
- **SP2: error details typed.** `ErrorResponse.details` is `ValidationIssue[]` instead of `unknown`, so forms can show field errors.

## Frontend design decisions

- **Layers:** `pages/` + `components/` (presentation), `models/` (internal representation + mappers), `services/` (data access).
- **Auth:** JWT in an httpOnly cookie set by the backend; the frontend never touches the token. `fetch` uses `credentials: "include"`. Login state is shared with `useContext` (`AuthProvider`, `useAuth`) and checked with `GET /users/me` on start. `RequireAuth` guards private routes and returns the user to the page they came from after login.
- **Data loading:** custom `useAsync` hook (ignores results from outdated requests).
- **Search in the URL** (`/search?q=…&type=…&page=…`) so results can be bookmarked and the back button works.

## Wireframe vs. result

The wireframe was a first idea. We simplified it to fit the time and a group of two:

- Skipped: home page rows (top rated, trending), cast, episodes, person bio, burger menu.
- Routes changed to follow the API: `/titles/:id`, `/people/:id`, `/login`, `/my-page`.
- Added: register page, which the wireframe only had as a "sign up" button.

## Future work

Similar titles, co-players, person words, structured search, account settings, deleting search history.
