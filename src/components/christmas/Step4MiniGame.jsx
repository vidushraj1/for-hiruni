import { useState } from 'react';
import { TRIVIA_QUESTIONS } from '../../data/christmasMemories';

export default function Step4MiniGame({ onComplete, onBack }) {
  const [qIndex, setQIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [score, setScore] = useState(0);

  const currentQ = TRIVIA_QUESTIONS[qIndex];
  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === currentQ.correctIndex;
  const isLast = qIndex === TRIVIA_QUESTIONS.length - 1;

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedIdx(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleContinue = () => {
    if (!isLast) {
      setQIndex((prev) => prev + 1);
      setSelectedIdx(null);
    } else {
      onComplete(score, TRIVIA_QUESTIONS.length);
    }
  };

  return (
    <div className="xmas-card">
      <p className="xmas-eyebrow">
        Chapter 3 • Quick “Us” Quiz ({qIndex + 1} of {TRIVIA_QUESTIONS.length})
      </p>
      <h1 className="xmas-title">How Well Do You Remember Us? 😏🎄</h1>

      <div className="xmas-quiz-box">
        <p className="xmas-quiz-question">{currentQ.question}</p>

        <div className="xmas-quiz-options">
          {currentQ.options.map((opt, idx) => {
            let stateClass = '';
            if (isAnswered) {
              if (idx === currentQ.correctIndex) stateClass = 'correct';
              else if (idx === selectedIdx) stateClass = 'wrong';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={isAnswered}
                className={`xmas-quiz-opt ${stateClass}`}
                onClick={() => handleSelect(idx)}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className={`xmas-quiz-feedback ${isCorrect ? 'correct' : 'wrong'}`}>
            {isCorrect ? currentQ.rightReply : currentQ.wrongReply}
          </div>
        )}
      </div>

      <div className="xmas-step-actions">
        <button type="button" className="xmas-btn-back" onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className="xmas-btn-primary"
          disabled={!isAnswered}
          onClick={handleContinue}
        >
          {isLast ? 'Read My Christmas Letter 💌 ➔' : 'Next Question ✨ ➔'}
        </button>
      </div>
    </div>
  );
}
