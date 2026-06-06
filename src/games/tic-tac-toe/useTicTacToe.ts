import { useState, useEffect, useCallback } from 'react';
import { sound } from '../../components/SoundManager';

export type TicBoardType = (string | null)[];
export type TicTurnType = 'X' | 'O';
export type TicModeType = 'pvp' | 'pve';

const WIN_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
  [0, 4, 8], [2, 4, 6]             // Diagonal
];

function checkVictory(currentBoard: TicBoardType): { winner: TicTurnType | 'draw' | null; line: number[] | null } {
  for (const combo of WIN_COMBOS) {
    const [a, b, c] = combo;
    if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
      return { winner: currentBoard[a] as TicTurnType, line: combo };
    }
  }
  if (currentBoard.every(cell => cell !== null)) {
    return { winner: 'draw', line: null };
  }
  return { winner: null, line: null };
}

function minimax(tempBoard: TicBoardType, depth: number, isMaximizing: boolean): number {
  const result = checkVictory(tempBoard);
  if (result.winner === 'O') return 10 - depth;
  if (result.winner === 'X') return depth - 10;
  if (result.winner === 'draw') return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (tempBoard[i] === null) {
        tempBoard[i] = 'O';
        const score = minimax(tempBoard, depth + 1, false);
        tempBoard[i] = null;
        bestScore = Math.max(bestScore, score);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (tempBoard[i] === null) {
        tempBoard[i] = 'X';
        const score = minimax(tempBoard, depth + 1, true);
        tempBoard[i] = null;
        bestScore = Math.min(bestScore, score);
      }
    }
    return bestScore;
  }
}

export const useTicTacToe = () => {
  const [board, setBoard] = useState<TicBoardType>(Array(9).fill(null));
  const [turn, setTurn] = useState<TicTurnType>('X');
  const [gameMode, setGameMode] = useState<TicModeType>('pve');
  const [cpuDifficulty, setCpuDifficulty] = useState<'easy' | 'hard'>('hard');
  const [winner, setWinner] = useState<TicTurnType | 'draw' | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [scores, setScores] = useState({ x: 0, o: 0, ties: 0 });
  const [isCpuThinking, setIsCpuThinking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const placeMark = useCallback((cellIndex: number): boolean => {
    if (board[cellIndex] || winner || isCpuThinking || isPaused) return false;

    if (turn === 'X') {
      sound.playXPlace();
    } else {
      sound.playOPlace();
    }

    const newBoard = [...board];
    newBoard[cellIndex] = turn;
    setBoard(newBoard);

    const result = checkVictory(newBoard);
    if (result.winner) {
      setWinner(result.winner);
      setWinningLine(result.line);
      setScores(prev => ({
        ...prev,
        x: result.winner === 'X' ? prev.x + 1 : prev.x,
        o: result.winner === 'O' ? prev.o + 1 : prev.o,
        ties: result.winner === 'draw' ? prev.ties + 1 : prev.ties,
      }));
      if (result.winner === 'draw') {
        sound.playError();
      } else {
        sound.playWin();
      }
      return true;
    }

    setTurn(turn === 'X' ? 'O' : 'X');
    return true;
  }, [board, turn, winner, isCpuThinking, isPaused]);

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setTurn('X');
    setWinner(null);
    setWinningLine(null);
    setIsCpuThinking(false);
    setIsPaused(false);
    sound.playWoosh();
  }, []);

  const resetScores = useCallback(() => {
    setScores({ x: 0, o: 0, ties: 0 });
    resetGame();
  }, [resetGame]);

  const startGame = useCallback((mode: TicModeType, diff: 'easy' | 'hard' = 'hard') => {
    setGameMode(mode);
    setCpuDifficulty(diff);
    setBoard(Array(9).fill(null));
    setTurn('X');
    setWinner(null);
    setWinningLine(null);
    setIsCpuThinking(false);
    setIsPaused(false);
    sound.playWoosh();
  }, []);

  const makeCpuMove = useCallback(() => {
    if (winner || isPaused || gameMode !== 'pve') return;

    setIsCpuThinking(true);
    const delay = 500 + Math.random() * 400;

    setTimeout(() => {
      let chosenCell = -1;
      const emptyCells = board.map((val, idx) => val === null ? idx : -1).filter(idx => idx !== -1);

      if (emptyCells.length > 0) {
        if (cpuDifficulty === 'easy') {
          chosenCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        } else {
          let bestScore = -Infinity;
          for (let i = 0; i < 9; i++) {
            if (board[i] === null) {
              const tempBoard = [...board];
              tempBoard[i] = 'O';
              const score = minimax(tempBoard, 0, false);
              if (score > bestScore) {
                bestScore = score;
                chosenCell = i;
              }
            }
          }
        }
      }

      setIsCpuThinking(false);
      if (chosenCell !== -1) {
        sound.playOPlace();
        const newBoard = [...board];
        newBoard[chosenCell] = 'O';
        setBoard(newBoard);

        const result = checkVictory(newBoard);
        if (result.winner) {
          setWinner(result.winner);
          setWinningLine(result.line);
          setScores(prev => ({
            ...prev,
            x: result.winner === 'X' ? prev.x + 1 : prev.x,
            o: result.winner === 'O' ? prev.o + 1 : prev.o,
            ties: result.winner === 'draw' ? prev.ties + 1 : prev.ties,
          }));
          if (result.winner === 'draw') {
            sound.playError();
          } else {
            sound.playWin();
          }
        } else {
          setTurn('X');
        }
      }
    }, delay);
  }, [board, winner, isPaused, gameMode, cpuDifficulty]);

  useEffect(() => {
    if (gameMode === 'pve' && turn === 'O' && !winner && !isPaused && !isCpuThinking) {
      const id = setTimeout(() => makeCpuMove(), 0);
      return () => clearTimeout(id);
    }
  }, [turn, gameMode, winner, isPaused, isCpuThinking, makeCpuMove]);

  return {
    board,
    turn,
    gameMode,
    cpuDifficulty,
    winner,
    winningLine,
    scores,
    isCpuThinking,
    isPaused,
    setIsPaused,
    placeMark,
    resetGame,
    resetScores,
    startGame,
  };
};
