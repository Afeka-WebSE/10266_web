// ex2-movies-db/models/moviesModel.js (SOLUTION)
// The ONLY place that talks to the database. Every function is async.
// Always use placeholders (?) - never build SQL by joining strings.
import { pool } from '../../db.js';

const COLUMNS = 'id, title, genre, rating';

// SELECT with optional filters: { genre, minRating }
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

// One movie, or null
export const findById = async (id) => {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM movies WHERE id = ?`, [id]);
    return rows[0] ?? null;
};

// INSERT -> the database creates the id (AUTO_INCREMENT)
export const create = async ({ title, genre, rating }) => {
    const [result] = await pool.query(
        'INSERT INTO movies (title, genre, rating) VALUES (?, ?, ?)',
        [title, genre, rating]
    );
    return findById(result.insertId);
};

// UPDATE all the fields -> null if no row has this id
export const update = async (id, { title, genre, rating }) => {
    const [result] = await pool.query(
        'UPDATE movies SET title = ?, genre = ?, rating = ? WHERE id = ?',
        [title, genre, rating, id]
    );
    if (result.affectedRows === 0) return null;
    return findById(id);
};

// UPDATE only the fields that were sent (PATCH)
export const updatePartial = async (id, fields) => {
    const allowed = ['title', 'genre', 'rating'];
    const keys = Object.keys(fields).filter((key) => allowed.includes(key));
    if (keys.length === 0) return findById(id);

    // Column names come from OUR allowed list - the values go through placeholders
    const setClause = keys.map((key) => `${key} = ?`).join(', ');
    const params = [...keys.map((key) => fields[key]), id];

    const [result] = await pool.query(`UPDATE movies SET ${setClause} WHERE id = ?`, params);
    if (result.affectedRows === 0) return null;
    return findById(id);
};

// DELETE -> true if a row was deleted
export const remove = async (id) => {
    const [result] = await pool.query('DELETE FROM movies WHERE id = ?', [id]);
    return result.affectedRows > 0;
};
