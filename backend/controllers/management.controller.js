// controllers/management.controller.js
const Management = require("../models/Management.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ====================================================
// Upload Configuration
// ====================================================
const baseUploadPath = path.join(__dirname, "../uploads/managements");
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
    if (!allowed.includes(ext)) return cb(new Error("Only JPG, JPEG, PNG, avif ,  WEBP allowed"));
    cb(null, true);
  },
});

// ====================================================
// Helper: sanitize and trim body keys
// ====================================================
const sanitizeBody = (body) => ({
  name: body.name?.trim() || body["name "]?.trim(),
  title: body.title?.trim() || body["title "]?.trim(),
  description: body.description?.trim() || body["description "]?.trim(),
});

// ====================================================
// CREATE Management Member
// ====================================================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { name, title, description } = sanitizeBody(req.body);

      if (!name || !title) {
        return res.status(400).json({ success: false, message: "Name and title are required." });
      }

      const imageFile = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;

      const newMember = await Management.create({ name, title, description, image: imageFile });
      return res.status(201).json({
        success: true,
        message: "Management member created successfully",
        data: newMember,
      });
    } catch (error) {
      console.error("Management Create Error:", error);
      return res.status(500).json({ success: false, message: "Error creating member", error: error.message });
    }
  },
];

// ====================================================
// GET All Members
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const team = await Management.findAll({ order: [["createdAt", "DESC"]] });
    res.json({ success: true, data: team });
  } catch (error) {
    console.error("Management FindAll Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// GET One Member
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const member = await Management.findByPk(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: "Member not found." });
    res.json({ success: true, data: member });
  } catch (error) {
    console.error("Management FindOne Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// UPDATE Member
// ====================================================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const member = await Management.findByPk(id);
      if (!member) return res.status(404).json({ success: false, message: "Member not found." });

      const { name, title, description } = sanitizeBody(req.body);
      member.name = name || member.name;
      member.title = title || member.title;
      member.description = description || member.description;

      if (req.file) {
        // Delete old image if exists
        if (member.image) {
          const oldPath = path.join(baseUploadPath, member.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        member.image = `${req.uploadFolder}/${req.file.filename}`;
      }

      await member.save();
      res.json({ success: true, message: "Member updated successfully", data: member });
    } catch (error) {
      console.error("Management Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ====================================================
// DELETE Member
// ====================================================
exports.delete = async (req, res) => {
  try {
    const member = await Management.findByPk(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: "Member not found." });

    // Delete image if exists
    if (member.image) {
      const filePath = path.join(baseUploadPath, member.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Management.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: "Member deleted successfully" });
  } catch (error) {
    console.error("Management Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Export multer middleware in case needed
module.exports.uploadMiddleware = upload;
