const FeeManagement = require("../models/feeManagement.model");

// ================= CREATE =================
exports.create = async (req, res) => {
  try {
    const data = req.body;

    // Auto calculate total & net fee
    data.total_fee =
      Number(data.admission_fee || 0) +
      Number(data.tuition_fee || 0) +
      Number(data.transport_fee || 0) +
      Number(data.exam_fee || 0) +
      Number(data.lab_fee || 0) +
      Number(data.sports_fee || 0) +
      Number(data.library_fee || 0);

    data.net_fee = data.total_fee - Number(data.discount || 0);

    const fee = await FeeManagement.create(data);

    res.status(201).json({
      success: true,
      message: "Fee record created successfully",
      data: fee,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================= GET ALL =================
exports.findAll = async (req, res) => {
  try {
    const fees = await FeeManagement.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json({ success: true, data: fees });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================= GET ONE =================
exports.findOne = async (req, res) => {
  try {
    const fee = await FeeManagement.findByPk(req.params.id);
    if (!fee)
      return res.status(404).json({ success: false, message: "Record not found" });

    res.json({ success: true, data: fee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================= UPDATE =================
exports.update = async (req, res) => {
  try {
    const fee = await FeeManagement.findByPk(req.params.id);
    if (!fee)
      return res.status(404).json({ success: false, message: "Record not found" });

    await fee.update(req.body);

    res.json({
      success: true,
      message: "Fee record updated successfully",
      data: fee,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ================= DELETE =================
exports.delete = async (req, res) => {
  try {
    const fee = await FeeManagement.findByPk(req.params.id);
    if (!fee)
      return res.status(404).json({ success: false, message: "Record not found" });

    await fee.destroy();
    res.json({ success: true, message: "Fee record deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
