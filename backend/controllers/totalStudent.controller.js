const TotalStudent = require("../models/totalStudent.model");

// CREATE — POST /api/v1/students
exports.create = async (req, res) => {
  try {
    const { name, roll_number, class_name, is_active } = req.body;
    if (!name || !roll_number || !class_name) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const newStudent = await TotalStudent.create({ name, roll_number, class_name, is_active });
    return res.status(201).json({ success: true, data: newStudent });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET ALL — GET /api/v1/students
exports.findAll = async (req, res) => {
  try {
    const students = await TotalStudent.findAll({ order: [["createdAt", "DESC"]] });
    return res.json({ success: true, data: students });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET ONE — GET /api/v1/students/:id
exports.findOne = async (req, res) => {
  try {
    const student = await TotalStudent.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    return res.json({ success: true, data: student });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE — PUT /api/v1/students/:id
exports.update = async (req, res) => {
  try {
    const student = await TotalStudent.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });

    const { name, roll_number, class_name, is_active } = req.body;
    Object.assign(student, { name, roll_number, class_name, is_active });
    await student.save();

    return res.json({ success: true, data: student });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE — DELETE /api/v1/students/:id
exports.delete = async (req, res) => {
  try {
    const student = await TotalStudent.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });

    await TotalStudent.destroy({ where: { id: req.params.id } });
    return res.json({ success: true, message: "Student deleted successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
