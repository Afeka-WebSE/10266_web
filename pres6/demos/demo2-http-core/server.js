// demos/demo2-http-core/server.js
// A server with the built-in http module only - no Express.
// Goal: feel how much manual work Express saves us.
import http from 'node:http';

const PORT = 3002;

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    // Manual routing: compare the method and the URL ourselves
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Hello from a plain Node.js server!');
        return;
    }

    if (req.method === 'GET' && req.url === '/api/time') {
        // Manual JSON: set the header AND stringify by ourselves
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ now: new Date().toISOString() }));
        return;
    }

    // Everything else - a manual 404
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));

    // Imagine 50 routes, URL parameters (/api/users/7), query strings (?role=admin)
    // and parsing a JSON body - all by hand. This is why we use Express.
});

server.listen(PORT, () => {
    console.log(`Plain Node server running on http://localhost:${PORT}`);
});
