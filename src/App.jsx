import { useState, useEffect } from 'react';

import Header from './components/Header/Header';
import Timer from './components/Timer/Timer';
import TypingArea from './components/TypingArea/TypingArea';
import LiveStats from './components/LiveStats/LiveStats';
import RestartButton from './components/RestartButton/RestartButton';
import Results from './components/Results/Results';

import './App.css'

function App() {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [testKey, setTestKey] = useState(0);

  const handleTyping = (value) => {
    if (isFinished) return;

    setUserInput(value);

    if (value.length > 0 && !isRunning) {
      setIsRunning(true);
    }
  };

  useEffect(() => {
    if (!isRunning || isFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          setIsFinished(true);
          return 0;
        }

        return prev -1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [isRunning, isFinished]);

  const handleRestart = () => {
    setTimeLeft(60);
    setIsRunning(false);
    setIsFinished(false);
    setUserInput('');
    setTestKey(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <Header />

      {!isFinished ? (
    <>
        <div className="test-controls">
            <Timer timeLeft={timeLeft} />
            <LiveStats userInput={userInput} timeLeft={timeLeft} />
            <RestartButton onRestart={handleRestart} />
        </div>

        <TypingArea
            key={testKey}
            onTyping={handleTyping}
        />
    </>
) : (
    <Results userInput={userInput} />
)}

<div className="restart-container">
    <RestartButton onRestart={handleRestart} />
</div>
    </div>
  );
}

export default App;