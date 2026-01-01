const AcademicCalendar = require("../models/academicCalendar.model");

// ====================================================
// CREATE — POST /api/v1/academic-calendar
// ====================================================
exports.create = async (req, res) => {
  try {
    const { month, title1, title2, title3 } = req.body;

    if (!month) {
      return res.status(400).json({
        success: false,
        message: "Month is required.",
      });
    }

    const newCalendar = await AcademicCalendar.create({ month, title1, title2, title3 });

    return res.status(201).json({
      success: true,
      message: "Academic calendar entry created successfully.",
      data: newCalendar,
    });
  } catch (error) {
    console.error("❌ Academic Calendar Create Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating academic calendar entry.",
      error: error.message,
    });
  }
};

// ====================================================
// GET ALL — GET /api/v1/academic-calendar
// ====================================================
exports.findAll = async (req, res) => {
  try {
    const calendars = await AcademicCalendar.findAll({
      order: [["createdAt", "DESC"]],
    });
    return res.status(200).json({
      success: true,
      message: "Academic calendar entries fetched successfully.",
      data: calendars,
    });
  } catch (error) {
    console.error("❌ Academic Calendar Fetch Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching academic calendar entries.",
      error: error.message,
    });
  }
};

// ====================================================
// GET ONE — GET /api/v1/academic-calendar/:id
// ====================================================
exports.findOne = async (req, res) => {
  try {
    const calendar = await AcademicCalendar.findByPk(req.params.id);
    if (!calendar) {
      return res.status(404).json({
        success: false,
        message: "Academic calendar entry not found.",
      });
    }
    return res.status(200).json({
      success: true,
      data: calendar,
    });
  } catch (error) {
    console.error("❌ Academic Calendar Fetch One Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching academic calendar entry.",
      error: error.message,
    });
  }
};

// ====================================================
// UPDATE — PATCH /api/v1/academic-calendar/:id
// ====================================================
exports.update = async (req, res) => {
  try {
    const { month, title1, title2, title3 } = req.body;
    const calendar = await AcademicCalendar.findByPk(req.params.id);

    if (!calendar) {
      return res.status(404).json({
        success: false,
        message: "Academic calendar entry not found.",
      });
    }

    if (!month) {
      return res.status(400).json({
        success: false,
        message: "Month is required.",
      });
    }

    calendar.month = month;
    calendar.title1 = title1;
    calendar.title2 = title2;
    calendar.title3 = title3;
    await calendar.save();

    return res.status(200).json({
      success: true,
      message: "Academic calendar entry updated successfully.",
      data: calendar,
    });
  } catch (error) {
    console.error("❌ Academic Calendar Update Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating academic calendar entry.",
      error: error.message,
    });
  }
};

// ====================================================
// DELETE — DELETE /api/v1/academic-calendar/:id
// ====================================================
exports.delete = async (req, res) => {
  try {
    const calendar = await AcademicCalendar.findByPk(req.params.id);

    if (!calendar) {
      return res.status(404).json({
        success: false,
        message: "Academic calendar entry not found.",
      });
    }

    await AcademicCalendar.destroy({ where: { id: req.params.id } });

    return res.status(200).json({
      success: true,
      message: "Academic calendar entry deleted successfully.",
    });
  } catch (error) {
    console.error("❌ Academic Calendar Delete Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting academic calendar entry.",
      error: error.message,
    });
  }
};
