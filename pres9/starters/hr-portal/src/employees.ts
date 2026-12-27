// src/employees.ts (from session 5) - static data. Ex 2 and Ex 3 replace it with
// the server - when no file imports it any more, delete this file.
import type { Employee } from './types.ts';

export const INITIAL_EMPLOYEES: Employee[] = [
    { id: 101, name: 'Sarah Connor', role: 'Security Architect', department: 'Cyber', email: 'sarah@afeka.ac.il' },
    { id: 102, name: 'Neo Anderson', role: 'Full Stack Developer', department: 'R&D', email: 'neo@afeka.ac.il' },
    { id: 103, name: 'Ellen Ripley', role: 'Product Manager', department: 'Product', email: 'ellen@afeka.ac.il' },
    { id: 104, name: 'Ada Lovelace', role: 'Backend Developer', department: 'R&D', email: 'ada@afeka.ac.il' },
];
