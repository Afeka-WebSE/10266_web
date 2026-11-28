// ex3-students/server.js
// Exercise 3 - Students API (STARTER)
// Run: npm run ex3
import express from 'express';
import { students } from './students.js';

const app = express();
const PORT = 3000;

// TODO 1: GET /api/students - return the whole students array as JSON.

// TODO 2: Upgrade the same route to support filtering by a query parameter:
//         GET /api/students?major=cs
//         - Read it from req.query
//         - If major was sent: return only the students of that major
//         - If not: return all the students

// TODO 3: GET /api/students/:id - read the id from req.params,
//         find the matching student and return it.
//         Remember: route parameters are ALWAYS strings.

// TODO 4 (challenge): If no student has that id - return status 404
//         with the object { "error": "Student not found" }

app.listen(PORT, () => {
    console.log(`Students API running on http://localhost:${PORT}/api/students`);
    console.log(`Loaded ${students.length} students`);
});
