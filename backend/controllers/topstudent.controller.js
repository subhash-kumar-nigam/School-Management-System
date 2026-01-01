const TopStudent = require("../models/topstudent.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Base Upload Folder
const baseUploadPath = path.join(__dirname, "../uploads/topstudents");
if (!fs.existsSync(baseUploadPath)) fs.mkdirSync(baseUploadPath, { recursive: true });

// Folder name generator
const generateFolderName = () => new Date().toISOString().replace(/[-:TZ.]/g, "");

// Multer Storage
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
    if (!allowed.includes(path.extname(file.originalname).toLowerCase())) {
      return cb(new Error("Only JPG, JPEG, PNG, WEBP allowed"));
    }
    cb(null, true);
  },
});

// ========================= CREATE =========================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { name, studentClass, section, percentage } = req.body;

      if (!name || !studentClass || !percentage) {
        return res.status(400).json({ success: false, message: "Required fields missing" });
      }

      const imageFile = req.file ? `${req.uploadFolder}/${req.file.filename}` : null;

      const student = await TopStudent.create({
        name,
        studentClass,
        section,
        percentage,
        image: imageFile,
      });

      res.status(201).json({
        success: true,
        message: "Top Student added successfully",
        data: student,
      });
    } catch (error) {
      console.error("Create Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ========================= FIND ALL =========================
exports.findAll = async (req, res) => {
  try {
    const students = await TopStudent.findAll({
      order: [["percentage", "DESC"]],
    });
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ========================= FIND ONE =========================
exports.findOne = async (req, res) => {
  try {
    const student = await TopStudent.findByPk(req.params.id);
    if (!student)
      return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ========================= UPDATE =========================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const student = await TopStudent.findByPk(id);

      if (!student)
        return res.status(404).json({ success: false, message: "Student not found" });

      const { name, studentClass, section, percentage } = req.body;

      student.name = name || student.name;
      student.studentClass = studentClass || student.studentClass;
      student.section = section || student.section;
      student.percentage = percentage || student.percentage;

      if (req.file) {
        if (student.image) {
          const oldPath = path.join(baseUploadPath, student.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        student.image = `${req.uploadFolder}/${req.file.filename}`;
      }

      await student.save();

      res.json({
        success: true,
        message: "Student updated successfully",
        data: student,
      });
    } catch (error) {
      console.error("Update Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

// ========================= DELETE =========================
exports.delete = async (req, res) => {
  try {
    const student = await TopStudent.findByPk(req.params.id);

    if (!student)
      return res.status(404).json({ success: false, message: "Student not found" });

    if (student.image) {
      const filePath = path.join(baseUploadPath, student.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await TopStudent.destroy({ where: { id: req.params.id } });

    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
