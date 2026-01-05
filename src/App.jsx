import React, { useState } from 'react';
import Timer from './components/Timer';
import Soundscapes from './components/Soundscapes';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  const [theme, setTheme] = useState(''); // Current theme state

  const handleSoundChange = (soundId) => {
    // Determine theme based on soundId
    let newTheme = '';
    if (soundId === 'rain') newTheme = 'theme-rain';
    else if (soundId === 'forest') newTheme = 'theme-forest';
    else if (soundId === 'cafe') newTheme = 'theme-cafe';
    else if (soundId === 'white') newTheme = 'theme-flow';

    setTheme(newTheme);
  };

  return (
    <div className={`app-layout ${theme}`}>
      {/* Background Glow */}
      <div className="ambient-glow"></div>

      <header className="app-header">
        <div className="logo-container">
          <div className="logo-text">
            ZenTask
          </div>
        </div>
        <nav className="app-nav">
          <span className="nav-item">Focus</span>
          <span className="nav-item">Sounds</span>
          <span className="nav-item">Tasks</span>
        </nav>
      </header>

      <main className="app-main">

        <div className="hero-section">
          <h2 className="hero-title">
            Ready to focus?
          </h2>
          <p className="hero-subtitle">Select an ambience to begin.</p>
        </div>

        <Soundscapes onSoundChange={handleSoundChange} />

        <div className="dashboard-grid">
          <div className="glass-panel timer-panel">
            <Timer />
          </div>

          <div className="glass-panel task-panel">
            <TaskList />
          </div>
        </div>

      </main>

      <footer className="app-footer">
        <p>Deep Work Environment</p>
      </footer>
    </div>
  );
}

export default App;
