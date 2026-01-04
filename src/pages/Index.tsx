import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Language } from '@/data/characters';
import { Starfield } from '@/components/Starfield';
import { LanguageSelector } from '@/components/LanguageSelector';
import { StartScreen } from '@/components/StartScreen';
import { GameScreen } from '@/components/GameScreen';
import { useGameEngine } from '@/hooks/useGameEngine';

const Index = () => {
  const [language, setLanguage] = useState<Language>('en');
  const gameEngine = useGameEngine();
  const { gameState, startGame, resetGame } = gameEngine;

  const handleStart = () => {
    startGame();
  };

  const handleReset = () => {
    resetGame();
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated starfield background */}
      <Starfield />

      {/* Language selector */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSelector
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto py-8">
        <AnimatePresence mode="wait">
          {!gameState.isPlaying ? (
            <StartScreen
              key="start"
              language={language}
              onStart={handleStart}
            />
          ) : (
            <GameScreen
              key="game"
              language={language}
              onReset={handleReset}
              gameEngine={gameEngine}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
