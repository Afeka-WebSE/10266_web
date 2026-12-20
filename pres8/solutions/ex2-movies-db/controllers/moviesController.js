// ex2-movies-db/controllers/moviesController.js (SOLUTION)
// The logic: read the request, validate, call the model, choose the status code.
// Compared with session 7: the functions are async, and they call the model
// instead of touching an array. The routes and the responses did not change.
import * as Movie from '../models/moviesModel.js';
import * as Review from '../models/reviewsModel.js';
import { validateMovie, validateMoviePatch } from '../validation.js';

// GET /api/movies  (?minRating=8  ?genre=Sci-Fi)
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

// GET /api/movies/:id
export const getMovieById = async (req, res) => {
    const movie = await Movie.findById(Number(req.params.id));
    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
};

// POST /api/movies -> 201
export const createMovie = async (req, res) => {
    const errors = validateMovie(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    const { title, genre, rating } = req.body;
    const movie = await Movie.create({ title: title.trim(), genre: genre.trim(), rating });
    res.status(201).json(movie);
};

// PUT /api/movies/:id -> 404 before 400
export const updateMovie = async (req, res) => {
    const id = Number(req.params.id);
    if (!(await Movie.findById(id))) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    const errors = validateMovie(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const { title, genre, rating } = req.body;
    const movie = await Movie.update(id, { title: title.trim(), genre: genre.trim(), rating });
    res.json(movie);
};

// PATCH /api/movies/:id
export const patchMovie = async (req, res) => {
    const id = Number(req.params.id);
    if (!(await Movie.findById(id))) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    const errors = validateMoviePatch(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const movie = await Movie.updatePartial(id, req.body);
    res.json(movie);
};

// DELETE /api/movies/:id -> 204
export const deleteMovie = async (req, res) => {
    const deleted = await Movie.remove(Number(req.params.id));
    if (!deleted) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(204).end();
};

// Home challenge: GET /api/movies/:id/reviews
//   ?withTitle=true -> the JOIN version (the movie title in every row)
export const getMovieReviews = async (req, res) => {
    const id = Number(req.params.id);
    if (!(await Movie.findById(id))) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    const reviews = req.query.withTitle === 'true'
        ? await Review.findWithMovieTitle(id)
        : await Review.findByMovieId(id);
    res.json(reviews);
};
