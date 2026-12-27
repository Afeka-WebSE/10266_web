// src/api/employeesApi.ts (STARTER) - the API layer: ALL the calls to the server
// The components call these functions and never see a URL, a header or a status code.
// The slides: "שכבת ה-API" 1/3, 2/3, 3/3.
import type { Employee, EmployeeFormData } from '../types.ts';

// The server address - in ONE place
const API_URL = 'http://localhost:3000/api/employees';

// TODO (Ex 1-3): our server sends errors as { error: '...' } or { errors: [...] }.
//   Read the body with res.json() inside try / catch:
//   - body.errors is an array -> return the messages joined with ', '
//   - body.error exists       -> return it
//   - the body is not JSON    -> fall back to the status code (the line below)
const getErrorMessage = async (res: Response): Promise<string> => {
    return `HTTP ${res.status}`;
};

// TODO (Ex 1-3): GET /api/employees  (+ an optional query: department=Cyber&search=sarah)
//   fetch -> if (!res.ok) throw new Error(await getErrorMessage(res)) -> return res.json()
export const getEmployees = async (query = ''): Promise<Employee[]> => {
    throw new Error(`getEmployees("${query}") is not implemented yet (Ex 1)`);
};

// TODO (Ex 2-3): GET /api/employees/:id  - a 404 must become an Error with the server's message
export const getEmployeeById = async (id: number): Promise<Employee> => {
    throw new Error(`getEmployeeById(${id}) is not implemented yet (Ex 2)`);
};

// TODO (Ex 3-1): POST /api/employees  ->  201 + the new employee
//   fetch(API_URL, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
export const createEmployee = async (data: EmployeeFormData): Promise<Employee> => {
    throw new Error(`createEmployee(${data.name}) is not implemented yet (Ex 3)`);
};

// TODO (Ex 3-4): PUT /api/employees/:id  ->  200 + the updated employee (like createEmployee)
export const updateEmployee = async (id: number, data: EmployeeFormData): Promise<Employee> => {
    throw new Error(`updateEmployee(${id}, ${data.name}) is not implemented yet (Ex 3)`);
};

// TODO (Ex 3-5): DELETE /api/employees/:id  ->  204 No Content (careful: there is no body!)
export const deleteEmployee = async (id: number): Promise<void> => {
    throw new Error(`deleteEmployee(${id}) is not implemented yet (Ex 3)`);
};
