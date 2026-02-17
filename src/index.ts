import express from "express";

const app = express();

// Root route
app.get("/", (req, res) => {
  res.send("Hello from TypeScript + Express!");
});

// Server start
app.listen(8000, () => {
  console.log("Server is running at http://localhost:8000");
});
