import { useLocation, useNavigate } from "react-router-dom";
import "./BackButton.css";

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  if (
    location.pathname === "/" ||
    location.pathname === "/results" ||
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
