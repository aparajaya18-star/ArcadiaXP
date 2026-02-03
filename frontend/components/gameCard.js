export default function GameCard({title,description}){
    return (
        <div className="game-card">
            <div className="image-placeholder">Image</div>
            <h3>{title}</h3>
            <p>{description}</p>
            <button className="play">Play</button>
        </div>
    )
}