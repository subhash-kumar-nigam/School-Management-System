const TimeTable = require("../models/timetable.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Upload configuration
const baseUploadPath = path.join(__dirname, "../uploads/timetables");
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

// ==================== CREATE TimeTable ====================
exports.create = [
  upload.single("timetable_image"),
  async (req, res) => {
    try {
      const {
        class_name,
        section,
        total_students,
        class_teacher,
        room_number,
        academic_year,
        total_periods,
        period_duration,
        all_subjects,
        lab_list,
        is_active,
      } = req.body;

      if (!class_name || !section || !total_students || !class_teacher || !academic_year || !total_periods || !period_duration) {
        return res.status(400).json({ success: false, message: "Required fields missing" });
      }

      const timetable_image = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;

      const newTimeTable = await TimeTable.create({
        class_name,
        section,
        total_students,
        class_teacher,
        room_number,
        academic_year,
        total_periods,
        period_duration,
        all_subjects,
        lab_list,
        timetable_image,
        is_active: is_active !== undefined ? is_active : true,
      });

      res.status(201).json({ success: true, message: "TimeTable created successfully", data: newTimeTable });
    } catch (error) {
      console.error("TimeTable Create Error:", error);
      res.status(500).json({ success: false, message: "Error creating TimeTable", error: error.message });
    }
  },
];

// ==================== GET All ====================
exports.findAll = async (req, res) => {
  try {
    const timetables = await TimeTable.findAll({ order: [["createdAt", "DESC"]] });
    res.json({ success: true, data: timetables });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== GET One ====================
exports.findOne = async (req, res) => {
  try {
    const timetable = await TimeTable.findByPk(req.params.id);
    if (!timetable) return res.status(404).json({ success: false, message: "TimeTable not found" });
    res.json({ success: true, data: timetable });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== UPDATE ====================
exports.update = [
  upload.single("timetable_image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const timetable = await TimeTable.findByPk(id);
      if (!timetable) return res.status(404).json({ success: false, message: "TimeTable not found" });

      Object.entries(req.body).forEach(([key, val]) => {
        if (val !== undefined) timetable[key] = val;
      });

      if (req.file) {
        if (timetable.timetable_image) {
          const oldPath = path.join(baseUploadPath, timetable.timetable_image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        timetable.timetable_image = `${req.uploadFolder}/${req.file.filename}`;
      }

      await timetable.save();
      res.json({ success: true, message: "TimeTable updated successfully", data: timetable });
    } catch (error) {
      console.error("TimeTable Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ==================== DELETE ====================
exports.delete = async (req, res) => {
  try {
    const timetable = await TimeTable.findByPk(req.params.id);
    if (!timetable) return res.status(404).json({ success: false, message: "TimeTable not found" });

    if (timetable.timetable_image) {
      const filePath = path.join(baseUploadPath, timetable.timetable_image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await TimeTable.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: "TimeTable deleted successfully" });
  } catch (error) {
    console.error("TimeTable Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
