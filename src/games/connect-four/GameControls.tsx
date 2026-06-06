import React from 'react';

interface GameControlsProps {
  turn: 1 | 2;
  timeLeft: number;
  winner: 1 | 2 | 'draw' | null;
  gameMode: 'pvp' | 'pve';
  isCpuThinking: boolean;
  onOpenMenu: () => void;
  onRestart: () => void;
  onPlayAgain: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  turn,
  timeLeft,
  winner,
  gameMode,
  isCpuThinking,
  onOpenMenu,
  onRestart,
  onPlayAgain,
}) => {
  const getPlayerName = (playerNum: 1 | 2) => {
    if (playerNum === 1) return 'Player 1';
    return gameMode === 'pve' ? 'CPU' : 'Player 2';
  };

  const isLowTime = timeLeft <= 5 && !winner;

  return (
    <div className="game-controls-container">
      {/* Top Header Row */}
      <div className="game-header-row">
        <button className="ctrl-btn header-menu-btn" onClick={onOpenMenu}>
          <span className="icon">⚙️</span> MENU
        </button>

        {/* Small Game Logo Emblem */}
        <div className="header-logo">
          <svg viewBox="0 0 100 40" width="70" height="28" className="header-logo-svg">
            <rect x="5" y="5" width="90" height="30" rx="8" fill="#7945FF" />
            <circle cx="25" cy="20" r="7" fill="#FF527B" />
            <circle cx="45" cy="20" r="7" fill="#FDC830" />
            <circle cx="65" cy="20" r="7" fill="#FF527B" />
            <circle cx="75" cy="20" r="7" fill="#FDC830" />
          </svg>
        </div>

        <button className="ctrl-btn header-restart-btn" onClick={onRestart}>
          <span className="icon">🔄</span> RESTART
        </button>
      </div>

      {/* Bottom Status Card (Turn timer OR Winner display) */}
      <div className="status-footer-panel">
        {!winner ? (
          // ACTIVE GAME: Show Turn Card with Countdown Timer
          <div className={`turn-countdown-card player-${turn}-turn ${isLowTime ? 'timer-warning' : ''}`}>
            <span className="turn-label">
              {isCpuThinking ? 'CPU IS THINKING...' : `${getPlayerName(turn).toUpperCase()}'S TURN`}
            </span>
            <div className="timer-display">
              <span className="time-number">{timeLeft}</span>
              <span className="time-sec">s</span>
            </div>
            
            {/* Visual radial indicator / progress bar */}
            <div className="progress-bar-container">
              <div 
                className="progress-fill" 
                style={{ width: `${(timeLeft / 30) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          // GAME OVER: Show Victory / Tie Announcement Banner
          <div className={`victory-banner-card ${winner === 'draw' ? 'draw-card' : `winner-player-${winner}`}`}>
            <div className="victory-text-group">
              <span className="celebration-subtitle">
                {winner === 'draw' ? 'NO WINNER' : 'VICTORY!'}
              </span>
              <h2 className="victory-title">
                {winner === 'draw' ? 'TIE GAME' : `${getPlayerName(winner as 1 | 2).toUpperCase()} WINS`}
              </h2>
            </div>
            <button className="play-again-btn" onClick={onPlayAgain}>
              PLAY AGAIN <span>🎮</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
