const db = require("../models/bus.model");

// ===============================
// CREATE BUS
// ===============================
exports.create = async (req, res) => {
  try {
    const { bus_number, driver_name, driver_mobile, route, emergency_number } =
      req.body;

    const bus = await db.create({
      bus_number,
      driver_name,
      driver_mobile,
      route,
      emergency_number,
    });

    res.status(201).json(bus);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};

// ===============================
// GET ALL BUSES
// ===============================
exports.findAll = async (req, res) => {
  try {
    const buses = await db.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(buses);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Error retrieving bus list",
    });
  }
};

// ===============================
// GET ONE BUS
// ===============================
exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const bus = await db.findOne({ where: { id } });

    if (!bus) {
      return res.status(404).send({ message: "Bus not found" });
    }

    res.json(bus);
  } catch (err) {
    res.status(500).send("Error retrieving bus");
  }
};

// ===============================
// UPDATE BUS
// ===============================
exports.update = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.update(req.body, {
      where: { id },
    });

    if (result == 1) {
      res.send({ message: "Bus updated successfully" });
    } else {
      res.status(404).send({
        message: `Cannot update Bus with id=${id}. Maybe Bus not found.`,
      });
    }
  } catch (err) {
    res.status(500).send({
      message: "Error updating Bus with id=" + id,
    });
  }
};

// ===============================
// DELETE BUS
// ===============================
exports.delete = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await db.destroy({
      where: { id },
    });

    if (result == 1) {
      res.send({ message: "Bus deleted successfully" });
    } else {
      res.status(404).send({
        message: `Cannot delete Bus with id=${id}. Maybe not found.`,
      });
    }
  } catch (err) {
    res.status(500).send({
      message: "Could not delete Bus with id=" + id,
    });
  }
};
