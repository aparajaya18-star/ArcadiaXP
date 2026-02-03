import GameCard from "@/components/GameCard";

export default function Home() {
  return (
    <section className="home-page">
      <div className="home-hero">
        <h1 className="page-title">ArcadiaXP</h1>
        <p className="hero-subtitle">
          The Arcade Never Sleeps. Ready for your next challenge?
        </p>
      </div>

      <div className="games-grid">
        <GameCard
          title="Random Guesser"
          description="Test your luck and logic with random guesses!"
          difficulty="Easy"
        />
        <GameCard
          title="Tic-Tac-Toe"
          description="Classic strategy game against AI or a friend."
          difficulty="Medium"
        />
        <GameCard
          title="Memory Match"
          description="Sharpen your memory in this fun matching game."
          difficulty="Medium"
        />
      </div>
    </section>
  );
}