import './Timer.css';

export default function Timer({timeLeft}) {
    return(
        <div className="timer-container">
            <h3 className="timer-label">Time Remaining</h3>
            <div className="timer-display">
                {timeLeft}
                <span>s</span>
            </div>
        </div>
    )
}