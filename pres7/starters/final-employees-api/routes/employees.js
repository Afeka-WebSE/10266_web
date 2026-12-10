// final-employees-api/routes/employees.js (STARTER)
// Only "which URL goes where" - the logic lives in the controller
import { Router } from 'express';
import {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee,
} from '../controllers/employeesController.js';

const router = Router();

// Ready - two examples
router.get('/', getAllEmployees);
router.get('/:id', getEmployeeById);

// TODO 6: Connect the three remaining routes to their controller functions:
//   POST   /        -> createEmployee
//   PUT    /:id     -> updateEmployee
//   DELETE /:id     -> deleteEmployee

export default router;
