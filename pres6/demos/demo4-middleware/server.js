// demos/demo4-middleware/server.js
// Middleware = a "production line" of functions. Each one may read the request,
// change it, end it with a response - or pass it on with next().
import express from 'express';

const app = express();
const PORT = 3000;

// 1. A custom logger middleware - runs for EVERY request
const logger = (req, res, next) => {
    const start = Date.now();
    // 'finish' fires after the response was sent
    res.on('finish', () => {
        const ms = Date.now() - start;
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms} ms)`);
    });
    next(); // without next() the request hangs forever!
};
app.use(logger);

// 2. Built-in middleware: parse a JSON body into req.body (needed for POST/PUT)
app.use(express.json());

// 3. A middleware for one route only - a simple API-key check
const requireApiKey = (req, res, next) => {
    if (req.query.key !== 'afeka') {
        return res.status(401).json({ error: 'Missing or wrong API key' });
    }
    next();
};

app.get('/api/public', (req, res) => {
    res.json({ message: 'Anyone can see this' });
});

app.get('/api/secret', requireApiKey, (req, res) => {
    res.json({ message: 'You have the key!' });
});

// 4. 404 fallback - registered LAST: reached only if no route matched
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
    console.log(`Middleware demo on http://localhost:${PORT}`);
    console.log('Try: /api/public   /api/secret   /api/secret?key=afeka   /nope');
});
