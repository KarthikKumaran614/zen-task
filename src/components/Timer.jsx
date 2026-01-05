import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import '../index.css';

const Timer = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus');

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };
  const switchMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((mode === 'focus' ? 25 * 60 : 5 * 60) - timeLeft) / (mode === 'focus' ? 25 * 60 : 5 * 60);

  return (
    <div className="timer-container">
      <div className="mode-toggle-container">
        <button
          onClick={() => switchMode('focus')}
          className={`mode-btn ${mode === 'focus' ? 'active' : ''}`}
        >
          Deep Focus
        </button>
        <button
          onClick={() => switchMode('break')}
          className={`mode-btn ${mode === 'break' ? 'active' : ''}`}
        >
          Relax
        </button>
      </div>

      <div className="timer-display-area">
        <motion.div
          className="time-text"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {formatTime(timeLeft)}
        </motion.div>
        <div className="progress-bar-container">
          <motion.div
            layout
            className="progress-bar-fill"
            style={{
              width: `${progress * 100}%`
            }}
          />
        </div>
      </div>

      <div className="timer-controls">
        <button
          onClick={toggleTimer}
          className="play-btn"
        >
          {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>

        <button
          onClick={resetTimer}
          className="reset-btn"
        >
          <RefreshCw size={20} />
        </button>
      </div>
    </div>
  );
};

export default Timer;
