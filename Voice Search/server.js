const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());

// Serve all files inside /public folder
app.use(express.static('public'));

const data = ["Apple", "Banana", "Cat", "Dog", "Elephant"];

app.get('/api/search', (req, res) => {
    const q = req.query.q?.toLowerCase() || "";
    res.json(data.filter(x => x.toLowerCase().includes(q)));
});

app.listen(3000, () => console.log("Server running on port 3000"));
