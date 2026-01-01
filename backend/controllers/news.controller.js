// controllers/news.controller.js
const News = require("../models/news.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Upload setup
const baseUploadPath = path.join(__dirname, "../uploads/news");
if (!fs.existsSync(baseUploadPath)) fs.mkdirSync(baseUploadPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, baseUploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) return cb(new Error("Only image files allowed"));
    cb(null, true);
  },
});

// ===================== CREATE NEWS =====================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, content, publishedDate } = req.body;
      if (!title || !content || !publishedDate) {
        return res.status(400).json({ success: false, message: "All fields required" });
      }
      const imageFile = req.file ? req.file.filename : null;
      const news = await News.create({ title, content, publishedDate, image: imageFile });
      res.status(201).json({ success: true, data: news });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ===================== GET ALL NEWS =====================
exports.findAll = async (req, res) => {
  try {
    const allNews = await News.findAll({ order: [["publishedDate", "DESC"]] });
    res.json({ success: true, data: allNews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ===================== GET ONE NEWS =====================
exports.findOne = async (req, res) => {
  try {
    const news = await News.findByPk(req.params.id);
    if (!news) return res.status(404).json({ success: false, message: "News not found" });
    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ===================== UPDATE NEWS =====================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const news = await News.findByPk(req.params.id);
      if (!news) return res.status(404).json({ success: false, message: "News not found" });

      const { title, content, publishedDate } = req.body;
      news.title = title || news.title;
      news.content = content || news.content;
      news.publishedDate = publishedDate || news.publishedDate;

      if (req.file) {
        // Delete old image
        if (news.image) fs.unlinkSync(path.join(baseUploadPath, news.image));
        news.image = req.file.filename;
      }

      await news.save();
      res.json({ success: true, data: news });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ===================== DELETE NEWS =====================
exports.delete = async (req, res) => {
  try {
    const news = await News.findByPk(req.params.id);
    if (!news) return res.status(404).json({ success: false, message: "News not found" });

    if (news.image) fs.unlinkSync(path.join(baseUploadPath, news.image));
    await News.destroy({ where: { id: req.params.id } });

    res.json({ success: true, message: "News deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
