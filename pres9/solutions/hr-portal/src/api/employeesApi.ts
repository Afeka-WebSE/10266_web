// src/api/employeesApi.ts (SOLUTION) - the API layer: ALL the calls to the server
// The components call these functions and never see a URL, a header or a status code.
import type { Employee, EmployeeFormData } from '../types.ts';

// The server address - in ONE place (session 12: an environment variable)
const API_URL = 'http://localhost:3000/api/employees';

// Ex 1: the server's errors: { error } or { errors: [...] } (sessions 7-8)
const getErrorMessage = async (res: Response): Promise<string> => {
    try {
        const body = await res.json();
        if (Array.isArray(body.errors)) return body.errors.join(', ');
        if (body.error) return body.error;
    } catch {
        // the body is not JSON - fall back to the status code
    }
    return `HTTP ${res.status}`;
};

// Ex 1: GET /api/employees   (+ optional query: department=Cyber&search=sarah)
export const getEmployees = async (query = ''): Promise<Employee[]> => {
    const res = await fetch(query ? `${API_URL}?${query}` : API_URL);
    if (!res.ok) throw new Error(await getErrorMessage(res));
    return res.json();
};

// Ex 2: GET /api/employees/:id  ->  404 becomes an Error: "Employee not found"
export const getEmployeeById = async (id: number): Promise<Employee> => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error(await getErrorMessage(res));
    return res.json();
};

// Ex 3: POST /api/employees  ->  201 + the new employee, with the id from MySQL
export const createEmployee = async (data: EmployeeFormData): Promise<Employee> => {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },  // without it: no req.body
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await getErrorMessage(res));  // 400 -> the errors list
    return res.json();
};

// Ex 3: PUT /api/employees/:id  ->  200 + the updated employee
export const updateEmployee = async (id: number, data: EmployeeFormData): Promise<Employee> => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await getErrorMessage(res));
    return res.json();
};

// Ex 3: DELETE /api/employees/:id  ->  204 No Content
export const deleteEmployee = async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(await getErrorMessage(res));
    // 204 - there is no body, so no res.json() here!
};
