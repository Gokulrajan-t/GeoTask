import { Link } from "react-router-dom";
import "../styles/Landing.css";

function Landing() {
  return (
    <div className="landing">

      <div className="hero">

        <h1>📍 GeoTask</h1>

        <h2>Smart Location Based Reminder App</h2>

        <p>
          Never forget important tasks.
          GeoTask reminds you automatically
          when you reach a selected location.
        </p>

        <div className="buttons">

          <Link to="/login">
            <button className="loginBtn">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="registerBtn">
              Register
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Landing;