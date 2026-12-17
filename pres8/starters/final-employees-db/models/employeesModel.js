// final-employees-db/models/employeesModel.js (STARTER)
import { pool } from '../../db.js';

const COLUMNS = 'id, name, role, department, email';

// TODO 1: SELECT the employees with optional filters { department, search }.
//   - Build an array of conditions and an array of params (like moviesModel.findAll)
//   - department -> 'department = ?'
//   - search     -> 'name LIKE ?' with the param `%${search}%`  (contains)
//   - ORDER BY id
export const findAll = async ({ department, search } = {}) => {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM employees ORDER BY id`);
    return rows;
};

// Example (ready)
export const findById = async (id) => {
    const [rows] = await pool.query(`SELECT ${COLUMNS} FROM employees WHERE id = ?`, [id]);
    return rows[0] ?? null;
};

// TODO 2: INSERT and return the new employee (result.insertId).
//   A duplicate email makes MySQL throw an error with err.code === 'ER_DUP_ENTRY'.
//   Do NOT catch it here - the controller decides what to answer.
export const create = async ({ name, role, department, email }) => {
    throw new Error('TODO: employeesModel.create');
};

// TODO 3: UPDATE all the fields. Return null if result.affectedRows === 0.
export const update = async (id, { name, role, department, email }) => {
    throw new Error('TODO: employeesModel.update');
};

// TODO 4: DELETE. Return true if a row was deleted.
export const remove = async (id) => {
    throw new Error('TODO: employeesModel.remove');
};
