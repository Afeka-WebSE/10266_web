// ex2-movies-db/models/reviewsModel.js (SOLUTION - home challenge)
// reviews.movie_id is a FOREIGN KEY to movies.id (one movie -> many reviews)
import { pool } from '../../db.js';

export const findByMovieId = async (movieId) => {
    const [rows] = await pool.query(
        'SELECT id, author, stars, text FROM reviews WHERE movie_id = ? ORDER BY id',
        [movieId]
    );
    return rows;
};

// Bonus: one query with a JOIN - the movie title next to every review
export const findWithMovieTitle = async (movieId) => {
    const [rows] = await pool.query(
        `SELECT m.title, r.author, r.stars, r.text
         FROM movies m
         JOIN reviews r ON r.movie_id = m.id
         WHERE m.id = ?
         ORDER BY r.id`,
        [movieId]
    );
    return rows;
};
