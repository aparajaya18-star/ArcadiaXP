"use client";

import { useState } from "react";
import TicTacToeCell from "./TicTacToeCell";
import Confetti from "@/components/Confetti";

export default function TicTacToeBoard() {
  const [board, setBoard] = useState<(null | "X" | "O")[]>(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState<null | "X" | "O">(null);

  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const checkWinner = (b: (null | "X" | "O")[]) => {
    for (let [a,b1,c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    return null;
  }

  const handleClick = (index: number) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    const win = checkWinner(newBoard);
    if (win) setWinner(win);
    setIsXTurn(!isXTurn);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsXTurn(true);
  };

  return (
    <div className="tic-tac-toe-card">
      {winner && <Confetti trigger={true} />}
      <div className="grid grid-cols-3 gap-2 neon-board">
        {board.map((val, i) => (
          <TicTacToeCell key={i} value={val} onClick={() => handleClick(i)} />
        ))}
      </div>
      <div className="neon-text mt-4">
        {winner ? `${winner} Wins!` : `Turn: ${isXTurn ? "X" : "O"}`}
      </div>
      <button className="neon-button mt-4" onClick={resetGame}>
        Restart
      </button>
    </div>
  );
}