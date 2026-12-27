// employees-server/server.js
// Session 9 - the Employees API of session 8, open to the React app (CORS)
// Run: npm run dev   ->   http://localhost:3000/api/employees
import express from 'express';
// TODO (Ex 1-2): import cors from 'cors';   (first: npm install cors)
import { testConnection } from './db.js';
import employeesRouter from './routes/employees.js';

const app = express();
const PORT = 3000;

// The Origin of the React app (Vite dev server). Must match EXACTLY:
// protocol + host + port, without a "/" at the end.
const CLIENT_ORIGIN = 'http://localhost:5173';

// Logger (session 6) - first, so it also shows the OPTIONS preflight requests
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`);
    });
    next();
});

// TODO (Ex 1-2): CORS - register the cors middleware HERE, before the routes,
// so that every response (errors too) gets the Access-Control-Allow-Origin header.
// Allow only the React app:  origin: CLIENT_ORIGIN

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
