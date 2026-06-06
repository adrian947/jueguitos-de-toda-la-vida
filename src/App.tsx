import { useState, useCallback } from 'react';
import { sound } from './components/SoundManager';

// Import game boards and portal dashboard
import { ArcadeDashboard, type SelectedGameType } from './components/ArcadeDashboard';
import { ConnectFourBoard } from './games/connect-four/ConnectFourBoard';
import { TicTacToeBoard } from './games/tic-tac-toe/TicTacToeBoard';
import { MemoryBoard } from './games/memory/MemoryBoard';
import { RpsBoard } from './games/rock-paper-scissors/RpsBoard';

function App() {
  // Main Router State: 'arcade_menu' or a specific game id
  const [activeScreen, setActiveScreen] = useState<SelectedGameType | 'arcade_menu'>('arcade_menu');
  const [globalMuted, setGlobalMuted] = useState(false);

  // Universal Mute Toggle syncer
  const handleToggleSound = useCallback(() => {
    const nextState = !globalMuted;
    setGlobalMuted(nextState);
    sound.setMuted(nextState);
  }, [globalMuted]);

  const backToArcade = () => setActiveScreen('arcade_menu');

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
        <ConnectFourBoard
          onBackToArcade={backToArcade}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      {activeScreen === 'tic_tac_toe' && (
        <TicTacToeBoard
          onBackToArcade={backToArcade}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      {activeScreen === 'memory' && (
        <MemoryBoard
          onBackToArcade={backToArcade}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}

      {activeScreen === 'rock_paper_scissors' && (
        <RpsBoard
          onBackToArcade={backToArcade}
          soundMuted={globalMuted}
          onToggleSound={handleToggleSound}
        />
      )}
    </>
  );
}

export default App;
