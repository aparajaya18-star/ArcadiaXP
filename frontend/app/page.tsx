import GameCard from "@/components/gameCard" 
import { games } from "@/hub"
export default function Home(){
    return (
        <section className="home-page">
            <div className="nav-menu">
                <button>three lines</button>
            </div>
            <div className="home-hero">
                <h1 className="page-title">ArcadiaXP</h1>
                <p>The Arcade Never Sleeps. Ready for your next challenge?</p>
            </div>
            <div className="games-grid">
                <GameCard title="Random Guesser" description="Test your luck and logic with random guesses!" />
                <GameCard title="Tic-Tac-Toe" description="Classic strategy game against AI or a friend." />
                <GameCard title="Memory Match" description="Sharpen your memory in this fun matching game." />
            </div>
        </section>
    )
}