// ex2-movies-db/server.js
// Exercise 2 - Movies API on MySQL
// Run: npm run ex2   ->   http://localhost:3000/api/movies
import express from 'express';
import { testConnection } from '../db.js';
import moviesRouter from './routes/movies.js';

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

app.use('/api/movies', moviesRouter);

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
    console.log(`Movies API running on http://localhost:${PORT}/api/movies`);
});
