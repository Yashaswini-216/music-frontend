import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from 'lucide-react';
import './PlayerControls.css';

const PlayerControls = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Fake timer for progress bar
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) return 0;
          return prev + 0.5; // adjust speed
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const formatTime = (percent) => {
    // Fake total time: 3:45 (225 seconds)
    const totalSeconds = 225;
    const currentSeconds = Math.floor((percent / 100) * totalSeconds);
    const mins = Math.floor(currentSeconds / 60);
    const secs = currentSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="player-controls glass">
      {/* Currently Playing Info */}
      <div className="now-playing">
        <img 
          src="https://images.unsplash.com/photo-1614113489855-66422ad300a4?w=150&q=80" 
          alt="Album Art" 
          className={`now-playing-art ${isPlaying ? 'spin' : ''}`}
        />
        <div className="song-info">
          <h4 className="song-title">Midnight City</h4>
          <p className="song-artist">Neon Dreamers</p>
        </div>
        <button className="like-btn" title="Save to Your Library">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--text-muted)">
             <path d="M1.666 7.422C.674 5.342 1.411 2.378 3.593 1.306 4.795.714 6.257.9 7.215 1.706l.785.66.785-.66c.958-.806 2.42-.992 3.622-.4 2.182 1.072 2.919 4.036 1.927 6.116L8 15 1.666 7.422z"></path>
          </svg>
        </button>
      </div>

      {/* Main Controls */}
      <div className="center-controls">
        <div className="control-buttons">
          <button className="ctrl-btn"><Shuffle size={20} /></button>
          <button className="ctrl-btn"><SkipBack size={24} fill="currentColor" /></button>
          <button className="play-pause-btn" onClick={togglePlay}>
            {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} className="ml-1" />}
          </button>
          <button className="ctrl-btn"><SkipForward size={24} fill="currentColor" /></button>
          <button className="ctrl-btn"><Repeat size={20} /></button>
        </div>
        
        <div className="playback-bar">
          <span className="time">{formatTime(progress)}</span>
          <div className="progress-container">
            <div className="progress-bg"></div>
            <div className="progress-fill" style={{ width: `${progress}%` }}>
               <div className="progress-thumb"></div>
            </div>
          </div>
          <span className="time">3:45</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="right-controls">
        <volume-icon><Volume2 size={20} /></volume-icon>
        <div className="volume-slider">
           <div className="progress-container">
              <div className="progress-bg"></div>
              <div className="progress-fill" style={{ width: '70%' }}>
                 <div className="progress-thumb"></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerControls;
