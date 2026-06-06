import React from 'react';

interface PauseModalProps {
  isOpen: boolean;
  soundMuted: boolean;
  onToggleSound: () => void;
  onResume: () => void;
  onRestart: () => void;
  onResetScores: () => void;
  onQuit: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  isOpen,
  soundMuted,
  onToggleSound,
  onResume,
  onRestart,
  onResetScores,
  onQuit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay pause-overlay" onClick={onResume}>
      <div className="modal-container pause-modal" onClick={e => e.stopPropagation()}>
        <h2>PAUSED</h2>

        <div className="pause-menu-buttons">
          {/* Resume button */}
          <button className="menu-btn primary-btn resume-btn" onClick={onResume}>
            <span className="icon">▶</span>
            RESUME GAME
          </button>

          {/* Restart current game */}
          <button className="menu-btn secondary-btn" onClick={onRestart}>
            <span className="icon">🔄</span>
            RESTART ROUND
          </button>

          {/* Sound Toggle */}
          <button className="menu-btn secondary-btn" onClick={onToggleSound}>
            <span className="icon">{soundMuted ? '🔇' : '🔊'}</span>
            SOUNDS: {soundMuted ? 'OFF' : 'ON'}
          </button>

          {/* Reset Scores */}
          <button className="menu-btn warning-btn" onClick={onResetScores}>
            <span className="icon">🗑️</span>
            RESET ALL SCORES
          </button>

          {/* Quit to Main Menu */}
          <button className="menu-btn danger-btn" onClick={onQuit}>
            <span className="icon">🚪</span>
            QUIT TO MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
};
