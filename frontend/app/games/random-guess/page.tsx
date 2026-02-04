import "./randomGuess.css";
import RandomGuessGame from "./RandomGuessGame";

export default function RandomGuessPage() {
  return (
    <main className="game-page">
      <div className="arcade-bg" />
        <RandomGuessGame />
    </main>
  );
}