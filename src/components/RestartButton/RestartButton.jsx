import './RestartButton.css'

export default function RestartButton({ onRestart }) {
    return(
        <div className="restart-container">
            <button
                className="restart-button"
                onClick={onRestart}
            >
                Restart
            </button>
        </div>
    );
}