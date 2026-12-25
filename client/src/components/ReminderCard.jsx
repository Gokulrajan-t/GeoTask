import React from "react";


function ReminderCard({
  reminder,
  onDelete,
  onComplete,
}) {
    if (!reminder) {
  return null;
}
  // Open OpenStreetMap
  const openMap = () => {
    if (
      reminder.latitude == null ||
      reminder.longitude == null
    ) {
      alert("Location not available.");
      return;
    }

    const url = `https://www.openstreetmap.org/?mlat=${reminder.latitude}&mlon=${reminder.longitude}#map=17/${reminder.latitude}/${reminder.longitude}`;

    window.open(url, "_blank");
  };

  return (
    <div
      className="reminder-card"
      style={{
        background: "#ffffff",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}
    >
      {/* Title */}
      <h2>
        {reminder.title}{" "}
        {reminder.completed ? "✅" : "🔴"}
      </h2>

      {/* Description */}
      <p>
        <strong>Description :</strong>{" "}
        {reminder.description}
      </p>

      {/* Location */}
      <p>
        <strong>📍 Location :</strong>{" "}
        {reminder.location}
      </p>

      {/* Radius */}
      <p>
        <strong>📏 Radius :</strong>{" "}
        {reminder.radius} meters
      </p>

      {/* Latitude */}
      <p>
        <strong>🌍 Latitude :</strong>{" "}
        {reminder.latitude}
      </p>

      {/* Longitude */}
      <p>
        <strong>🌍 Longitude :</strong>{" "}
        {reminder.longitude}
      </p>

      {/* Status */}
      <p>
        <strong>Status :</strong>{" "}
        {reminder.completed
          ? "Completed ✅"
          : "Pending 🔴"}
      </p>

      {/* Created */}
      <p>
        <strong>Created :</strong>{" "}
        {new Date(
          reminder.createdAt
        ).toLocaleString()}
      </p>

      <div
        style={{
          marginTop: "20px",
        }}
      >
        {/* View Map */}
        <button
          onClick={openMap}
          style={{
            marginRight: "10px",
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          🗺️ View Map
        </button>

        {/* Complete */}
        {!reminder.completed && (
          <button
            onClick={() =>
              onComplete(reminder._id)
            }
            style={{
              marginRight: "10px",
              padding: "10px 15px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            ✓ Complete
          </button>
        )}

        {/* Delete */}
        <button
          onClick={() =>
            onDelete(reminder._id)
          }
          style={{
            padding: "10px 15px",
            background: "red",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ReminderCard;