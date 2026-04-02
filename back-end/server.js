const express = require('express');

const app = express();
const PORT = process.env.PORT || 5000;
const cors = require('cors');

app.use(cors());
app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend!" });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});