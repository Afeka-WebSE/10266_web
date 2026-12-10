# Session 7 – Building a RESTful API (Student Exercises)

Course 10266 – Web Platform Development, Afeka College of Engineering.

## Getting started

Requirements: Node.js 20.19 or newer.

```bash
npm install
npm run ex2      # Exercise 2 - Movies API with full CRUD
npm run final    # Final Exercise - Employees API
```

Both servers listen on **http://localhost:3000** - run one at a time (`Ctrl+C` to stop).
Every task is marked in the code with a numbered `// TODO`.

The data lives in an in-memory array, so every change **resets when the server
restarts** (and `node --watch` restarts it on every save). In session 8 the data
moves to MySQL.

## Testing tools

You may use any of these - the goal is to test every case:

- **WebStorm HTTP Client** – open a `requests.http` file and click the green arrow
  next to a request. `@baseUrl` at the top of the file is a variable.
- **Postman** – https://www.postman.com/downloads/ (the desktop app can reach `localhost`).
- **Thunder Client** – a VS Code extension.

In Postman, a JSON body is sent with **Body -> raw -> JSON**. This adds the header
`Content-Type: application/json`; without it `req.body` is `undefined`.

## Exercise 1 – Design an API for a library (no code)

On paper, design the API for a library with three resources: **books**,
**members** and **loans**. For every operation write the method, the URL and
the possible status codes:

1. Full CRUD for books, including filtering by author.
2. Getting all the loans of one member.
3. Borrowing a book and returning it - which resource, which method?
4. What do you return when someone borrows a book that is already borrowed?

## Exercise 2 – Movies API with full CRUD

Folder: `ex2-movies-crud` (the GET routes from session 6 are ready).

| TODO | File                | Task                                                                  |
|------|---------------------|-----------------------------------------------------------------------|
| 1    | routes/movies.js    | `POST /api/movies` – validate, create the id on the server, **201**    |
| 2    | routes/movies.js    | `PUT /api/movies/:id` – replace the whole movie, **404** before **400** |
| 3    | routes/movies.js    | `PATCH /api/movies/:id` – update only the sent fields                  |
| 4    | routes/movies.js    | `DELETE /api/movies/:id` – **204**, or **404**                          |
| 5    | validation.js       | `validateMovie` – return an array of error messages                    |
| 6    | validation.js       | Bonus – `validateMoviePatch` for PATCH                                 |
| 7    | server.js           | Error middleware – broken JSON -> **400**, anything else -> **500**     |

## Exercise 3 – A test collection for the Movies API

File: `ex2-movies-crud/requests.http` (or a Postman / Thunder Client collection).

Two examples are ready. Add the TODO requests: at least one success case for
every operation, and the error cases (**404**, **400** for a missing field,
**400** for broken JSON). Run the whole file top to bottom and check every
status code.

## Final Exercise – Employees API

Folder: `final-employees-api`. The data model is the same as the HR Portal from
session 5 - in session 9 we connect that React app to this server.

| Method | URL                   | Result                                                  |
|--------|-----------------------|---------------------------------------------------------|
| GET    | `/api/employees`      | 200 – supports `?department=Cyber` and `?search=sarah`  |
| GET    | `/api/employees/:id`  | 200, or 404                                             |
| POST   | `/api/employees`      | 201, or 400 (validation / email already in use)         |
| PUT    | `/api/employees/:id`  | 200, 400 or 404                                         |
| DELETE | `/api/employees/:id`  | 204, or 404                                             |

Rules:

- `department` must be one of `R&D`, `Cyber`, `Product`.
- `email` must be unique. An employee may keep his own email in a PUT.
- Errors are always JSON: `{ "error": "..." }` or `{ "errors": [...] }`.

| TODO | File                                 | Task                                    |
|------|--------------------------------------|-----------------------------------------|
| 1    | validation.js                        | `validateEmployee`                      |
| 2-5  | controllers/employeesController.js   | Filtering, create, update, delete       |
| 6    | routes/employees.js                  | Connect POST, PUT and DELETE            |
| 7-8  | server.js                            | 404 and error middleware                |

Finish with a full test collection in `final-employees-api/requests.http` -
success **and** error cases.
