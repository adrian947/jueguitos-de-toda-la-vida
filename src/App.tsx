import { useState, useCallback } from 'react';
import { useConnectFour, type GameModeType } from './hooks/useConnectFour';
import { MainMenu } from './components/MainMenu';
import { GameBoard } from './components/GameBoard';
import { ScoreCard } from './components/ScoreCard';
import { GameControls } from './components/GameControls';
import { PauseModal } from './components/PauseModal';
import { sound } from './components/SoundManager';

// Import new game boards and portal dashboard
import { ArcadeDashboard, type SelectedGameType } from './components/ArcadeDashboard';
import { TicTacToeBoard } from './games/tic-tac-toe/TicTacToeBoard';
import { MemoryBoard } from './games/memory/MemoryBoard';
import { RpsBoard } from './games/rock-paper-scissors/RpsBoard';

function App() {
  // Main Router State: 'arcade_menu' or a specific game id
  const [activeScreen, setActiveScreen] = useState<SelectedGameType | 'arcade_menu'>('arcade_menu');
  const [globalMuted, setGlobalMuted] = useState(false);

  // Connect Four game hook
  const {
    board: c4Board,
    turn: c4Turn,
    gameMode: c4Mode,
    cpuDifficulty: c4CpuDiff,
    winner: c4Winner,
    winningLine: c4WinningLine,
    scores: c4Scores,
    isCpuThinking: c4CpuThinking,
    timeLeft: c4TimeLeft,
    isPaused: c4Paused,
    setIsPaused: c4SetPaused,
    dropDisc: c4Drop,
    resetGame: c4Reset,
    resetScores: c4ResetScores,
    startGame: c4Start,
    returnToMenu: c4Quit,
  } = useConnectFour();

  // Universal Mute Toggle syncer
  const handleToggleSound = useCallback(() => {
    const nextState = !globalMuted;
    setGlobalMuted(nextState);
    sound.setMuted(nextState);
  }, [globalMuted]);

  const handleStartConnectFour = (mode: GameModeType, diff = c4CpuDiff) => {
    c4Start(mode, diff);
  };

  const handleQuitConnectFour = () => {
    c4Quit(); // reset connect four state
    setActiveScreen('arcade_menu');
  };

  return (
    <>
      {/* Ambient background decoration */}
      <div className="bg-ambient-glow" />

      {/* Screen Router */}
      {activeScreen === 'arcade_menu' && (
        <ArcadeDashboard
          onSelectGame={(game) => {
            sound.playWoosh();
            setActiveScreen(game);
          }}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      {activeScreen === 'connect_four' && (
        c4Mode === 'menu' ? (
          <div className="game-layout-container">
            <MainMenu onStartGame={handleStartConnectFour} />
            <button 
              className="menu-btn secondary-btn back-portal-btn" 
              onClick={() => setActiveScreen('arcade_menu')}
              style={{ maxWidth: '480px', margin: '-10px auto 0', width: '90%', borderRadius: '18px', padding: '16px' }}
            >
              <span className="icon">◀</span>
              BACK TO ARCADE PORTAL
            </button>
          </div>
        ) : (
          <div className="game-layout-container">
            {/* Header controls inside Connect Four */}
            <GameControls
              turn={c4Turn}
              timeLeft={c4TimeLeft}
              winner={c4Winner}
              gameMode={c4Mode}
              isCpuThinking={c4CpuThinking}
              onOpenMenu={() => c4SetPaused(true)}
              onRestart={c4Reset}
              onPlayAgain={c4Reset}
            />

            {/* Scoreboards & Play Canvas */}
            <div className="game-play-area">
              <div className="scoreboards-wrapper">
                <ScoreCard
                  label="PLAYER 1"
                  score={c4Scores.player1}
                  isActive={c4Turn === 1 && !c4Winner}
                  playerType={1}
                />
                
                <ScoreCard
                  label="TIES"
                  score={c4Scores.ties}
                  isActive={false}
                  playerType="tie"
                />

                <ScoreCard
                  label={c4Mode === 'pve' ? 'CPU' : 'PLAYER 2'}
                  score={c4Scores.player2}
                  isActive={c4Turn === 2 && !c4Winner}
                  playerType={2}
                  isCpu={c4Mode === 'pve'}
                />
              </div>

              <GameBoard
                board={c4Board}
                turn={c4Turn}
                winner={c4Winner}
                winningLine={c4WinningLine}
                isCpuThinking={c4CpuThinking}
                onDropDisc={c4Drop}
              />
            </div>

            {/* settings dialog */}
            <PauseModal
              isOpen={c4Paused}
              soundMuted={globalMuted}
              onToggleSound={handleToggleSound}
              onResume={() => c4SetPaused(false)}
              onRestart={c4Reset}
              onResetScores={c4ResetScores}
              onQuit={handleQuitConnectFour}
            />
          </div>
        )
      )}

      {activeScreen === 'tic_tac_toe' && (
        <TicTacToeBoard
          onBackToArcade={() => setActiveScreen('arcade_menu')}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      {activeScreen === 'memory' && (
        <MemoryBoard
          onBackToArcade={() => setActiveScreen('arcade_menu')}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      {activeScreen === 'rock_paper_scissors' && (
        <RpsBoard
          onBackToArcade={() => setActiveScreen('arcade_menu')}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}
    </>
  );
}

export default App;
