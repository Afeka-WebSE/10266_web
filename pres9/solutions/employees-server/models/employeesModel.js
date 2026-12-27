// employees-server/models/employeesModel.js (from session 8)
import { pool } from '../db.js';

const COLUMNS = 'id, name, role, department, email';

// { department, search } - both optional
export const findAll = async ({ department, search } = {}) => {
    const conditions = [];
    const params = [];

    if (department) {
        conditions.push('department = ?');
        params.push(department);
    }
    if (search) {
        // LIKE with % on both sides = "contains". The column collation is
        // case-insensitive, so "SARAH" finds "Sarah Connor".
        conditions.push('name LIKE ?');
        params.push(`%${search}%`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM employees ${where} ORDER BY id`, params);
    return rows;
};

export const findById = async (id) => {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM employees WHERE id = ?`, [id]);
    return rows[0] ?? null;
};

// A duplicate email makes MySQL throw an error with code 'ER_DUP_ENTRY'
// (the UNIQUE constraint) - the controller turns it into a 400.
export const create = async ({ name, role, department, email }) => {
    const [result] = await pool.query(
        'INSERT INTO employees (name, role, department, email) VALUES (?, ?, ?, ?)',
        [name, role, department, email]
    );
    return findById(result.insertId);
};

export const update = async (id, { name, role, department, email }) => {
    const [result] = await pool.query(
        'UPDATE employees SET name = ?, role = ?, department = ?, email = ? WHERE id = ?',
        [name, role, department, email, id]
    );
    if (result.affectedRows === 0) return null;
    return findById(id);
};

export const remove = async (id) => {
    const [result] = await pool.query('DELETE FROM employees WHERE id = ?', [id]);
    return result.affectedRows > 0;
};
