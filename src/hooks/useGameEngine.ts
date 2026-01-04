import { useState, useCallback, useMemo } from 'react';
import { characters, Character, Language } from '@/data/characters';
import { questions, Question } from '@/data/questions';

export type AnswerType = 'yes' | 'no' | 'probably' | 'probablyNot' | 'dontKnow';

interface CharacterScore {
  character: Character;
  score: number;
  probability: number;
}

interface GameState {
  isPlaying: boolean;
  currentQuestionIndex: number;
  askedQuestions: string[];
  characterScores: Map<string, number>;
  questionCount: number;
  confidence: number;
  topGuess: Character | null;
  isGuessing: boolean;
  hasGuessed: boolean;
  wasCorrect: boolean | null;
  finalQuestionCount: number;
}

const CONFIDENCE_THRESHOLD = 0.75;
const MAX_QUESTIONS = 15;

export const useGameEngine = () => {
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    currentQuestionIndex: 0,
    askedQuestions: [],
    characterScores: new Map(),
    questionCount: 0,
    confidence: 0,
    topGuess: null,
    isGuessing: false,
    hasGuessed: false,
    wasCorrect: null,
    finalQuestionCount: 0,
  });

  // Initialize character scores
  const initializeScores = useCallback(() => {
    const scores = new Map<string, number>();
    characters.forEach(char => {
      scores.set(char.id, 1); // Start with equal probability
    });
    return scores;
  }, []);

  // Calculate probabilities from scores
  const calculateProbabilities = useCallback((scores: Map<string, number>): CharacterScore[] => {
    const totalScore = Array.from(scores.values()).reduce((sum, s) => sum + Math.max(s, 0.001), 0);
    
    return characters.map(char => ({
      character: char,
      score: scores.get(char.id) || 0,
      probability: Math.max(scores.get(char.id) || 0, 0.001) / totalScore
    })).sort((a, b) => b.probability - a.probability);
  }, []);

  // Get the best next question using entropy-based selection
  const getBestQuestion = useCallback((askedQuestions: string[], scores: Map<string, number>): Question | null => {
    const availableQuestions = questions.filter(q => !askedQuestions.includes(q.id));
    
    if (availableQuestions.length === 0) return null;

    // Calculate information gain for each question
    const questionScores = availableQuestions.map(question => {
      const probabilities = calculateProbabilities(scores);
      
      // Count how many characters have each attribute
      let yesCount = 0;
      let noCount = 0;
      
      probabilities.forEach(({ character, probability }) => {
        const attrValue = getAttributeValue(character, question.attribute);
        if (attrValue === true) {
          yesCount += probability;
        } else if (attrValue === false) {
          noCount += probability;
        }
      });
      
      // Calculate entropy (closer to 0.5 split = higher entropy = better question)
      const total = yesCount + noCount;
      if (total === 0) return { question, score: 0 };
      
      const pYes = yesCount / total;
      const pNo = noCount / total;
      
      // Binary entropy formula
      const entropy = pYes > 0 && pNo > 0 
        ? -(pYes * Math.log2(pYes) + pNo * Math.log2(pNo))
        : 0;
      
      return {
        question,
        score: entropy * question.weight
      };
    });

    // Sort by score and return the best question
    questionScores.sort((a, b) => b.score - a.score);
    return questionScores[0]?.question || null;
  }, [calculateProbabilities]);

  // Get attribute value from character
  const getAttributeValue = (character: Character, attribute: string): boolean | string | null => {
    if (attribute === 'gender') {
      return character.gender === 'male';
    }
    if (attribute === 'isAlive') {
      return character.isAlive;
    }
    if (attribute === 'nationality') {
      return character.nationality === 'Indian';
    }
    if (attribute === 'isFictional') {
      return !character.attributes.isFictional; // Negated because question asks if REAL
    }
    
    // Check in attributes object
    if (attribute in character.attributes) {
      return character.attributes[attribute as keyof typeof character.attributes];
    }
    
    return null;
  };

  // Update scores based on answer
  const updateScores = useCallback((
    currentScores: Map<string, number>,
    question: Question,
    answer: AnswerType
  ): Map<string, number> => {
    const newScores = new Map(currentScores);
    
    const multipliers: Record<AnswerType, { yes: number; no: number; unknown: number }> = {
      yes: { yes: 2.0, no: 0.2, unknown: 1.0 },
      no: { yes: 0.2, no: 2.0, unknown: 1.0 },
      probably: { yes: 1.5, no: 0.5, unknown: 1.0 },
      probablyNot: { yes: 0.5, no: 1.5, unknown: 1.0 },
      dontKnow: { yes: 1.0, no: 1.0, unknown: 1.0 },
    };

    characters.forEach(char => {
      const currentScore = newScores.get(char.id) || 1;
      const attrValue = getAttributeValue(char, question.attribute);
      
      let multiplier = 1.0;
      if (attrValue === true) {
        multiplier = multipliers[answer].yes;
      } else if (attrValue === false) {
        multiplier = multipliers[answer].no;
      } else {
        multiplier = multipliers[answer].unknown;
      }
      
      newScores.set(char.id, Math.max(currentScore * multiplier, 0.001));
    });

    return newScores;
  }, []);

  // Start a new game
  const startGame = useCallback(() => {
    setGameState({
      isPlaying: true,
      currentQuestionIndex: 0,
      askedQuestions: [],
      characterScores: initializeScores(),
      questionCount: 0,
      confidence: 0,
      topGuess: null,
      isGuessing: false,
      hasGuessed: false,
      wasCorrect: null,
      finalQuestionCount: 0,
    });
  }, [initializeScores]);

  // Answer a question
  const answerQuestion = useCallback((answer: AnswerType) => {
    setGameState(prev => {
      const currentQuestion = getBestQuestion(prev.askedQuestions, prev.characterScores);
      if (!currentQuestion) return prev;

      const newScores = updateScores(prev.characterScores, currentQuestion, answer);
      const newAskedQuestions = [...prev.askedQuestions, currentQuestion.id];
      const newQuestionCount = prev.questionCount + 1;
      
      // Calculate new probabilities
      const probabilities = calculateProbabilities(newScores);
      const topCandidate = probabilities[0];
      const newConfidence = topCandidate.probability;

      // Check if we should guess
      const shouldGuess = newConfidence >= CONFIDENCE_THRESHOLD || newQuestionCount >= MAX_QUESTIONS;

      return {
        ...prev,
        askedQuestions: newAskedQuestions,
        characterScores: newScores,
        questionCount: newQuestionCount,
        confidence: newConfidence,
        topGuess: topCandidate.character,
        isGuessing: shouldGuess,
      };
    });
  }, [getBestQuestion, updateScores, calculateProbabilities]);

  // Confirm or deny the guess
  const confirmGuess = useCallback((isCorrect: boolean) => {
    setGameState(prev => ({
      ...prev,
      hasGuessed: true,
      wasCorrect: isCorrect,
      finalQuestionCount: prev.questionCount,
      isGuessing: !isCorrect, // If wrong, continue guessing
    }));
  }, []);

  // Continue after wrong guess
  const continueAfterWrongGuess = useCallback(() => {
    setGameState(prev => {
      // Reduce score of wrong guess significantly
      const newScores = new Map(prev.characterScores);
      if (prev.topGuess) {
        newScores.set(prev.topGuess.id, 0.001);
      }
      
      const probabilities = calculateProbabilities(newScores);
      const topCandidate = probabilities[0];

      return {
        ...prev,
        characterScores: newScores,
        topGuess: topCandidate.character,
        confidence: topCandidate.probability,
        isGuessing: false,
        hasGuessed: false,
        wasCorrect: null,
      };
    });
  }, [calculateProbabilities]);

  // Reset game
  const resetGame = useCallback(() => {
    setGameState({
      isPlaying: false,
      currentQuestionIndex: 0,
      askedQuestions: [],
      characterScores: new Map(),
      questionCount: 0,
      confidence: 0,
      topGuess: null,
      isGuessing: false,
      hasGuessed: false,
      wasCorrect: null,
      finalQuestionCount: 0,
    });
  }, []);

  // Get current question
  const currentQuestion = useMemo(() => {
    if (!gameState.isPlaying || gameState.isGuessing) return null;
    return getBestQuestion(gameState.askedQuestions, gameState.characterScores);
  }, [gameState.isPlaying, gameState.isGuessing, gameState.askedQuestions, gameState.characterScores, getBestQuestion]);

  // Get top candidates
  const topCandidates = useMemo(() => {
    return calculateProbabilities(gameState.characterScores).slice(0, 5);
  }, [gameState.characterScores, calculateProbabilities]);

  return {
    gameState,
    currentQuestion,
    topCandidates,
    startGame,
    answerQuestion,
    confirmGuess,
    continueAfterWrongGuess,
    resetGame,
  };
};
