import { useState, useRef, useEffect } from "react";
import pickRandom from "../utils/pickRandom";
import { POINT_QUOTES, EARLY_QUOTES, SLOW_QUOTES } from "../utils/quotes";
import ResultAnimation from "./ResultAnimation";
import "./ReactionTest.css";

const MEMES_API_URL = "https://api.imgflip.com/get_memes";

const CLICK_COLORS = ["green"];
const TRAP_COLORS = ["red"];
const TRAP_CHANCE = 0.3;
const TRAP_TIME_MS = 1000;
export const MAX_MISSES = 3;

function fetchMemeUrls() {
  return fetch(MEMES_API_URL)
    .then((response) => response.json())
    .then((data) => data.data.memes.map((meme) => meme.url));
}

function preloadImage(url) {
  if (url) {
    const image = new Image();
    image.src = url;
  }
}

function loadBestTime() {
  const saved = localStorage.getItem("bestTime");
  return saved === null ? null : Number(saved);
}

function ReactionTest({
  minDelayMs = 1000,
  maxDelayMs = 4000,
  clickTimeMs = 1000,
  onGameOver = () => {}
}) {
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  const [outcome, setOutcome] = useState(null);
  const [quote, setQuote] = useState(null);
  const [color, setColor] = useState(null);
  const [picture, setPicture] = useState(null);
  const [trapPictures, setTrapPictures] = useState([]);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [bestTime, setBestTime] = useState(loadBestTime());

  const startTime = useRef(null);
  const timeout = useRef(null);

  useEffect(() => {
    fetchMemeUrls()
      .then((urls) => setTrapPictures(urls))
      .catch(() => console.log("Could not load memes. Traps will be plain red."));

    return () => clearTimeout(timeout.current);
  }, []);

  function addPoint(message) {
    setScore((previousScore) => previousScore + 1);
    setState("done");
    setResult(message);
    setOutcome("point");
    setQuote(pickRandom(POINT_QUOTES));
  }

  function addMiss(message, quotes) {
    const newMisses = misses + 1;
    setMisses(newMisses);
    setResult(message);
    setOutcome("miss");
    setQuote(pickRandom(quotes));

    if (newMisses >= MAX_MISSES) {
      setState("gameover");
    } else {
      setState("done");
    }
  }

  function showTarget(trapPicture) {
    if (Math.random() < TRAP_CHANCE) {
      setColor(pickRandom(TRAP_COLORS));
      setPicture(trapPicture);
      setState("trap");

      timeout.current = setTimeout(
        () => addPoint("You didn't click the trap!"),
        TRAP_TIME_MS
      );
    } else {
      setColor(pickRandom(CLICK_COLORS));
      setState("click");
      startTime.current = performance.now();

      timeout.current = setTimeout(
        () => addMiss("Too slow!", SLOW_QUOTES),
        clickTimeMs
      );
    }
  }

  function startRound() {
    setState("waiting");
    setResult(null);

    const trapPicture = pickRandom(trapPictures);
    preloadImage(trapPicture);

    const delay =
      minDelayMs + Math.random() * (maxDelayMs - minDelayMs);

    timeout.current = setTimeout(
      () => showTarget(trapPicture),
      delay
    );
  }

  function handleClick() {
    if (state === "idle" || state === "done") {
      startRound();

    } else if (state === "gameover") {
      onGameOver(score, misses, bestTime);

    } else if (state === "waiting") {
      clearTimeout(timeout.current);
      addMiss("Too early!", EARLY_QUOTES);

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
      addMiss("You clicked the trap!", EARLY_QUOTES);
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
      <div
        className="reaction-tester"
        onClick={handleClick}
        style={{
          background: background[state],
          color: "white"
        }}
      >
        {state === "idle" && "Click to start"}
        {state === "waiting" && "Wait for green..."}
        {state === "click" && "CLICK NOW!"}

        {state === "trap" && picture && (
          <img
            className="trap-picture"
            src={picture}
            alt="Don't click!"
            draggable={false}
          />
        )}

        {state === "trap" && !picture && "DON'T CLICK!"}

        {state === "done" && (
          <ResultAnimation
            outcome={outcome}
            message={result}
            quote={quote}
            hint="Click to continue"
          />
        )}

        {state === "gameover" && (
          <ResultAnimation
            outcome="miss"
            message={`${result} Game over!`}
            quote={quote}
            hint={`Score: ${score}. Click to see results.`}
          />
        )}
      </div>

      <p>
        Score: {score} · Misses: {misses}/{MAX_MISSES} · Best:{" "}
        {bestTime === null ? "-" : `${bestTime} ms`}
      </p>
    </>
  );
}

export default ReactionTest;
