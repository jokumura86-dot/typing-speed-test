import { sampleText } from '../../data/SampleTexts';
import './LiveStats.css'

export default function LiveStats({userInput, timeLeft}) {

    const elapsedTime = 60 - timeLeft;

    const correctCharacters = userInput
        .split('')
        .filter((char, index) => char === sampleText[index])
        .length;

        const wpm = elapsedTime > 0
        ? Math.round((correctCharacters / 5) / (elapsedTime / 60))
        : 0;

    const accuracy = userInput.length > 0
    ? Math.round((correctCharacters / userInput.length) * 100)
    : 100;

    const charactersTyped = userInput.length;

    return (
        <div className="live-stats-container">

            <div className="stat">
                <h3>WPM</h3>
                <p>{wpm}</p>
            </div>

            <div className="stat">
                <h3>Accuracy</h3>
                <p>{accuracy}</p>
            </div>

            <div className="stat">
                <h3>Characters</h3>
                <p>{charactersTyped}</p>
            </div>

        </div>
    )
}