# Session 8 – Connecting Express to MySQL (Instructor Version)

Course 10266 – Web Platform Development, Afeka College of Engineering.

Live demos and full solutions. **Do not share it with students** - the student
project (`session08-student`) has the same files as starters.

Setup: run `database/schema.sql`, copy `.env.example` to `.env`, put the MySQL
password, then `npm install`. All the servers listen on port 3000.

## Demos

| Script          | File                                       | Shows                                                    |
|-----------------|--------------------------------------------|----------------------------------------------------------|
| `npm run demo1` | `demos/demo1-connection/test-connection.js`| `[rows, fields]`, a placeholder, `affectedRows`, and DECIMAL as a string without `decimalNumbers` |
| `npm run demo2` | `demos/demo2-sql-injection/server.js`      | `' OR '1'='1` returns every row on the unsafe route, and nothing on the safe one |

demo2 prints to the terminal the SQL that MySQL actually receives - show it next
to the response. Run it only on the local teaching database.

## Exercise 1 – SQL

`database/ex1-queries.sql` – the solution of all 9 queries. Discussion point at
the end: UPDATE / DELETE without WHERE changes every row.

## Exercise 2 – Movies API on MySQL

- `models/moviesModel.js` – `findAll` builds the WHERE from an array of
  conditions + an array of params; `create` returns `findById(insertId)`;
  `update` / `remove` use `affectedRows`; `updatePartial` builds the SET only
  from an allow-list of column names.
- `controllers/moviesController.js` – the same logic as session 7, now `async`.
- The routes and `requests.http` are identical to session 7 - all 15 requests
  return the same status codes. This is the key message of the session.

## Final Exercise – Employees API on MySQL

- `findAll`: `department = ?` and `name LIKE ?` with `%search%`
  (case-insensitive because of the utf8mb4 collation).
- The unique email is enforced by the `UNIQUE` constraint: the controller catches
  `ER_DUP_ENTRY` and returns 400. Updating an employee with his own email works,
  because UNIQUE only fails against another row.
- Any other database error is re-thrown and reaches the error middleware (500).

## Home challenge – reviews (solution sketch)

```js
// models/reviewsModel.js
export const findByMovieId = async (movieId) => {
  const [rows] = await pool.query(
    'SELECT id, author, stars, text FROM reviews WHERE movie_id = ? ORDER BY id',
    [movieId]
  );
  return rows;
};

// routes/movies.js
router.get('/:id/reviews', async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Movie.findById(id))) return res.status(404).json({ error: 'Movie not found' });
  res.json(await Review.findByMovieId(id));
});

// Bonus - JOIN
// SELECT m.title, r.author, r.stars FROM movies m
// JOIN reviews r ON r.movie_id = m.id WHERE m.id = ?
```

`ON DELETE CASCADE` on the foreign key: deleting a movie deletes its reviews.

## Verified against MySQL 8.0

- Both `requests.http` files: every request returns the expected status.
- A movie added through the API is still there after a server restart.
- MySQL stopped while the server runs: the API answers 500
  `Internal server error` (Express 5 forwards the async error).
- Server start with MySQL down: a clear message and exit.
