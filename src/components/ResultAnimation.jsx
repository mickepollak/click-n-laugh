import CoolEmoji from "./CoolEmoji";
import LaughingEmoji from "./LaughingEmoji";
import "./ResultAnimation.css";

function ResultAnimation({ outcome, message, quote, hint }) {
  return (
    <div className={`result-animation ${outcome}`}>
      {outcome === "point" ? <CoolEmoji size={64} /> : <LaughingEmoji size={64} />}
      <strong>{message}</strong>
      <span className="quote">{quote}</span>
      <small>{hint}</small>
    </div>
  );
}

export default ResultAnimation;
