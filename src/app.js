const express = require("express");
const app = express();

// Body parser 
app.use(express.json());

// Routes
const userRoutes = require("./routes/user.routes");
const bookRoutes = require("./routes/book.routes");

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ success: true, message: "Book Catalog API running" });
});

module.exports = app;
