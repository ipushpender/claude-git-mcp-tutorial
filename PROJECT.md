# Project: User CRUD API (No Repository, Dummy Data)

## Goal
A small Express + TypeScript CRUD API for a `User` resource. Deliberately skips the
repository/service abstraction — controllers read and mutate an in-memory dummy array
directly. Used as a tutorial/reference project.

## Stack
- Node.js + Express + TypeScript
- `tsx` for dev (watch mode), `tsc` for production build
- In-memory data only (no database)

## Structure
```
claude-git-mcp-tutorial/
├── package.json
├── tsconfig.json
├── .gitignore
├── PROJECT.md              # this file
└── src/
    ├── index.ts               # Express app entry point
    ├── types/user.ts          # User interface
    ├── data/users.ts          # dummy in-memory User[] (the "storage")
    ├── controllers/userController.ts  # CRUD handlers, no repository layer
    └── routes/userRoutes.ts   # /users routes
```

## Entity: User
`{ id: number, name: string, email: string }`

## Endpoints
| Method | Path        | Description                     |
|--------|-------------|----------------------------------|
| GET    | /users      | list all users                  |
| GET    | /users/:id  | get one user (404 if missing)   |
| POST   | /users      | create user (400 if invalid body)|
| PUT    | /users/:id  | update user (404 if missing)    |
| DELETE | /users/:id  | delete user (404 if missing)    |

## Status
- [x] Plan approved
- [x] Scaffold package.json / tsconfig / .gitignore
- [x] Write src files (types, data, controllers, routes, index)
- [x] `npm install`
- [x] Manual verification of all 5 endpoints (GET all, GET :id, POST, PUT, DELETE, 404 cases)
- [x] `git init` + initial commit

## Notes / Decisions
- No repository pattern by explicit request — direct array mutation in the controller.
- No remote/push to GitHub yet; local commit only for now.
- Default port: 3000.
