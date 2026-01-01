// controllers/event.controller.js
const Event = require("../models/event.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ====================================================
// Upload Configuration
// ====================================================
const baseUploadPath = path.join(__dirname, "../uploads/events");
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
// CREATE Event
// ====================================================
exports.create = [
  upload.single("picture"),
  async (req, res) => {
    try {
      const { title, heading, description, event_date } = req.body;
      if (!title || !event_date) {
        return res.status(400).json({ success: false, message: "Title and event date are required." });
      }

      const pictureFile = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;

      const newEvent = await Event.create({ title, heading, description, event_date, picture: pictureFile });
      return res.status(201).json({ success: true, message: "Event created successfully", data: newEvent });
    } catch (error) {
      console.error("Event Create Error:", error);
      return res.status(500).json({ success: false, message: "Error creating event", error: error.message });
    }
  },
];

// ====================================================
// GET All Events
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const events = await Event.findAll({ order: [["event_date", "DESC"]] });
    res.json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// GET One Event
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });
    res.json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// UPDATE Event
// ====================================================
exports.update = [
  upload.single("picture"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const event = await Event.findByPk(id);
      if (!event) return res.status(404).json({ success: false, message: "Event not found." });

      const { title, heading, description, event_date } = req.body;
      event.title = title || event.title;
      event.heading = heading || event.heading;
      event.description = description || event.description;
      event.event_date = event_date || event.event_date;

      if (req.file) {
        if (event.picture) {
          const oldPath = path.join(baseUploadPath, event.picture);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        event.picture = `${req.uploadFolder}/${req.file.filename}`;
      }

      await event.save();
      res.json({ success: true, message: "Event updated successfully", data: event });
    } catch (error) {
      console.error("Event Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ====================================================
// DELETE Event
// ====================================================
exports.delete = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    if (event.picture) {
      const filePath = path.join(baseUploadPath, event.picture);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Event.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: "Event deleted successfully" });
  } catch (error) {
    console.error("Event Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
