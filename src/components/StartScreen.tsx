import { motion } from 'framer-motion';
import { Language, translations } from '@/data/characters';
import { Mascot } from './Mascot';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

interface StartScreenProps {
  language: Language;
  onStart: () => void;
}

export const StartScreen = ({ language, onStart }: StartScreenProps) => {
  const t = translations[language];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center"
    >
      {/* Logo/Title */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-2"
      >
        <h1 className="text-6xl md:text-8xl font-display font-bold text-glow-cyan text-primary">
          {t.title}
        </h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-xl md:text-2xl text-muted-foreground font-display mb-8"
      >
        {t.subtitle}
      </motion.p>

      {/* Mascot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
        className="mb-8"
      >
        <Mascot size="large" />
      </motion.div>

      {/* Instructions */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-lg text-muted-foreground mb-8 max-w-md"
      >
        {t.thinkCharacter}
      </motion.p>

      {/* Start Button */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Button
          onClick={onStart}
          size="lg"
          className="px-12 py-8 text-2xl font-display rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-90 transition-all box-glow-cyan"
        >
          <Play className="mr-3 h-8 w-8" />
          {t.startGame}
        </Button>
      </motion.div>

      {/* Founder credit */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-sm text-muted-foreground/60"
      >
        {t.founder}
      </motion.p>
    </motion.div>
  );
};
