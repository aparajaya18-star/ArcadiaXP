export default function GameCard({ title, description, difficulty }) {
  return (
    <div className="game-card">
      <div className="image-placeholder">Image</div>

      <h3 className="game-title">{title}</h3>

      <p className="game-desc">{description}</p>

      <p className="game-difficulty">
        Difficulty: <span>{difficulty}</span>
      </p>

      <button className="play">Play</button>
    </div>
  );
}