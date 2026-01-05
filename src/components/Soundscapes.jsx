import React, { useState } from 'react';
import { CloudRain, Trees, Coffee, Wind } from 'lucide-react';
import '../index.css';

import rainSound from '../assets/audio/rain.wav';
import forestSound from '../assets/audio/forest.wav';
import cafeSound from '../assets/audio/cafe.mp3';
import flowSound from '../assets/audio/flow.mp3';

const sounds = [
    {
        id: 'rain',
        name: 'Rain',
        subtitle: 'Calming drizzle',
        icon: CloudRain,
        src: rainSound
    },
    {
        id: 'forest',
        name: 'Forest',
        subtitle: 'Nature sounds',
        icon: Trees,
        src: forestSound
    },
    {
        id: 'cafe',
        name: 'Cafe',
        subtitle: 'Ambient bustle',
        icon: Coffee,
        src: cafeSound
    },
    {
        id: 'white',
        name: 'Flow',
        subtitle: 'White noise',
        icon: Wind,
        src: flowSound
    },
];

const Soundscapes = ({ onSoundChange }) => {
    const [activeSound, setActiveSound] = useState(null);
    const audioRef = React.useRef(null);

    const activeSoundObj = sounds.find(s => s.id === activeSound);

    // Manage volume explicitly
    React.useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
        }
    }, [activeSoundObj]);

    const toggleSound = (sound) => {
        if (activeSound === sound.id) {
            setActiveSound(null);
            if (onSoundChange) onSoundChange(null);
        } else {
            setActiveSound(sound.id);
            if (onSoundChange) onSoundChange(sound.id);
        }
    };

    return (
        <div className="soundscapes-container">
            {/* Hidden audio element that manages playback */}
            {activeSoundObj && (
                <audio
                    ref={audioRef}
                    src={activeSoundObj.src}
                    autoPlay
                    loop
                    onError={(e) => console.error("Audio playback error:", e)}
                />
            )}

            <div className="soundscapes-grid">
                {sounds.map((sound) => {
                    const isActive = activeSound === sound.id;
                    const Icon = sound.icon;

                    return (
                        <button
                            key={sound.id}
                            onClick={() => toggleSound(sound)}
                            className={`soundscape-card ${isActive ? 'active' : ''}`}
                        >
                            <div className={`soundscape-icon ${isActive ? 'active-icon' : ''}`}>
                                <Icon size={28} strokeWidth={1.5} />
                            </div>

                            <h3 className="soundscape-name">
                                {sound.name}
                            </h3>
                            <span className="soundscape-subtitle">
                                {sound.subtitle}
                            </span>

                            {isActive && (
                                <div className="active-indicator"></div>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Soundscapes;
