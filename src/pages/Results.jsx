import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { MAX_MISSES } from "../components/ReactionTest";
import "./Results.css";

function Results() {
  const navigate = useNavigate();
  const location = useLocation();

  if (!location.state) {
    return <Navigate to="/levels" replace />;
  }

  const { score, misses, bestTime } = location.state;

  return (
    <div className="results-container">
      <h1 className="results-title">GAME OVER!</h1>
      <h2>Your Results</h2>

      <div className="results-grid">
        <div className="result-card">
          <p>Final Score</p>
          <h3>{score}</h3>
        </div>

        <div className="result-card">
          <p>Total Misses</p>
          <h3>{misses}/{MAX_MISSES}</h3>
        </div>

        <div className="result-card best-card">
          <p>Best Reaction Time</p>
          <h3>{bestTime === null ? "-" : `${bestTime} ms`}</h3>
        </div>
      </div>

      <h2 className="results-message">Well Played!</h2>

      <button
        className="results-button"
        onClick={() => navigate("/levels")}
      >
        Play Again
      </button>

      <button
        className="home-button"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </div>
  );
}

export default Results;
