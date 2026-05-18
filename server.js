const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const blogRoutes = require("./routes/blogRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(
  path.join(__dirname, "uploads")
));

app.use("/api/blogs", blogRoutes);
app.use("/api/auth", authRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});