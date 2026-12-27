// employees-server/demos/no-cors-server.js - DEMO for slides 6-7 (instructor only)
// The SAME server WITHOUT cors. Run: npm run demo-nocors  (stop "npm run dev" first - same port)
// Open the portal: the browser shows the CORS error in the Console,
// while THIS terminal shows "GET /api/employees -> 200" - the server did answer.
import express from 'express';
import { testConnection } from '../db.js';
import employeesRouter from '../routes/employees.js';

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
    res.on('finish', () => console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`));
    next();
});

// NO app.use(cors(...)) here - this is the whole demo
app.use(express.json());
app.use('/api/employees', employeesRouter);

app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

await testConnection();å
app.listen(PORT, () => {
    console.log(`DEMO - Employees API WITHOUT cors on http://localhost:${PORT}/api/employees`);
});
