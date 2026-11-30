const express = require("express");
const router = express.Router();
const { adminRoute } = require("../../../Middlewares/auth");
const { uploadFile } = require("../../../Middlewares/upload");
const {
  listBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../../../Controllers/Admin/adminBlogController");

router.get("/delete/:id", adminRoute, deleteBlog);
router.get("/", adminRoute, listBlogs);
router.get("/:id", adminRoute, getBlog);
router.post("/", adminRoute, uploadFile, createBlog);
router.post("/:id", adminRoute, uploadFile, updateBlog);

module.exports = router;
