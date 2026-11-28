// final-movies/server.js
// Final Exercise - Movies Catalog API (STARTER)
// Run: npm run final   ->   http://localhost:3000/api/movies
import express from 'express';
import moviesRouter from './routes/movies.js';

const app = express();
const PORT = 3000;

// ---------- Global middleware ----------

// TODO 4: A logger middleware: print "<METHOD> <URL>" for every request,
//         then call next(). (Without next() the request hangs!)

// Parses a JSON body into req.body - needed for the POST challenge
app.use(express.json());

// ---------- Routes ----------

app.get('/', (req, res) => {
    res.json({ message: 'Movies Catalog API', endpoints: ['/api/movies', '/api/movies/:id'] });
});

// TODO 5: Mount the movies router on '/api/movies' with app.use(...)

// TODO 6: A 404 fallback middleware - registered LAST.
//         Return status 404 with { "error": "Route not found" }

app.listen(PORT, () => {
    console.log(`Movies API running on http://localhost:${PORT}/api/movies`);
});
