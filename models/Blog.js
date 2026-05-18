const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String,
  category: String,
  likes: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Blog", BlogSchema);