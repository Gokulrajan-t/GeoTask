import axios from "axios";

const API = "http://localhost:5000/api/reminders";
// OR
// const API = "http://192.168.31.111:5000/api/reminders";

// Get All Reminders
export const getReminders = async () => {
  const response = await axios.get(API);
  return response.data;
};

// Create Reminder
export const createReminder = async (data) => {
  console.log("Sending Reminder:", data);

  const response = await axios.post(API, data);

  return response.data;
};

// Delete Reminder
export const deleteReminder = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};

// Complete Reminder
export const completeReminder = async (id) => {
  const response = await axios.put(`${API}/${id}/complete`);
  return response.data;
};