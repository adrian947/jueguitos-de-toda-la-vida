import React from 'react';
import { useConnectFour, type GameModeType } from './useConnectFour';
import { MainMenu } from './MainMenu';
import { GameBoard } from './GameBoard';
import { GameControls } from './GameControls';
import { ScoreCard } from '../../components/ScoreCard';
import { PauseModal } from '../../components/PauseModal';

interface ConnectFourBoardProps {
  onBackToArcade: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}

export const ConnectFourBoard: React.FC<ConnectFourBoardProps> = ({
  onBackToArcade,
  soundMuted,
  onToggleSound,
}) => {
  const {
    board,
    turn,
    gameMode,
    cpuDifficulty,
    winner,
    winningLine,
    scores,
    isCpuThinking,
    timeLeft,
    isPaused,
    setIsPaused,
    dropDisc,
    resetGame,
    resetScores,
    startGame,
    returnToMenu,
  } = useConnectFour();

  const handleStart = (mode: GameModeType, diff = cpuDifficulty) => {
    startGame(mode, diff);
  };

  const handleQuit = () => {
    returnToMenu();
    onBackToArcade();
  };

  if (gameMode === 'menu') {
    return (
      <div className="game-layout-container">
        <MainMenu onStartGame={handleStart} onBackToArcade={onBackToArcade} />
      </div>
    );
  }

  return (
    <div className="game-layout-container">
      {/* Header controls inside Connect Four */}
      <GameControls
        turn={turn}
        timeLeft={timeLeft}
        winner={winner}
        gameMode={gameMode}
        isCpuThinking={isCpuThinking}
        onOpenMenu={() => setIsPaused(true)}
        onRestart={resetGame}
        onPlayAgain={resetGame}
      />

      {/* Scoreboards & Play Canvas */}
      <div className="game-play-area">
        <div className="scoreboards-wrapper">
          <ScoreCard
            label="PLAYER 1"
            score={scores.player1}
            isActive={turn === 1 && !winner}
            playerType={1}
          />

          <ScoreCard
            label="TIES"
            score={scores.ties}
            isActive={false}
            playerType="tie"
          />

          <ScoreCard
            label={gameMode === 'pve' ? 'CPU' : 'PLAYER 2'}
            score={scores.player2}
            isActive={turn === 2 && !winner}
            playerType={2}
            isCpu={gameMode === 'pve'}
          />
        </div>

        <GameBoard
          board={board}
          turn={turn}
          winner={winner}
          winningLine={winningLine}
          isCpuThinking={isCpuThinking}
          onDropDisc={dropDisc}
        />
      </div>

      {/* settings dialog */}
      <PauseModal
        isOpen={isPaused}
        soundMuted={soundMuted}
        onToggleSound={onToggleSound}
        onResume={() => setIsPaused(false)}
        onRestart={resetGame}
        onResetScores={resetScores}
        onQuit={handleQuit}
      />
    </div>
  );
};
