import React from 'react';

export type SelectedGameType = 'connect_four' | 'tic_tac_toe' | 'memory' | 'rock_paper_scissors';

interface ArcadeDashboardProps {
  onSelectGame: (game: SelectedGameType) => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}

export const ArcadeDashboard: React.FC<ArcadeDashboardProps> = ({
  onSelectGame,
  soundMuted,
  onToggleSound
}) => {
  const gamesList = [
    {
      id: 'connect_four' as SelectedGameType,
      title: 'CONNECT FOUR',
      description: 'Drop colorful discs to connect 4 in a row vertically, horizontally, or diagonally. Features drop gravity and smart CPU options.',
      tags: ['Local PvP', 'Heuristic CPU', 'Drop Gravity'],
      icon: '🔴',
      colorClass: 'card-c4',
    },
    {
      id: 'tic_tac_toe' as SelectedGameType,
      title: 'TIC-TAC-TOE',
      description: 'The ultimate 3x3 grid clash. Challenge a local friend or play against an unbeatable CPU powered by the complete Minimax AI.',
      tags: ['Local PvP', 'Minimax CPU', '3x3 Grid'],
      icon: '❌',
      colorClass: 'card-ttt',
    },
    {
      id: 'memory' as SelectedGameType,
      title: 'MEMORY MATCH',
      description: 'Test your sensory memory! Flip cards in 3D to match identical icons or numbers. Custom grids (4x4 / 6x6) and multiplayer turns.',
      tags: ['1-4 Players', '3D Card Flip', '4x4 / 6x6 Grids'],
      icon: '⭐',
      colorClass: 'card-memory',
    },
    {
      id: 'rock_paper_scissors' as SelectedGameType,
      title: 'ROCK PAPER SCISSORS',
      description: 'Play the classic game vs the House, or challenge yourself in the legend-mode Lizard & Spock 5-choice extension with round score history.',
      tags: ['VS House', 'Lizard Spock', 'Score History'],
      icon: '✊',
      colorClass: 'card-rps',
    }
  ];

  return (
    <div className="arcade-dashboard-container">
      {/* Universal Dashboard Header */}
      <header className="arcade-header">
        <div className="header-branding">
          <svg viewBox="0 0 100 100" width="48" height="48" className="arcade-cabinet-svg">
            {/* Retro arcade cabinet SVG */}
            <path d="M20 90 L20 20 L30 10 L70 10 L80 20 L80 90 Z" fill="#7945FF" />
            <polygon points="25,25 75,25 70,45 30,45" fill="#0A081A" stroke="#B4B0D5" strokeWidth="2" />
            <rect x="25" y="55" width="50" height="8" rx="2" fill="#FDC830" />
            <circle cx="35" cy="59" r="2.5" fill="#FF527B" />
            <circle cx="65" cy="59" r="2.5" fill="#FF527B" />
          </svg>
          <div className="title-group">
            <h1>ARCADE PORTAL</h1>
            <span className="subtitle">SELECT AN INTERACTIVE CHALLENGE</span>
          </div>
        </div>

        {/* Master Sound Button Toggle */}
        <button 
          className={`ctrl-btn master-mute-btn ${soundMuted ? 'muted' : ''}`}
          onClick={onToggleSound}
          aria-label={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
        >
          <span className="icon">{soundMuted ? '🔇' : '🔊'}</span>
          <span>{soundMuted ? 'MUTED' : 'SOUNDS'}</span>
        </button>
      </header>

      {/* Grid of game selection cards */}
      <main className="arcade-grid">
        {gamesList.map((game) => (
          <div 
            key={game.id} 
            className={`arcade-card ${game.colorClass}`}
            onClick={() => onSelectGame(game.id)}
          >
            <div className="card-ambient-glow" />
            
            <div className="card-top">
              <span className="card-large-icon">{game.icon}</span>
              <h2>{game.title}</h2>
            </div>
            
            <p className="card-description">{game.description}</p>
            
            <div className="card-tags">
              {game.tags.map((tag, tIdx) => (
                <span key={`tag-${tIdx}`} className="tag-pill">{tag}</span>
              ))}
            </div>

            <div className="play-hover-banner">
              PLAY NOW 🎮
            </div>
          </div>
        ))}
      </main>

      <footer className="arcade-footer">
        <p>ARCADE PORTAL &copy; 2026. Made in Adrian Adducchio.</p>
      </footer>
    </div>
  );
};
