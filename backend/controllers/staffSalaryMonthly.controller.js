const StaffSalaryMonthly = require("../models/staffSalaryMonthly.model");

/* ================= CREATE ================= */
exports.create = async (req, res) => {
  try {
    const data = req.body;

    if (!data.staff_id || !data.staff_name || !data.month || !data.year) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    const salary = await StaffSalaryMonthly.create(data);

    res.status(201).json({
      success: true,
      message: "Salary record added successfully",
      data: salary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL ================= */
exports.findAll = async (req, res) => {
  try {
    const data = await StaffSalaryMonthly.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({ success: true, data });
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
    const data = await StaffSalaryMonthly.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Salary record not found",
      });
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= UPDATE ================= */
exports.update = async (req, res) => {
  try {
    const data = await StaffSalaryMonthly.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Salary record not found",
      });
    }

    await data.update(req.body);

    res.json({
      success: true,
      message: "Salary record updated successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DELETE ================= */
exports.delete = async (req, res) => {
  try {
    const data = await StaffSalaryMonthly.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Salary record not found",
      });
    }

    await data.destroy();

    res.json({
      success: true,
      message: "Salary record deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
