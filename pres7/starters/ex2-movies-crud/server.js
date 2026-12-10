// ex2-movies-crud/server.js
// Exercise 2 - Movies API with full CRUD (STARTER)
// Run: npm run ex2   ->   http://localhost:3000/api/movies
import express from 'express';
import moviesRouter from './routes/movies.js';

const app = express();
const PORT = 3000;

// ---------- Global middleware (ready) ----------

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

// Parse a JSON body into req.body. Without it req.body is undefined!
app.use(express.json());

// ---------- Routes ----------
app.use('/api/movies', moviesRouter);

// ---------- 404 for unknown routes (ready) ----------
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// TODO 7: Error middleware - registered LAST, with FOUR parameters (err, req, res, next).
//   - status = err.status || 500   (broken JSON from express.json() has status 400)
//   - 500: console.error(err) and return { "error": "Internal server error" }
//   - otherwise: return { "error": err.message } with that status
//   Test it: send a POST with broken JSON (an extra comma) - expect 400, not an HTML page.

app.listen(PORT, () => {
    console.log(`Movies API running on http://localhost:${PORT}/api/movies`);
});
