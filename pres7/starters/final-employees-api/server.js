// final-employees-api/server.js
// Final Exercise - Employees API (STARTER)
// Run: npm run final   ->   http://localhost:3000/api/employees
import express from 'express';
import employeesRouter from './routes/employees.js';

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

app.use(express.json());

app.use('/api/employees', employeesRouter);

// TODO 7: A 404 middleware for unknown routes -> { "error": "Route not found" }

// TODO 8: An error middleware - LAST, FOUR parameters (err, req, res, next):
//   broken JSON -> 400 with err.message; anything else -> 500 "Internal server error"

app.listen(PORT, () => {
    console.log(`Employees API running on http://localhost:${PORT}/api/employees`);
});
