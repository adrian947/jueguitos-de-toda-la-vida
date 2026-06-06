import React, { useState } from 'react';
import type { GameModeType, DifficultyType } from './useConnectFour';
import { RulesModal } from './RulesModal';

interface MainMenuProps {
  onStartGame: (mode: GameModeType, difficulty: DifficultyType) => void;
  onBackToArcade: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStartGame, onBackToArcade }) => {
  const [showRules, setShowRules] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyType>('hard');

  return (
    <div className="main-menu-container">
      <div className="menu-card">
        {/* Modern Interactive SVG Logo */}
        <div className="menu-logo">
          <svg viewBox="0 0 200 80" width="180" height="72" className="game-logo-svg">
            {/* Grid background */}
            <rect x="10" y="10" width="180" height="60" rx="12" fill="#7945FF" stroke="#5C33C7" strokeWidth="4" />
            {/* Peg slots */}
            <circle cx="45" cy="40" r="14" fill="#FF527B" />
            <circle cx="85" cy="40" r="14" fill="#FDC830" />
            <circle cx="125" cy="40" r="14" fill="#FF527B" />
            <circle cx="165" cy="40" r="14" fill="#FDC830" />
            {/* Glowing borders */}
            <circle cx="45" cy="40" r="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <circle cx="85" cy="40" r="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <circle cx="125" cy="40" r="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <circle cx="165" cy="40" r="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          </svg>
          <h1>CONNECT FOUR</h1>
          <span className="subtitle">THE ULTIMATE CONNECTIVITY CHALLENGE</span>
        </div>

        <div className="menu-buttons">
          {/* CPU Opponent Mode */}
          <div className="cpu-mode-selector">
            <button 
              className="menu-btn pve-btn"
              onClick={() => onStartGame('pve', difficulty)}
            >
              <div className="btn-content">
                <span className="icon">💻</span>
                <div className="text-group">
                  <span className="title">PLAY VS CPU</span>
                  <span className="desc">Challenge the thinking bot</span>
                </div>
              </div>
            </button>
            
            {/* CPU Difficulty Toggles */}
            <div className="difficulty-toggle">
              <span className="diff-label">AI Level:</span>
              <div className="toggle-options">
                <button 
                  className={`diff-opt ${difficulty === 'easy' ? 'active' : ''}`}
                  onClick={() => setDifficulty('easy')}
                >
                  Easy
                </button>
                <button 
                  className={`diff-opt ${difficulty === 'hard' ? 'active' : ''}`}
                  onClick={() => setDifficulty('hard')}
                >
                  Hard
                </button>
              </div>
            </div>
          </div>

          {/* Local 2 Players Mode */}
          <button 
            className="menu-btn pvp-btn"
            onClick={() => onStartGame('pvp', 'hard')}
          >
            <div className="btn-content">
              <span className="icon">👥</span>
              <div className="text-group">
                <span className="title">PLAY VS HUMAN</span>
                <span className="desc">Local 2-player battle</span>
              </div>
            </div>
          </button>

          {/* Rules Button */}
          <button
            className="menu-btn secondary-btn rules-btn"
            onClick={() => setShowRules(true)}
          >
            <span className="icon">📖</span>
            GAME RULES
          </button>

          {/* Back to Arcade Portal */}
          <button
            className="menu-btn secondary-btn"
            onClick={onBackToArcade}
          >
            <span className="icon">◀</span>
            BACK TO ARCADE
          </button>
        </div>
      </div>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </div>
  );
};
