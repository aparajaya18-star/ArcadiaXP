import Link from "next/link"

export default function GameCard({ title, description, difficulty, link }) {
  return (
    <div className="game-card">
      <div className="image-placeholder">Image</div>

      <h3 className="game-title">{title}</h3>

      <p className="game-desc">{description}</p>

      <p className="game-difficulty">
        Difficulty: <span>{difficulty}</span>
      </p>

      <Link href={link}>
        <button className="play">Play</button>
      </Link>
    </div>
  );
}