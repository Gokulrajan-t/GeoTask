import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getReminders } from "../services/reminderService";

import "../styles/Profile.css";

function Profile() {
    

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [total,setTotal] = useState(0);

  const [completed,setCompleted] = useState(0);

  const [pending,setPending] = useState(0);

  useEffect(()=>{

    loadProfile();

  },[]);

  const loadProfile = async()=>{

    try{

      const data = await getReminders();

      setTotal(data.length);

      setCompleted(
        data.filter(item=>item.completed).length
      );

      setPending(
        data.filter(item=>!item.completed).length
      );

    }
    catch(err){

      console.log(err);

    }

  };

  const logout = ()=>{

    localStorage.removeItem("user");

    navigate("/login");

  };

  return(

    <div className="profile">

      <div className="profile-card">

        <h1>👤 User Profile</h1>

        <hr/>

        <h3>Name</h3>

        <p>{user?.name}</p>

        <h3>Email</h3>

        <p>{user?.email}</p>

        <h3>User ID</h3>

        <p>{user?._id}</p>

        <hr/>

        <h3>Total Reminders : {total}</h3>

        <h3>Pending : {pending}</h3>

        <h3>Completed : {completed}</h3>

        <button
        onClick={logout}
        className="logout-btn">

        Logout

        </button>

      </div>

    </div>

  );

}

export default Profile;