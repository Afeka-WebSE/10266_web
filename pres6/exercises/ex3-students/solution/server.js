// ex3-students/server.js
// Exercise 3 - Students API (SOLUTION)
// Run: npm run ex3
import express from 'express';
import { students } from './students.js';

const app = express();
const PORT = 3000;

// GET /api/students            -> all the students
// GET /api/students?major=cs   -> only the students of that major
app.get('/api/students', (req, res) => {
    const { major } = req.query; // undefined when the client did not send it

    const result = major
        ? students.filter((s) => s.major === major)
        : students;

    res.json(result);
});

// GET /api/students/3 -> one student, or 404
app.get('/api/students/:id', (req, res) => {
    // Route parameters are ALWAYS strings - convert before comparing
    const id = Number(req.params.id);
    const student = students.find((s) => s.id === id);

    // Challenge: a clear 404 instead of an empty response
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
});

app.listen(PORT, () => {
    console.log(`Students API running on http://localhost:${PORT}/api/students`);
});
