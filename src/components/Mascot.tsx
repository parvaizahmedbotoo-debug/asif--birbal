import { motion } from 'framer-motion';

interface MascotProps {
  isThinking?: boolean;
  isHappy?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const Mascot = ({ isThinking = false, isHappy = false, size = 'large' }: MascotProps) => {
  const sizeClasses = {
    small: 'w-24 h-24',
    medium: 'w-40 h-40',
    large: 'w-56 h-56',
  };

  return (
    <motion.div
      className={`${sizeClasses[size]} relative`}
      animate={isThinking ? { y: [0, -10, 0] } : { y: [0, -20, 0] }}
      transition={{
        duration: isThinking ? 0.8 : 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl animate-pulse-glow" />
      
      {/* Main orb body */}
      <motion.div 
        className="relative w-full h-full rounded-full bg-gradient-to-br from-neon-cyan via-secondary to-neon-magenta p-1"
        animate={isHappy ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-card via-card/80 to-muted flex items-center justify-center relative overflow-hidden">
          {/* Inner glow */}
          <div className="absolute inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-xl" />
          
          {/* Face container */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-2">
            {/* Logo Text - Asif */}
            <motion.span
              className="font-display text-lg md:text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
              animate={isThinking ? { opacity: [1, 0.5, 1] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Asif
            </motion.span>
            
            {/* Eyes */}
            <div className="flex gap-4">
              <motion.div
                className={`w-3 h-3 md:w-4 md:h-4 rounded-full ${isHappy ? 'bg-accent' : 'bg-primary'}`}
                animate={isThinking ? { scaleY: [1, 0.3, 1] } : {}}
                transition={{ duration: 0.3, repeat: isThinking ? Infinity : 0, repeatDelay: 2 }}
                style={{ boxShadow: isHappy ? 'var(--glow-gold)' : 'var(--glow-cyan)' }}
              />
              <motion.div
                className={`w-3 h-3 md:w-4 md:h-4 rounded-full ${isHappy ? 'bg-accent' : 'bg-primary'}`}
                animate={isThinking ? { scaleY: [1, 0.3, 1] } : {}}
                transition={{ duration: 0.3, repeat: isThinking ? Infinity : 0, repeatDelay: 2, delay: 0.1 }}
                style={{ boxShadow: isHappy ? 'var(--glow-gold)' : 'var(--glow-cyan)' }}
              />
            </div>
            
            {/* Mouth */}
            <motion.div 
              className={`h-1.5 rounded-full ${isHappy ? 'bg-accent w-8' : 'bg-primary w-5'}`}
              animate={isThinking ? { width: ['1.25rem', '1.5rem', '1.25rem'] } : {}}
              transition={{ duration: 1.5, repeat: isThinking ? Infinity : 0 }}
              style={{ boxShadow: isHappy ? 'var(--glow-gold)' : 'var(--glow-cyan)' }}
            />
          </div>

          {/* Thinking indicators */}
          {isThinking && (
            <div className="absolute top-2 right-2 flex gap-1">
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-accent"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          )}

          {/* Happy sparkles */}
          {isHappy && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-accent rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </>
          )}
        </div>
      </motion.div>

      {/* Floating particles around mascot */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-primary rounded-full"
            style={{
              left: '50%',
              top: '50%',
            }}
            animate={{
              x: [0, Math.cos(i * Math.PI / 4) * 60, 0],
              y: [0, Math.sin(i * Math.PI / 4) * 60, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};
