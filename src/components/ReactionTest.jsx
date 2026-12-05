import { useState, useRef } from "react";
import pickRandom from "../utils/pickRandom";

const CLICK_COLORS = ["green"];
const TRAP_COLORS = ["red"];
const TRAP_CHANCE = 0.3;
const TRAP_WAIT_MS = 1000;

function changeScore(amount) {
  const score = Number(localStorage.getItem("score"));
  localStorage.setItem("score", score + amount);
}

function saveBestTime(reactionTime) {
  const bestTime = localStorage.getItem("bestTime");
  if (bestTime === null || reactionTime < Number(bestTime)) {
    localStorage.setItem("bestTime", reactionTime);
  }
}

function ReactionTest() {
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  const [color, setColor] = useState(null);

  const startTime = useRef(null);
  const timeout = useRef(null);

  function trapSurvived() {
    changeScore(1);
    setState("done");
    setResult("You didn't click! +1");
  }

  function showTarget() {
    if (Math.random() < TRAP_CHANCE) {
      setColor(pickRandom(TRAP_COLORS));
      setState("trap");
      timeout.current = setTimeout(trapSurvived, TRAP_WAIT_MS);
    } else {
      setColor(pickRandom(CLICK_COLORS));
      startTime.current = performance.now();
      setState("click");
    }
  }

  function handleClick() {
    if (state === "idle" || state === "done") {
      setState("waiting");
      setResult(null);

      const delay = 1000 + Math.random() * 3000;

      timeout.current = setTimeout(showTarget, delay);

    } else if (state === "waiting") {
      clearTimeout(timeout.current);
      setState("done");
      setResult("Too early!");

    } else if (state === "click") {
      const reactionTime = Math.round(
        performance.now() - startTime.current
      );

      saveBestTime(reactionTime);
      setState("done");
      setResult(`${reactionTime} ms`);

    } else if (state === "trap") {
      clearTimeout(timeout.current);
      changeScore(-1);
      setState("done");
      setResult("Trap! -1");
    }
  }

  const background = {
    idle: "#444",
    waiting: "#444",
    click: color,
    trap: color,
    done: "#444"
  };

  return (
    <div className="reaction-tester"
      onClick={handleClick}
      style={{
        background: background[state],
        color: "white",
      }}
    >
      {state === "idle" && "Click to start"}
      {state === "waiting" && "Wait for green..."}
      {state === "click" && "CLICK NOW!"}
      {state === "trap" && "DON'T CLICK!"}
      {state === "done" && (
        result === "Too early!"
          ? "Too early! Click to retry."
          : `${result} - Click to retry`
      )}
    </div>
  );
}

export default ReactionTest;
