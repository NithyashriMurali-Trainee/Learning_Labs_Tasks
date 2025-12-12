const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.static('public'));

app.get('/api/prices', (req, res) => {
    const price = (100 + Math.random() * 10).toFixed(2);
    res.json({ symbol: "AAPL", price, time: Date.now() });
});

app.listen(3000, () => console.log("Server running on port 3000"));