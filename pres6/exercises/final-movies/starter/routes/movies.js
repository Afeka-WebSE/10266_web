// final-movies/routes/movies.js
// All the /api/movies routes in one Router (STARTER)
import { Router } from 'express';
import { movies } from '../data/movies.js';

const router = Router();

// The paths here are RELATIVE to where the router is mounted in server.js:
// '/'    means /api/movies
// '/:id' means /api/movies/:id

// TODO 1: router.get('/', ...) - return all the movies as JSON.

// TODO 2: Smart filtering - /api/movies?minRating=8
//         Return only movies with rating >= minRating.
//         Query values are ALWAYS strings - convert with Number(...).
//         Bonus: support ?genre=Sci-Fi as well (case-insensitive).

// TODO 3: router.get('/:id', ...) - return one movie.
//         If the id does not exist - status 404 with
//         { "error": "Movie not found in catalog" }

// Challenge (self-study) - POST /api/movies:
//   - Read { title, genre, rating } from req.body
//     (works only after app.use(express.json()) in server.js)
//   - Validate the fields; on bad input return status 400
//   - Create the movie with id: Date.now(), add it to the array
//   - Return status 201 with the new movie
//   - Test it with requests.http, then GET /api/movies again


export default router;
