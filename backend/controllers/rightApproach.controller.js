const RightApproach = require("../models/rightApproach.model");

// ====================================================
// CREATE — POST /api/v1/right-approach
// ====================================================
exports.create = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required.",
      });
    }

    const approach = await RightApproach.create({ title, description });

    return res.status(201).json({
      success: true,
      message: "Right approach created successfully.",
      data: approach,
    });
  } catch (error) {
    console.error("❌ RightApproach Create Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating right approach.",
      error: error.message,
    });
  }
};

// ====================================================
// GET ALL — GET /api/v1/right-approach
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const approaches = await RightApproach.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      message: "Right approaches fetched successfully.",
      data: approaches,
    });
  } catch (error) {
    console.error("❌ RightApproach Fetch Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching right approaches.",
      error: error.message,
    });
  }
};

// ====================================================
// GET ONE — GET /api/v1/right-approach/:id
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const approach = await RightApproach.findByPk(req.params.id);

    if (!approach) {
      return res.status(404).json({
        success: false,
        message: "Right approach not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: approach,
    });
  } catch (error) {
    console.error("❌ RightApproach Fetch One Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching right approach.",
      error: error.message,
    });
  }
};

// ====================================================
// UPDATE — PUT /api/v1/right-approach/:id
// ====================================================
exports.update = async (req, res) => {
  try {
    const { title, description } = req.body;
    const approach = await RightApproach.findByPk(req.params.id);

    if (!approach) {
      return res.status(404).json({
        success: false,
        message: "Right approach not found.",
      });
    }

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required.",
      });
    }

    approach.title = title;
    approach.description = description;
    await approach.save();

    return res.status(200).json({
      success: true,
      message: "Right approach updated successfully.",
      data: approach,
    });
  } catch (error) {
    console.error("❌ RightApproach Update Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating right approach.",
      error: error.message,
    });
  }
};

// ====================================================
// DELETE — DELETE /api/v1/right-approach/:id
// ====================================================
exports.delete = async (req, res) => {
  try {
    const approach = await RightApproach.findByPk(req.params.id);

    if (!approach) {
      return res.status(404).json({
        success: false,
        message: "Right approach not found.",
      });
    }

    await RightApproach.destroy({ where: { id: req.params.id } });

    return res.status(200).json({
      success: true,
      message: "Right approach deleted successfully.",
    });
  } catch (error) {
    console.error("❌ RightApproach Delete Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting right approach.",
      error: error.message,
    });
  }
};
