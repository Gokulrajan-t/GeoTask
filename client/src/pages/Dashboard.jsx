import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ReminderCard from "../components/ReminderCard";
import SearchBar from "../components/SearchBar";

import {
  getReminders,
  deleteReminder,
  completeReminder,
} from "../services/reminderService";

import { calculateDistance } from "../utils/locationUtils";
import { showNotification } from "../utils/notificationUtils";

import "../styles/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [reminders, setReminders] = useState([]);
  const [search, setSearch] = useState("");

  // NEW
  const [loading, setLoading] = useState(true);

  const [currentLocation, setCurrentLocation] = useState({
    latitude: null,
    longitude: null,
  });

  useEffect(() => {
    document.title = "GeoTask Dashboard";
    loadReminders();
  }, []);

  const loadReminders = async () => {
    try {
      setLoading(true);

      const data = await getReminders();

      if (Array.isArray(data)) {
        setReminders(data);
      } else {
        setReminders([]);
      }
    } catch (err) {
      console.log(err);
      setReminders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setCurrentLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (err) => console.log(err),
      {
        enableHighAccuracy: true,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  useEffect(() => {
    if (!("Notification" in window)) return;

    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (
      currentLocation.latitude === null ||
      reminders.length === 0
    ) {
      return;
    }

    reminders.forEach((item) => {
      if (
        item.latitude == null ||
        item.longitude == null
      ) {
        return;
      }

      const distance = calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        item.latitude,
        item.longitude
      );

      if (
        distance <= item.radius &&
        !item.completed
      ) {
        showNotification(
          "📍 GeoTask Reminder",
          `${item.title}\nYou reached ${item.location}`
        );
      }
    });
  }, [currentLocation, reminders]);

  const handleDelete = async (id) => {
    try {
      await deleteReminder(id);
      loadReminders();
    } catch (err) {
      console.log(err);
    }
  };

  const handleComplete = async (id) => {
    try {
      await completeReminder(id);
      loadReminders();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredReminders = reminders.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.title.toLowerCase().includes(keyword) ||
      item.location.toLowerCase().includes(keyword)
    );
  });

  // Loading Screen
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "28px",
          fontWeight: "bold",
        }}
      >
        Loading Reminders...
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <h1>
            Welcome {user?.name} 👋
          </h1>

          <p>
            Latitude :{" "}
            {currentLocation.latitude ?? "--"}
          </p>

          <p>
            Longitude :{" "}
            {currentLocation.longitude ?? "--"}
          </p>

          <br />

          <Link to="/create">
            <button className="addBtn">
              ➕ Add Reminder
            </button>
          </Link>

          <br />
          <br />

          <h2>My Reminders</h2>

          <SearchBar
            value={search}
            onChange={setSearch}
          />

          {filteredReminders.length === 0 ? (
            <h3
              style={{
                textAlign: "center",
                marginTop: "40px",
              }}
            >
              📭 No reminders available.
              <br />
              Create your first reminder.
            </h3>
          ) : (
            filteredReminders.map((item) => (
              <ReminderCard
                key={item._id}
                reminder={item}
                onDelete={handleDelete}
                onComplete={handleComplete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;