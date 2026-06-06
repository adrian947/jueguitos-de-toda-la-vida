import { useState, useEffect, useCallback, useRef } from 'react';
import { sound } from '../../components/SoundManager';

export interface CardType {
  id: number;
  value: string | number;
  isFlipped: boolean;
  isMatched: boolean;
}

export type MemoryThemeType = 'numbers' | 'icons';
export type MemoryGridSizeType = 16 | 36;

const ICONS_LIST = [
  '⚓', '⭐', '❤️', '🌙', '☀️', '☁️', '✈️', '🚀',
  '🌎', '🔥', '🔔', '📷', '🎁', '☂️', '🎵', '🔑',
  '🚩', '🌲'
];

export const useMemoryGame = () => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]); // indices of active flips
  const [playerCount, setPlayerCount] = useState<number>(1);
  const [playersScores, setPlayersScores] = useState<number[]>([0]);
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState<number>(0);
  const [theme, setTheme] = useState<MemoryThemeType>('icons');
  const [gridSize, setGridSize] = useState<MemoryGridSizeType>(16);

  // Single player states
  const [movesCount, setMovesCount] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generate and shuffle board cards
  const initializeGame = useCallback((
    numPlayers: number = playerCount,
    gameTheme: MemoryThemeType = theme,
    size: MemoryGridSizeType = gridSize
  ) => {
    // Stop old timers
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const pairCount = size / 2;
    let baseValues: (string | number)[] = [];

    if (gameTheme === 'numbers') {
      // Numbers from 1 to pairCount
      for (let i = 1; i <= pairCount; i++) {
        baseValues.push(i);
      }
    } else {
      // Take first pairCount icons
      baseValues = ICONS_LIST.slice(0, pairCount);
    }

    // Duplicate values to create pairs
    const doubleValues = [...baseValues, ...baseValues];

    // Shuffle (Fisher-Yates)
    for (let i = doubleValues.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [doubleValues[i], doubleValues[j]] = [doubleValues[j], doubleValues[i]];
    }

    const newCards: CardType[] = doubleValues.map((val, idx) => ({
      id: idx,
      value: val,
      isFlipped: false,
      isMatched: false
    }));

    setCards(newCards);
    setSelectedCards([]);
    setPlayerCount(numPlayers);
    setPlayersScores(Array(numPlayers).fill(0));
    setCurrentPlayerIdx(0);
    setTheme(gameTheme);
    setGridSize(size);
    setMovesCount(0);
    setTimeElapsed(0);
    setIsPlaying(false);
    setGameOver(false);
    setIsPaused(false);
    
    sound.playWoosh();
  }, [playerCount, theme, gridSize]);

  // Handle card click
  const flipCard = useCallback((cardIndex: number) => {
    if (
      cards[cardIndex].isFlipped ||
      cards[cardIndex].isMatched ||
      selectedCards.length >= 2 ||
      gameOver ||
      isPaused
    ) {
      return;
    }

    // Start timer on first flip in single player
    if (playerCount === 1 && !isPlaying && movesCount === 0) {
      setIsPlaying(true);
    }

    // Flip sound
    sound.playCardFlip();

    // Flip selected card
    const updatedCards = [...cards];
    updatedCards[cardIndex].isFlipped = true;
    setCards(updatedCards);

    const nextSelected = [...selectedCards, cardIndex];
    setSelectedCards(nextSelected);

    // If 2nd card flipped, evaluate match
    if (nextSelected.length === 2) {
      const [firstIdx, secondIdx] = nextSelected;
      const card1 = cards[firstIdx];
      const card2 = cards[secondIdx];

      if (playerCount === 1) {
        setMovesCount(prev => prev + 1);
      }

      if (card1.value === card2.value) {
        // MATCH FOUND!
        setTimeout(() => {
          const matchedCards = updatedCards.map((c, idx) => {
            if (idx === firstIdx || idx === secondIdx) {
              return { ...c, isMatched: true };
            }
            return c;
          });
          setCards(matchedCards);
          setSelectedCards([]);

          // Sound match
          sound.playCardMatch();

          // Increment active player score
          setPlayersScores(prev => {
            const nextScores = [...prev];
            nextScores[currentPlayerIdx] += 1;
            return nextScores;
          });

          // Scan game over: check if all matched
          const isFinished = matchedCards.every(c => c.isMatched);
          if (isFinished) {
            setGameOver(true);
            setIsPlaying(false);
            sound.playWin();
            if (timerRef.current) clearInterval(timerRef.current);
          }
        }, 300);
      } else {
        // NO MATCH!
        setTimeout(() => {
          // Flip back down
          const flippedDownCards = updatedCards.map((c, idx) => {
            if (idx === firstIdx || idx === secondIdx) {
              return { ...c, isFlipped: false };
            }
            return c;
          });
          setCards(flippedDownCards);
          setSelectedCards([]);

          // Switch turns to next player in multi-player
          if (playerCount > 1) {
            setCurrentPlayerIdx(prev => (prev + 1) % playerCount);
          }
        }, 900);
      }
    }
  }, [cards, selectedCards, playerCount, currentPlayerIdx, isPlaying, movesCount, gameOver, isPaused]);

  // Restart round
  const resetGame = useCallback(() => {
    initializeGame(playerCount, theme, gridSize);
  }, [initializeGame, playerCount, theme, gridSize]);

  // Reset scores and full setup
  const resetScores = useCallback(() => {
    initializeGame(playerCount, theme, gridSize);
  }, [initializeGame, playerCount, theme, gridSize]);

  // Single-player stopwatch clock
  useEffect(() => {
    if (isPlaying && !gameOver && !isPaused && playerCount === 1) {
      timerRef.current = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, gameOver, isPaused, playerCount]);

  return {
    cards,
    selectedCards,
    playerCount,
    playersScores,
    currentPlayerIdx,
    theme,
    gridSize,
    movesCount,
    timeElapsed,
    gameOver,
    isPaused,
    setIsPaused,
    initializeGame,
    flipCard,
    resetGame,
    resetScores,
  };
};
