import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Search,
  RotateCcw,
  Layers,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_CATEGORIES, ALL_TOPICS } from '../data/topicsIndex';
import { DifficultyLevel, TopicCategory } from '../types/learning';
import { Flashcard } from './Flashcard';

type StatusFilter = 'All' | 'Bookmarked' | 'Need Revision' | 'Known' | 'Unmarked';

export const FlashcardDeckView: React.FC = () => {
  const {
    navigate,
    studyData,
    toggleBookmarkFlashcard,
    markFlashcardStatus,
    showToast,
  } = useLearning();

  const [categoryFilter, setCategoryFilter] = useState<'All' | TopicCategory>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyLevel>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderedSlugs, setOrderedSlugs] = useState<string[]>(() =>
    ALL_TOPICS.map((t) => t.slug)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedSlugs
      .map((slug) => ALL_TOPICS.find((t) => t.slug === slug))
      .filter((t): t is NonNullable<typeof t> => Boolean(t))
      .filter((topic) => {
        const catOk = categoryFilter === 'All' || topic.category === categoryFilter;
        const diffOk = difficultyFilter === 'All' || topic.difficulty === difficultyFilter;
        const isKnown = studyData.knownFlashcards.includes(topic.slug);
        const isRev = studyData.revisionFlashcards.includes(topic.slug);
        const isBook = studyData.bookmarkedFlashcards.includes(topic.slug);

        let statusOk = true;
        if (statusFilter === 'Bookmarked') statusOk = isBook;
        else if (statusFilter === 'Known') statusOk = isKnown;
        else if (statusFilter === 'Need Revision') statusOk = isRev;
        else if (statusFilter === 'Unmarked') statusOk = !isKnown && !isRev;

        const queryOk =
          !q ||
          topic.title.toLowerCase().includes(q) ||
          topic.flashcard.question.toLowerCase().includes(q) ||
          topic.flashcard.keywords.some((k) => k.toLowerCase().includes(q));

        return catOk && diffOk && statusOk && queryOk;
      });
  }, [
    orderedSlugs,
    categoryFilter,
    difficultyFilter,
    statusFilter,
    searchQuery,
    studyData.knownFlashcards,
    studyData.revisionFlashcards,
    studyData.bookmarkedFlashcards,
  ]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [categoryFilter, difficultyFilter, statusFilter, searchQuery]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredTopics.length - 1));
  const activeTopic = filteredTopics[safeIndex];

  const handleNext = () => {
    if (filteredTopics.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredTopics.length);
  };

  const handlePrev = () => {
    if (filteredTopics.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredTopics.length) % filteredTopics.length);
  };

  const handleShuffle = () => {
    const copy = [...orderedSlugs];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrderedSlugs(copy);
    setCurrentIndex(0);
    setIsFlipped(false);
    showToast('Flashcard deck shuffled', 'info');
  };

  const handleResetOrder = () => {
    setOrderedSlugs(ALL_TOPICS.map((t) => t.slug));
    setCategoryFilter('All');
    setDifficultyFilter('All');
    setStatusFilter('All');
    setSearchQuery('');
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Keyboard shortcuts when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activeStatus: 'known' | 'revision' | 'unmarked' = activeTopic
    ? studyData.knownFlashcards.includes(activeTopic.slug)
      ? 'known'
      : studyData.revisionFlashcards.includes(activeTopic.slug)
      ? 'revision'
      : 'unmarked'
    : 'unmarked';

  const progressPct =
    filteredTopics.length > 0
      ? Math.round(((safeIndex + 1) / filteredTopics.length) * 100)
      : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#182D3B]/10 pb-4">
        <div>
          <p className="text-xs font-semibold text-[#5A7B70] mb-1">Interactive Flashcard Studio</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182D3B]">
            Flashcard Library
          </h1>
          <p className="text-sm text-[#182D3B]/70 mt-1">
            Flip cards to test active recall, then click &ldquo;Study This Topic in Depth&rdquo; for detailed notes and verified resources.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-[#182D3B]/15 text-[#182D3B] hover:bg-[#DCE8E4]/60 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Shuffle</span>
          </button>
          <button
            type="button"
            onClick={handleResetOrder}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#DCE8E4]/70 text-[#182D3B] hover:bg-[#DCE8E4] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-xl bg-white border border-[#182D3B]/12 p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#182D3B]/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, questions, or keywords..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'All' | TopicCategory)}
              aria-label="Filter by category"
              className="w-full px-3 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
            >
              <option value="All">All Categories</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as 'All' | DifficultyLevel)}
              aria-label="Filter by difficulty"
              className="w-full px-3 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Status Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {(['All', 'Bookmarked', 'Need Revision', 'Known', 'Unmarked'] as StatusFilter[]).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#182D3B] text-[#F7F6F0]'
                    : 'bg-[#F7F6F0] text-[#182D3B]/75 hover:bg-[#DCE8E4]/70'
                }`}
              >
                {st}
              </button>
            )
          )}
        </div>
      </div>

      {/* Active Flashcard Stage or Empty State */}
      {!activeTopic ? (
        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-10 text-center space-y-3">
          <Layers className="w-8 h-8 text-[#5A7B70] mx-auto" />
          <h2 className="text-lg font-bold text-[#182D3B]">No flashcards match your filters</h2>
          <p className="text-sm text-[#182D3B]/70 max-w-md mx-auto">
            Reset filters or switch status tabs to return to the full flashcard deck.
          </p>
          <button
            type="button"
            onClick={handleResetOrder}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] cursor-pointer"
          >
            Show All Flashcards
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Progress Indicator Bar */}
          <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#182D3B]/75">
            <span className="font-mono tabular-nums">
              Card {safeIndex + 1} of {filteredTopics.length}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-[#DCE8E4] overflow-hidden max-w-md">
              <div
                className="h-full bg-[#73968A] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono tabular-nums">{progressPct}%</span>
          </div>

          <Flashcard
            topic={activeTopic}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped((f) => !f)}
            isBookmarked={studyData.bookmarkedFlashcards.includes(activeTopic.slug)}
            status={activeStatus}
            onToggleBookmark={() => toggleBookmarkFlashcard(activeTopic.slug)}
            onMarkKnown={() =>
              markFlashcardStatus(
                activeTopic.slug,
                activeStatus === 'known' ? 'clear' : 'known'
              )
            }
            onMarkRevision={() =>
              markFlashcardStatus(
                activeTopic.slug,
                activeStatus === 'revision' ? 'clear' : 'revision'
              )
            }
            onStudyInDepth={() => navigate({ view: 'topic', slug: activeTopic.slug })}
          />

          {/* Previous / Next Navigation Bar */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={handlePrev}
              disabled={filteredTopics.length <= 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white border border-[#182D3B]/15 text-[#182D3B] hover:bg-[#DCE8E4]/55 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="hidden sm:inline text-xs text-[#182D3B]/55">
              Keyboard: Space to flip · ← / → to navigate
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={filteredTopics.length <= 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white border border-[#182D3B]/15 text-[#182D3B] hover:bg-[#DCE8E4]/55 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Topic Jump Grid */}
          <div className="pt-4 border-t border-[#182D3B]/10 space-y-3">
            <h2 className="text-sm font-bold text-[#182D3B]">
              Jump Directly to Any Flashcard ({filteredTopics.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredTopics.map((topic, idx) => {
                const isSelected = idx === safeIndex;
                const isKnown = studyData.knownFlashcards.includes(topic.slug);
                const isRev = studyData.revisionFlashcards.includes(topic.slug);
                return (
                  <button
                    key={topic.slug}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#182D3B] text-[#F7F6F0] border-[#182D3B]'
                        : 'bg-white text-[#182D3B] border-[#182D3B]/12 hover:bg-[#DCE8E4]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold truncate">{topic.title}</span>
                      <span
                        className={`text-[10px] font-semibold shrink-0 ${
                          isSelected
                            ? 'text-[#D8A66A]'
                            : isKnown
                            ? 'text-[#5A7B70]'
                            : isRev
                            ? 'text-[#B88649]'
                            : 'text-[#182D3B]/50'
                        }`}
                      >
                        {isKnown ? 'Known' : isRev ? 'Revision' : topic.difficulty}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] truncate mt-1 ${
                        isSelected ? 'text-[#DCE8E4]' : 'text-[#182D3B]/65'
                      }`}
                    >
                      {topic.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
