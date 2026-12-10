// final-employees-api/controllers/employeesController.js (STARTER)
// The logic: read the request, validate, work with the data, choose the status code.
import { employees } from '../data/employees.js';
import { validateEmployee } from '../validation.js';

// GET /api/employees
// TODO 2: Support two optional query parameters (like session 6):
//   ?department=Cyber   -> only that department
//   ?search=sarah       -> name contains the text (case-insensitive)
export const getAllEmployees = (req, res) => {
    res.json(employees);
};

// GET /api/employees/:id  (ready - an example)
export const getEmployeeById = (req, res) => {
    const employee = employees.find((e) => e.id === Number(req.params.id));
    if (!employee) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
};

// POST /api/employees
// TODO 3:
//   - validateEmployee(req.body) -> 400 with { errors }
//   - The email must be unique -> 400 { "errors": ["email is already in use"] }
//     (hint: employees.some(...))
//   - Create { id: Date.now(), name, role, department, email }, push it
//   - Return 201 with the new employee
export const createEmployee = (req, res) => {
    res.status(501).json({ error: 'TODO: createEmployee' });
};

// PUT /api/employees/:id
// TODO 4:
//   - 404 if the employee does not exist (check it FIRST)
//   - validateEmployee -> 400
//   - The email must be unique among the OTHER employees
//     (an employee may keep his own email)
//   - Replace the employee - keep the id from the URL - and return 200
export const updateEmployee = (req, res) => {
    res.status(501).json({ error: 'TODO: updateEmployee' });
};

// DELETE /api/employees/:id
// TODO 5: 404 if not found; otherwise splice it and return 204 with no body
export const deleteEmployee = (req, res) => {
    res.status(501).json({ error: 'TODO: deleteEmployee' });
};
