// ex2-movies-db/models/moviesModel.js (STARTER)
// The ONLY place that talks to the database. Every function is async.
// Always use placeholders (?) - never build SQL by joining strings.
import { pool } from '../../db.js';

const COLUMNS = 'id, title, genre, rating';

// Example (ready): SELECT with optional filters: { genre, minRating }
export const findAll = async ({ genre, minRating } = {}) => {
    const conditions = [];
    const params = [];

    if (genre) {
        conditions.push('genre = ?');
        params.push(genre);
    }
    if (minRating !== undefined) {
        conditions.push('rating >= ?');
        params.push(minRating);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM movies ${where} ORDER BY id`, params);
    return rows;
};

// Example (ready): one movie, or null
export const findById = async (id) => {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM movies WHERE id = ?`, [id]);
    return rows[0] ?? null;
};

// TODO 1: INSERT a new movie and return the created movie.
//   - 'INSERT INTO movies (title, genre, rating) VALUES (?, ?, ?)'
//   - const [result] = await pool.query(...)
//   - result.insertId is the new id -> return findById(result.insertId)
export const create = async ({ title, genre, rating }) => {
    throw new Error('TODO: moviesModel.create');
};

// TODO 2: UPDATE all the fields. Return null if no row has this id.
//   - 'UPDATE movies SET title = ?, genre = ?, rating = ? WHERE id = ?'
//   - result.affectedRows === 0 -> return null; otherwise return findById(id)
export const update = async (id, { title, genre, rating }) => {
    throw new Error('TODO: moviesModel.update');
};

// TODO 3 (bonus): UPDATE only the fields that were sent (PATCH).
//   Build "title = ?, rating = ?" only from the allowed column names
//   ['title', 'genre', 'rating'] - never from user input directly.
export const updatePartial = async (id, fields) => {
    throw new Error('TODO: moviesModel.updatePartial');
};

// TODO 4: DELETE. Return true if a row was deleted (result.affectedRows > 0).
export const remove = async (id) => {
    throw new Error('TODO: moviesModel.remove');
};
