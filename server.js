const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, Express is Working!");
});

app.get("/about", (req, res) => {
    res.send("This page is for backend development.");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});