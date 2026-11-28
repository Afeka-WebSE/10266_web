// ex2-ping/server.js
// Exercise 2 - Ping the server (STARTER)
// Run: npm run ex2   ->   open http://localhost:3000/ping
import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello from Express Server! Try /ping');
});

// TODO 1: Create a GET route for the path '/ping'.
// TODO 2: Return this JSON object with res.json(...):
//         { "message": "pong", "status": "Server is running!" }
// TODO 3: Open http://localhost:3000/ping in the browser and check the
//         Network tab in DevTools: Method, Status Code and the response.

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
