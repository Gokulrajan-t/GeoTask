const Reminder = require("../models/Reminder");

/*
------------------------------------
Create Reminder
------------------------------------
*/

const createReminder = async (req, res) => {
  try {
    const reminder = await Reminder.create({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      latitude: req.body.latitude,
      longitude: req.body.longitude,
      radius: req.body.radius,
    });

    res.status(201).json(reminder);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
------------------------------------
Get All Reminders
------------------------------------
*/

const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({
      createdAt: -1,
    });

    res.json(reminders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
------------------------------------
Delete Reminder
------------------------------------
*/

const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(
      req.params.id
    );

    if (!reminder) {
      return res.status(404).json({
        message: "Reminder not found",
      });
    }

    await reminder.deleteOne();

    res.json({
      message: "Reminder deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
------------------------------------
Complete Reminder
------------------------------------
*/

const completeReminder = async (req, res) => {
  try {
    const reminder =
      await Reminder.findByIdAndUpdate(
        req.params.id,
        {
          completed: true,
        },
        {
          new: true,
        }
      );

    if (!reminder) {
      return res.status(404).json({
        message: "Reminder not found",
      });
    }

    res.json(reminder);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createReminder,
  getReminders,
  deleteReminder,
  completeReminder,
};