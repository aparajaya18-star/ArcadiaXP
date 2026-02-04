"use client";

import { useState } from "react";

const MIN = 1;
const MAX = 100;

export default function RandomGuessGame() {
  const [target, setTarget] = useState(
    Math.floor(Math.random() * (MAX - MIN + 1)) + MIN
  );
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState(
    "Guess a number between 1 and 100"
  );
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  function handleGuess() {
    const numGuess = Number(guess);

    if (!numGuess || numGuess < MIN || numGuess > MAX) {
      setFeedback("❌ Enter a valid number between 1 and 100");
      return;
    }

    setAttempts((prev) => prev + 1);

    if (numGuess === target) {
      setFeedback(`🎉 Correct! The number was ${target}`);
      setGameOver(true);
    } else if (numGuess < target) {
      setFeedback("📉 Too low!");
    } else {
      setFeedback("📈 Too high!");
    }

    setGuess("");
  }

  function resetGame() {
    setTarget(Math.floor(Math.random() * (MAX - MIN + 1)) + MIN);
    setGuess("");
    setFeedback("Guess a number between 1 and 100");
    setAttempts(0);
    setGameOver(false);
  }

  return (
    <div className="random-guess-card">
      <p className="feedback">{feedback}</p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={gameOver}
        placeholder="Enter your guess"
      />

      <button onClick={handleGuess} disabled={gameOver}>
        Guess
      </button>

      <p className="attempts">Attempts: {attempts}</p>

      {gameOver && (
        <button className="restart" onClick={resetGame}>
          Play Again
        </button>
      )}
    </div>
  );
}