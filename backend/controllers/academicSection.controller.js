const AcademicSection = require("../models/academicSection.model");

// ============================
// CREATE
// POST /api/v1/academicsection
// ============================
exports.create = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required.",
      });
    }

    const data = await AcademicSection.create({ title, description });

    res.status(201).json({
      success: true,
      message: "Academic section created successfully.",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================
// GET ALL
// ============================
exports.findAll = async (req, res) => {
  try {
    const data = await AcademicSection.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================
// UPDATE
// PUT /api/v1/academicsection/:id
// ============================
exports.update = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { id } = req.params;

    const record = await AcademicSection.findByPk(id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Academic section not found",
      });
    }

    // Update values
    record.title = title ?? record.title;
    record.description = description ?? record.description;

    await record.save();

    res.json({
      success: true,
      message: "Academic section updated successfully",
      data: record,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ============================
// DELETE
// ============================
exports.delete = async (req, res) => {
  try {
    const record = await AcademicSection.findByPk(req.params.id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    await record.destroy();

    res.json({
      success: true,
      message: "Academic section deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
