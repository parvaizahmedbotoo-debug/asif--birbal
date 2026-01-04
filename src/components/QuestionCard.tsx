import { motion } from 'framer-motion';
import { Question } from '@/data/questions';
import { Language, translations } from '@/data/characters';

interface QuestionCardProps {
  question: Question | null;
  questionNumber: number;
  language: Language;
}

export const QuestionCard = ({ question, questionNumber, language }: QuestionCardProps) => {
  const t = translations[language];

  if (!question) return null;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 md:p-8 rounded-2xl w-full max-w-lg mx-auto"
    >
      {/* Question number badge */}
      <div className="flex justify-center mb-4">
        <span className="px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-display">
          {t.questionNumber} #{questionNumber}
        </span>
      </div>

      {/* Question text */}
      <h2 className="text-xl md:text-2xl font-display text-center text-foreground leading-relaxed">
        {question.text[language]}
      </h2>
    </motion.div>
  );
};
