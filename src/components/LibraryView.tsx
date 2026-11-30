import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, BookOpen } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_CATEGORIES, ALL_TOPICS } from '../data/topicsIndex';
import { DifficultyLevel, TopicCategory } from '../types/learning';

export const LibraryView: React.FC = () => {
  const { navigate, studyData } = useLearning();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'All' | TopicCategory>('All');
  const [diffFilter, setDiffFilter] = useState<'All' | DifficultyLevel>('All');

  const topics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_TOPICS.filter((t) => {
      const catOk = catFilter === 'All' || t.category === catFilter;
      const diffOk = diffFilter === 'All' || t.difficulty === diffFilter;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.overview.definition.toLowerCase().includes(q) ||
        t.flashcard.keywords.some((k) => k.toLowerCase().includes(q));
      return catOk && diffOk && qOk;
    });
  }, [search, catFilter, diffFilter]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="border-b border-[#182D3B]/10 pb-4">
        <p className="text-xs font-semibold text-[#5A7B70] mb-1">Complete Curriculum Index</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182D3B]">Study Library</h1>
        <p className="text-sm text-[#182D3B]/70 mt-1">
          Every topic pairs an interactive flashcard with detailed notes, visual diagrams, verified external resources, and a knowledge check quiz.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-xl bg-white border border-[#182D3B]/12 p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#182D3B]/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter topics or keywords..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
          />
        </div>
        <div className="md:col-span-4">
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as 'All' | TopicCategory)}
            aria-label="Filter library by category"
            className="w-full px-3 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B]"
          >
            <option value="All">All Categories</option>
            {ALL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value as 'All' | DifficultyLevel)}
            aria-label="Filter library by difficulty"
            className="w-full px-3 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B]"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {topics.length === 0 ? (
        <div className="rounded-xl bg-white border border-[#182D3B]/12 p-10 text-center space-y-3">
          <BookOpen className="w-7 h-7 text-[#5A7B70] mx-auto" />
          <h2 className="text-base font-bold text-[#182D3B]">No study pages match your search</h2>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCatFilter('All');
              setDiffFilter('All');
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic) => {
            const done = studyData.completedLessons.includes(topic.slug);
            const quiz = studyData.quizScores[topic.slug];
            return (
              <article
                key={topic.slug}
                className="flex flex-col justify-between rounded-xl bg-white border border-[#182D3B]/12 p-5 hover:border-[#73968A]/60 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#182D3B]/65">
                    <span className="font-semibold text-[#5A7B70]">{topic.category}</span>
                    <span className="tabular-nums">{topic.difficulty} · {topic.estimatedTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#182D3B]">{topic.title}</h2>
                  <p className="text-xs sm:text-sm text-[#182D3B]/75 line-clamp-3 leading-relaxed">
                    {topic.overview.definition}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#182D3B]/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#182D3B]/65">
                    {done && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#5A7B70]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    )}
                    {quiz && (
                      <span className="font-mono tabular-nums text-[#B88649] font-semibold">
                        Quiz {quiz.score}/{quiz.total}
                      </span>
                    )}
                    {!done && !quiz && (
                      <span>{topic.resources.length} verified resources</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate({ view: 'topic', slug: topic.slug })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer"
                  >
                    <span>Study Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
