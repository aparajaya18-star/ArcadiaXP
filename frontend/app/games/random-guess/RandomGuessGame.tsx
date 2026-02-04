"use client";

import { useState, useEffect } from "react";
import { StaticImageData } from "next/image";
//Importing Components
import GameHeader from "@/components/GameHeader";
import HighscoreDisplay from "@/components/HighscoreDisplay";
import PixelIcon from "@/components/PixelIcon";
import Confetti from "@/components/Confetti";
//Importing Assets
import trophyPNG from "@/assets/icons/trophy.png";
import confettiPNG from "@/assets/icons/confetti.png";
import targetPNG from "@/assets/icons/target.png";

function generateTarget(max: number) {
  return Math.floor(Math.random() * max) + 1;
}

export default function RandomGuessGame() {
  // ===== STATE =====
  const [maxRange, setMaxRange] = useState(100);
  const [target, setTarget] = useState(generateTarget(100));
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState<string | JSX.Element>(
    "Guess a number between 1 and 100"
  );
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [shake, setShake] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  useEffect(() => {
      const saved = localStorage.getItem(`bestScore_${maxRange}`);
      setBestScore(saved ? Number(saved) : null);
    }, [maxRange]);

  // ===== LOGIC =====
  function handleGuess() {
  const numGuess = Number(guess);

    if (!numGuess || numGuess < 1 || numGuess > maxRange) {
      setFeedback(`❌ Enter a number between 1 and ${maxRange}`);
      triggerShake();
      return;
    }

    setAttempts((prev) => prev + 1);

    if (numGuess === target) {
      setFeedback(
        <span className="correct-feedback">
          <PixelIcon src={confettiPNG} size={32} className="pixel-icon" /> Correct! The number was {target}
        </span>
      );
      setGameOver(true);

  const prevBest = localStorage.getItem(`bestScore_${maxRange}`);

    if (!prevBest || attempts + 1 < Number(prevBest)) {
      localStorage.setItem(
        `bestScore_${maxRange}`,
        String(attempts + 1)
      );
      setBestScore(attempts + 1);
    }
    } else if (numGuess < target) {
      setFeedback("📉 Too low!");
      triggerShake();
    } else {
      setFeedback("📈 Too high!");
      triggerShake();
    }

    setGuess("");
  }

  function triggerShake() {
    setShake(true);
    setTimeout(() => setShake(false), 300);
  }

  function changeRange(range: number) {
    setMaxRange(range);
    setTarget(generateTarget(range));
    setAttempts(0);
    setFeedback(`Guess a number between 1 and ${range}`);
    setGameOver(false);
    setGuess("");
  }

  function resetGame() {
    setTarget(generateTarget(maxRange));
    setAttempts(0);
    setFeedback(`Guess a number between 1 and ${maxRange}`);
    setGameOver(false);
    setGuess("");
  }

  // ===== UI =====
  return (
    <div className="random-guess-wrapper">
      <GameHeader title="Random Number Guesser" icon={targetPNG} iconSize={36} />
      <div
        className={`random-guess-card ${shake ? "shake" : ""} ${
          gameOver ? "win" : ""
        }`}
      >
        {gameOver && <Confetti trigger={true} />}
        {/* Range Selector */}
        <div className="range-selector">
          {[10, 100, 1000].map((range) => (
            <button
              key={range}
              className={maxRange === range ? "active" : ""}
              onClick={() => changeRange(range)}
            >
              1–{range}
            </button>
          ))}
        </div>

        <HighscoreDisplay score={bestScore} icon={trophyPNG} />

        <p className="feedback">{feedback}</p>

        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !gameOver) {
              handleGuess();
            }
          }}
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
    </div>
  );
}