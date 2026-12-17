// final-employees-db/controllers/employeesController.js (STARTER)
import * as Employee from '../models/employeesModel.js';
import { validateEmployee, toEmployeeData } from '../validation.js';

// Example (ready): GET /api/employees  (?department=Cyber  ?search=sarah)
export const getAllEmployees = async (req, res) => {
    const { department, search } = req.query;
    res.json(await Employee.findAll({ department, search }));
};

// Example (ready): GET /api/employees/:id
export const getEmployeeById = async (req, res) => {
    const employee = await Employee.findById(Number(req.params.id));
    if (!employee) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
};

// TODO 5: POST /api/employees
//   - validateEmployee -> 400 { errors }
//   - await Employee.create(toEmployeeData(req.body)) -> 201
//   - Wrap the create in try/catch:
//       err.code === 'ER_DUP_ENTRY' -> 400 { "errors": ["email is already in use"] }
//       any other error -> throw err (the error middleware returns 500)
export const createEmployee = async (req, res) => {
    res.status(501).json({ error: 'TODO: createEmployee' });
};

// TODO 6: PUT /api/employees/:id
//   404 first, then 400, then await Employee.update(...) with the same try/catch
export const updateEmployee = async (req, res) => {
    res.status(501).json({ error: 'TODO: updateEmployee' });
};

// TODO 7: DELETE /api/employees/:id -> 204, or 404
export const deleteEmployee = async (req, res) => {
    res.status(501).json({ error: 'TODO: deleteEmployee' });
};
