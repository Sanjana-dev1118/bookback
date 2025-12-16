const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

console.log("JWT SECRET:", process.env.JWT_SECRET);


// ✅ CORRECT ROUTE IMPORTS (MATCH YOUR FILE NAMES)
const auth= require("./routes/auth");
const user= require("./routes/users");
const books = require("./routes/books");
const rentals= require("./routes/rentals");
const admin= require("./routes/admin");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", auth);
app.use("/api/users", user);
app.use("/api/books", books);
app.use("/api/rentals", rentals);

app.use("/api/admin", admin);

// Health check
app.get("/", (req, res) => {
  res.send("Backend Connected");
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
