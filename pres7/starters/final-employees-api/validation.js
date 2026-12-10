// final-employees-api/validation.js (STARTER)
import { DEPARTMENTS } from './data/employees.js';

// TODO 1: validateEmployee(body) - return an ARRAY of error messages ([] = valid).
//   - body missing / not an object -> ['Body must be a JSON object']
//   - name: a string with at least 2 characters (after trim)
//   - role: a non-empty string
//   - department: one of DEPARTMENTS (hint: DEPARTMENTS.includes(...))
//   - email: a string that contains "@" (bonus: a regular expression)
export const validateEmployee = (body) => {
    return [];
};
