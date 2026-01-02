const express = require('express');
const cors = require('cors');

const app = express();
const port = 5173;

app.use(cors());

// Root route
app.get('/', (req, res) => {
  res.send('Hello from the server! The API is at /api/users');
});

// In-memory data
const users = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' }
];

// REST API route
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Start server
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});