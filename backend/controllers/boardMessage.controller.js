const BoardMessage = require("../models/boardMessage.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ====================================================
// Upload Configuration
// ====================================================
const baseUploadPath = path.join(__dirname, "../uploads/boardMessages");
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
// CREATE BoardMessage
// ====================================================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { name, description } = req.body;
      if (!name || !description) {
        return res.status(400).json({ success: false, message: "Name and description are required." });
      }

      const imageFile = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;

      const newMessage = await BoardMessage.create({ name, description, image: imageFile });
      return res.status(201).json({ success: true, message: "Board message created successfully", data: newMessage });
    } catch (error) {
      console.error("BoardMessage Create Error:", error);
      return res.status(500).json({ success: false, message: "Error creating board message", error: error.message });
    }
  },
];

// ====================================================
// GET All BoardMessages
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const messages = await BoardMessage.findAll({ order: [["createdAt", "DESC"]] });
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// GET One BoardMessage
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const message = await BoardMessage.findByPk(req.params.id);
    if (!message) return res.status(404).json({ success: false, message: "Board message not found." });
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// UPDATE BoardMessage
// ====================================================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const message = await BoardMessage.findByPk(id);
      if (!message) return res.status(404).json({ success: false, message: "Board message not found." });

      const { name, description } = req.body;
      message.name = name || message.name;
      message.description = description || message.description;

      if (req.file) {
        if (message.image) {
          const oldPath = path.join(baseUploadPath, message.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        message.image = `${req.uploadFolder}/${req.file.filename}`;
      }

      await message.save();
      res.json({ success: true, message: "Board message updated successfully", data: message });
    } catch (error) {
      console.error("BoardMessage Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ====================================================
// DELETE BoardMessage
// ====================================================
exports.delete = async (req, res) => {
  try {
    const message = await BoardMessage.findByPk(req.params.id);
    if (!message) return res.status(404).json({ success: false, message: "Board message not found." });

    if (message.image) {
      const filePath = path.join(baseUploadPath, message.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await BoardMessage.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: "Board message deleted successfully" });
  } catch (error) {
    console.error("BoardMessage Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
