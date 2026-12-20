// ex2-movies-db/routes/movies.js
// Only "which URL goes where" - exactly the same URLs as session 7
import { Router } from 'express';
import {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie,
    getMovieReviews,
} from '../controllers/moviesController.js';

const router = Router();

router.get('/', getAllMovies);
router.get('/:id', getMovieById);
router.post('/', createMovie);
router.put('/:id', updateMovie);
router.patch('/:id', patchMovie);
router.delete('/:id', deleteMovie);

// Home challenge - a nested resource (one-to-many)
router.get('/:id/reviews', getMovieReviews);

export default router;
