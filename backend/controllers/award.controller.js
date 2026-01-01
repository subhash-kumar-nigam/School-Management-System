const Award = require("../models/award.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ====================================================
// Upload Configuration
// ====================================================
const baseUploadPath = path.join(__dirname, "../uploads/awards");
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

// ====================================================
// CREATE Award
// ====================================================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, description, year } = req.body;
      if (!title || !year) {
        return res.status(400).json({ success: false, message: "Title and year are required." });
      }

      const imageFile = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;

      const newAward = await Award.create({ title, description, year, image: imageFile });
      return res.status(201).json({ success: true, message: "Award created successfully", data: newAward });
    } catch (error) {
      console.error("Award Create Error:", error);
      return res.status(500).json({ success: false, message: "Error creating award", error: error.message });
    }
  },
];

// ====================================================
// GET All Awards
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const awards = await Award.findAll({ order: [["year", "DESC"]] });
    res.json({ success: true, data: awards });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// GET One Award
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const award = await Award.findByPk(req.params.id);
    if (!award) return res.status(404).json({ success: false, message: "Award not found." });
    res.json({ success: true, data: award });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// UPDATE Award
// ====================================================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const award = await Award.findByPk(id);
      if (!award) return res.status(404).json({ success: false, message: "Award not found." });

      const { title, description, year } = req.body;
      award.title = title || award.title;
      award.description = description || award.description;
      award.year = year || award.year;

      if (req.file) {
        if (award.image) {
          const oldPath = path.join(baseUploadPath, award.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        award.image = `${req.uploadFolder}/${req.file.filename}`;
      }

      await award.save();
      res.json({ success: true, message: "Award updated successfully", data: award });
    } catch (error) {
      console.error("Award Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ====================================================
// DELETE Award
// ====================================================
exports.delete = async (req, res) => {
  try {
    const award = await Award.findByPk(req.params.id);
    if (!award) return res.status(404).json({ success: false, message: "Award not found." });

    if (award.image) {
      const filePath = path.join(baseUploadPath, award.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Award.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: "Award deleted successfully" });
  } catch (error) {
    console.error("Award Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
