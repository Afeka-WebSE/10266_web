// src/api/employeesApi.axios.ts (SOLUTION) - Final exercise: the SAME API layer with Axios
// The same functions, the same signatures - only the implementation changes.
//
// How to switch the app to Axios:
//   1. npm install axios
//   2. rename employeesApi.ts -> employeesApi.fetch.ts, and this file -> employeesApi.ts
//   3. in every catch block in the components:  setError(getApiError(err))
//      (with Axios, err.message is "Request failed with status code 400" -
//       the message of OUR server is in err.response.data)
import axios from 'axios';
import type { Employee, EmployeeFormData } from '../types.ts';

// baseURL once - every request writes only the relative path
const api = axios.create({ baseURL: 'http://localhost:3000/api' });

// GET /api/employees (+ optional query) - res.data is already parsed,
// and any status outside 2xx is thrown (no res.ok check)
export const getEmployees = async (query = ''): Promise<Employee[]> => {
    const res = await api.get<Employee[]>(query ? `/employees?${query}` : '/employees');
    return res.data;
};

export const getEmployeeById = async (id: number): Promise<Employee> => {
    const res = await api.get<Employee>(`/employees/${id}`);
    return res.data;
};

// A plain object - Axios turns it into JSON and adds the Content-Type header
export const createEmployee = async (data: EmployeeFormData): Promise<Employee> => {
    const res = await api.post<Employee>('/employees', data);
    return res.data;
};

export const updateEmployee = async (id: number, data: EmployeeFormData): Promise<Employee> => {
    const res = await api.put<Employee>(`/employees/${id}`, data);
    return res.data;
};

// 204 - nothing to return
export const deleteEmployee = async (id: number): Promise<void> => {
    await api.delete(`/employees/${id}`);
};

// The message of OUR server: { error } or { errors: [...] } inside err.response.data
export const getApiError = (err: unknown): string => {
    if (!axios.isAxiosError(err)) return 'Unexpected error';
    const data = err.response?.data;            // undefined when the server is down
    if (Array.isArray(data?.errors)) return data.errors.join(', ');
    return data?.error ?? err.message;          // e.g. "Network Error"
};
