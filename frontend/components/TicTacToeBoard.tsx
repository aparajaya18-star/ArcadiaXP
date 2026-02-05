"use client";

import React, { useState, useEffect } from "react";
import TicTacToeCell from "./TicTacToeCell";
import Confetti from "@/components/Confetti";
import HighscoreDisplay from "@/components/HighscoreDisplay";

import trophyPNG from "@/assets/icons/trophy.png";
import confettiPNG from "@/assets/icons/confetti.png";

type Player = "X" | "O";
type GameMode = "FRIEND" | "COMPUTER";

const WIN_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function TicTacToeBoard() {
  const [board, setBoard] = useState<(Player | null)[]>(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState<Player | null>(null);
  const [winningCells, setWinningCells] = useState<number[] | null>(null);
  const [mode, setMode] = useState<GameMode>("FRIEND");

  const [highScore, setHighScore] = useState(0);
  const [aiThinking, setAiThinking] = useState(false);

  /* -------------------------
     Highscore persistence
  --------------------------*/
  useEffect(() => {
    const stored = localStorage.getItem("ttt-highscore");
    if (stored) setHighScore(Number(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("ttt-highscore", String(highScore));
  }, [highScore]);

  useEffect(() => {
    resetGame();
  }, [mode]);

  /* -------------------------
     Game logic helpers
  --------------------------*/
  const checkWinner = (b: (Player | null)[]): Player | null => {
    for (const [a, b1, c] of WIN_LINES) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        setWinningCells([a, b1, c]);
        return b[a];
      }
    }
    return null;
  };

  const makeComputerMove = (b: (Player | null)[]) => {
    const empty = b
      .map((v, i) => (v === null ? i : null))
      .filter((v): v is number => v !== null);

    if (!empty.length) return b;

    const choice = empty[Math.floor(Math.random() * empty.length)];
    const next = [...b];
    next[choice] = "O";
    return next;
  };

  /* -------------------------
     Click handler
  --------------------------*/
  const handleClick = (index: number) => {
    if (board[index] || winner || !mode || aiThinking) return;

    const currentPlayer: Player = isXTurn ? "X" : "O";
    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);

    const win = checkWinner(nextBoard);
    if (win) {
      setWinner(win);
      if (mode === "COMPUTER" && win === "X") {
        setHighScore((s) => s + 1);
      }
      return;
    }

    if (mode === "COMPUTER") {
      setAiThinking(true);
      setTimeout(() => {
        const aiBoard = makeComputerMove(nextBoard);
        setBoard(aiBoard);

        const aiWin = checkWinner(aiBoard);
        if (aiWin) setWinner(aiWin);

        setAiThinking(false);
      }, 400);
    } else {
      setIsXTurn((prev) => !prev);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinningCells(null);
    setIsXTurn(true);
    setAiThinking(false);
  };

  /* -------------------------
     Render
  --------------------------*/
  return (
    <div className={`tic-tac-toe-card ${winner ? "win-shake" : ""}`}>
      {winner && <Confetti trigger />}

      <div className="mode-select">
        <button
          className={mode === "FRIEND" ? "active" : ""}
          onClick={() => setMode("FRIEND")}
        >
          VS FRIEND
        </button>

        <button
          className={mode === "COMPUTER" ? "active" : ""}
          onClick={() => setMode("COMPUTER")}
        >
          VS COMPUTER
        </button>
      </div>

      <div className={`neon-board ${winner ? "win-state" : ""}`}>
        {board.map((val, i) => (
          <TicTacToeCell
            key={i}
            value={val}
            onClick={() => handleClick(i)}
            isWinning={winningCells?.includes(i) ?? false}
          />
        ))}
      </div>

      <div className="neon-text">
        {winner ? (
          <HighscoreDisplay
            score={null}
            icon={confettiPNG}
            label={`${winner} Wins`}
          />
        ) : (
          `Turn: ${isXTurn ? "X" : "O"}`
        )}
      </div>

      {mode === "COMPUTER" && (
        <HighscoreDisplay
          score={highScore}
          label="Highscore"
          icon={trophyPNG}
        />
      )}

      <button className="neon-button mt-4" onClick={resetGame}>
        Restart
      </button>
    </div>
  );
}