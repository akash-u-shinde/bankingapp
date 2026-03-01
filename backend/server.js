const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: "Banking API Running Securely" });
});

app.get('/api/account', (req, res) => {
    res.json({
        accountNumber: "1234567890",
        balance: 50000,
        currency: "INR"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
