import ReactionTest from "./components/ReactionTest";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Levels from "./pages/Levels";
import Home from "./pages/Home";
import BackButton from "./components/BackButton";

function App() {
  return (
    <BrowserRouter>
      <main className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<Levels />} />
          <Route path="/levels/easy" element={<ReactionTest clickTimeMs={1500} />} />
          <Route path="/levels/medium" element={<ReactionTest clickTimeMs={1000} />} />
          <Route path="/levels/hard" element={<ReactionTest clickTimeMs={600} />} />
        </Routes>
        <BackButton></BackButton>
      </main>
    </BrowserRouter>
  );
}

export default App;
