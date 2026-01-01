const FeeStructure = require("../models/feeStructure.model");

// CREATE Fee Structure
exports.create = async (req, res) => {
  try {
    const data = await FeeStructure.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};

// GET All Fee Structures
exports.findAll = async (req, res) => {
  try {
    const fees = await FeeStructure.findAll({
      order: [["id", "ASC"]],
    });
    res.json(fees);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Error retrieving fee structures",
    });
  }
};

// GET One Fee Structure
exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const fee = await FeeStructure.findOne({ where: { id } });

    if (!fee) {
      return res.status(404).send({ message: "Fee structure not found" });
    }
    res.json(fee);
  } catch (err) {
    res.status(500).send("Error retrieving fee structure");
  }
};

// UPDATE Fee Structure
exports.update = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await FeeStructure.update(req.body, { where: { id } });

    if (result[0] === 1) {
      res.send({ message: "Fee structure updated successfully" });
    } else {
      res.status(404).send({
        message: `Cannot update fee structure with id=${id}. Maybe not found.`,
      });
    }
  } catch (err) {
    res.status(500).send({
      message: "Error updating fee structure with id=" + id,
    });
  }
};

// DELETE Fee Structure
exports.delete = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await FeeStructure.destroy({ where: { id } });

    if (result === 1) {
      res.send({ message: "Fee structure deleted successfully" });
    } else {
      res.status(404).send({
        message: `Cannot delete fee structure with id=${id}. Maybe not found.`,
      });
    }
  } catch (err) {
    res.status(500).send({
      message: "Could not delete fee structure with id=" + id,
    });
  }
};
