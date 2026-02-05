import "./ticTacToe.css";
import TicTacToeGame from "./TicTacToeGame";

export default function TicTacToePage() {
  return (
    <main className="game-page">
      <div className="arcade-bg" />
        <TicTacToeGame />
    </main>
  );
}