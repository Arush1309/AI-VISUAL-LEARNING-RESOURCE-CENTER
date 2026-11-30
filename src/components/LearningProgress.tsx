import React from 'react';
import { BookCheck, Bookmark, Layers, RotateCcw, Award } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_TOPICS } from '../data/topicsIndex';

export const LearningProgress: React.FC = () => {
  const { studyData, navigate } = useLearning();

  const totalTopics = ALL_TOPICS.length;
  const completedLessons = studyData.completedLessons.length;
  const knownCards = studyData.knownFlashcards.length;
  const revisionCards = studyData.revisionFlashcards.length;
  const bookmarkedCount =
    studyData.bookmarkedFlashcards.length + studyData.bookmarkedResources.length;

  const quizEntries = Object.values(studyData.quizScores);
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((sum, q) => sum + q.score / Math.max(1, q.total), 0) /
            quizEntries.length) *
            100
        )
      : 0;

  const overallMasteryPct = Math.round(
    ((completedLessons * 0.5 + knownCards * 0.5) / totalTopics) * 100
  );

  const stats = [
    {
      label: 'Lessons Completed',
      value: `${completedLessons}/${totalTopics}`,
      subtext: `${Math.round((completedLessons / totalTopics) * 100)}% of curriculum`,
      icon: <BookCheck className="w-4 h-4 text-[#5A7B70]" />,
      onClick: () => navigate({ view: 'library' }),
    },
    {
      label: 'Flashcards Known',
      value: `${knownCards}/${totalTopics}`,
      subtext: `${revisionCards} flagged for revision`,
      icon: <Layers className="w-4 h-4 text-[#182D3B]" />,
      onClick: () => navigate({ view: 'flashcards' }),
    },
    {
      label: 'Quiz Accuracy',
      value: quizEntries.length > 0 ? `${avgQuizPct}%` : '—',
      subtext: `${quizEntries.length} topic quizzes scored`,
      icon: <Award className="w-4 h-4 text-[#B88649]" />,
      onClick: () => navigate({ view: 'library' }),
    },
    {
      label: 'Saved Items',
      value: `${bookmarkedCount}`,
      subtext: `${studyData.savedStudyNotes.length} notes in binder`,
      icon: <Bookmark className="w-4 h-4 text-[#5A7B70]" />,
      onClick: () => navigate({ view: 'saved' }),
    },
  ];

  return (
    <section aria-label="Learning progress summary" className="space-y-4">
      <div className="bg-white/80 border border-[#182D3B]/10 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-[#182D3B]">Overall Curriculum Mastery</h2>
            <p className="text-xs text-[#182D3B]/65 mt-0.5">
              Combines completed study pages and known flashcards across {totalTopics} core AI topics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {revisionCards > 0 && (
              <button
                type="button"
                onClick={() => navigate({ view: 'flashcards' })}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B88649] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Review {revisionCards} cards</span>
              </button>
            )}
            <span className="font-mono text-lg font-bold text-[#182D3B] tabular-nums">
              {overallMasteryPct}%
            </span>
          </div>
        </div>
        <div className="w-full h-2.5 rounded-full bg-[#DCE8E4] overflow-hidden">
          <div
            className="h-full bg-[#73968A] transition-all duration-300"
            style={{ width: `${overallMasteryPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={stat.onClick}
            className="text-left bg-white/80 hover:bg-white border border-[#182D3B]/10 rounded-xl p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182D3B]"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-[#182D3B]/65">{stat.label}</span>
              {stat.icon}
            </div>
            <div className="font-mono text-2xl font-bold text-[#182D3B] tabular-nums">
              {stat.value}
            </div>
            <p className="text-xs text-[#182D3B]/60 mt-1">{stat.subtext}</p>
          </button>
        ))}
      </div>
    </section>
  );
};
