import React from 'react';

interface ScoreCardProps {
  label: string;
  score: number;
  isActive: boolean;
  playerType: 1 | 2 | 'tie';
  isCpu?: boolean;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ label, score, isActive, playerType, isCpu }) => {
  return (
    <div className={`score-card player-${playerType} ${isActive ? 'active-turn' : ''}`}>
      <div className="avatar-container">
        {playerType === 1 && (
          <svg className="avatar-svg" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="url(#p1-grad)" stroke="#FF527B" strokeWidth="2" />
            {/* Smile Avatar */}
            <circle cx="14" cy="16" r="2.5" fill="#FFF" />
            <circle cx="26" cy="16" r="2.5" fill="#FFF" />
            <path d="M12 24 C16 29, 24 29, 28 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
            
            <defs>
              <radialGradient id="p1-grad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FF80A0" />
                <stop offset="100%" stopColor="#FF527B" />
              </radialGradient>
            </defs>
          </svg>
        )}

        {playerType === 2 && (
          <svg className="avatar-svg" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="url(#p2-grad)" stroke="#FDC830" strokeWidth="2" />
            {/* Smile Avatar or CPU Chip */}
            {isCpu ? (
              // CPU avatar details
              <>
                <rect x="12" y="12" width="16" height="16" rx="3" fill="none" stroke="#FFF" strokeWidth="2" />
                <line x1="8" y1="16" x2="12" y2="16" stroke="#FFF" strokeWidth="2" />
                <line x1="8" y1="24" x2="12" y2="24" stroke="#FFF" strokeWidth="2" />
                <line x1="28" y1="16" x2="32" y2="16" stroke="#FFF" strokeWidth="2" />
                <line x1="28" y1="24" x2="32" y2="24" stroke="#FFF" strokeWidth="2" />
                <line x1="16" y1="8" x2="16" y2="12" stroke="#FFF" strokeWidth="2" />
                <line x1="24" y1="8" x2="24" y2="12" stroke="#FFF" strokeWidth="2" />
                <line x1="16" y1="28" x2="16" y2="32" stroke="#FFF" strokeWidth="2" />
                <line x1="24" y1="28" x2="24" y2="32" stroke="#FFF" strokeWidth="2" />
                <rect x="16" y="16" width="8" height="8" fill="#FFF" rx="1" />
              </>
            ) : (
              // Player 2 smile
              <>
                <circle cx="14" cy="16" r="2.5" fill="#FFF" />
                <circle cx="26" cy="16" r="2.5" fill="#FFF" />
                <path d="M12 24 C16 29, 24 29, 28 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
              </>
            )}

            <defs>
              <radialGradient id="p2-grad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFE066" />
                <stop offset="100%" stopColor="#FDC830" />
              </radialGradient>
            </defs>
          </svg>
        )}

        {playerType === 'tie' && (
          <svg className="avatar-svg" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="rgba(255, 255, 255, 0.15)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" />
            <path d="M12 16 L28 16 M12 24 L28 24" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
      </div>

      <div className="card-info">
        <span className="player-name">{label}</span>
        <span className="player-score">{score}</span>
      </div>

      {isActive && <div className="turn-glowing-indicator" />}
    </div>
  );
};
