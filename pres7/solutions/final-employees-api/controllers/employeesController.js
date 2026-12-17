// final-employees-api/controllers/employeesController.js (SOLUTION)
// The logic: read the request, validate, work with the data, choose the status code.
// In session 8 the array is replaced by a MySQL "model" - the routes stay the same.
import { employees } from '../data/employees.js';
import { validateEmployee } from '../validation.js';

const findIndexById = (idParam) => employees.findIndex((e) => e.id === Number(idParam));

// Is this email already used by ANOTHER employee? (excludeId - the employee being updated)
const isEmailTaken = (email, excludeId = null) =>
    employees.some((e) => e.email.toLowerCase() === email.toLowerCase() && e.id !== excludeId);

// Keep only the allowed fields and clean them
const toEmployeeData = ({ name, role, department, email }) => ({
    name: name.trim(),
    role: role.trim(),
    department,
    email: email.trim().toLowerCase(),
});

// GET /api/employees   (?department=Cyber  ?search=sarah)
export const getAllEmployees = (req, res) => {
    const { department, search } = req.query;
    let result = employees;

    if (department) {
        result = result.filter((e) => e.department === department);
    }
    if (search) {
        const text = search.toLowerCase();
        result = result.filter((e) => e.name.toLowerCase().includes(text));
    }
    res.json(result);
};

// GET /api/employees/:id
export const getEmployeeById = (req, res) => {
    const employee = employees.find((e) => e.id === Number(req.params.id));
    if (!employee) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
};

// POST /api/employees -> 201
export const createEmployee = (req, res) => {
    const errors = validateEmployee(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    if (isEmailTaken(req.body.email)) {
        return res.status(400).json({ errors: ['email is already in use'] });
    }

    const newEmployee = { id: Date.now(), ...toEmployeeData(req.body) };
    employees.push(newEmployee);
    res.status(201).json(newEmployee);
};

// PUT /api/employees/:id -> replace the whole employee
export const updateEmployee = (req, res) => {
    const index = findIndexById(req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Employee not found' });
    }

    const errors = validateEmployee(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const id = employees[index].id;
    if (isEmailTaken(req.body.email, id)) {
        return res.status(400).json({ errors: ['email is already in use'] });
    }

    employees[index] = { id, ...toEmployeeData(req.body) };
    res.json(employees[index]);
};

// DELETE /api/employees/:id -> 204
export const deleteEmployee = (req, res) => {
    const index = findIndexById(req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Employee not found' });
    }

    employees.splice(index, 1);
    res.status(204).end();
};
