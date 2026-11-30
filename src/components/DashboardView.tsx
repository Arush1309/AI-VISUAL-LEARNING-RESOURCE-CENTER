import React from 'react';
import { ArrowRight, BookOpen, Layers, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import {
  ALL_TOPICS,
  CORE_AI_CURRICULUM_SLUGS,
  getTopicBySlug,
} from '../data/topicsIndex';
import { LearningProgress } from './LearningProgress';
import { TopicIllustration } from './TopicIllustration';

export const DashboardView: React.FC = () => {
  const { user, navigate, studyData } = useLearning();

  const coreTopics = CORE_AI_CURRICULUM_SLUGS.map((slug) => getTopicBySlug(slug)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t)
  );

  const revisionTopics = studyData.revisionFlashcards
    .map((slug) => getTopicBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-12">
      {/* Welcome & Focal CTA Banner */}
      <section className="rounded-2xl bg-[#182D3B] text-[#F7F6F0] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <p className="text-xs font-semibold text-[#D8A66A]">
            {user ? `Welcome back, ${user.name}` : 'Welcome to VISUAL LEARN'}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Master AI Concepts Visually, From Flashcards to Primary Sources
          </h1>
          <p className="text-sm sm:text-base text-[#DCE8E4]/90 max-w-2xl leading-relaxed">
            Every flashcard opens into structured study notes, interactive diagrams, verified external university lectures and documentation, and topic quizzes.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate({ view: 'flashcards' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#D8A66A] text-[#182D3B] hover:bg-[#D8A66A]/90 transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>Practice Flashcards</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'library' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-white/10 text-[#F7F6F0] hover:bg-white/20 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse All {ALL_TOPICS.length} Study Pages</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 hidden sm:block">
          <TopicIllustration
            imageUrl="/src/assets/images/edu_ai_foundations_1796033319221.jpg"
            title="VISUAL LEARN Core AI Curriculum"
            category="AI Foundations"
            className="w-full h-44 rounded-xl border-white/15"
          />
        </div>
      </section>

      {/* Progress Overview */}
      <LearningProgress />

      {/* Resume & Revision Row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#5A7B70]" />
              <h2 className="text-base font-bold text-[#182D3B]">Recently Studied Topics</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'library' })}
              className="text-xs font-semibold text-[#5A7B70] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          {studyData.recentTopics.length === 0 ? (
            <p className="text-sm text-[#182D3B]/65 py-4">
              Select any topic below to start studying. Your recently visited lessons will appear here automatically.
            </p>
          ) : (
            <div className="space-y-2">
              {studyData.recentTopics.slice(0, 4).map((entry) => {
                const topic = getTopicBySlug(entry.slug);
                if (!topic) return null;
                const done = studyData.completedLessons.includes(topic.slug);
                return (
                  <button
                    key={topic.slug}
                    type="button"
                    onClick={() => navigate({ view: 'topic', slug: topic.slug })}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F7F6F0] hover:bg-[#DCE8E4]/65 border border-[#182D3B]/8 text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#182D3B] truncate">{topic.title}</div>
                      <div className="text-xs text-[#182D3B]/60">
                        {topic.category} · {topic.estimatedTime}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {done && <CheckCircle2 className="w-4 h-4 text-[#5A7B70]" />}
                      <ArrowRight className="w-4 h-4 text-[#182D3B]/50" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#B88649]" />
              <h2 className="text-base font-bold text-[#182D3B]">Cards Flagged for Revision</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'flashcards' })}
              className="text-xs font-semibold text-[#5A7B70] hover:underline cursor-pointer"
            >
              Open Deck
            </button>
          </div>

          {revisionTopics.length === 0 ? (
            <p className="text-sm text-[#182D3B]/65 py-4">
              No flashcards flagged for revision right now. Use &ldquo;Need Revision&rdquo; on any flashcard back to build a focused review queue.
            </p>
          ) : (
            <div className="space-y-2">
              {revisionTopics.map((topic) => (
                <button
                  key={topic.slug}
                  type="button"
                  onClick={() => navigate({ view: 'topic', slug: topic.slug })}
                  className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#D8A66A]/15 hover:bg-[#D8A66A]/25 border border-[#D8A66A]/35 text-left transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#182D3B] truncate">{topic.title}</div>
                    <div className="text-xs text-[#182D3B]/70 truncate">
                      {topic.flashcard.question}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#B88649] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Core AI Learning Path (9 Highlighted Topics) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#182D3B]/10 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#182D3B]">
              Core AI &amp; LLM Learning Path
            </h2>
            <p className="text-sm text-[#182D3B]/70">
              Follow the structured sequence from Artificial Intelligence fundamentals to Responsible AI.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'library' })}
            className="text-xs font-semibold text-[#5A7B70] hover:underline cursor-pointer shrink-0"
          >
            Explore all {ALL_TOPICS.length} topics →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreTopics.map((topic, idx) => {
            const done = studyData.completedLessons.includes(topic.slug);
            const quiz = studyData.quizScores[topic.slug];
            return (
              <article
                key={topic.slug}
                className="flex flex-col justify-between rounded-xl bg-white border border-[#182D3B]/12 overflow-hidden hover:border-[#73968A]/70 transition-colors"
              >
                <TopicIllustration
                  imageUrl={topic.illustrationUrl}
                  title={topic.title}
                  category={topic.category}
                  className="w-full h-36 border-0 border-b border-[#182D3B]/10"
                />
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#182D3B]/65">
                      <span className="font-mono font-semibold text-[#5A7B70]">
                        0{idx + 1} · {topic.difficulty}
                      </span>
                      <span className="tabular-nums">{topic.estimatedTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#182D3B]">{topic.title}</h3>
                    <p className="text-xs text-[#182D3B]/75 line-clamp-2 leading-relaxed">
                      {topic.overview.definition}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#182D3B]/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#5A7B70]">
                      {done
                        ? 'Completed'
                        : quiz
                        ? `Quiz ${quiz.score}/${quiz.total}`
                        : `${topic.resources.length} verified resources`}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'topic', slug: topic.slug })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer"
                    >
                      <span>Study Topic</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
