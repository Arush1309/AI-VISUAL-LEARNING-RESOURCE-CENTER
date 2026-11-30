import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { QuizAttemptRecord, QuizQuestion } from '../types/learning';

interface QuizSectionProps {
  topicSlug: string;
  topicTitle: string;
  questions: QuizQuestion[];
  previousBest?: QuizAttemptRecord;
  onCompleteQuiz: (score: number, total: number) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  topicSlug,
  topicTitle,
  questions,
  previousBest,
  onCompleteQuiz,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setSelectedAnswers({});
    setRevealedQuestions({});
    setQuizSubmitted(false);
  }, [topicSlug]);

  const answeredCount = Object.keys(revealedQuestions).length;
  const currentScore = questions.reduce((sum, q) => {
    return revealedQuestions[q.id] && selectedAnswers[q.id] === q.correctIndex ? sum + 1 : sum;
  }, 0);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (revealedQuestions[questionId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    setRevealedQuestions((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleFinishQuiz = () => {
    const allRevealed: Record<string, boolean> = {};
    questions.forEach((q) => {
      allRevealed[q.id] = true;
    });
    setRevealedQuestions(allRevealed);
    setQuizSubmitted(true);
    const finalScore = questions.reduce(
      (sum, q) => (selectedAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
      0
    );
    onCompleteQuiz(finalScore, questions.length);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setRevealedQuestions({});
    setQuizSubmitted(false);
  };

  return (
    <section id="section-quiz" className="no-print space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#182D3B]/10 pb-3">
        <div>
          <h2 className="text-2xl font-bold text-[#182D3B]">Knowledge Check Quiz</h2>
          <p className="text-sm text-[#182D3B]/70 mt-0.5">
            Test your understanding of {topicTitle} with instant feedback ({questions.length} questions).
          </p>
        </div>

        {previousBest && (
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A7B70] bg-[#DCE8E4]/65 px-3 py-1.5 rounded-lg tabular-nums">
            <Award className="w-4 h-4" />
            <span>
              Saved Score: {previousBest.score}/{previousBest.total}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = selectedAnswers[q.id];
          const isRevealed = Boolean(revealedQuestions[q.id]);
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl bg-white border border-[#182D3B]/12 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-[#182D3B] leading-snug">
                  <span className="font-mono text-xs text-[#5A7B70] mr-2">
                    Q{qIdx + 1}.
                  </span>
                  {q.question}
                </h3>
                {isRevealed && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isCorrect ? 'text-[#5A7B70]' : 'text-[#B88649]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Review</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isPickedThis = picked === optIdx;
                  const isRightAnswer = q.correctIndex === optIdx;

                  let styleClass =
                    'bg-[#F7F6F0] border-[#182D3B]/12 text-[#182D3B] hover:bg-[#DCE8E4]/50';
                  if (isRevealed) {
                    if (isRightAnswer) {
                      styleClass = 'bg-[#DCE8E4]/75 border-[#73968A] text-[#182D3B] font-medium';
                    } else if (isPickedThis) {
                      styleClass = 'bg-red-50 border-red-300 text-red-900';
                    } else {
                      styleClass = 'bg-[#F7F6F0]/60 border-[#182D3B]/8 text-[#182D3B]/60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${
                        isRevealed ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isRevealed && (
                <div className="p-3.5 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/10 text-xs sm:text-sm text-[#182D3B]/85 leading-relaxed">
                  <strong className="text-[#182D3B]">Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quiz Footer Controls & Score Summary */}
      <div className="rounded-xl bg-[#182D3B] text-[#F7F6F0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          {quizSubmitted || answeredCount === questions.length ? (
            <>
              <div className="text-xs text-[#D8A66A] font-semibold">Quiz Results</div>
              <div className="text-xl font-bold tabular-nums mt-0.5">
                You scored {currentScore} out of {questions.length} (
                {Math.round((currentScore / questions.length) * 100)}%)
              </div>
            </>
          ) : (
            <>
              <div className="text-xs text-[#DCE8E4]">
                Progress: <span className="font-mono tabular-nums">{answeredCount}/{questions.length}</span> questions answered
              </div>
              <div className="text-sm font-medium mt-0.5">
                Select an option above for instant feedback, then finish to save your score.
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#F7F6F0] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry Quiz</span>
          </button>

          {!quizSubmitted && (
            <button
              type="button"
              onClick={handleFinishQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#D8A66A] text-[#182D3B] hover:bg-[#D8A66A]/90 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Save Final Score</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
