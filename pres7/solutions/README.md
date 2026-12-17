# Session 7 – Building a RESTful API (Instructor Version)

Course 10266 – Web Platform Development, Afeka College of Engineering.

Live demos and full solutions. **Do not share it with students** - the student
project (`session07-student`) has the same files as starters.

```bash
npm install
```

All the servers listen on http://localhost:3000 - run one at a time.

## Demos

| Script          | Folder                          | Shows                                                          |
|-----------------|---------------------------------|----------------------------------------------------------------|
| `npm run demo1` | `demos/demo1-request-body`      | The same POST with and without `express.json()`, and without the Content-Type header |
| `npm run demo2` | `demos/demo2-error-handling`    | A sync bug, an async rejection (Express 5), broken JSON, 404   |

Each demo folder has a `requests.http`. In demo2, comment out the error middleware
and call `/api/crash` to show the default HTML error page with the stack trace.

## Exercise 1 – Library API design (solution)

| Method | URL                          | Status          | Notes                              |
|--------|------------------------------|-----------------|------------------------------------|
| GET    | `/api/books`                 | 200             | all the books                      |
| GET    | `/api/books?author=Orwell`   | 200             | filtering with the query string    |
| GET    | `/api/books/12`              | 200 / 404       |                                    |
| POST   | `/api/books`                 | 201 / 400       |                                    |
| PUT    | `/api/books/12`              | 200 / 400 / 404 |                                    |
| DELETE | `/api/books/12`              | 204 / 404       |                                    |
| GET    | `/api/members/7/loans`       | 200 / 404       | a nested resource                  |
| POST   | `/api/loans`                 | 201 / 400       | body: `bookId`, `memberId`         |
| PATCH  | `/api/loans/30`              | 200 / 404       | return a book: `{ "returnedAt": ... }` |

Discussion points: a loan is a resource, not an action (no `/api/borrowBook`).
Returning a book can be a PATCH of the loan or a DELETE - both are valid.
Borrowing a book that is already borrowed: 400 is fine; mention 409 Conflict.

## Exercise 2 – Movies API with full CRUD

`npm run ex2` – folder `ex2-movies-crud`.

- `validation.js` – `validateMovie` (POST, PUT) and `validateMoviePatch` (PATCH).
- `routes/movies.js` – 404 is checked before 400; the id always comes from the URL;
  PATCH copies only `title`, `genre`, `rating`, so the id can never change.
- `server.js` – logger with status and duration, 404, and the error middleware
  (broken JSON -> 400 with the parser message, everything else -> 500 without details).

## Exercise 3 – Test collection

- `ex2-movies-crud/requests.http` – 15 requests: every success case and every error case.
- `ex2-movies-crud/postman/` – the same requests as a Postman collection, plus a
  `Local` environment with `baseUrl`. Import both in Postman (Import -> Files).

Run the requests top to bottom: PUT and DELETE depend on the earlier requests.

## Final Exercise – Employees API

`npm run final` – folder `final-employees-api`.

- Layers: `routes/employees.js` (URLs only) -> `controllers/employeesController.js`
  (logic) -> `data/employees.js`. In session 8 a MySQL model replaces the array;
  the routes and the test collection stay the same.
- Validation: name (2+ characters), role, department from `DEPARTMENTS`, email format.
- Unique email: checked on POST, and on PUT against the **other** employees only.
- Filtering: `?department=` and a case-insensitive `?search=` on the name.
- Tests: `final-employees-api/requests.http` (15 requests) and a Postman collection
  in `final-employees-api/postman/`.

## Verified

Every request in both `requests.http` files returns the expected status code
against these solutions.
