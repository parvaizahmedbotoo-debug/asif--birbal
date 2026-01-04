import { motion } from 'framer-motion';

interface ProgressBarProps {
  confidence: number;
  questionCount: number;
  maxQuestions?: number;
}

export const ProgressBar = ({ confidence, questionCount, maxQuestions = 20 }: ProgressBarProps) => {
  const confidencePercent = Math.round(confidence * 100);
  const questionProgress = (questionCount / maxQuestions) * 100;

  return (
    <div className="w-full max-w-md mx-auto space-y-3">
      {/* Confidence bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Confidence</span>
          <span className="text-primary font-semibold text-glow-cyan">{confidencePercent}%</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden relative">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 50%, hsl(var(--accent)) 100%)`,
            }}
            initial={{ width: 0 }}
            animate={{ width: `${confidencePercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          {/* Glow effect */}
          <motion.div
            className="absolute top-0 h-full w-8 opacity-50"
            style={{
              background: 'linear-gradient(90deg, transparent, white, transparent)',
            }}
            animate={{ x: ['-100%', '400%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>

      {/* Question counter */}
      <div className="flex justify-center gap-1">
        {Array.from({ length: maxQuestions }, (_, i) => (
          <motion.div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i < questionCount
                ? 'w-3 bg-primary box-glow-cyan'
                : i === questionCount
                ? 'w-3 bg-accent animate-pulse'
                : 'w-1.5 bg-muted'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.02 }}
          />
        ))}
      </div>
    </div>
  );
};
