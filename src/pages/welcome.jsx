import { useNavigate } from "react-router-dom";
import Landing from "../components/landing";
import "../styles/welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <Landing>
      <div className="welcome-content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet</p>

        <div className="welcome-buttons">
          <button className="btn" onClick={() => navigate("/register")}>
            Create Account
          </button>

          <button className="bttn" onClick={() => navigate("/login")}>
            Already Registered? Login
          </button>
        </div>
      </div>
    </Landing>
  );
};

export default Welcome;