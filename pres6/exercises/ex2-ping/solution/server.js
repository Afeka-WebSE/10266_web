// ex2-ping/server.js
// Exercise 2 - Ping the server (SOLUTION)
// Run: npm run ex2   ->   open http://localhost:3000/ping
import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello from Express Server! Try /ping');
});

// GET /ping - a "health check" route
app.get('/ping', (req, res) => {
    res.json({
        message: 'pong',
        status: 'Server is running!',
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
