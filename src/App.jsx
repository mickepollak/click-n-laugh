import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Levels from "./pages/Levels";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Results from "./pages/Results";

import ReactionTest from "./components/ReactionTest";
import BackButton from "./components/BackButton";
import LogoutButton from "./components/LogoutButton";

function ProtectedRoute({ currentUser, children }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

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
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleLogin(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <main className="app">
        {currentUser && <LogoutButton onLogout={handleLogout} />}

        <Routes>
          <Route path="/" element={<Home currentUser={currentUser} />} />

          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login onLogin={handleLogin} />} />

          <Route
            path="/levels"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <Levels />
              </ProtectedRoute>
            }
          />

          <Route
            path="/levels/easy"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <GameRoute clickTimeMs={1500} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/levels/medium"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <GameRoute clickTimeMs={1000} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/levels/hard"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <GameRoute clickTimeMs={600} />
              </ProtectedRoute>
            }
          />

          <Route path="/results" element={<Results />} />
        </Routes>

        <BackButton />
      </main>
    </BrowserRouter>
  );
}

export default App;
