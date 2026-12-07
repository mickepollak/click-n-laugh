
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import ReactionTest from "./components/ReactionTest";
import Levels from "./pages/Levels";
import Home from "./pages/Home";
import BackButton from "./components/BackButton";
import Results from "./pages/Results";

function GameRoute({ clickTimeMs }) {
  const navigate = useNavigate();

  function handleGameOver(score, misses, bestTime) {
    navigate("/results", {
      state: {
        score,
        misses,
        bestTime
      }
    });
  }

  return (
    <ReactionTest
      clickTimeMs={clickTimeMs}
      onGameOver={handleGameOver}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <main className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<Levels />} />

          <Route
            path="/levels/easy"
            element={<GameRoute clickTimeMs={1500} />}
          />

          <Route
            path="/levels/medium"
            element={<GameRoute clickTimeMs={1000} />}
          />

          <Route
            path="/levels/hard"
            element={<GameRoute clickTimeMs={600} />}
          />

          <Route path="/results" element={<Results />} />
        </Routes>

        <BackButton />
      </main>
    </BrowserRouter>
  );
}

export default App;
