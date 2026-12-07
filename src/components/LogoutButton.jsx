import { useLocation } from "react-router-dom";
import "./LogoutButton.css";

function LogoutButton({ onLogout }) {
  const location = useLocation();

  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  return (
    <button className="cta logout-button" onClick={onLogout}>
      Logout
    </button>
  );
}

export default LogoutButton;
