const Exam = require("../models/exam.model");

// CREATE EXAM
exports.create = async (req, res) => {
  try {
    const { name, class: examClass, date, note } = req.body;

    const exam = await Exam.create({
      name,
      class: examClass,
      date,
      note,
    });

    res.status(201).json(exam);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};

// GET ALL EXAMS
exports.findAll = async (req, res) => {
  try {
    const exams = await Exam.findAll({ order: [["createdAt", "DESC"]] });
    res.json(exams);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error retrieving exams" });
  }
};

// GET ONE EXAM
exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const exam = await Exam.findOne({ where: { id } });

    if (!exam) {
      return res.status(404).send({ message: "Exam not found" });
    }

    res.json(exam);
  } catch (err) {
    res.status(500).send("Error retrieving exam");
  }
};

// UPDATE EXAM
exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await Exam.update(req.body, { where: { id } });

    if (result[0] === 1) {
      res.send({ message: "Exam updated successfully" });
    } else {
      res.status(404).send({ message: `Cannot update Exam with id=${id}. Maybe not found.` });
    }
  } catch (err) {
    res.status(500).send({ message: "Error updating Exam with id=" + id });
  }
};

// DELETE EXAM
exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await Exam.destroy({ where: { id } });

    if (result === 1) {
      res.send({ message: "Exam deleted successfully" });
    } else {
      res.status(404).send({ message: `Cannot delete Exam with id=${id}. Maybe not found.` });
    }
  } catch (err) {
    res.status(500).send({ message: "Could not delete Exam with id=" + id });
  }
};
