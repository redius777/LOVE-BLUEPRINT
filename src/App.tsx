import { useState, useCallback } from 'react';
import type { AppStep, Scores, Question } from './types';
import { masterQuestions } from './data/questions';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';

const INITIAL_SCORES: Scores = { D: 0, I: 0, V: 0, S: 0 };

export default function App() {
  const [step, setStep] = useState<AppStep>('start');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);

  const startQuiz = useCallback(() => {
    const shuffled = [...masterQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setScores(INITIAL_SCORES);
    setCurrentIdx(0);
    setStep('quiz');
  }, []);

  const handleAnswer = useCallback(
    (value: number) => {
      const q = questions[currentIdx];
      const delta = q.reverse ? -value : value;
      setScores((prev) => ({ ...prev, [q.axis]: prev[q.axis] + delta }));

      if (currentIdx < questions.length - 1) {
        setCurrentIdx((i) => i + 1);
        window.scrollTo(0, 0);
      } else {
        setStep('result');
      }
    },
    [questions, currentIdx],
  );

  const handleRestart = useCallback(() => setStep('start'), []);

  if (step === 'start') return <StartScreen onStart={startQuiz} />;
  if (step === 'quiz') {
    return (
      <QuizScreen
        key={currentIdx}
        question={questions[currentIdx]}
        currentIdx={currentIdx}
        total={questions.length}
        onAnswer={handleAnswer}
      />
    );
  }
  return <ResultScreen scores={scores} onRestart={handleRestart} />;
}
