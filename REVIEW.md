# Code Review Notes — claude-git-mcp-tutorial

Reviewed all files on `master` (package.json, tsconfig.json, PROJECT.md, and everything under `src/`).
This is a small tutorial CRUD API, so the notes below are mostly hardening suggestions rather than
blockers — flagging them for awareness / future iterations.

## Findings

### 1. No input type validation in `createUser` / `updateUser` (`src/controllers/userController.ts`)
`req.body` is untyped, so `name`/`email` are only checked for truthiness, not for being strings.
A request like `{ "name": { "x": 1 }, "email": "a@b.com" }` currently passes validation and gets
stored as-is, which can produce unexpected shapes in `users` and break consumers of `GET /users`.
Consider validating `typeof name === "string" && typeof email === "string"` (and trimming/length-checking)
before accepting the payload.

### 2. No email format validation
Both create and update accept any non-empty string as `email` with no format check. Not critical for
a tutorial, but worth a comment/TODO if this project grows beyond a demo.

### 3. No duplicate-email check
`createUser` will happily create multiple users with the same email. If the "Entity: User" contract in
`PROJECT.md` implies email should be a unique identifier, that's currently unenforced.

### 4. No centralized error handling
`src/index.ts` has no error-handling middleware, and none of the controllers wrap logic in try/catch.
Since everything here is synchronous array access, nothing currently throws — but if this evolves to add
async I/O (e.g. a real datastore) later, an uncaught error would crash the process with no JSON error
response. Worth adding a basic Express error handler as a safety net now.

### 5. `PORT` env var isn't validated (`src/index.ts`)
`process.env.PORT` is used directly in `app.listen(PORT, ...)` as a string; Express/Node will coerce it,
but an invalid value (e.g. `PORT=abc`) fails silently/confusingly rather than with a clear startup error.

### 6. Mutable exported module state (`src/data/users.ts`)
`export let users` and `export let nextId` are mutated directly from the controller. This is called out
as an intentional simplification in `PROJECT.md` ("No repository pattern by explicit request"), so not a
bug — just flagging that this pattern won't scale past a single-process demo (no persistence, no
concurrency safety if ever run with clustering).

### 7. No tests, lint, or CI (`package.json`)
Only `dev`, `build`, and `start` scripts exist. There's no test runner, no lint script, and (presumably)
no CI workflow. Given `PROJECT.md` says "Manual verification of all 5 endpoints" was done by hand, adding
even a minimal automated smoke test (hit each of the 5 routes) would catch regressions cheaply.

### 8. `GET /users` has no pagination/filtering
Fine at this scale (in-memory demo data), but noting it since it's the kind of thing that's easy to forget
once real data volume shows up.

## Summary
No functional bugs found in the current CRUD logic — all 5 endpoints look correct for the happy path and
the documented 404/400 cases. The items above are primarily robustness/validation gaps that are reasonable
to accept for a tutorial project, but worth tracking if this codebase is used as a starting point for
something real.
