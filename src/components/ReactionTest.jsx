import { useState, useRef } from "react";
import pickRandom from "../utils/pickRandom";

const CLICK_COLORS = ["green"];
const TRAP_COLORS = ["red"];
const TRAP_CHANCE = 0.3;
const TRAP_TIME_MS = 1000;
const MAX_MISSES = 5;

function loadBestTime() {
  const saved = localStorage.getItem("bestTime");
  return saved === null ? null : Number(saved);
}

function ReactionTest({ minDelayMs = 1000, maxDelayMs = 4000, clickTimeMs = 1000, onGameOver = () => {} }) {
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  const [color, setColor] = useState(null);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [bestTime, setBestTime] = useState(loadBestTime());

  const startTime = useRef(null);
  const timeout = useRef(null);

  function addPoint(message) {
    setScore(score + 1);
    setState("done");
    setResult(message);
  }

  function addMiss(message) {
    const newMisses = misses + 1;
    setMisses(newMisses);
    setResult(message);

    if (newMisses >= MAX_MISSES) {
      setState("gameover");
      onGameOver(score);
    } else {
      setState("done");
    }
  }

  function showTarget() {
    if (Math.random() < TRAP_CHANCE) {
      setColor(pickRandom(TRAP_COLORS));
      setState("trap");
      timeout.current = setTimeout(() => addPoint("You didn't click the trap!"), TRAP_TIME_MS);
    } else {
      setColor(pickRandom(CLICK_COLORS));
      setState("click");
      startTime.current = performance.now();
      timeout.current = setTimeout(() => addMiss("Too slow!"), clickTimeMs);
    }
  }

  function startRound() {
    setState("waiting");
    setResult(null);

    const delay = minDelayMs + Math.random() * (maxDelayMs - minDelayMs);

    timeout.current = setTimeout(showTarget, delay);
  }

  function handleClick() {
    if (state === "idle" || state === "done") {
      startRound();

    } else if (state === "gameover") {
      setScore(0);
      setMisses(0);
      startRound();

    } else if (state === "waiting") {
      clearTimeout(timeout.current);
      addMiss("Too early!");

    } else if (state === "click") {
      clearTimeout(timeout.current);
      const reactionTime = Math.round(
        performance.now() - startTime.current
      );

      if (bestTime === null || reactionTime < bestTime) {
        localStorage.setItem("bestTime", reactionTime);
        setBestTime(reactionTime);
        addPoint(`${reactionTime} ms - New best!`);
      } else {
        addPoint(`${reactionTime} ms!`);
      }

    } else if (state === "trap") {
      clearTimeout(timeout.current);
      addMiss("You clicked the trap!");
    }
  }

  const background = {
    idle: "#444",
    waiting: "#444",
    click: color,
    trap: color,
    done: "#444",
    gameover: "#444"
  };

  return (
    <>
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
        {state === "done" && `${result} Click to retry.`}
        {state === "gameover" && `${result} Game over! Score: ${score}. Click to play again.`}
      </div>

      <p>
        Score: {score} · Misses: {misses}/{MAX_MISSES} · Best: {bestTime === null ? "-" : `${bestTime} ms`}
      </p>
    </>
  );
}

export default ReactionTest;
