import React, { useState } from 'react';
import { useMemoryGame, type MemoryThemeType, type MemoryGridSizeType } from './useMemoryGame';
import { PauseModal } from '../../components/PauseModal';

interface MemoryBoardProps {
  onBackToArcade: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}

export const MemoryBoard: React.FC<MemoryBoardProps> = ({
  onBackToArcade,
  soundMuted,
  onToggleSound
}) => {
  const {
    cards,
    playerCount,
    playersScores,
    currentPlayerIdx,
    gridSize,
    movesCount,
    timeElapsed,
    gameOver,
    isPaused,
    setIsPaused,
    initializeGame,
    flipCard,
    resetGame,
    resetScores
  } = useMemoryGame();

  const [inSetup, setInSetup] = useState(true);
  const [selectedTheme, setSelectedTheme] = useState<MemoryThemeType>('icons');
  const [selectedSize, setSelectedSize] = useState<MemoryGridSizeType>(16);
  const [selectedPlayers, setSelectedPlayers] = useState<number>(1);

  const handleStart = () => {
    initializeGame(selectedPlayers, selectedTheme, selectedSize);
    setInSetup(false);
  };

  const formatTime = (secs: number): string => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  // Compile sorted leaderboard
  const getLeaderboard = () => {
    const board = playersScores.map((score, idx) => ({ player: idx + 1, score }));
    return board.sort((a, b) => b.score - a.score);
  };

  const leaderboard = getLeaderboard();
  const topScore = leaderboard[0]?.score || 0;
  const winners = leaderboard.filter(p => p.score === topScore).map(p => p.player);

  return (
    <div className="game-layout-container memory-layout">
      {inSetup ? (
        // Memory Setup Selection Menu
        <div className="main-menu-container">
          <div className="menu-card memory-setup-card">
            <div className="menu-logo">
              <svg viewBox="0 0 100 100" width="70" height="70" className="memory-logo-svg">
                <rect x="15" y="15" width="30" height="30" rx="8" fill="#7945FF" />
                <rect x="55" y="15" width="30" height="30" rx="8" fill="#FF527B" />
                <rect x="15" y="55" width="30" height="30" rx="8" fill="#FDC830" />
                <rect x="55" y="55" width="30" height="30" rx="8" fill="rgba(255,255,255,0.08)" stroke="#7945FF" strokeWidth="3" />
                <circle cx="30" cy="30" r="4" fill="#FFF" />
                <circle cx="70" cy="30" r="4" fill="#FFF" />
              </svg>
              <h1>MEMORY MATCH</h1>
              <span className="subtitle">PAIR SEARCHING SENSORY DRILL</span>
            </div>

            <div className="setup-sections">
              {/* Theme toggle */}
              <div className="setup-section-row">
                <span className="setup-label">Select Theme</span>
                <div className="setup-toggle-opts">
                  <button 
                    className={`setup-opt-btn ${selectedTheme === 'icons' ? 'active' : ''}`}
                    onClick={() => setSelectedTheme('icons')}
                  >
                    Icons 🧸
                  </button>
                  <button 
                    className={`setup-opt-btn ${selectedTheme === 'numbers' ? 'active' : ''}`}
                    onClick={() => setSelectedTheme('numbers')}
                  >
                    Numbers 🔢
                  </button>
                </div>
              </div>

              {/* Grid size toggle */}
              <div className="setup-section-row">
                <span className="setup-label">Grid Size</span>
                <div className="setup-toggle-opts">
                  <button 
                    className={`setup-opt-btn ${selectedSize === 16 ? 'active' : ''}`}
                    onClick={() => setSelectedSize(16)}
                  >
                    4x4 (16 cards)
                  </button>
                  <button 
                    className={`setup-opt-btn ${selectedSize === 36 ? 'active' : ''}`}
                    onClick={() => setSelectedSize(36)}
                  >
                    6x6 (36 cards)
                  </button>
                </div>
              </div>

              {/* Number of players selector */}
              <div className="setup-section-row">
                <span className="setup-label">Local Players</span>
                <div className="players-select-row">
                  {[1, 2, 3, 4].map(num => (
                    <button
                      key={`setup-p-${num}`}
                      className={`player-num-opt ${selectedPlayers === num ? 'active' : ''}`}
                      onClick={() => setSelectedPlayers(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="menu-buttons" style={{ marginTop: '25px' }}>
              <button className="menu-btn pvp-btn" onClick={handleStart}>
                START GAME 🎮
              </button>
              
              <button className="menu-btn secondary-btn" onClick={onBackToArcade}>
                BACK TO ARCADE ◀
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Active Memory Game Screen
        <>
          {/* Top header options */}
          <div className="game-header-row">
            <button className="ctrl-btn header-menu-btn" onClick={() => setIsPaused(true)}>
              <span className="icon">⚙️</span> MENU
            </button>

            <button className="ctrl-btn back-arcade-header-btn" onClick={() => setInSetup(true)}>
              <span className="icon">⚙️</span> SETUP
            </button>

            <button className="ctrl-btn header-restart-btn" onClick={resetGame}>
              <span className="icon">🔄</span> RESTART
            </button>
          </div>

          <div className="game-play-area memory-play-area">
            {/* Player details / Scores widgets */}
            <div className="scoreboards-wrapper memory-scoreboards">
              {playerCount === 1 ? (
                // SINGLE PLAYER LAYOUT: Show Timer & Moves side-by-side
                <>
                  <div className="score-card memory-score-card">
                    <span className="player-name">⏱️ TIME ELAPSED</span>
                    <span className="player-score">{formatTime(timeElapsed)}</span>
                  </div>
                  <div className="score-card memory-score-card">
                    <span className="player-name">🔢 TOTAL MOVES</span>
                    <span className="player-score">{movesCount}</span>
                  </div>
                </>
              ) : (
                // MULTI PLAYER LAYOUT: Show score indicators for each player
                playersScores.map((score, idx) => {
                  const isActive = currentPlayerIdx === idx && !gameOver;
                  return (
                    <div 
                      key={`mem-score-${idx}`}
                      className={`score-card player-${(idx % 2) === 0 ? 1 : 2} ${isActive ? 'active-turn' : ''}`}
                    >
                      <div className="card-info">
                        <span className="player-name">PLAYER {idx + 1}</span>
                        <span className="player-score">{score}</span>
                      </div>
                      {isActive && <div className="turn-glowing-indicator" />}
                    </div>
                  );
                })
              )}
            </div>

            {/* The 3D flip card memory grid */}
            <div className={`memory-grid-wrapper size-${gridSize}`}>
              <div className={`memory-grid grid-cols-${gridSize === 16 ? 4 : 6}`}>
                {cards.map((card, idx) => {
                  const isFlipped = card.isFlipped || card.isMatched;
                  return (
                    <div
                      key={`mem-card-${idx}`}
                      className={`memory-card-container ${isFlipped ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
                      onClick={() => flipCard(idx)}
                    >
                      <div className="memory-card-inner">
                        {/* Back face (glowing solid space card) */}
                        <div className="memory-card-back">
                          <svg viewBox="0 0 100 100" width="100%" height="100%">
                            <rect width="90" height="90" x="5" y="5" rx="12" fill="#1b163e" stroke="#7945FF" strokeWidth="2" />
                            <circle cx="50" cy="50" r="14" fill="none" stroke="rgba(121, 69, 255, 0.4)" strokeWidth="3" />
                            <circle cx="50" cy="50" r="4" fill="rgba(121, 69, 255, 0.6)" />
                          </svg>
                        </div>

                        {/* Front face (value token or vector icon) */}
                        <div className="memory-card-front">
                          <div className="card-token-value">
                            {card.value}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results modals / Footer stats banners */}
          <div className="status-footer-panel">
            {gameOver && (
              <div className="victory-banner-card memory-victory-card">
                {playerCount === 1 ? (
                  // Single player finish toast
                  <div className="victory-text-group">
                    <span className="celebration-subtitle">SOLO MISSION COMPLETE!</span>
                    <h2 className="victory-title">
                      FINISHED IN {formatTime(timeElapsed)} ({movesCount} MOVES)
                    </h2>
                  </div>
                ) : (
                  // Multi player leaderboard toast
                  <div className="victory-text-group">
                    <span className="celebration-subtitle">
                      {winners.length > 1 ? 'DRAW GAME!' : 'VICTORY COMPLETE!'}
                    </span>
                    <h2 className="victory-title">
                      {winners.length > 1 
                        ? `PLAYERS ${winners.join(' & ')} TIED!` 
                        : `PLAYER ${winners[0]} WINS THE MATCH!`}
                    </h2>
                  </div>
                )}
                <button className="play-again-btn" onClick={resetGame}>
                  PLAY AGAIN 🎮
                </button>
              </div>
            )}
          </div>

          {/* Pause overlay menu */}
          <PauseModal
            isOpen={isPaused}
            soundMuted={soundMuted}
            onToggleSound={onToggleSound}
            onResume={() => setIsPaused(false)}
            onRestart={resetGame}
            onResetScores={resetScores}
            onQuit={onBackToArcade}
          />
        </>
      )}
    </div>
  );
};
