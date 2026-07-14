const express = require("express");
const cors = require("cors");
const path = require("path");

const usersRoutes = require("./routes/users");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// API routes
app.use("/users", usersRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});



