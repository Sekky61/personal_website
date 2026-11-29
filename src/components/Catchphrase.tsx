import { useState } from "react";

const catchPhrases = [
  "Coconut connoisseur by day, code wizard by night!",
  "Turning coconuts into code, one byte at a time!",
  "Now with extra quirkiness!",
  "Now available with a lifetime supply of innovation!",
  "Just build, lol",
  "Now with 20% fewer bugs!*",
  "Now with 20% more bugs!*",
  "'Prolog is my passion' - someone, probably",
];

export function Catchphrase() {
  const [turn, setTurn] = useState(0);
  const phrase = catchPhrases[turn % catchPhrases.length];

  return (
    <>
      <button
        type="button"
        className="home-hero-catchphrase"
        onClick={() => setTurn((current) => current + 1)}
      >
        {catchPhrases.map((candidate) => (
          <span key={candidate} aria-hidden="true" className="invisible">
            {candidate}
          </span>
        ))}
        <span key={turn} className="home-hero-catchphrase-text">
          {phrase}
        </span>
        <span className="sr-only">. Show next catchphrase.</span>
      </button>
      <span role="status" className="sr-only">
        {turn > 0 ? phrase : ""}
      </span>
    </>
  );
}
