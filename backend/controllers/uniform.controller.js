const Uniform = require("../models/uniform.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ====================================================
// Generate Unique Folder Name
// ====================================================
const generateFolderName = () => {
  return new Date().toISOString().replace(/[-:TZ.]/g, "");
};

// ====================================================
// Ensure uploads directory exists
// ====================================================
const baseUploadPath = path.join(__dirname, "../uploads/uniforms");
if (!fs.existsSync(baseUploadPath)) {
  fs.mkdirSync(baseUploadPath, { recursive: true });
}

// ====================================================
// Multer Storage Configuration
// ====================================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folderName = generateFolderName();
    const uploadPath = path.join(baseUploadPath, folderName);
    fs.mkdirSync(uploadPath, { recursive: true });
    req.uploadFolder = folderName; // save folder to DB
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// ====================================================
// Multer Upload Middleware
// ====================================================
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();

    if (!allowed.includes(ext)) {
      return cb(new Error("Only JPG, JPEG, PNG, WEBP files allowed"));
    }
    cb(null, true);
  },
});

// ====================================================
// CREATE — POST /api/v1/uniforms
// ====================================================
exports.create = [
  upload.single("image"),
  async (req, res) => {
    try {
      const { class_name, days, person, title } = req.body;

      if (!class_name || !days || !person || !title) {
        return res.status(400).json({
          success: false,
          message: "All fields (class_name, days, person, title) are required."
        });
      }

      const imageFile = req.file
        ? `${req.uploadFolder}/${req.file.filename}`
        : null;

      const uniform = await Uniform.create({
        class_name,
        days,
        person,
        title,
        image: imageFile,
      });

      return res.status(201).json({
        success: true,
        message: "Uniform created successfully.",
        data: uniform,
      });
    } catch (error) {
      console.error("❌ Uniform Create Error:", error);
      return res.status(500).json({
        success: false,
        message: "Error saving uniform.",
        error: error.message,
      });
    }
  },
];

// ====================================================
// GET ALL — GET /api/v1/uniforms
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const uniforms = await Uniform.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.json({ success: true, data: uniforms });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================================================
// GET ONE — GET /api/v1/uniforms/:id
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const uniform = await Uniform.findByPk(req.params.id);

    if (!uniform) {
      return res
        .status(404)
        .json({ success: false, message: "Uniform not found." });
    }

    return res.json({ success: true, data: uniform });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================================================
// UPDATE — PATCH /api/v1/uniforms/:id
// ====================================================
exports.update = [
  upload.single("image"),
  async (req, res) => {
    try {
      const id = req.params.id;
      const uniform = await Uniform.findByPk(id);

      if (!uniform) {
        return res
          .status(404)
          .json({ success: false, message: "Uniform not found." });
      }

      const { class_name, days, person, title } = req.body;

      // Old values fallback
      const updatedClassName = class_name || uniform.class_name;
      const updatedDays = days || uniform.days;
      const updatedPerson = person || uniform.person;
      const updatedTitle = title || uniform.title;

      if (!updatedClassName || !updatedDays || !updatedPerson || !updatedTitle) {
        return res.status(400).json({
          success: false,
          message: "All fields are required.",
        });
      }

      // Handle new image
      if (req.file) {
        if (uniform.image) {
          const oldPath = path.join(baseUploadPath, uniform.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }

        uniform.image = `${req.uploadFolder}/${req.file.filename}`;
      }

      // Update fields
      uniform.class_name = updatedClassName;
      uniform.days = updatedDays;
      uniform.person = updatedPerson;
      uniform.title = updatedTitle;

      await uniform.save();

      return res.json({
        success: true,
        message: "Uniform updated successfully.",
        data: uniform,
      });
    } catch (error) {
      console.error("❌ Uniform Update Error:", error);
      return res.status(500).json({
        success: false,
        message: "Error updating uniform.",
        error: error.message,
      });
    }
  },
];

// ====================================================
// DELETE — DELETE /api/v1/uniforms/:id
// ====================================================
exports.delete = async (req, res) => {
  try {
    const uniform = await Uniform.findByPk(req.params.id);

    if (!uniform) {
      return res
        .status(404)
        .json({ success: false, message: "Uniform not found." });
    }

    // Delete image file
    if (uniform.image) {
      const filePath = path.join(baseUploadPath, uniform.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Uniform.destroy({ where: { id: req.params.id } });

    return res.json({
      success: true,
      message: "Uniform deleted successfully.",
    });
  } catch (error) {
    console.error("❌ Uniform Delete Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
