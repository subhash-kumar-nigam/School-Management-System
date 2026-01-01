const Syllabus = require("../models/syllabus.model");

// ====================================================
// CREATE — POST /api/v1/syllabus
// ====================================================
exports.create = async (req, res) => {
  try {
    const {
      class_name,
      subject1,
      subject2,
      subject3,
      subject4,
      subject5,
      subject6,
    } = req.body;

    if (!class_name) {
      return res
        .status(400)
        .json({ success: false, message: "Class name is required." });
    }

    const syllabus = await Syllabus.create({
      class_name,
      subject1,
      subject2,
      subject3,
      subject4,
      subject5,
      subject6,
    });

    return res.status(201).json({
      success: true,
      message: "Syllabus created successfully.",
      data: syllabus,
    });
  } catch (error) {
    console.error("❌ Syllabus Create Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error saving syllabus.",
      error: error.message,
    });
  }
};

// ====================================================
// GET ALL — GET /api/v1/syllabus
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const syllabus = await Syllabus.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.json({ success: true, data: syllabus });
  } catch (error) {
    console.error("❌ FindAll Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================================================
// GET ONE BY ID — GET /api/v1/syllabus/:id
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const item = await Syllabus.findByPk(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Syllabus not found.",
      });
    }

    return res.json({ success: true, data: item });
  } catch (error) {
    console.error("❌ FindOne Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================================================
// UPDATE — PATCH /api/v1/syllabus/:id
// ====================================================
exports.update = async (req, res) => {
  try {
    const id = req.params.id;

    const item = await Syllabus.findByPk(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Syllabus not found.",
      });
    }

    const {
      class_name,
      subject1,
      subject2,
      subject3,
      subject4,
      subject5,
      subject6,
    } = req.body;

    item.class_name = class_name || item.class_name;
    item.subject1 = subject1 || item.subject1;
    item.subject2 = subject2 || item.subject2;
    item.subject3 = subject3 || item.subject3;
    item.subject4 = subject4 || item.subject4;
    item.subject5 = subject5 || item.subject5;
    item.subject6 = subject6 || item.subject6;

    await item.save();

    return res.json({
      success: true,
      message: "Syllabus updated successfully.",
      data: item,
    });
  } catch (error) {
    console.error("❌ Syllabus Update Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating syllabus.",
      error: error.message,
    });
  }
};

// ====================================================
// DELETE — DELETE /api/v1/syllabus/:id
// ====================================================
exports.delete = async (req, res) => {
  try {
    const item = await Syllabus.findByPk(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Syllabus not found.",
      });
    }

    await Syllabus.destroy({ where: { id: req.params.id } });

    return res.json({
      success: true,
      message: "Syllabus deleted successfully.",
    });
  } catch (error) {
    console.error("❌ Delete Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
