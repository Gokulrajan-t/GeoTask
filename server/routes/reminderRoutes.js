const express = require("express");

const router = express.Router();

const {
  createReminder,
  getReminders,
  deleteReminder,
  completeReminder,
} = require("../controllers/reminderController");

// Create Reminder
router.post("/", createReminder);

// Get All Reminders
router.get("/", getReminders);

// Delete Reminder
router.delete("/:id", deleteReminder);

// Complete Reminder
router.put("/:id/complete", completeReminder);

module.exports = router;