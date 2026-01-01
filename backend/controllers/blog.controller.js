const Blog = require("../models/blog.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ===================== Upload Configuration =====================
const baseUploadPath = path.join(__dirname, "../uploads/blogs");
if (!fs.existsSync(baseUploadPath)) fs.mkdirSync(baseUploadPath, { recursive: true });

const generateFolderName = () => new Date().toISOString().replace(/[-:TZ.]/g, "");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = generateFolderName();
    const uploadPath = path.join(baseUploadPath, folder);
    fs.mkdirSync(uploadPath, { recursive: true });
    req.uploadFolder = folder;
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) return cb(new Error("Only JPG, JPEG, PNG, WEBP allowed"));
    cb(null, true);
  },
});

// ===================== CREATE Blog =====================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, author, content, published_date } = req.body;
      if (!title || !author || !content || !published_date) {
        return res.status(400).json({ success: false, message: "All fields are required." });
      }

      const imageFile = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;
      const newBlog = await Blog.create({ title, author, content, published_date, image: imageFile });

      return res.status(201).json({ success: true, message: "Blog created successfully", data: newBlog });
    } catch (error) {
      console.error("Blog Create Error:", error);
      return res.status(500).json({ success: false, message: "Error creating blog", error: error.message });
    }
  },
];

// ===================== GET ALL Blogs =====================
exports.findAll = async (req, res) => {
  try {
    const blogs = await Blog.findAll({ order: [["published_date", "DESC"]] });
    res.json({ success: true, data: blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ===================== GET Single Blog =====================
exports.findOne = async (req, res) => {
  try {
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found." });
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ===================== UPDATE Blog =====================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const blog = await Blog.findByPk(id);
      if (!blog) return res.status(404).json({ success: false, message: "Blog not found." });

      const { title, author, content, published_date } = req.body;
      blog.title = title || blog.title;
      blog.author = author || blog.author;
      blog.content = content || blog.content;
      blog.published_date = published_date || blog.published_date;

      if (req.file) {
        if (blog.image) {
          const oldPath = path.join(baseUploadPath, blog.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        blog.image = `${req.uploadFolder}/${req.file.filename}`;
      }

      await blog.save();
      res.json({ success: true, message: "Blog updated successfully", data: blog });
    } catch (error) {
      console.error("Blog Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ===================== DELETE Blog =====================
exports.delete = async (req, res) => {
  try {
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found." });

    if (blog.image) {
      const filePath = path.join(baseUploadPath, blog.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Blog.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    console.error("Blog Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
