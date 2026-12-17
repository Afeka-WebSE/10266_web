// ex2-movies-db/controllers/moviesController.js (STARTER)
// The logic: read the request, validate, call the model, choose the status code.
// Compared with session 7: the functions are async, and they call the model
// instead of touching an array. The routes and the responses stay the same.
import * as Movie from '../models/moviesModel.js';
import { validateMovie, validateMoviePatch } from '../validation.js';

// Example (ready): GET /api/movies  (?minRating=8  ?genre=Sci-Fi)
export const getAllMovies = async (req, res) => {
    const { genre, minRating } = req.query;

    let min;
    if (minRating !== undefined) {
        min = Number(minRating);
        if (Number.isNaN(min)) {
            return res.status(400).json({ error: 'minRating must be a number' });
        }
    }

    const movies = await Movie.findAll({ genre, minRating: min });
    res.json(movies);
};

// Example (ready): GET /api/movies/:id
export const getMovieById = async (req, res) => {
    const movie = await Movie.findById(Number(req.params.id));
    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
};

// TODO 5: POST /api/movies
//   validateMovie -> 400 { errors }; otherwise await Movie.create(...) -> 201 with the movie
export const createMovie = async (req, res) => {
    res.status(501).json({ error: 'TODO: createMovie' });
};

// TODO 6: PUT /api/movies/:id
//   404 if await Movie.findById(id) is null (check it FIRST), then validateMovie -> 400,
//   then await Movie.update(id, ...) -> 200 with the movie
export const updateMovie = async (req, res) => {
    res.status(501).json({ error: 'TODO: updateMovie' });
};

// TODO 7 (bonus): PATCH /api/movies/:id
//   404 if not found, validateMoviePatch -> 400, then await Movie.updatePartial(id, req.body)
export const patchMovie = async (req, res) => {
    res.status(501).json({ error: 'TODO: patchMovie' });
};

// TODO 8: DELETE /api/movies/:id
//   const deleted = await Movie.remove(id) -> false: 404; true: 204 with no body
export const deleteMovie = async (req, res) => {
    res.status(501).json({ error: 'TODO: deleteMovie' });
};

