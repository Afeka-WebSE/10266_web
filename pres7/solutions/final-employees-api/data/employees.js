// final-employees-api/data/employees.js
// The same data model as the HR Portal from session 5.
// Resets every time the server restarts - until MySQL in session 8.
export const DEPARTMENTS = ['R&D', 'Cyber', 'Product'];

export const employees = [
    { id: 101, name: 'Sarah Connor', role: 'Security Architect', department: 'Cyber', email: 'sarah@afeka.ac.il' },
    { id: 102, name: 'Neo Anderson', role: 'Full Stack Developer', department: 'R&D', email: 'neo@afeka.ac.il' },
    { id: 103, name: 'Ellen Ripley', role: 'Product Manager', department: 'Product', email: 'ellen@afeka.ac.il' },
    { id: 104, name: 'Ada Lovelace', role: 'Backend Developer', department: 'R&D', email: 'ada@afeka.ac.il' },
];
