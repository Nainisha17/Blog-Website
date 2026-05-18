const express = require("express");
const multer = require("multer");

const router = express.Router();

const Blog = require("../models/Blog");


// Multer Storage
const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {

    cb(
      null,
      Date.now() + "-" + file.originalname
    );
  }
});

const upload = multer({ storage });


// GET ALL BLOGS
router.get("/", async (req, res) => {

  const blogs = await Blog.find();

  res.json(blogs);
});


// CREATE BLOG WITH IMAGE
router.post(
  "/",
  upload.single("image"),
  async (req, res) => {

    const newBlog = new Blog({

      title: req.body.title,

      description: req.body.description,

      category: req.body.category,

      likes: 0,

      image: `http://localhost:5000/uploads/${req.file.filename}`
    });

    await newBlog.save();

    res.json(newBlog);
  }
);


// DELETE BLOG
router.delete("/:id", async (req, res) => {

  await Blog.findByIdAndDelete(req.params.id);

  res.json({
    message: "Blog Deleted"
  });
});

module.exports = router;