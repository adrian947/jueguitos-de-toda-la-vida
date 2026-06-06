import React, { useState, useEffect, useRef } from 'react';
import type { BoardType } from '../hooks/useConnectFour';

interface GameBoardProps {
  board: BoardType;
  turn: 1 | 2;
  winner: 1 | 2 | 'draw' | null;
  winningLine: [number, number][] | null;
  isCpuThinking: boolean;
  onDropDisc: (colIndex: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  turn,
  winner,
  winningLine,
  isCpuThinking,
  onDropDisc,
}) => {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [kbSelectedCol, setKbSelectedCol] = useState<number>(3); // start in center for keyboard
  const boardRef = useRef<HTMLDivElement>(null);

  const ROWS = board.length;
  const COLS = board[0].length;

  // Determine if a cell is part of the winning line
  const isWinningCell = (r: number, c: number): boolean => {
    if (!winningLine) return false;
    return winningLine.some(([wr, wc]) => wr === r && wc === c);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (winner || isCpuThinking) return;

      if (e.key === 'ArrowLeft') {
        setKbSelectedCol(prev => (prev > 0 ? prev - 1 : COLS - 1));
        e.preventDefault();
      } else if (e.key === 'ArrowRight') {
        setKbSelectedCol(prev => (prev < COLS - 1 ? prev + 1 : 0));
        e.preventDefault();
      } else if (e.key === 'Enter' || e.key === ' ') {
        onDropDisc(kbSelectedCol);
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [kbSelectedCol, winner, isCpuThinking, onDropDisc, COLS]);

  // Sync mouse hover with keyboard selection when moving mouse
  const handleMouseEnterColumn = (colIdx: number) => {
    setHoveredCol(colIdx);
    setKbSelectedCol(colIdx);
  };

  const handleMouseLeaveBoard = () => {
    setHoveredCol(null);
  };

  const handleClickColumn = (colIdx: number) => {
    if (isCpuThinking) return;
    onDropDisc(colIdx);
  };

  return (
    <div className="board-outer-container">
      {/* Dynamic Hover Indicator (Floats above active column) */}
      <div className="hover-indicator-area">
        {hoveredCol !== null && !winner && !isCpuThinking && (
          <div 
            className={`hover-disc player-${turn}`}
            style={{ 
              left: `${(hoveredCol * 100) / COLS + 50 / COLS}%`,
              transform: 'translateX(-50%)'
            }}
          >
            {/* Down arrow marker inside hover element */}
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M12 5v14M19 12l-7 7-7-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      {/* The main Connect Four board structure */}
      <div 
        ref={boardRef}
        className={`game-board-container ${isCpuThinking ? 'cpu-disabled' : ''}`}
        onMouseLeave={handleMouseLeaveBoard}
      >
        {/* Background slot shadow holes */}
        <div className="board-background-slots">
          {Array(ROWS).fill(null).map((_, r) => (
            <div key={`bg-row-${r}`} className="board-row">
              {Array(COLS).fill(null).map((_, c) => (
                <div key={`bg-cell-${r}-${c}`} className="board-cell-bg" />
              ))}
            </div>
          ))}
        </div>

        {/* Dynamic dropping discs layer */}
        <div className="board-discs-layer">
          {board.map((row, rIdx) => 
            row.map((cellVal, cIdx) => {
              if (cellVal === null) return null;
              
              const winning = isWinningCell(rIdx, cIdx);
              return (
                <div
                  key={`disc-${rIdx}-${cIdx}`}
                  className={`board-disc player-${cellVal} ${winning ? 'winning-disc' : ''}`}
                  style={{
                    top: `${(rIdx * 100) / ROWS}%`,
                    left: `${(cIdx * 100) / COLS}%`,
                    width: `${100 / COLS}%`,
                    height: `${100 / ROWS}%`
                  }}
                >
                  <div className="disc-inner">
                    {/* Ring highlight inside the disc */}
                    <div className="disc-ring" />
                    
                    {/* Pulsing crown/star/dot if it's the winning combination */}
                    {winning && (
                      <div className="win-marker">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                          <circle cx="12" cy="12" r="6" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Front Plate Grid with punched circular cutouts */}
        <div className="board-front-plate">
          {Array(ROWS).fill(null).map((_, r) => (
            <div key={`fp-row-${r}`} className="board-row">
              {Array(COLS).fill(null).map((_, c) => {
                const isSelected = kbSelectedCol === c && hoveredCol !== null && !winner;
                return (
                  <div 
                    key={`fp-cell-${r}-${c}`} 
                    className={`board-cell-front ${isSelected ? 'col-selected' : ''}`}
                    onClick={() => handleClickColumn(c)}
                    onMouseEnter={() => handleMouseEnterColumn(c)}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* Keyboard Focus Ring Guide */}
        {hoveredCol === null && !winner && !isCpuThinking && (
          <div 
            className="keyboard-focus-column"
            style={{
              left: `${(kbSelectedCol * 100) / COLS}%`,
              width: `${100 / COLS}%`
            }}
          />
        )}
      </div>

      {/* CPU is Thinking overlay status bar */}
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
  );
};
