import { useNavigate, useLocation } from "react-router-dom";
import "./BackButton.css";

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide Go Back on Home, Login and Registration
  if (
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  return (
    <button className="cta" onClick={() => navigate(-1)}>
      Go Back
    </button>
  );
}

export default BackButton;
