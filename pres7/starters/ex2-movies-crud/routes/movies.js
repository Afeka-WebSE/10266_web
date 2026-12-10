// ex2-movies-crud/routes/movies.js
// Full CRUD for /api/movies (STARTER)
// The two GET routes are the solution of the session 6 final exercise.
import { Router } from 'express';
import { movies } from '../data/movies.js';
import { validateMovie, validateMoviePatch } from '../validation.js';

const router = Router();

// ---------- READ (ready - from session 6) ----------

// GET /api/movies  (?minRating=8  ?genre=Sci-Fi)
router.get('/', (req, res) => {
    const { genre, minRating } = req.query;
    let result = movies;

    if (minRating !== undefined) {
        const min = Number(minRating);
        if (Number.isNaN(min)) {
            return res.status(400).json({ error: 'minRating must be a number' });
        }
        result = result.filter((m) => m.rating >= min);
    }
    if (genre) {
        result = result.filter((m) => m.genre.toLowerCase() === genre.toLowerCase());
    }
    res.json(result);
});

// GET /api/movies/:id
router.get('/:id', (req, res) => {
    const movie = movies.find((m) => m.id === Number(req.params.id));
    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
});

// ---------- CREATE ----------

// TODO 1: POST /api/movies
//   - Validate req.body with validateMovie(...). Errors -> 400 with { errors }
//   - Create the movie with id: Date.now() (the SERVER creates the id)
//   - Add it to the movies array
//   - Return status 201 with the new movie

// ---------- UPDATE ----------

// TODO 2: PUT /api/movies/:id - replace the WHOLE movie
//   - Find the index with findIndex (remember: Number(req.params.id))
//   - Not found -> 404 { "error": "Movie not found" }   (check 404 BEFORE 400)
//   - Validate with validateMovie -> 400 with { errors }
//   - Replace movies[index] - keep the id from the URL, not from the body
//   - Return 200 with the updated movie

// TODO 3: PATCH /api/movies/:id - update only the fields that were sent
//   - 404 if not found
//   - Bonus: validate with validateMoviePatch -> 400
//   - Update only title / genre / rating if they were sent - never the id
//   - Return 200 with the updated movie

// ---------- DELETE ----------

// TODO 4: DELETE /api/movies/:id
//   - 404 if not found
//   - Remove it with splice(index, 1)
//   - Return 204 with no body: res.status(204).end()

export default router;
