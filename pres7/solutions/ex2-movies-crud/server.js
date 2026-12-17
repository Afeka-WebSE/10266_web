// ex2-movies-crud/server.js
// Exercise 2 - Movies API with full CRUD (SOLUTION)
// Run: npm run ex2   ->   http://localhost:3000/api/movies
import express from 'express';
import moviesRouter from './routes/movies.js';

const app = express();
const PORT = 3000;

// ---------- Global middleware ----------

// Logger: method, URL, status code and duration
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`);
    });
    next();
});

// Parse a JSON body into req.body. Without it req.body is undefined!
app.use(express.json());

// ---------- Routes ----------
app.use('/api/movies', moviesRouter);

// ---------- 404 for unknown routes ----------
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// ---------- Error middleware - LAST, with FOUR parameters ----------
app.use((err, req, res, next) => {
    // express.json() throws an error with status 400 for broken JSON
    const status = err.status || 500;
    if (status === 500) console.error(err); // full details only in the server log

    res.status(status).json({
        error: status === 500 ? 'Internal server error' : err.message,
    });
});

app.listen(PORT, () => {
    console.log(`Movies API running on http://localhost:${PORT}/api/movies`);
});
