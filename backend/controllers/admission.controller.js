const Admission = require("../models/admission.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ====================================================
// Upload Configuration
// ====================================================
const baseUploadPath = path.join(__dirname, "../uploads/admissions");
if (!fs.existsSync(baseUploadPath)) {
  fs.mkdirSync(baseUploadPath, { recursive: true });
}

const generateFolderName = () =>
  new Date().toISOString().replace(/[-:TZ.]/g, "");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = generateFolderName();
    const uploadPath = path.join(baseUploadPath, folder);
    fs.mkdirSync(uploadPath, { recursive: true });
    req.uploadFolder = folder;
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ✅ Allowed ENUM values
const ALLOWED_GENDERS = ["Male", "Female", "Other"];

// ====================================================
// CREATE Admission
// ====================================================
exports.create = [
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "birthCertificate", maxCount: 1 },
    { name: "reportCard", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        name,
        dob,
        gender,
        standard,
        mobile,
        email,
        address,
        fatherName,
        motherName,
        emergencyContact,
        previousSchool,
      } = req.body;

      // Basic validation
      if (!name || !dob || !gender || !standard || !mobile) {
        return res.status(400).json({
          success: false,
          message: "Required fields missing",
        });
      }

      // ✅ ENUM validation
      if (!ALLOWED_GENDERS.includes(gender)) {
        return res.status(400).json({
          success: false,
          message: "Invalid gender value",
        });
      }

      const files = req.files || {};

      const admission = await Admission.create({
        name,
        dob,
        gender,
        standard,
        mobile,
        email,
        address,
        fatherName,
        motherName,
        emergencyContact,
        previousSchool,
        photo: files.photo
          ? `${req.uploadFolder}/${files.photo[0].filename}`
          : null,
        birthCertificate: files.birthCertificate
          ? `${req.uploadFolder}/${files.birthCertificate[0].filename}`
          : null,
        reportCard: files.reportCard
          ? `${req.uploadFolder}/${files.reportCard[0].filename}`
          : null,
      });

      res.status(201).json({
        success: true,
        message: "Admission form submitted successfully",
        data: admission,
      });
    } catch (error) {
      console.error("Admission Create Error:", error);
      res.status(500).json({
        success: false,
        message: "Error submitting admission form",
        error: error.message,
      });
    }
  },
];

// ====================================================
// GET All Admissions
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const admissions = await Admission.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json({ success: true, data: admissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// GET Single Admission
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const admission = await Admission.findByPk(req.params.id);
    if (!admission) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.json({ success: true, data: admission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ====================================================
// DELETE Admission
// ====================================================
exports.delete = async (req, res) => {
  try {
    const admission = await Admission.findByPk(req.params.id);
    if (!admission) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    await admission.destroy();
    res.json({
      success: true,
      message: "Admission deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
