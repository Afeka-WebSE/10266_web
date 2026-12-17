// ex2-movies-crud/routes/movies.js
// Full CRUD for /api/movies (SOLUTION)
import { Router } from 'express';
import { movies } from '../data/movies.js';
import { validateMovie, validateMoviePatch } from '../validation.js';

const router = Router();

// Helper: find a movie index by the :id route parameter (-1 if not found)
const findIndexById = (idParam) => movies.findIndex((m) => m.id === Number(idParam));

// ---------- READ (from session 6) ----------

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

// POST /api/movies -> 201 + the new movie
router.post('/', (req, res) => {
    const errors = validateMovie(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const { title, genre, rating } = req.body;
    // The SERVER creates the id - never the client
    const newMovie = { id: Date.now(), title: title.trim(), genre: genre.trim(), rating };
    movies.push(newMovie); // fine here: an in-memory array on the server, not React State

    res.status(201).json(newMovie);
});

// ---------- UPDATE ----------

// PUT /api/movies/:id -> replace the WHOLE movie
router.put('/:id', (req, res) => {
    const index = findIndexById(req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Movie not found' }); // 404 before 400
    }

    const errors = validateMovie(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const { title, genre, rating } = req.body;
    // The id comes from the URL, never from the body
    movies[index] = { id: movies[index].id, title: title.trim(), genre: genre.trim(), rating };
    res.json(movies[index]);
});

// PATCH /api/movies/:id -> update only the fields that were sent
router.patch('/:id', (req, res) => {
    const index = findIndexById(req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    const errors = validateMoviePatch(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    // Copy only the allowed fields - the id can never be changed
    const { title, genre, rating } = req.body;
    const movie = movies[index];
    if (title !== undefined) movie.title = title.trim();
    if (genre !== undefined) movie.genre = genre.trim();
    if (rating !== undefined) movie.rating = rating;

    res.json(movie);
});

// ---------- DELETE ----------

// DELETE /api/movies/:id -> 204 No Content
router.delete('/:id', (req, res) => {
    const index = findIndexById(req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    movies.splice(index, 1);
    res.status(204).end();
});

export default router;
