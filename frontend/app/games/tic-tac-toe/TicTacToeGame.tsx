"use client"; // Important! Uses hooks inside the board

import TicTacToeBoard from "@/components/TicTacToeBoard";

export default function TicTacToeGame() {
  return (
    <div className="tic-tac-toe-wrapper">
      <h1 className="game-header neon-text">Tic-Tac-Toe</h1>
      <TicTacToeBoard />
    </div>
  );
}
