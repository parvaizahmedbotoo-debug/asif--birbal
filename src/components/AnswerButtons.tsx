import { motion } from 'framer-motion';
import { translations, Language } from '@/data/characters';
import { AnswerType } from '@/hooks/useGameEngine';

interface AnswerButtonsProps {
  onAnswer: (answer: AnswerType) => void;
  language: Language;
  disabled?: boolean;
}

export const AnswerButtons = ({ onAnswer, language, disabled = false }: AnswerButtonsProps) => {
  const t = translations[language];

  const buttons: { type: AnswerType; label: string; color: string; glow: string }[] = [
    { type: 'yes', label: t.yes, color: 'from-emerald-500 to-emerald-600', glow: '0 0 20px rgba(16, 185, 129, 0.5)' },
    { type: 'probably', label: t.probably, color: 'from-primary to-cyan-600', glow: 'var(--glow-cyan)' },
    { type: 'dontKnow', label: t.dontKnow, color: 'from-muted to-muted-foreground/30', glow: 'none' },
    { type: 'probablyNot', label: t.probablyNot, color: 'from-orange-500 to-orange-600', glow: '0 0 20px rgba(249, 115, 22, 0.5)' },
    { type: 'no', label: t.no, color: 'from-rose-500 to-rose-600', glow: '0 0 20px rgba(244, 63, 94, 0.5)' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 w-full max-w-2xl mx-auto">
      {buttons.map((button, index) => (
        <motion.button
          key={button.type}
          onClick={() => !disabled && onAnswer(button.type)}
          disabled={disabled}
          className={`
            relative px-4 py-4 md:py-6 rounded-xl font-display font-semibold text-sm md:text-base
            bg-gradient-to-b ${button.color}
            text-white
            transition-all duration-300
            disabled:opacity-50 disabled:cursor-not-allowed
            ${button.type === 'dontKnow' ? 'col-span-2 md:col-span-1' : ''}
          `}
          style={{ boxShadow: disabled ? 'none' : button.glow }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={disabled ? {} : { scale: 1.05, y: -2 }}
          whileTap={disabled ? {} : { scale: 0.95 }}
        >
          {/* Shine effect */}
          <div className="absolute inset-0 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent h-1/2" />
          </div>
          <span className="relative z-10">{button.label}</span>
        </motion.button>
      ))}
    </div>
  );
};
