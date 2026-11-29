// demos/demo3-express-basic/server.js
// The same server - with Express
import express from 'express';

const app = express();
const PORT = 3000;

// A basic GET route: method + path + handler(req, res)
app.get('/', (req, res) => {
    res.send('Hello from Express Server!');
});

// res.json sets the Content-Type header and stringifies for us
app.get('/api/time', (req, res) => {
    res.json({ now: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
});
