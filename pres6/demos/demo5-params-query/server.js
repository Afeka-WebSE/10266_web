// demos/demo5-params-query/server.js
// Route parameters (req.params) vs query parameters (req.query)
import express from 'express';

const app = express();
const PORT = 3000;

const users = [
    { id: 1, name: 'Dana', role: 'admin' },
    { id: 2, name: 'Yossi', role: 'developer' },
    { id: 3, name: 'Noa', role: 'admin' },
];

// Query parameters: filtering a collection - GET /api/users?role=admin
app.get('/api/users', (req, res) => {
    const { role } = req.query; // undefined when not sent
    const result = role ? users.filter((u) => u.role === role) : users;
    res.json(result);
});

// Route parameter: ONE specific resource - GET /api/users/2
app.get('/api/users/:id', (req, res) => {
    // Like useParams in React: the value is ALWAYS a string
    const id = Number(req.params.id);
    const user = users.find((u) => u.id === id);

    if (!user) {
        return res.status(404).json({ error: `User ${req.params.id} not found` });
    }
    res.json(user);
});

app.listen(PORT, () => {
    console.log(`Params & query demo on http://localhost:${PORT}`);
    console.log('Try: /api/users   /api/users?role=admin   /api/users/2   /api/users/99');
});
