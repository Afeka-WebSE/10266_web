// final-movies/server.js
// Final Exercise - Movies Catalog API (SOLUTION)
// Run: npm run final   ->   http://localhost:3000/api/movies
import express from 'express';
import moviesRouter from './routes/movies.js';

const app = express();
const PORT = 3000;

// ---------- Global middleware (runs in this order) ----------

// 1. Logger - prints every request with its status code and duration
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`);
    });
    next();
});

// 2. Parse a JSON body into req.body (needed for the POST challenge)
app.use(express.json());

// ---------- Routes ----------

app.get('/', (req, res) => {
    res.json({ message: 'Movies Catalog API', endpoints: ['/api/movies', '/api/movies/:id'] });
});

// Mount the router: every path inside it starts with /api/movies
app.use('/api/movies', moviesRouter);

// ---------- 404 fallback - must be LAST ----------
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
    console.log(`Movies API running on http://localhost:${PORT}/api/movies`);
});
