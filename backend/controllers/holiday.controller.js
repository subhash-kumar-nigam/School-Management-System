const Holiday = require("../models/holiday.model");

// ===============================================
// CREATE
// ===============================================
exports.create = async (req, res) => {
  try {
    const holiday = await Holiday.create(req.body);
    res.status(201).json(holiday);
  } catch (err) {
    res.status(500).json({ message: "Error creating holiday", error: err });
  }
};

// ===============================================
// GET ALL
// ===============================================
exports.findAll = async (req, res) => {
  try {
    const holidays = await Holiday.findAll();
    res.json(holidays);
  } catch (err) {
    res.status(500).json({ message: "Error fetching holidays", error: err });
  }
};

// ===============================================
// GET ONE
// ===============================================
exports.findOne = async (req, res) => {
  try {
    const holiday = await Holiday.findByPk(req.params.id);
    if (!holiday) return res.status(404).json({ message: "Holiday not found" });

    res.json(holiday);
  } catch (err) {
    res.status(500).json({ message: "Error fetching holiday", error: err });
  }
};

// ===============================================
// UPDATE
// ===============================================
exports.update = async (req, res) => {
  try {
    const holiday = await Holiday.findByPk(req.params.id);
    if (!holiday) return res.status(404).json({ message: "Holiday not found" });

    await holiday.update(req.body);
    res.json(holiday);
  } catch (err) {
    res.status(500).json({ message: "Error updating holiday", error: err });
  }
};

// ===============================================
// DELETE
// ===============================================
exports.delete = async (req, res) => {
  try {
    const holiday = await Holiday.findByPk(req.params.id);
    if (!holiday) return res.status(404).json({ message: "Holiday not found" });

    await holiday.destroy();
    res.json({ message: "Holiday deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting holiday", error: err });
  }
};
