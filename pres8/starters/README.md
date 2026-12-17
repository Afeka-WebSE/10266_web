# Session 8 – Connecting Express to MySQL (Student Exercises)

Course 10266 – Web Platform Development, Afeka College of Engineering.

## 1. Install MySQL (once)

Choose ONE option:

- **MySQL Community Server 8** + **MySQL Workbench** – https://dev.mysql.com/downloads/
  Remember the root password you choose during the installation.
- **Docker** (if you already use it):
  `docker run --name course-mysql -e MYSQL_ROOT_PASSWORD=secret -p 3306:3306 -d mysql:8.4`

## 2. Create the database

Open `database/schema.sql` in MySQL Workbench and run it (the lightning icon),
or from a terminal:

```bash
mysql -u root -p < database/schema.sql
```

It creates the database `web_course` with the tables `movies`, `employees` and
`reviews`. **Run it again at any time to reset all the data.**

## 3. Configure and run

```bash
cp .env.example .env     # Windows: copy .env.example .env
```

Edit `.env` and put your MySQL password. `.env` is in `.gitignore` -
never commit passwords to Git.

```bash
npm install
npm run ex2      # Exercise 2 - Movies API on MySQL
npm run final    # Final Exercise - Employees API on MySQL
```

The scripts use `node --env-file=.env` (built into Node.js) to load the settings.
When the server starts it prints `Connected to MySQL database "web_course"`.
If it prints `Could not connect to MySQL`, check that MySQL is running and
that the values in `.env` are correct.

## Project structure

```
db.js                         One connection pool for the whole server
database/
  schema.sql                  Creates and resets the database
  ex1-queries.sql             Exercise 1
ex2-movies-db/                Exercise 2
  routes/movies.js            ready - the same URLs as session 7
  controllers/moviesController.js
  models/moviesModel.js       the only file that talks to MySQL
  validation.js               ready
  requests.http               the tests from session 7
final-employees-db/           Final exercise - the same structure
```

Routes that are still TODO answer **501 Not Implemented**.

## Exercise 1 – SQL in MySQL Workbench

File: `database/ex1-queries.sql`. Write the 9 queries: SELECT with WHERE,
ORDER BY and LIMIT, INSERT, UPDATE, DELETE, and a GROUP BY challenge.

## Exercise 2 – Movies API on MySQL

Replace the in-memory array of session 7 with the `movies` table.
`findAll` and `findById` in the model are ready as examples.

| TODO | File                              | Task                                              |
|------|-----------------------------------|---------------------------------------------------|
| 1    | models/moviesModel.js             | `create` – INSERT, return the movie by `insertId`  |
| 2    | models/moviesModel.js             | `update` – UPDATE, `null` when `affectedRows` is 0 |
| 3    | models/moviesModel.js             | Bonus – `updatePartial` for PATCH                  |
| 4    | models/moviesModel.js             | `remove` – DELETE, `true` when a row was deleted   |
| 5-8  | controllers/moviesController.js   | POST, PUT, PATCH, DELETE – async, using the model  |

Always use placeholders: `pool.query('... WHERE id = ?', [id])`.
When you finish, **every request in `requests.http` must return the same
status as in session 7** - and the data stays after a server restart.

## Final Exercise – Employees API on MySQL

| TODO | File                                  | Task                                                  |
|------|---------------------------------------|-------------------------------------------------------|
| 1    | models/employeesModel.js              | `findAll` with `?department=` and `?search=` (LIKE)    |
| 2-4  | models/employeesModel.js              | `create`, `update`, `remove`                           |
| 5-7  | controllers/employeesController.js    | POST, PUT, DELETE                                      |

The email is `UNIQUE` in the table. A duplicate makes MySQL throw an error
with `err.code === 'ER_DUP_ENTRY'` - catch it in the controller and return
**400** `{ "errors": ["email is already in use"] }`.

Finish with a full test collection in `final-employees-db/requests.http`.

### Home challenge – a relation

The `reviews` table belongs to `movies` (`movie_id` is a FOREIGN KEY).
Add `GET /api/movies/:id/reviews` that returns the reviews of one movie
(404 if the movie does not exist). Bonus: return the movie together with its
reviews using a `JOIN`.
