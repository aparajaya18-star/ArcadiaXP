"use client"; // Important! Uses hooks inside the board

import TicTacToeBoard from "@/components/TicTacToeBoard";
import GameHeader from "@/components/GameHeader";

export default function TicTacToeGame() {
  return (
    <div className="tic-tac-toe-wrapper">
      <GameHeader title="Tic-Tac-Toe" />
      <TicTacToeBoard />
    </div>
  );
}
