// final-employees-api/server.js
// Final Exercise - Employees API (SOLUTION)
// Run: npm run final   ->   http://localhost:3000/api/employees
import express from 'express';
import employeesRouter from './routes/employees.js';

const app = express();
const PORT = 3000;

// Logger
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`);
    });
    next();
});

app.use(express.json());

app.use('/api/employees', employeesRouter);

// 404 for unknown routes
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error middleware - LAST, FOUR parameters
app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message });
});

app.listen(PORT, () => {
    console.log(`Employees API running on http://localhost:${PORT}/api/employees`);
});
