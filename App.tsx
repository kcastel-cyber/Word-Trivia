
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, Option, WordItem } from './types';
import { WORDS as DEFAULT_WORDS, COLORS } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import GameScreen from './components/GameScreen';
import SummaryScreen from './components/SummaryScreen';
import WordEditor from './components/WordEditor';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.WELCOME);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [customWords, setCustomWords] = useState<WordItem[]>([]);

  // Load custom words from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('trivia_custom_words');
    if (saved) {
      try {
        setCustomWords(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse custom words");
      }
    }
  }, []);

  const getActiveWords = () => customWords.length > 0 ? customWords : DEFAULT_WORDS;

  const generateQuestions = useCallback(() => {
    const activeWords = getActiveWords();
    const shuffledWords = [...activeWords].sort(() => Math.random() - 0.5);
    // Use up to 10 questions or the total number of words available
    const sessionWords = shuffledWords.slice(0, Math.min(10, activeWords.length));

    const newQuestions: Question[] = sessionWords.map((wordItem) => {
      // Find incorrect options
      const otherWords = activeWords
        .filter(w => w.word !== wordItem.word)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      
      const options: Option[] = [
        { word: wordItem.word, definition: wordItem.definition },
        ...otherWords.map(w => ({ word: w.word, definition: w.definition }))
      ].sort(() => Math.random() - 0.5);
      
      return {
        id: wordItem.id || Math.random(),
        correctWord: wordItem.word,
        correctDefinition: wordItem.definition,
        options
      };
    });
    setQuestions(newQuestions);
  }, [customWords]);

  const startGame = () => {
    generateQuestions();
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState(GameState.PLAYING);
  };

  const openEditor = () => {
    setGameState(GameState.EDIT_WORDS);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
      (window as any).confetti?.({
        particleCount: 80,
        spread: 50,
        origin: { y: 0.8 },
        colors: COLORS.rainbow,
        disableForReducedMotion: true
      });
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setGameState(GameState.SUMMARY);
      }
    }, 2000); 
  };

  const returnToMenu = () => {
    setGameState(GameState.WELCOME);
  };

  const saveCustomWords = (newWords: WordItem[]) => {
    setCustomWords(newWords);
    localStorage.setItem('trivia_custom_words', JSON.stringify(newWords));
    setGameState(GameState.WELCOME);
  };

  return (
    <div className="w-full min-h-screen">
      <main className="w-full flex items-center justify-center p-4">
        {gameState === GameState.WELCOME && (
          <WelcomeScreen onStart={startGame} onEditWords={openEditor} hasCustomWords={customWords.length > 0} />
        )}

        {gameState === GameState.PLAYING && questions.length > 0 && (
          <GameScreen 
            question={questions[currentQuestionIndex]} 
            currentIndex={currentQuestionIndex} 
            totalQuestions={questions.length} 
            onAnswer={handleAnswer} 
            score={score}
          />
        )}

        {gameState === GameState.SUMMARY && (
          <SummaryScreen 
            score={score} 
            total={questions.length} 
            onRestart={startGame} 
            onMenu={returnToMenu}
          />
        )}

        {gameState === GameState.EDIT_WORDS && (
          <WordEditor 
            initialWords={customWords} 
            onSave={saveCustomWords} 
            onCancel={returnToMenu} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
