import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MapPicker from "../components/MapPicker";
import { createReminder } from "../services/reminderService";

function CreateReminder() {
  
  const navigate = useNavigate();


  // Form Data
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    radius: 300,
  });

  // Selected Map Coordinates
  const [coordinates, setCoordinates] = useState({
    latitude: "",
    longitude: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Save Reminder
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createReminder({
        ...form,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      });

      alert("Reminder Saved Successfully");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      alert("Failed to Save Reminder");
    }
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "30px auto",
        background: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
      }}
    >
      <h2>Create Reminder</h2>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Reminder Title"
          value={form.title}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          rows="4"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        ></textarea>

        {/* Location */}
        <input
          type="text"
          name="location"
          placeholder="Location Name"
          value={form.location}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        {/* Radius */}
        <input
          type="number"
          name="radius"
          placeholder="Radius (meters)"
          value={form.radius}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
          }}
        />

        <h3>Select Reminder Location</h3>

        {/* OpenStreetMap */}
        <MapPicker setCoordinates={setCoordinates} />

        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#f2f2f2",
            borderRadius: "8px",
          }}
        >
          <h4>Selected Coordinates</h4>

          <p>
            <strong>Latitude :</strong>{" "}
            {coordinates.latitude || "Not Selected"}
          </p>

          <p>
            <strong>Longitude :</strong>{" "}
            {coordinates.longitude || "Not Selected"}
          </p>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            background: "#28a745",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "17px",
            cursor: "pointer",
          }}
        >
          Save Reminder
        </button>
      </form>
    </div>
  );
}

export default CreateReminder;