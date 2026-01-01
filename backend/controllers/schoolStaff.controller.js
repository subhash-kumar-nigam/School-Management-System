const SchoolStaff = require("../models/schoolStaff.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* ================= Upload Config ================= */
const baseUploadPath = path.join(__dirname, "../uploads/staff");
if (!fs.existsSync(baseUploadPath))
  fs.mkdirSync(baseUploadPath, { recursive: true });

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
    if (!allowed.includes(ext))
      return cb(new Error("Only image files allowed"));
    cb(null, true);
  },
});

/* ================= CREATE ================= */
exports.create = [
  upload.single("staff_photo"),
  async (req, res) => {
    try {
      const data = req.body;

      if (!data.first_name || !data.designation || !data.department) {
        return res
          .status(400)
          .json({ success: false, message: "Required fields missing" });
      }

      if (req.file) data.staff_photo = req.file.filename;

      const staff = await SchoolStaff.create(data);
      res.status(201).json({
        success: true,
        message: "Staff added successfully",
        data: staff,
      });
    } catch (error) {
      console.error("Staff Create Error:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

/* ================= GET ALL ================= */
exports.findAll = async (req, res) => {
  try {
    const staff = await SchoolStaff.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json({ success: true, data: staff });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ================= GET ONE ================= */
exports.findOne = async (req, res) => {
  try {
    const staff = await SchoolStaff.findByPk(req.params.id);
    if (!staff)
      return res
        .status(404)
        .json({ success: false, message: "Staff not found" });

    res.json({ success: true, data: staff });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ================= UPDATE ================= */
exports.update = [
  upload.single("staff_photo"),
  async (req, res) => {
    try {
      const staff = await SchoolStaff.findByPk(req.params.id);
      if (!staff)
        return res
          .status(404)
          .json({ success: false, message: "Staff not found" });

      if (req.file) {
        if (staff.staff_photo) {
          const oldPath = path.join(baseUploadPath, staff.staff_photo);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        req.body.staff_photo = req.file.filename;
      }

      await staff.update(req.body);
      res.json({
        success: true,
        message: "Staff updated successfully",
        data: staff,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
];

/* ================= DELETE ================= */
exports.delete = async (req, res) => {
  try {
    const staff = await SchoolStaff.findByPk(req.params.id);
    if (!staff)
      return res
        .status(404)
        .json({ success: false, message: "Staff not found" });

    if (staff.staff_photo) {
      const filePath = path.join(baseUploadPath, staff.staff_photo);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await staff.destroy();
    res.json({ success: true, message: "Staff deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.uploadMiddleware = upload;
