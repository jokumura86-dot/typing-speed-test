import { sampleText } from '../../data/SampleTexts';
import './Results.css'

export default function Results({userInput}) {

    const correctCharacters = userInput
        .split('')
        .filter((char, index) => char === sampleText[index])
        .length;

        const incorrectCharacters = userInput.length - correctCharacters;

        const wpm = Math.round(correctCharacters /5);

        const accuracy = userInput.length > 0
        ? Math.round((correctCharacters / userInput.length) * 100)
        : 0;

    return (
        <div className="results-container">
            
            <h2>Test Results</h2>
            <p className="results-subtitle">
                Here's how you did:
            </p>

            <div className="results-grid">

                <div className="result-card">
                    <h3>WPM</h3>
                    <p>{wpm}</p>
                </div>

                <div className="result-card">
                    <h3>Correct Characters</h3>
                    <p>{correctCharacters}</p>
                </div>

                <div className="result-card">
                    <h3>Incorrect Characters</h3>
                    <p>{incorrectCharacters}</p>
                </div>

            </div>
        </div>
    )
}