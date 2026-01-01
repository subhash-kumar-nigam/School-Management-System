const Infrastructure = require("../models/infrastructures.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* ====================================================
   UPLOAD CONFIG
==================================================== */
const baseUploadPath = path.join(__dirname, "../uploads/infrastructures");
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
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
      return cb(new Error("Only JPG, JPEG, PNG, WEBP allowed"));
    }
    cb(null, true);
  },
});

/* ====================================================
   CREATE
==================================================== */
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { title } = req.body;
      if (!title) {
        return res.status(400).json({ success: false, message: "Title is required" });
      }

      const imagePath = req.file
        ? `${req.uploadFolder}/${req.file.filename}`
        : null;

      const infra = await Infrastructure.create({
        title,
        image: imagePath,
      });

      res.status(201).json({ success: true, data: infra });
    } catch (err) {
      console.error("CREATE ERROR:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  },
];

/* ====================================================
   GET ALL
==================================================== */
exports.findAll = async (req, res) => {
  try {
    const list = await Infrastructure.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ====================================================
   GET ONE
==================================================== */
exports.findOne = async (req, res) => {
  try {
    const infra = await Infrastructure.findByPk(req.params.id);
    if (!infra) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.json({ success: true, data: infra });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ====================================================
   UPDATE  ✅ FIXED
==================================================== */
exports.update = [
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "imageUpdate", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const infra = await Infrastructure.findByPk(req.params.id);
      if (!infra) {
        return res.status(404).json({ success: false, message: "Not found" });
      }

      // update title
      if (req.body.title) {
        infra.title = req.body.title;
      }

      // image from either field
      const file =
        req.files?.image?.[0] || req.files?.imageUpdate?.[0];

      if (file) {
        if (infra.image) {
          const oldPath = path.join(baseUploadPath, infra.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        infra.image = `${req.uploadFolder}/${file.filename}`;
      }

      await infra.save();

      res.json({
        success: true,
        message: "Infrastructure updated successfully",
        data: infra,
      });
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  },
];

/* ====================================================
   DELETE
==================================================== */
exports.delete = async (req, res) => {
  try {
    const infra = await Infrastructure.findByPk(req.params.id);
    if (!infra) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    if (infra.image) {
      const imgPath = path.join(baseUploadPath, infra.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await Infrastructure.destroy({ where: { id: req.params.id } });

    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports.uploadMiddleware = upload;
