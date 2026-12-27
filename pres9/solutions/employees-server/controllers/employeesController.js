// employees-server/controllers/employeesController.js (from session 8)
import * as Employee from '../models/employeesModel.js';
import { validateEmployee, toEmployeeData } from '../validation.js';

// MySQL error code for a UNIQUE constraint violation
const isDuplicateEmail = (err) => err.code === 'ER_DUP_ENTRY';

// GET /api/employees  (?department=Cyber  ?search=sarah)
export const getAllEmployees = async (req, res) => {
    const { department, search } = req.query;
    res.json(await Employee.findAll({ department, search }));
};

// GET /api/employees/:id
export const getEmployeeById = async (req, res) => {
    const employee = await Employee.findById(Number(req.params.id));
    if (!employee) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
};

// POST /api/employees -> 201
export const createEmployee = async (req, res) => {
    const errors = validateEmployee(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    try {
        const employee = await Employee.create(toEmployeeData(req.body));
        res.status(201).json(employee);
    } catch (err) {
        // The database enforces the unique email - no extra SELECT needed
        if (isDuplicateEmail(err)) {
            return res.status(400).json({ errors: ['email is already in use'] });
        }
        throw err; // anything else -> the error middleware (500)
    }
};

// PUT /api/employees/:id -> 404 before 400
export const updateEmployee = async (req, res) => {
    const id = Number(req.params.id);
    if (!(await Employee.findById(id))) {
        return res.status(404).json({ error: 'Employee not found' });
    }

    const errors = validateEmployee(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    try {
        const employee = await Employee.update(id, toEmployeeData(req.body));
        res.json(employee);
    } catch (err) {
        // Keeping your OWN email is fine - UNIQUE only fails on ANOTHER row
        if (isDuplicateEmail(err)) {
            return res.status(400).json({ errors: ['email is already in use'] });
        }
        throw err;
    }
};

// DELETE /api/employees/:id -> 204
export const deleteEmployee = async (req, res) => {
    const deleted = await Employee.remove(Number(req.params.id));
    if (!deleted) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(204).end();
};
