import { useState, useCallback } from 'react';
import { sound } from '../../components/SoundManager';

export type RpsChoiceType = 'rock' | 'paper' | 'scissors' | 'lizard' | 'spock';
export type RpsStageType = 'select' | 'waiting' | 'result';
export type RpsResultType = 'win' | 'lose' | 'tie';

// Outcome matrix: key beats values
const OUTCOMES: Record<string, string[]> = {
  scissors: ['paper', 'lizard'],
  paper: ['rock', 'spock'],
  rock: ['lizard', 'scissors'],
  lizard: ['spock', 'paper'],
  spock: ['scissors', 'rock']
};

export const useRps = () => {
  const [score, setScore] = useState(0);
  const [gameMode, setGameMode] = useState<'classic' | 'bonus'>('bonus');
  const [stage, setStage] = useState<RpsStageType>('select');
  const [playerChoice, setPlayerChoice] = useState<RpsChoiceType | null>(null);
  const [cpuChoice, setCpuChoice] = useState<RpsChoiceType | null>(null);
  const [result, setResult] = useState<RpsResultType | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Restart match scores
  const resetScores = useCallback(() => {
    setScore(0);
    setStage('select');
    setPlayerChoice(null);
    setCpuChoice(null);
    setResult(null);
  }, []);

  const makeChoice = useCallback((choice: RpsChoiceType) => {
    if (stage !== 'select') return;

    sound.playRpsWoosh();
    setPlayerChoice(choice);
    setStage('waiting');

    // Simulate CPU "loading/thinking" delay
    const delay = 1000 + Math.random() * 500;
    setTimeout(() => {
      const choices: RpsChoiceType[] = gameMode === 'classic' 
        ? ['paper', 'scissors', 'rock']
        : ['paper', 'scissors', 'rock', 'lizard', 'spock'];
      
      const randomCpuChoice = choices[Math.floor(Math.random() * choices.length)];
      setCpuChoice(randomCpuChoice);

      // Evaluate result
      let outcome: RpsResultType;
      if (choice === randomCpuChoice) {
        outcome = 'tie';
      } else if (OUTCOMES[choice].includes(randomCpuChoice)) {
        outcome = 'win';
      } else {
        outcome = 'lose';
      }

      setResult(outcome);
      setStage('result');

      // Update persisted scores
      if (outcome === 'win') {
        setScore(prev => prev + 1);
        sound.playWin();
      } else if (outcome === 'lose') {
        setScore(prev => Math.max(0, prev - 1)); // don't go below 0 for score
        sound.playError();
      } else {
        sound.playTick();
      }
    }, delay);
  }, [stage, gameMode]);

  const playAgain = useCallback(() => {
    setStage('select');
    setPlayerChoice(null);
    setCpuChoice(null);
    setResult(null);
    sound.playWoosh();
  }, []);

  const changeMode = useCallback((mode: 'classic' | 'bonus') => {
    setGameMode(mode);
    resetScores();
    sound.playWoosh();
  }, [resetScores]);

  return {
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
    resetScores,
  };
};
