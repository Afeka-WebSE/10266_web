// final-movies/routes/movies.js
// All the /api/movies routes in one Router (SOLUTION)
import { Router } from 'express';
import { movies } from '../data/movies.js';

const router = Router();

// The paths here are RELATIVE to where the router is mounted:
// '/'    means /api/movies
// '/:id' means /api/movies/:id

// GET /api/movies
// GET /api/movies?minRating=8
// GET /api/movies?genre=Sci-Fi&minRating=8.7
router.get('/', (req, res) => {
    const { genre, minRating } = req.query;

    let result = movies;

    if (minRating !== undefined) {
        const min = Number(minRating); // query values are ALWAYS strings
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

// GET /api/movies/5
router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const movie = movies.find((m) => m.id === id);

    if (!movie) {
        return res.status(404).json({ error: 'Movie not found in catalog' });
    }
    res.json(movie);
});

// Challenge (self-study): POST /api/movies - add a new movie.
// Needs app.use(express.json()) in server.js so that req.body is filled.
router.post('/', (req, res) => {
    const { title, genre, rating } = req.body ?? {};

    // Never trust the client - validate on the server
    if (!title || !genre || typeof rating !== 'number') {
        return res.status(400).json({
            error: 'Required fields: title (string), genre (string), rating (number)',
        });
    }

    const newMovie = { id: Date.now(), title, genre, rating };
    movies.push(newMovie); // an in-memory array - it resets when the server restarts

    // 201 Created + the new resource
    res.status(201).json(newMovie);
});

export default router;
