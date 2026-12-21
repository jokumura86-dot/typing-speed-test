
import { useState, useRef, useEffect } from 'react';
import { sampleText } from '../../data/SampleTexts';
import './TypingArea.css';

export default function TypingArea({onTyping}) {
    const [userInput, setUserInput] = useState('');
    const inputRef = useRef(null);
    const currentCharRef = useRef(null);

    useEffect(() => {
    if (currentCharRef.current) {
        const charPosition = currentCharRef.current.getBoundingClientRect();

        const bottomThreshold = window.innerHeight - 100;

        if (charPosition.bottom > bottomThreshold) {
            window.scrollBy({
                top: charPosition.bottom - bottomThreshold,
                behavior: 'smooth'
            });
        }
    }
}, [userInput]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleChange = (e) => {
        const value = e.target.value;

        if (value.length <= sampleText.length) {
            setUserInput(value);
            onTyping(value);
        }
    };

    const focusInput = () => {
        inputRef.current?.focus();
    };

    return (
        <>
        <h4>Start typing to begin the test!</h4>
        <div
            className="typing-container"
            onClick={focusInput}
        >

            <div className="text-display">
                {sampleText.split('').map((char, index) => {
                    let className = 'char';

                    if (index < userInput.length) {
                        className += userInput[index] === char
                            ? ' correct'
                            : ' incorrect';
                    } else if (index === userInput.length) {
                        className += ' current';
                    }

                    return (
                        <span
                            key={index}
                            ref={index === userInput.length ? currentCharRef : null}
                            className={className}
                        >
                            {char}
                        </span>
                    );
                })}
            </div>

            <textarea
                ref={inputRef}
                value={userInput}
                onChange={handleChange}
                className="hidden-input"
                spellCheck={false}
                autoComplete="off"
                aria-label="Type the displayed sample text"
            />
        </div>
        </>
    );
}
