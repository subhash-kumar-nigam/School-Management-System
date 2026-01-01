const SchoolNotification = require("../models/schoolNotification.model");

// CREATE Notification
exports.create = async (req, res) => {
  try {
    const { heading, title, date } = req.body;
    const notification = await SchoolNotification.create({ heading, title, date });
    res.status(201).json(notification);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};

// GET All Notifications
exports.findAll = async (req, res) => {
  try {
    const notifications = await SchoolNotification.findAll({
      order: [["date", "DESC"]],
    });
    res.json(notifications);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error retrieving notifications" });
  }
};

// GET One Notification
exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const notification = await SchoolNotification.findOne({ where: { id } });

    if (!notification) {
      return res.status(404).send({ message: "Notification not found" });
    }
    res.json(notification);
  } catch (err) {
    res.status(500).send("Error retrieving notification");
  }
};

// UPDATE Notification
exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await SchoolNotification.update(req.body, { where: { id } });
    if (result[0] === 1) {
      res.send({ message: "Notification updated successfully" });
    } else {
      res.status(404).send({ message: `Cannot update Notification with id=${id}. Maybe not found.` });
    }
  } catch (err) {
    res.status(500).send({ message: "Error updating notification with id=" + id });
  }
};

// DELETE Notification
exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await SchoolNotification.destroy({ where: { id } });
    if (result === 1) {
      res.send({ message: "Notification deleted successfully" });
    } else {
      res.status(404).send({ message: `Cannot delete Notification with id=${id}. Maybe not found.` });
    }
  } catch (err) {
    res.status(500).send({ message: "Could not delete Notification with id=" + id });
  }
};
