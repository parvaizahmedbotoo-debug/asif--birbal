import { motion } from 'framer-motion';
import { Character, Language, translations } from '@/data/characters';
import { Button } from '@/components/ui/button';

interface GuessRevealProps {
  character: Character | null;
  language: Language;
  onCorrect: () => void;
  onWrong: () => void;
  wasCorrect?: boolean | null;
  questionCount?: number;
  onPlayAgain?: () => void;
}

export const GuessReveal = ({ 
  character, 
  language, 
  onCorrect, 
  onWrong, 
  wasCorrect,
  questionCount,
  onPlayAgain 
}: GuessRevealProps) => {
  const t = translations[language];

  if (!character) return null;

  const getName = () => {
    switch (language) {
      case 'hi': return character.nameHi || character.name;
      case 'bn': return character.nameBn || character.name;
      default: return character.name;
    }
  };

  const getDescription = () => {
    switch (language) {
      case 'hi': return character.descriptionHi || character.description;
      case 'bn': return character.descriptionBn || character.description;
      default: return character.description;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 rounded-3xl w-full max-w-md mx-auto text-center"
    >
      {wasCorrect === true ? (
        // Success state
        <>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="text-6xl mb-4"
          >
            🎉
          </motion.div>
          <h2 className="text-3xl font-display text-accent text-glow-gold mb-4">
            {t.correct}
          </h2>
          <p className="text-xl font-display text-foreground mb-2">{getName()}</p>
          <p className="text-muted-foreground mb-6">{getDescription()}</p>
          <div className="glass-card p-4 rounded-xl mb-6">
            <p className="text-lg">
              <span className="text-muted-foreground">{t.guessedIn} </span>
              <span className="text-primary font-display text-2xl text-glow-cyan">{questionCount}</span>
              <span className="text-muted-foreground"> {t.questions}</span>
            </p>
          </div>
          <Button
            onClick={onPlayAgain}
            className="w-full py-6 text-lg font-display bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          >
            {t.playAgain}
          </Button>
        </>
      ) : (
        // Guessing state
        <>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl mb-4"
          >
            🤔
          </motion.div>
          <h2 className="text-2xl font-display text-foreground mb-2">
            {t.isItQuestion}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">{t.isIt}...</p>
          
          {/* Character reveal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="neon-border p-6 rounded-2xl mb-6"
          >
            <h3 className="text-3xl font-display text-primary text-glow-cyan mb-2">
              {getName()}
            </h3>
            <p className="text-muted-foreground text-sm">{getDescription()}</p>
            <div className="mt-3">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
                {character.category} • {character.subcategory}
              </span>
            </div>
          </motion.div>

          {/* Answer buttons */}
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              onClick={onCorrect}
              className="py-4 rounded-xl font-display font-semibold bg-gradient-to-b from-emerald-500 to-emerald-600 text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}
            >
              ✓ {t.yes}
            </motion.button>
            <motion.button
              onClick={onWrong}
              className="py-4 rounded-xl font-display font-semibold bg-gradient-to-b from-rose-500 to-rose-600 text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ boxShadow: '0 0 20px rgba(244, 63, 94, 0.5)' }}
            >
              ✗ {t.no}
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
};
