import { useState, useEffect, useCallback, useRef } from 'react';
import { sound } from '../../components/SoundManager';

export type BoardType = (number | null)[][];
export type GameModeType = 'menu' | 'pvp' | 'pve';
export type DifficultyType = 'easy' | 'hard';

const ROWS = 6;
const COLS = 7;
const TURN_TIME_LIMIT = 30; // 30 seconds per turn

export const useConnectFour = () => {
  const [board, setBoard] = useState<BoardType>(
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [gameMode, setGameMode] = useState<GameModeType>('menu');
  const [cpuDifficulty, setCpuDifficulty] = useState<DifficultyType>('hard');
  const [turn, setTurn] = useState<1 | 2>(1);
  const [winner, setWinner] = useState<1 | 2 | 'draw' | null>(null);
  const [winningLine, setWinningLine] = useState<[number, number][] | null>(null);
  const [scores, setScores] = useState({ player1: 0, player2: 0, ties: 0 });
  const [isCpuThinking, setIsCpuThinking] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TURN_TIME_LIMIT);
  const [isPaused, setIsPaused] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sound control syncer
  const toggleMuted = useCallback(() => {
    const nextState = !soundMuted;
    setSoundMuted(nextState);
    sound.setMuted(nextState);
  }, [soundMuted]);

  // Check if a move is possible in a column
  const getLowestEmptyRow = (colIndex: number, currentBoard: BoardType): number => {
    for (let r = ROWS - 1; r >= 0; r--) {
      if (currentBoard[r][colIndex] === null) {
        return r;
      }
    }
    return -1;
  };

  // Check for win conditions
  const checkWin = useCallback((currentBoard: BoardType): { winner: 1 | 2 | null; line: [number, number][] | null } => {
    // 1. Horizontal
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        const val = currentBoard[r][c];
        if (val && val === currentBoard[r][c + 1] && val === currentBoard[r][c + 2] && val === currentBoard[r][c + 3]) {
          return { winner: val as 1 | 2, line: [[r, c], [r, c + 1], [r, c + 2], [r, c + 3]] };
        }
      }
    }

    // 2. Vertical
    for (let r = 0; r < ROWS - 3; r++) {
      for (let c = 0; c < COLS; c++) {
        const val = currentBoard[r][c];
        if (val && val === currentBoard[r + 1][c] && val === currentBoard[r + 2][c] && val === currentBoard[r + 3][c]) {
          return { winner: val as 1 | 2, line: [[r, c], [r + 1, c], [r + 2, c], [r + 3, c]] };
        }
      }
    }

    // 3. Diagonal down-right (\)
    for (let r = 0; r < ROWS - 3; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        const val = currentBoard[r][c];
        if (val && val === currentBoard[r + 1][c + 1] && val === currentBoard[r + 2][c + 2] && val === currentBoard[r + 3][c + 3]) {
          return { winner: val as 1 | 2, line: [[r, c], [r + 1, c + 1], [r + 2, c + 2], [r + 3, c + 3]] };
        }
      }
    }

    // 4. Diagonal up-right (/)
    for (let r = 3; r < ROWS; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        const val = currentBoard[r][c];
        if (val && val === currentBoard[r - 1][c + 1] && val === currentBoard[r - 2][c + 2] && val === currentBoard[r - 3][c + 3]) {
          return { winner: val as 1 | 2, line: [[r, c], [r - 1, c + 1], [r - 2, c + 2], [r - 3, c + 3]] };
        }
      }
    }

    return { winner: null, line: null };
  }, []);

  // Check for a tie (draw)
  const checkDraw = (currentBoard: BoardType): boolean => {
    for (let c = 0; c < COLS; c++) {
      if (currentBoard[0][c] === null) {
        return false; // at least one open slot at the top row
      }
    }
    return true;
  };

  // Perform column drop
  const dropDisc = useCallback((colIndex: number): boolean => {
    if (winner || isCpuThinking || isPaused || gameMode === 'menu') return false;

    const row = getLowestEmptyRow(colIndex, board);
    if (row === -1) {
      sound.playError();
      return false; // Column is full
    }

    // Clone board
    const newBoard = board.map(r => [...r]);
    newBoard[row][colIndex] = turn;
    
    // Play drop sound
    sound.playDrop();

    // Update board state
    setBoard(newBoard);

    // Scan for results
    const winResult = checkWin(newBoard);
    if (winResult.winner) {
      setWinner(winResult.winner);
      setWinningLine(winResult.line);
      setScores(prev => ({
        ...prev,
        player1: winResult.winner === 1 ? prev.player1 + 1 : prev.player1,
        player2: winResult.winner === 2 ? prev.player2 + 1 : prev.player2,
      }));
      sound.playWin();
      if (timerRef.current) clearInterval(timerRef.current);
      return true;
    }

    if (checkDraw(newBoard)) {
      setWinner('draw');
      setScores(prev => ({ ...prev, ties: prev.ties + 1 }));
      if (timerRef.current) clearInterval(timerRef.current);
      return true;
    }

    // Switch turns
    const nextPlayer = turn === 1 ? 2 : 1;
    setTurn(nextPlayer);
    setTimeLeft(TURN_TIME_LIMIT);
    return true;
  }, [board, turn, winner, isCpuThinking, isPaused, gameMode, checkWin]);

  // Restart the current game but keep the scores
  const resetGame = useCallback(() => {
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setWinner(null);
    setWinningLine(null);
    setTurn(1);
    setTimeLeft(TURN_TIME_LIMIT);
    setIsCpuThinking(false);
    setIsPaused(false);
    sound.playWoosh();
  }, []);

  // Return to main menu
  const returnToMenu = useCallback(() => {
    setGameMode('menu');
    setIsPaused(false);
    sound.playWoosh();
  }, []);

  // Reset scores and current game
  const resetScores = useCallback(() => {
    setScores({ player1: 0, player2: 0, ties: 0 });
    resetGame();
  }, [resetGame]);

  // Start PvE or PvP game
  const startGame = useCallback((mode: GameModeType, diff: DifficultyType = 'hard') => {
    setGameMode(mode);
    setCpuDifficulty(diff);
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setWinner(null);
    setWinningLine(null);
    setTurn(1);
    setTimeLeft(TURN_TIME_LIMIT);
    setIsCpuThinking(false);
    setIsPaused(false);
    sound.playWoosh();
  }, []);

  // Evaluates how valuable it is to place player type (1 or 2) in coordinates [row, col]
  const evaluateLineStretch = (row: number, col: number, player: number, currentBoard: BoardType): number => {
    let score = 0;

    const checkLine = (rDir: number, cDir: number) => {
      let count = 1;
      let openEnds = 0;

      let r = row + rDir;
      let c = col + cDir;
      while (r >= 0 && r < ROWS && c >= 0 && c < COLS && currentBoard[r][c] === player) {
        count++;
        r += rDir;
        c += cDir;
      }
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && currentBoard[r][c] === null) {
        openEnds++;
      }

      r = row - rDir;
      c = col - cDir;
      while (r >= 0 && r < ROWS && c >= 0 && c < COLS && currentBoard[r][c] === player) {
        count++;
        r -= rDir;
        c -= cDir;
      }
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && currentBoard[r][c] === null) {
        openEnds++;
      }

      if (count >= 4) return 100;
      if (count === 3 && openEnds > 0) return openEnds === 2 ? 15 : 8;
      if (count === 2 && openEnds > 0) return openEnds === 2 ? 4 : 2;
      return 0;
    };

    score += checkLine(0, 1);
    score += checkLine(1, 0);
    score += checkLine(1, 1);
    score += checkLine(-1, 1);

    return score;
  };

  // CPU IA Heuristics
  const makeCpuMove = useCallback(() => {
    if (winner || isPaused || gameMode !== 'pve') return;

    setIsCpuThinking(true);

    // Artificial thinking timeout (600ms to 1000ms feels premium)
    const thinkingDelay = 600 + Math.random() * 400;

    setTimeout(() => {
      let chosenCol = -1;

      if (cpuDifficulty === 'easy') {
        // EASY AI: Picks a random column that isn't full
        const validCols: number[] = [];
        for (let c = 0; c < COLS; c++) {
          if (getLowestEmptyRow(c, board) !== -1) {
            validCols.push(c);
          }
        }
        if (validCols.length > 0) {
          chosenCol = validCols[Math.floor(Math.random() * validCols.length)];
        }
      } else {
        // SMART AI (Hard)
        // 1. Can CPU (Player 2) win in 1 move?
        for (let c = 0; c < COLS; c++) {
          const r = getLowestEmptyRow(c, board);
          if (r !== -1) {
            const tempBoard = board.map(row => [...row]);
            tempBoard[r][c] = 2; // CPU piece
            if (checkWin(tempBoard).winner === 2) {
              chosenCol = c;
              break;
            }
          }
        }

        // 2. Can Opponent (Player 1) win in 1 move? If so, block them!
        if (chosenCol === -1) {
          for (let c = 0; c < COLS; c++) {
            const r = getLowestEmptyRow(c, board);
            if (r !== -1) {
              const tempBoard = board.map(row => [...row]);
              tempBoard[r][c] = 1; // Human piece
              if (checkWin(tempBoard).winner === 1) {
                chosenCol = c;
                break;
              }
            }
          }
        }

        // 3. Prevent dropping a piece that allows the opponent to win immediately above it!
        // We evaluate each valid column and score them
        if (chosenCol === -1) {
          const colScores = Array(COLS).fill(0);
          const validCols: number[] = [];

          for (let c = 0; c < COLS; c++) {
            const r = getLowestEmptyRow(c, board);
            if (r !== -1) {
              validCols.push(c);
              
              // Score based on position: column 3 (center) is the best, then cols 2 and 4, then 1 and 5, then 0 and 6.
              const distFromCenter = Math.abs(c - 3);
              colScores[c] += (3 - distFromCenter) * 2; // Center column bonus

              // Check if opponent would win if CPU drops here (we don't want to play there!)
              if (r > 0) {
                const tempBoard = board.map(row => [...row]);
                tempBoard[r][c] = 2; // Simulated CPU drop
                tempBoard[r - 1][c] = 1; // Opponent drops right on top of us
                if (checkWin(tempBoard).winner === 1) {
                  colScores[c] -= 50; // Heavy penalty for giving win opportunity
                }
              }

              // Evaluate groups of pieces we can form or block
              // Horizontal groups check
              colScores[c] += evaluateLineStretch(r, c, 2, board); // CPU offensive groupings
              colScores[c] += evaluateLineStretch(r, c, 1, board) * 0.8; // Block human groupings
            } else {
              colScores[c] = -999; // Column full
            }
          }

          // Pick column with highest score
          if (validCols.length > 0) {
            let maxScore = -99999;
            chosenCol = validCols[0];
            
            validCols.forEach(c => {
              if (colScores[c] > maxScore) {
                maxScore = colScores[c];
                chosenCol = c;
              }
            });
          }
        }
      }

      if (chosenCol !== -1) {
        setIsCpuThinking(false);
        dropDisc(chosenCol);
      } else {
        setIsCpuThinking(false);
      }
    }, thinkingDelay);
  }, [board, winner, isPaused, gameMode, cpuDifficulty, checkWin, dropDisc]);

  // Turn timer countdown and automatic switch
  useEffect(() => {
    if (gameMode === 'menu' || winner || isPaused || isCpuThinking) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Time expired! Play tick warning and switch turns
          sound.playError();
          setTurn(t => (t === 1 ? 2 : 1));
          return TURN_TIME_LIMIT;
        }

        // Play subtle tick warning when time is running out (<= 5 seconds)
        if (prev <= 6) {
          sound.playTick();
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameMode, winner, isPaused, isCpuThinking, turn]);

  // CPU Move Trigger
  useEffect(() => {
    if (gameMode === 'pve' && turn === 2 && !winner && !isPaused && !isCpuThinking) {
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
    timeLeft,
    isPaused,
    soundMuted,
    toggleMuted,
    setIsPaused,
    dropDisc,
    resetGame,
    resetScores,
    startGame,
    returnToMenu,
    getLowestEmptyRow,
    ROWS,
    COLS,
  };
};
