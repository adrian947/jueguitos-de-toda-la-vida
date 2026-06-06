import React, { useState } from 'react';
import { useTicTacToe } from './useTicTacToe';
import { ScoreCard } from '../../components/ScoreCard';
import { PauseModal } from '../../components/PauseModal';

interface TicTacToeBoardProps {
  onBackToArcade: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}

export const TicTacToeBoard: React.FC<TicTacToeBoardProps> = ({
  onBackToArcade,
  soundMuted,
  onToggleSound
}) => {
  const {
    board,
    turn,
    gameMode,
    winner,
    winningLine,
    scores,
    isCpuThinking,
    isPaused,
    setIsPaused,
    placeMark,
    resetGame,
    resetScores,
    startGame
  } = useTicTacToe();

  const [inMenu, setInMenu] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'hard'>('hard');

  const handleStart = (mode: 'pvp' | 'pve') => {
    startGame(mode, selectedDifficulty);
    setInMenu(false);
  };

  const isWinningCell = (idx: number): boolean => {
    if (!winningLine) return false;
    return winningLine.includes(idx);
  };

  return (
    <div className="game-layout-container ttt-layout">
      {inMenu ? (
        // Tic-Tac-Toe Setup Screen
        <div className="main-menu-container">
          <div className="menu-card ttt-menu">
            <div className="menu-logo">
              <svg viewBox="0 0 100 100" width="70" height="70" className="ttt-logo-svg">
                {/* Clean neon grid lines */}
                <line x1="33" y1="5" x2="33" y2="95" stroke="#7945FF" strokeWidth="6" strokeLinecap="round" />
                <line x1="66" y1="5" x2="66" y2="95" stroke="#7945FF" strokeWidth="6" strokeLinecap="round" />
                <line x1="5" y1="33" x2="95" y2="33" stroke="#7945FF" strokeWidth="6" strokeLinecap="round" />
                <line x1="5" y1="66" x2="95" y2="66" stroke="#7945FF" strokeWidth="6" strokeLinecap="round" />
                {/* Floating mark emblem */}
                <path d="M12 12 L22 22 M22 12 L12 22" stroke="#FF527B" strokeWidth="4" strokeLinecap="round" />
                <circle cx="80" cy="80" r="6" fill="none" stroke="#FDC830" strokeWidth="4" />
              </svg>
              <h1>TIC-TAC-TOE</h1>
              <span className="subtitle">NEON 3X3 GRID CONFRONTATION</span>
            </div>

            <div className="menu-buttons">
              {/* CPU Selection */}
              <div className="cpu-mode-selector">
                <button className="menu-btn pve-btn" onClick={() => handleStart('pve')}>
                  <div className="btn-content">
                    <span className="icon">💻</span>
                    <div className="text-group">
                      <span className="title">PLAY VS CPU</span>
                      <span className="desc">Challenge the calculating bot</span>
                    </div>
                  </div>
                </button>

                <div className="difficulty-toggle">
                  <span className="diff-label">AI Level:</span>
                  <div className="toggle-options">
                    <button 
                      className={`diff-opt ${selectedDifficulty === 'easy' ? 'active' : ''}`}
                      onClick={() => setSelectedDifficulty('easy')}
                    >
                      Easy
                    </button>
                    <button 
                      className={`diff-opt ${selectedDifficulty === 'hard' ? 'active' : ''}`}
                      onClick={() => setSelectedDifficulty('hard')}
                    >
                      Hard
                    </button>
                  </div>
                </div>
              </div>

              {/* PvP Selection */}
              <button className="menu-btn pvp-btn" onClick={() => handleStart('pvp')}>
                <div className="btn-content">
                  <span className="icon">👥</span>
                  <div className="text-group">
                    <span className="title">PLAY VS HUMAN</span>
                    <span className="desc">Local 2-player grid clash</span>
                  </div>
                </div>
              </button>

              <button className="menu-btn secondary-btn" onClick={onBackToArcade}>
                <span className="icon">◀</span>
                BACK TO ARCADE
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Active Game Board Screen
        <>
          {/* Header row controls */}
          <div className="game-header-row">
            <button className="ctrl-btn header-menu-btn" onClick={() => setIsPaused(true)}>
              <span className="icon">⚙️</span> MENU
            </button>

            <button className="ctrl-btn back-arcade-header-btn" onClick={() => setInMenu(true)}>
              <span className="icon">🎮</span> SETUP
            </button>

            <button className="ctrl-btn header-restart-btn" onClick={resetGame}>
              <span className="icon">🔄</span> RESTART
            </button>
          </div>

          <div className="game-play-area ttt-play-area">
            {/* Top Scoreboards Wrapper */}
            <div className="scoreboards-wrapper">
              <ScoreCard
                label="PLAYER 1 (X)"
                score={scores.x}
                isActive={turn === 'X' && !winner}
                playerType={1}
              />
              <ScoreCard
                label="TIES"
                score={scores.ties}
                isActive={false}
                playerType="tie"
              />
              <ScoreCard
                label={gameMode === 'pve' ? 'CPU (O)' : 'PLAYER 2 (O)'}
                score={scores.o}
                isActive={turn === 'O' && !winner}
                playerType={2}
                isCpu={gameMode === 'pve'}
              />
            </div>

            {/* The 3x3 Tic-Tac-Toe Grid Board */}
            <div className={`ttt-board-container ${isCpuThinking ? 'cpu-disabled' : ''}`}>
              <div className="ttt-grid">
                {board.map((cell, idx) => {
                  const isWinning = isWinningCell(idx);
                  return (
                    <button
                      key={`ttt-cell-${idx}`}
                      className={`ttt-cell ${isWinning ? 'winning-cell' : ''} ${cell ? 'filled' : 'empty'}`}
                      onClick={() => !cell && placeMark(idx)}
                      disabled={cell !== null || isCpuThinking || winner !== null}
                      aria-label={`Grid slot ${idx + 1}`}
                    >
                      {/* Active Preview of Current Mark on Hover (if cell empty) */}
                      {!cell && !winner && !isCpuThinking && (
                        <div className={`cell-preview preview-${turn}`}>
                          {turn === 'X' ? (
                            <svg viewBox="0 0 100 100" width="100%" height="100%">
                              <path d="M25 25 L75 75 M75 25 L25 75" stroke="rgba(255, 82, 123, 0.15)" strokeWidth="12" strokeLinecap="round" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 100 100" width="100%" height="100%">
                              <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(253, 200, 48, 0.15)" strokeWidth="12" />
                            </svg>
                          )}
                        </div>
                      )}

                      {/* Filled Placed Token Marks */}
                      {cell === 'X' && (
                        <svg viewBox="0 0 100 100" className="ttt-mark-svg x-mark animate-pop">
                          <path d="M25 25 L75 75 M75 25 L25 75" stroke="#FF527B" strokeWidth="14" strokeLinecap="round" />
                        </svg>
                      )}

                      {cell === 'O' && (
                        <svg viewBox="0 0 100 100" className="ttt-mark-svg o-mark animate-pop">
                          <circle cx="50" cy="50" r="25" fill="none" stroke="#FDC830" strokeWidth="14" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Grid outline borders overlay */}
              <div className="ttt-grid-lines">
                <div className="line-v v1" />
                <div className="line-v v2" />
                <div className="line-h h1" />
                <div className="line-h h2" />
              </div>

              {/* AI Thinking Toast Overlay */}
              {isCpuThinking && (
                <div className="cpu-thinking-toast">
                  <div className="spinner-dots">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                  CPU IS THINKING...
                </div>
              )}
            </div>
          </div>

          {/* Footer banner results / Turn cards */}
          <div className="status-footer-panel">
            {!winner ? (
              <div className={`turn-countdown-card ${turn === 'X' ? 'player-1-turn' : 'player-2-turn'}`}>
                <span className="turn-label">
                  {isCpuThinking ? 'CPU IS THINKING...' : `${(gameMode === 'pve' && turn === 'O' ? 'CPU' : `PLAYER ${turn === 'X' ? '1' : '2'}`)}'S TURN`}
                </span>
                <div className="timer-display">
                  <span className="time-number">{turn}</span>
                </div>
              </div>
            ) : (
              <div className={`victory-banner-card ${winner === 'draw' ? 'draw-card' : `winner-player-${winner === 'X' ? 1 : 2}`}`}>
                <div className="victory-text-group">
                  <span className="celebration-subtitle">
                    {winner === 'draw' ? 'NO TRIAD DETECTED' : 'MATCH POINT!'}
                  </span>
                  <h2 className="victory-title">
                    {winner === 'draw' ? 'TIE ROUND' : `${(gameMode === 'pve' && winner === 'O' ? 'CPU' : `PLAYER ${winner === 'X' ? '1' : '2'}`)} WINS`}
                  </h2>
                </div>
                <button className="play-again-btn" onClick={resetGame}>
                  PLAY AGAIN <span>🎮</span>
                </button>
              </div>
            )}
          </div>

          {/* Paused Settings dialog */}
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
