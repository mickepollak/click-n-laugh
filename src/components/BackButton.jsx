import { useLocation, useNavigate } from "react-router-dom";
import "./BackButton.css";

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/") {
    return null;
  }

  return (
    <button className="cta" onClick={() => navigate(-1)}>
      Go Back
    </button>
  );
}

export default BackButton;
