// final-employees-db/server.js
// Final Exercise - Employees API on MySQL
// Run: npm run final   ->   http://localhost:3000/api/employees
import express from 'express';
import { testConnection } from '../db.js';
import employeesRouter from './routes/employees.js';

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`);
    });
    next();
});

app.use(express.json());

app.use('/api/employees', employeesRouter);

app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error middleware - LAST. In Express 5 a rejected promise in an async
// controller (for example: MySQL is down) arrives here automatically.
app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message });
});

// Check the database first, then start listening
await testConnection();
app.listen(PORT, () => {
    console.log(`Employees API running on http://localhost:${PORT}/api/employees`);
});
