import { motion, AnimatePresence } from 'framer-motion';
import { Language, translations } from '@/data/characters';
import { Mascot } from './Mascot';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';
import { AnswerButtons } from './AnswerButtons';
import { GuessReveal } from './GuessReveal';
import { Confetti } from './Confetti';

interface GameEngine {
  gameState: {
    isPlaying: boolean;
    currentQuestionIndex: number;
    askedQuestions: string[];
    characterScores: Map<string, number>;
    questionCount: number;
    confidence: number;
    topGuess: any;
    isGuessing: boolean;
    hasGuessed: boolean;
    wasCorrect: boolean | null;
    finalQuestionCount: number;
  };
  currentQuestion: any;
  topCandidates: any[];
  startGame: () => void;
  answerQuestion: (answer: 'yes' | 'no' | 'probably' | 'probablyNot' | 'dontKnow') => void;
  confirmGuess: (isCorrect: boolean) => void;
  continueAfterWrongGuess: () => void;
  resetGame: () => void;
}

interface GameScreenProps {
  language: Language;
  onReset: () => void;
  gameEngine: GameEngine;
}

export const GameScreen = ({ language, onReset, gameEngine }: GameScreenProps) => {
  const {
    gameState,
    currentQuestion,
    answerQuestion,
    confirmGuess,
    continueAfterWrongGuess,
    resetGame,
  } = gameEngine;

  const t = translations[language];

  const handlePlayAgain = () => {
    resetGame();
    onReset();
  };

  const handleCorrectGuess = () => {
    confirmGuess(true);
  };

  const handleWrongGuess = () => {
    confirmGuess(false);
    setTimeout(() => {
      continueAfterWrongGuess();
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center min-h-[80vh] px-4 py-8"
    >
      {/* Confetti for correct guess */}
      <Confetti isActive={gameState.wasCorrect === true} />

      {/* Header with mascot */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center mb-6"
      >
        <h1 className="text-3xl md:text-4xl font-display font-bold text-primary text-glow-cyan mb-4">
          {t.title}
        </h1>
        <Mascot 
          size="medium" 
          isThinking={!gameState.isGuessing && gameState.questionCount > 0}
          isHappy={gameState.wasCorrect === true}
        />
      </motion.div>

      {/* Progress bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full mb-8"
      >
        <ProgressBar
          confidence={gameState.confidence}
          questionCount={gameState.questionCount}
        />
      </motion.div>

      {/* Main content area */}
      <div className="flex-1 w-full flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {gameState.isGuessing || gameState.hasGuessed ? (
            <GuessReveal
              key="guess"
              character={gameState.topGuess}
              language={language}
              onCorrect={handleCorrectGuess}
              onWrong={handleWrongGuess}
              wasCorrect={gameState.wasCorrect}
              questionCount={gameState.finalQuestionCount}
              onPlayAgain={handlePlayAgain}
            />
          ) : (
            <motion.div
              key="question"
              className="w-full flex flex-col items-center gap-8"
            >
              <QuestionCard
                question={currentQuestion}
                questionNumber={gameState.questionCount + 1}
                language={language}
              />
              <AnswerButtons
                onAnswer={answerQuestion}
                language={language}
                disabled={!currentQuestion}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
