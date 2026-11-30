import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  FolderPlus,
  BookOpen,
  AlertTriangle,
  Plus,
  Layers,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import {
  ALL_RESOURCE_CATEGORIES,
  getTopicBySlug,
} from '../data/topicsIndex';
import { DifficultyLevel, ResourceCategory } from '../types/learning';
import { TopicIllustration } from './TopicIllustration';
import { TopicVisualDiagram } from './TopicVisualDiagram';
import { StudyNotes } from './StudyNotes';
import { ResourceCard } from './ResourceCard';
import { RelatedTopics } from './RelatedTopics';
import { QuizSection } from './QuizSection';

interface StudyPageProps {
  slug: string;
}

export const StudyPage: React.FC<StudyPageProps> = ({ slug }) => {
  const {
    navigate,
    studyData,
    toggleBookmarkFlashcard,
    toggleLessonCompleted,
    toggleBookmarkResource,
    toggleSaveStudyNotes,
    savePersonalNote,
    createCollection,
    toggleTopicInCollection,
    recordRecentTopic,
    recordQuizScore,
  } = useLearning();

  const topic = getTopicBySlug(slug);

  const [resourceCategoryFilter, setResourceCategoryFilter] = useState<'All' | ResourceCategory>('All');
  const [resourceDiffFilter, setResourceDiffFilter] = useState<'All' | DifficultyLevel>('All');
  const [showCollectionMenu, setShowCollectionMenu] = useState(false);
  const [newColName, setNewColName] = useState('');

  useEffect(() => {
    if (topic) {
      recordRecentTopic(topic.slug);
      setResourceCategoryFilter('All');
      setResourceDiffFilter('All');
      setShowCollectionMenu(false);
    }
  }, [topic, recordRecentTopic]);

  const filteredResources = useMemo(() => {
    if (!topic) return [];
    return topic.resources.filter((res) => {
      if (!res.verified) return false;
      const catMatch =
        resourceCategoryFilter === 'All' || res.category === resourceCategoryFilter;
      const diffMatch =
        resourceDiffFilter === 'All' || res.difficulty === resourceDiffFilter;
      return catMatch && diffMatch;
    });
  }, [topic, resourceCategoryFilter, resourceDiffFilter]);

  if (!topic) {
    return (
      <div className="max-w-2xl mx-auto my-12 rounded-2xl bg-white border border-[#182D3B]/12 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#D8A66A]/20 text-[#B88649] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-[#182D3B]">Topic Not Found</h1>
        <p className="text-sm text-[#182D3B]/75">
          We could not find a study page matching <span className="font-mono">"{slug}"</span>.
          Return to the Flashcard Deck or Study Library to browse all available topics.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate({ view: 'flashcards' })}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] cursor-pointer"
          >
            Open Flashcards
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'library' })}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#182D3B] bg-[#DCE8E4] hover:bg-[#73968A]/30 cursor-pointer"
          >
            Browse Study Library
          </button>
        </div>
      </div>
    );
  }

  const isCompleted = studyData.completedLessons.includes(topic.slug);
  const isFlashcardBookmarked = studyData.bookmarkedFlashcards.includes(topic.slug);
  const isNotesSaved = studyData.savedStudyNotes.includes(topic.slug);
  const personalNote = studyData.personalNotes[topic.slug] || '';
  const previousBestQuiz = studyData.quizScores[topic.slug];

  const handleQuickCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    createCollection(newColName, `Curated study collection including ${topic.title}`, topic.slug);
    setNewColName('');
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Breadcrumb + Action Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#182D3B]/10 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ view: 'flashcards' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#182D3B] bg-white border border-[#182D3B]/15 hover:bg-[#DCE8E4]/60 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Flashcards</span>
          </button>
          <span className="text-xs text-[#182D3B]/60 hidden sm:inline">
            Study Library / {topic.category}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 relative">
          <button
            type="button"
            onClick={() => toggleBookmarkFlashcard(topic.slug)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              isFlashcardBookmarked
                ? 'bg-[#D8A66A]/20 text-[#182D3B] border border-[#D8A66A]'
                : 'bg-white text-[#182D3B] border border-[#182D3B]/15 hover:bg-[#DCE8E4]/50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFlashcardBookmarked ? 'fill-current text-[#B88649]' : ''}`} />
            <span>{isFlashcardBookmarked ? 'Saved Flashcard' : 'Save Flashcard'}</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCollectionMenu((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-[#182D3B] border border-[#182D3B]/15 hover:bg-[#DCE8E4]/50 transition-colors cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5 text-[#5A7B70]" />
              <span>Add to Collection</span>
            </button>

            {showCollectionMenu && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-[#182D3B]/15 shadow-xl p-4 z-20 space-y-3">
                <div className="text-xs font-bold text-[#182D3B]">Save to Topic Collection</div>
                {studyData.collections.length === 0 ? (
                  <p className="text-xs text-[#182D3B]/60">No collections yet. Create one below.</p>
                ) : (
                  <div className="space-y-1.5 max-h-44 overflow-y-auto">
                    {studyData.collections.map((col) => {
                      const included = col.topicSlugs.includes(topic.slug);
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => toggleTopicInCollection(col.id, topic.slug)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left cursor-pointer ${
                            included
                              ? 'bg-[#DCE8E4]/75 text-[#182D3B] font-semibold'
                              : 'bg-[#F7F6F0] text-[#182D3B]/80 hover:bg-[#DCE8E4]/40'
                          }`}
                        >
                          <span className="truncate">{col.name}</span>
                          {included && <CheckCircle2 className="w-3.5 h-3.5 text-[#5A7B70] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                <form onSubmit={handleQuickCreateCollection} className="pt-2 border-t border-[#182D3B]/10 flex gap-1.5">
                  <input
                    type="text"
                    value={newColName}
                    onChange={(e) => setNewColName(e.target.value)}
                    placeholder="New collection name..."
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-xs focus:outline-none focus:border-[#73968A]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg bg-[#182D3B] text-[#F7F6F0] text-xs font-semibold cursor-pointer"
                    aria-label="Create collection"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleLessonCompleted(topic.slug)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#73968A] text-white'
                : 'bg-[#182D3B] text-[#F7F6F0] hover:bg-[#244052]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Completed'}</span>
          </button>
        </div>
      </div>

      {/* Hero Title + Print Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#182D3B]/70">
          <span className="font-semibold text-[#5A7B70]">{topic.category}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Estimated study time: {topic.estimatedTime}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#182D3B] tracking-tight">
          {topic.title}
        </h1>

        <p className="text-base sm:text-lg text-[#182D3B]/85 leading-relaxed max-w-3xl">
          {topic.overview.definition}
        </p>

        {/* Quick Section Jump Tabs */}
        <nav
          aria-label="Study page sections"
          className="no-print flex flex-wrap gap-1.5 pt-2"
        >
          {[
            { id: 'section-overview', label: 'A. Overview' },
            { id: 'section-explanation', label: 'B. Detailed Explanation' },
            { id: 'section-visuals', label: 'C. Visuals' },
            { id: 'section-notes', label: 'D. Structured Notes' },
            { id: 'section-resources', label: 'Explore Resources' },
            { id: 'section-quiz', label: 'Quiz' },
            { id: 'section-related', label: 'Learning Path' },
          ].map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#182D3B]/12 text-[#182D3B]/80 hover:bg-[#DCE8E4]/65 hover:text-[#182D3B] transition-colors cursor-pointer"
            >
              {sec.label}
            </button>
          ))}
        </nav>
      </header>

      {/* A. TOPIC OVERVIEW */}
      <section id="section-overview" className="space-y-5">
        <div className="border-b border-[#182D3B]/10 pb-3">
          <h2 className="text-2xl font-bold text-[#182D3B]">A. Topic Overview</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4 rounded-2xl bg-white border border-[#182D3B]/12 p-6">
            <div>
              <h3 className="text-sm font-bold text-[#5A7B70] mb-1.5">Introduction</h3>
              <p className="text-sm sm:text-base text-[#182D3B]/85 leading-relaxed">
                {topic.overview.introduction}
              </p>
            </div>

            <div className="pt-2 border-t border-[#182D3B]/10">
              <h3 className="text-sm font-bold text-[#182D3B] mb-2.5">Learning Objectives</h3>
              <ul className="space-y-2">
                {topic.overview.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#182D3B]/85">
                    <span className="font-mono text-xs font-bold text-[#5A7B70] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-[#DCE8E4]/40 border border-[#73968A]/30 p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-xs font-semibold text-[#182D3B]/60 block">Difficulty Level</span>
                <span className="font-bold text-[#182D3B]">{topic.difficulty}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#182D3B]/60 block">Estimated Learning Time</span>
                <span className="font-bold text-[#182D3B] tabular-nums">{topic.estimatedTime}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#182D3B]/60 block mb-1.5">
                  Recommended Prerequisites
                </span>
                {topic.overview.prerequisites.length === 0 ? (
                  <span className="text-xs text-[#5A7B70] font-medium">
                    No prior prerequisites — great starting point!
                  </span>
                ) : (
                  <div className="flex flex-col gap-1.5">
                    {topic.overview.prerequisites.map((preSlug) => {
                      const preTopic = getTopicBySlug(preSlug);
                      if (!preTopic) return null;
                      return (
                        <button
                          key={preSlug}
                          type="button"
                          onClick={() => navigate({ view: 'topic', slug: preSlug })}
                          className="text-left px-3 py-2 rounded-lg bg-white border border-[#182D3B]/10 text-xs font-semibold text-[#182D3B] hover:border-[#73968A] transition-colors cursor-pointer"
                        >
                          {preTopic.title} →
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#182D3B]/10 text-xs text-[#182D3B]/70 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#5A7B70] shrink-0" />
              <span>Linked directly to interactive flashcard &amp; quiz</span>
            </div>
          </div>
        </div>
      </section>

      {/* B. DETAILED EXPLANATION */}
      <section id="section-explanation" className="space-y-6">
        <div className="border-b border-[#182D3B]/10 pb-3">
          <h2 className="text-2xl font-bold text-[#182D3B]">B. Detailed Conceptual Explanation</h2>
        </div>

        {/* Conceptual Paragraphs */}
        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
          {topic.explanation.conceptual.map((para, idx) => (
            <p key={idx} className="text-sm sm:text-base text-[#182D3B]/85 leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {/* Step-by-Step Working + Main Components */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
            <h3 className="text-base font-bold text-[#182D3B]">Step-by-Step Working</h3>
            <div className="space-y-3">
              {topic.explanation.stepByStep.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-3.5 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/8"
                >
                  <div className="text-xs font-mono font-semibold text-[#5A7B70]">
                    Step 0{step.stepNumber}
                  </div>
                  <div className="text-sm font-bold text-[#182D3B] mt-0.5">{step.title}</div>
                  <p className="text-xs sm:text-sm text-[#182D3B]/80 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
            <h3 className="text-base font-bold text-[#182D3B]">Main Components &amp; Terminology</h3>
            <div className="space-y-3">
              {topic.explanation.components.map((comp) => (
                <div
                  key={comp.name}
                  className="p-3.5 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/8"
                >
                  <div className="text-sm font-bold text-[#182D3B]">{comp.name}</div>
                  <p className="text-xs sm:text-sm text-[#182D3B]/80 mt-0.5 leading-relaxed">
                    {comp.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Important Terminology Grid */}
        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
          <h3 className="text-base font-bold text-[#182D3B]">Key Terminology</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topic.explanation.terminology.map((item) => (
              <div
                key={item.term}
                className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/8"
              >
                <div className="text-sm font-bold text-[#182D3B]">{item.term}</div>
                <p className="text-xs sm:text-sm text-[#182D3B]/80 mt-1 leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Real-world Examples, Applications, Advantages/Limitations, Misconceptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-[#182D3B] mb-2">Real-World Examples</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#182D3B]/85">
                {topic.explanation.realWorldExamples.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </div>
            <div className="pt-3 border-t border-[#182D3B]/10">
              <h3 className="text-base font-bold text-[#182D3B] mb-2">Industry Applications</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
                {topic.explanation.applications.map((app, i) => (
                  <li key={i}>{app}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-[#5A7B70] mb-2">Advantages</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
                {topic.explanation.advantages.map((adv, i) => (
                  <li key={i}>{adv}</li>
                ))}
              </ul>
            </div>
            <div className="pt-3 border-t border-[#182D3B]/10">
              <h3 className="text-base font-bold text-[#B88649] mb-2">Limitations &amp; Challenges</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
                {topic.explanation.limitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Common Misconceptions */}
        <div className="rounded-2xl bg-[#D8A66A]/15 border border-[#D8A66A]/40 p-6 space-y-3">
          <h3 className="text-base font-bold text-[#182D3B]">Common Misconceptions Clarified</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topic.explanation.misconceptions.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/90 border border-[#182D3B]/10 space-y-1.5">
                <p className="text-xs font-semibold text-[#B88649]">
                  Myth: "{m.myth}"
                </p>
                <p className="text-sm text-[#182D3B]/85 leading-relaxed">
                  <strong>Reality:</strong> {m.reality}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. VISUAL EXPLANATION */}
      <section id="section-visuals" className="space-y-6">
        <div className="border-b border-[#182D3B]/10 pb-3">
          <h2 className="text-2xl font-bold text-[#182D3B]">C. Visual Explanation &amp; Interactive Model</h2>
        </div>

        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-5 space-y-3">
          <TopicIllustration
            imageUrl={topic.illustrationUrl}
            title={topic.title}
            category={topic.category}
            className="w-full h-64 sm:h-80 rounded-xl"
          />
          <p className="text-xs text-[#182D3B]/70 text-center">
            Figure: {topic.illustrationCaption}
          </p>
        </div>

        <TopicVisualDiagram
          type={topic.diagramType}
          title={topic.diagramTitle}
          subtitle={topic.diagramSubtitle}
        />
      </section>

      {/* D. STRUCTURED NOTES */}
      <StudyNotes
        topicTitle={topic.title}
        notes={topic.notes}
        isSavedToBinder={isNotesSaved}
        onToggleSaveToBinder={() => toggleSaveStudyNotes(topic.slug)}
        personalNote={personalNote}
        onSavePersonalNote={(txt) => savePersonalNote(topic.slug, txt)}
      />

      {/* VERIFIED STUDY RESOURCES — HIGHEST PRIORITY */}
      <section id="section-resources" className="no-print space-y-5">
        <div className="border-b border-[#182D3B]/10 pb-4 space-y-2">
          <p className="text-xs font-bold tracking-wide text-[#5A7B70]">
            Curated &amp; Verified Learning Resources
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182D3B]">
            GO BEYOND THE BASICS — EXPLORE MORE
          </h2>
          <p className="text-sm text-[#182D3B]/75">
            Topic-specific official documentation, university lectures, research papers, and interactive tutorials verified for <strong>{topic.title}</strong>.
          </p>
        </div>

        {/* Category & Difficulty Filters */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setResourceCategoryFilter('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                resourceCategoryFilter === 'All'
                  ? 'bg-[#182D3B] text-[#F7F6F0]'
                  : 'bg-white border border-[#182D3B]/12 text-[#182D3B]/80 hover:bg-[#DCE8E4]/60'
              }`}
            >
              All Categories ({topic.resources.length})
            </button>
            {ALL_RESOURCE_CATEGORIES.map((cat) => {
              const count = topic.resources.filter((r) => r.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setResourceCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    resourceCategoryFilter === cat
                      ? 'bg-[#182D3B] text-[#F7F6F0]'
                      : 'bg-white border border-[#182D3B]/12 text-[#182D3B]/80 hover:bg-[#DCE8E4]/60'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#182D3B]/65">Difficulty:</span>
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setResourceDiffFilter(level)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  resourceDiffFilter === level
                    ? 'bg-[#73968A] text-white'
                    : 'bg-[#DCE8E4]/60 text-[#182D3B] hover:bg-[#DCE8E4]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Resource Cards or Empty State */}
        {filteredResources.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#182D3B]/12 p-8 text-center space-y-3">
            <BookOpen className="w-7 h-7 text-[#5A7B70] mx-auto" />
            <h3 className="text-base font-bold text-[#182D3B]">
              No verified resources match this filter
            </h3>
            <p className="text-sm text-[#182D3B]/70 max-w-md mx-auto">
              Only verified, topic-specific resources are listed for {topic.title}. Clear filters to view all curated documentation, lectures, and articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setResourceCategoryFilter('All');
                setResourceDiffFilter('All');
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] cursor-pointer"
            >
              Show All Verified Resources
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredResources.map((res) => (
              <ResourceCard
                key={res.id}
                resource={res}
                isBookmarked={studyData.bookmarkedResources.includes(res.id)}
                onToggleBookmark={() => toggleBookmarkResource(res.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* INTERACTIVE QUIZ */}
      <QuizSection
        topicSlug={topic.slug}
        topicTitle={topic.title}
        questions={topic.quiz}
        previousBest={previousBestQuiz}
        onCompleteQuiz={(score, total) => recordQuizScore(topic.slug, score, total)}
      />

      {/* RELATED TOPICS & LEARNING PATH */}
      <RelatedTopics
        relatedPath={topic.relatedPath}
        onOpenTopic={(targetSlug) => navigate({ view: 'topic', slug: targetSlug })}
      />
    </article>
  );
};
