const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("OpenClaw is running safely on Railway 🚀");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
