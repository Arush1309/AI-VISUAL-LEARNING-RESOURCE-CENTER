import React from 'react';
import {
  BookOpen,
  Bookmark,
  FolderKanban,
  Layers,
  LayoutDashboard,
  Clock,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_TOPICS, getTopicBySlug } from '../data/topicsIndex';
import { AppRoute } from '../types/learning';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { route, navigate, studyData } = useLearning();

  const totalTopics = ALL_TOPICS.length;
  const completedCount = studyData.completedLessons.length;
  const progressPct = Math.round((completedCount / totalTopics) * 100);

  const handleNav = (target: AppRoute) => {
    navigate(target);
    onCloseMobile();
  };

  const navLinks: { label: string; icon: React.ReactNode; target: AppRoute; active: boolean }[] = [
    {
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />,
      target: { view: 'dashboard' },
      active: route.view === 'dashboard',
    },
    {
      label: 'Flashcard Deck',
      icon: <Layers className="w-4 h-4" />,
      target: { view: 'flashcards' },
      active: route.view === 'flashcards',
    },
    {
      label: 'Study Library',
      icon: <BookOpen className="w-4 h-4" />,
      target: { view: 'library' },
      active: route.view === 'library' || route.view === 'topic',
    },
    {
      label: 'Collections',
      icon: <FolderKanban className="w-4 h-4" />,
      target: { view: 'collections' },
      active: route.view === 'collections',
    },
    {
      label: 'Saved & Notes',
      icon: <Bookmark className="w-4 h-4" />,
      target: { view: 'saved' },
      active: route.view === 'saved',
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full py-6 px-4 bg-[#F7F6F0] border-r border-[#182D3B]/10 overflow-y-auto">
      <div className="flex items-center justify-between lg:hidden mb-6 px-2">
        <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#182D3B]">
          Navigation
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="p-2 rounded-lg text-[#182D3B]/70 hover:bg-[#DCE8E4]/60"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Workspace Navigation */}
      <div className="space-y-1">
        {navLinks.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => handleNav(item.target)}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              item.active
                ? 'bg-[#182D3B] text-[#F7F6F0]'
                : 'text-[#182D3B]/80 hover:bg-[#DCE8E4]/60 hover:text-[#182D3B]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Curriculum Progress Summary */}
      <div className="mt-7 pt-6 border-t border-[#182D3B]/10 px-2">
        <div className="flex items-center justify-between text-xs font-medium text-[#182D3B]/80 mb-2">
          <span>Curriculum Progress</span>
          <span className="font-mono tabular-nums text-[#5A7B70]">
            {completedCount}/{totalTopics}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#DCE8E4] overflow-hidden">
          <div
            className="h-full bg-[#73968A] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-[#182D3B]/65 tabular-nums">
          {studyData.knownFlashcards.length} cards known · {studyData.revisionFlashcards.length}{' '}
          need revision
        </p>
      </div>

      {/* Recently Studied Topics */}
      <div className="mt-7 pt-6 border-t border-[#182D3B]/10 px-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#182D3B]/70 mb-3">
          <Clock className="w-3.5 h-3.5 text-[#73968A]" />
          <span>Recently Studied</span>
        </div>
        {studyData.recentTopics.length === 0 ? (
          <p className="text-xs text-[#182D3B]/55">
            Open any topic study page to keep a quick resume list here.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {studyData.recentTopics.slice(0, 5).map((entry) => {
              const topic = getTopicBySlug(entry.slug);
              if (!topic) return null;
              const isCompleted = studyData.completedLessons.includes(topic.slug);
              const isCurrent = route.view === 'topic' && route.slug === topic.slug;
              return (
                <li key={topic.slug}>
                  <button
                    type="button"
                    onClick={() => handleNav({ view: 'topic', slug: topic.slug })}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#DCE8E4] text-[#182D3B] font-semibold'
                        : 'text-[#182D3B]/80 hover:bg-[#DCE8E4]/50'
                    }`}
                  >
                    <span className="truncate">{topic.title}</span>
                    {isCompleted && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5A7B70] shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Custom Collections Quick Jump */}
      <div className="mt-7 pt-6 border-t border-[#182D3B]/10 px-2">
        <div className="flex items-center justify-between text-xs font-semibold text-[#182D3B]/70 mb-3">
          <span>Your Collections</span>
          <button
            type="button"
            onClick={() => handleNav({ view: 'collections' })}
            className="text-[#5A7B70] hover:underline cursor-pointer"
          >
            Manage
          </button>
        </div>
        {studyData.collections.length === 0 ? (
          <p className="text-xs text-[#182D3B]/55">No collections created yet.</p>
        ) : (
          <ul className="space-y-1.5">
            {studyData.collections.slice(0, 4).map((col) => (
              <li key={col.id}>
                <button
                  type="button"
                  onClick={() => handleNav({ view: 'collections' })}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs text-[#182D3B]/80 hover:bg-[#DCE8E4]/50 text-left cursor-pointer"
                >
                  <span className="truncate">{col.name}</span>
                  <span className="font-mono tabular-nums text-[11px] text-[#182D3B]/55">
                    {col.topicSlugs.length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="no-print hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#182D3B]/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full bg-[#F7F6F0] z-10 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
