const Student = require("../models/students.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* ================= Upload Config ================= */
const baseUploadPath = path.join(__dirname, "../uploads/students");

if (!fs.existsSync(baseUploadPath)) {
  fs.mkdirSync(baseUploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, baseUploadPath),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
      return cb(new Error("Only image files allowed"));
    }
    cb(null, true);
  },
});

/* ================= CREATE ================= */
exports.create = [
  upload.single("student_photo"),
  async (req, res) => {
    try {
      const data = req.body;

      if (!data.admission_no || !data.first_name || !data.class) {
        return res.status(400).json({
          success: false,
          message: "Required fields missing",
        });
      }

      if (req.file) data.student_photo = req.file.filename;

      const student = await Student.create(data);

      res.status(201).json({
        success: true,
        message: "Student added successfully",
        data: student,
      });
    } catch (error) {
      console.error("Student Create Error:", error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
];

/* ================= GET ALL ================= */
exports.findAll = async (req, res) => {
  try {
    const students = await Student.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ONE ================= */
exports.findOne = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= UPDATE ================= */
exports.update = [
  upload.single("student_photo"),
  async (req, res) => {
    try {
      const student = await Student.findByPk(req.params.id);

      if (!student) {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      if (req.file) {
        if (student.student_photo) {
          const oldPath = path.join(
            baseUploadPath,
            student.student_photo
          );
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        req.body.student_photo = req.file.filename;
      }

      await student.update(req.body);

      res.json({
        success: true,
        message: "Student updated successfully",
        data: student,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
];

/* ================= DELETE ================= */
exports.delete = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    if (student.student_photo) {
      const filePath = path.join(
        baseUploadPath,
        student.student_photo
      );
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await student.destroy();

    res.json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports.uploadMiddleware = upload;
