import React, { useState } from 'react';
import { useRps, type RpsChoiceType } from './useRps';
import { PauseModal } from '../../components/PauseModal';

interface RpsBoardProps {
  onBackToArcade: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}

export const RpsBoard: React.FC<RpsBoardProps> = ({
  onBackToArcade,
  soundMuted,
  onToggleSound
}) => {
  const {
    score,
    gameMode,
    stage,
    playerChoice,
    cpuChoice,
    result,
    isPaused,
    setIsPaused,
    makeChoice,
    playAgain,
    changeMode,
    resetScores
  } = useRps();

  const [showRules, setShowRules] = useState(false);

  // Rendering symbols using public folder images
  const renderSymbolIcon = (choice: RpsChoiceType) => {
    return (
      <img
        src={`/images/icon-${choice}.svg`}
        alt={choice}
        className={`rps-icon-img rps-icon-${choice}`}
        width="45"
        height="45"
      />
    );
  };

  return (
    <div className="game-layout-container rps-layout">
      {/* Game controls header row */}
      <div className="game-header-row">
        <button className="ctrl-btn header-menu-btn" onClick={() => setIsPaused(true)}>
          <span className="icon">⚙️</span> MENU
        </button>

        {/* Toggle Mode Button: Classic vs Bonus */}
        <button 
          className="ctrl-btn rps-mode-toggle-btn"
          onClick={() => changeMode(gameMode === 'classic' ? 'bonus' : 'classic')}
        >
          <span className="icon">⚔️</span> MODE: {gameMode.toUpperCase()}
        </button>

        {/* Rules button */}
        <button className="ctrl-btn rps-rules-btn" onClick={() => setShowRules(true)}>
          <span className="icon">📖</span> RULES
        </button>

        <button className="ctrl-btn header-restart-btn" onClick={resetScores}>
          <span className="icon">🔄</span> RESET
        </button>
      </div>

      {/* Header score display */}
      <div className="rps-score-banner">
        <div className="rps-logo-text">
          {gameMode === 'classic' ? (
            <img src="/images/logo.svg" alt="Rock Paper Scissors Logo" className="rps-header-logo-img" style={{ maxHeight: '60px' }} />
          ) : (
            <img src="/images/logo-bonus.svg" alt="Rock Paper Scissors Bonus Logo" className="rps-header-logo-img" style={{ maxHeight: '70px' }} />
          )}
        </div>

        <div className="rps-score-card">
          <span className="score-label">SCORE</span>
          <span className="score-value">{score}</span>
        </div>
      </div>

      {/* Main play canvas */}
      <div className="rps-play-canvas">
        {stage === 'select' ? (
          // SELECTION VIEW
          <div className={`rps-select-grid mode-${gameMode}`}>
            {/* Background connection shape using public SVGs */}
            {gameMode === 'classic' ? (
              <img 
                src="/images/bg-triangle.svg" 
                className="rps-connector-img classic-bg" 
                alt="Triangle background" 
                style={{ position: 'absolute', top: '55%', left: '50%', transform: 'translate(-50%, -50%)', width: '70%', opacity: 0.15, pointerEvents: 'none', zIndex: 1 }} 
              />
            ) : (
              <img 
                src="/images/bg-pentagon.svg" 
                className="rps-connector-img pentagon-bg" 
                alt="Pentagon background" 
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '75%', opacity: 0.15, pointerEvents: 'none', zIndex: 1 }} 
              />
            )}

            {/* Render choices as absolute badges */}
            {gameMode === 'classic' ? (
              // Classic setup: Triangle
              <>
                <button className="rps-token-btn paper-token pos-top-left" onClick={() => makeChoice('paper')} aria-label="Choose Paper">
                  <div className="token-inner">{renderSymbolIcon('paper')}</div>
                </button>
                <button className="rps-token-btn scissors-token pos-top-right" onClick={() => makeChoice('scissors')} aria-label="Choose Scissors">
                  <div className="token-inner">{renderSymbolIcon('scissors')}</div>
                </button>
                <button className="rps-token-btn rock-token pos-bottom-center" onClick={() => makeChoice('rock')} aria-label="Choose Rock">
                  <div className="token-inner">{renderSymbolIcon('rock')}</div>
                </button>
              </>
            ) : (
              // Bonus setup: Pentagon
              <>
                <button className="rps-token-btn scissors-token pos-p-top" onClick={() => makeChoice('scissors')} aria-label="Choose Scissors">
                  <div className="token-inner">{renderSymbolIcon('scissors')}</div>
                </button>
                <button className="rps-token-btn spock-token pos-p-top-right" onClick={() => makeChoice('spock')} aria-label="Choose Spock">
                  <div className="token-inner">{renderSymbolIcon('spock')}</div>
                </button>
                <button className="rps-token-btn paper-token pos-p-bottom-right" onClick={() => makeChoice('paper')} aria-label="Choose Paper">
                  <div className="token-inner">{renderSymbolIcon('paper')}</div>
                </button>
                <button className="rps-token-btn rock-token pos-p-bottom-left" onClick={() => makeChoice('rock')} aria-label="Choose Rock">
                  <div className="token-inner">{renderSymbolIcon('rock')}</div>
                </button>
                <button className="rps-token-btn lizard-token pos-p-top-left" onClick={() => makeChoice('lizard')} aria-label="Choose Lizard">
                  <div className="token-inner">{renderSymbolIcon('lizard')}</div>
                </button>
              </>
            )}
          </div>
        ) : (
          // CLASH REVEAL VIEW (Waiting or Result)
          <div className="rps-reveal-columns">
            {/* Player Pick column */}
            <div className="reveal-column">
              <span className="column-title">YOU PICKED</span>
              <div className={`token-wrapper ${result === 'win' ? 'winner-ripple' : ''}`}>
                <div className={`rps-token-btn ${playerChoice}-token active-reveal`}>
                  <div className="token-inner">
                    {playerChoice && renderSymbolIcon(playerChoice)}
                  </div>
                </div>
              </div>
            </div>

            {/* Center Results Overlay (Only visible at 'result' stage) */}
            {stage === 'result' && (
              <div className="reveal-result-panel animate-scale">
                <h2 className="result-text">
                  {result === 'win' && 'YOU WIN'}
                  {result === 'lose' && 'YOU LOSE'}
                  {result === 'tie' && 'TIE ROUND'}
                </h2>
                <button className="play-again-btn rps-play-again" onClick={playAgain}>
                  PLAY AGAIN
                </button>
              </div>
            )}

            {/* House Pick column */}
            <div className="reveal-column">
              <span className="column-title">THE HOUSE PICKED</span>
              <div className={`token-wrapper ${result === 'lose' ? 'winner-ripple' : ''}`}>
                {cpuChoice ? (
                  <div className={`rps-token-btn ${cpuChoice}-token active-reveal animate-scale`}>
                    <div className="token-inner">
                      {renderSymbolIcon(cpuChoice)}
                    </div>
                  </div>
                ) : (
                  // Pulse placeholder
                  <div className="cpu-token-placeholder animate-pulse" />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rules Modal Overlay */}
      {showRules && (
        <div className="modal-overlay" onClick={() => setShowRules(false)}>
          <div className="modal-container rules-modal rps-rules-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px', padding: '30px' }}>
            <div className="modal-header" style={{ marginBottom: '15px' }}>
              <h2>RULES</h2>
              <button className="close-btn" onClick={() => setShowRules(false)} aria-label="Close rules">
                <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal-body rps-rules-body" style={{ background: '#FFF', borderRadius: '15px', padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src={gameMode === 'classic' ? '/images/image-rules.svg' : '/images/image-rules-bonus.svg'} 
                alt={`${gameMode} rules diagram`} 
                style={{ width: '100%', maxHeight: '300px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <PauseModal
        isOpen={isPaused}
        soundMuted={soundMuted}
        onToggleSound={onToggleSound}
        onResume={() => setIsPaused(false)}
        onRestart={resetScores}
        onResetScores={resetScores}
        onQuit={onBackToArcade}
      />
    </div>
  );
};
