const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const FILE = './data.json';

// GET API
app.get('/api/data', (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

// POST API
app.post('/api/data', (req, res) => {
    const newData = req.body;
    const data = JSON.parse(fs.readFileSync(FILE));

    data.push(newData);

    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.json({ message: "Data saved successfully" });
});

app.listen(3000, () => console.log("Server running on port 3000"));