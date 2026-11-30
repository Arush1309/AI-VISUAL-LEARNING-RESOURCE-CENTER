import React from 'react';
import { Menu, User, LogIn, LogOut } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { AppRoute } from '../types/learning';

interface NavbarProps {
  onOpenMobileSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileSidebar }) => {
  const { route, navigate, user, setAuthModalOpen, signOut } = useLearning();

  const navItems: { label: string; target: AppRoute; isActive: boolean }[] = [
    { label: 'Dashboard', target: { view: 'dashboard' }, isActive: route.view === 'dashboard' },
    { label: 'Flashcards', target: { view: 'flashcards' }, isActive: route.view === 'flashcards' },
    {
      label: 'Study Library',
      target: { view: 'library' },
      isActive: route.view === 'library' || route.view === 'topic',
    },
    { label: 'Collections', target: { view: 'collections' }, isActive: route.view === 'collections' },
    { label: 'Saved Notes', target: { view: 'saved' }, isActive: route.view === 'saved' },
  ];

  return (
    <header className="no-print sticky top-0 z-30 h-16 bg-[#F7F6F0]/95 backdrop-blur-sm border-b border-[#182D3B]/10">
      <div className="h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#182D3B] hover:bg-[#DCE8E4]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182D3B]"
            aria-label="Open navigation sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a
            href="#/dashboard"
            onClick={(e) => {
              e.preventDefault();
              navigate({ view: 'dashboard' });
            }}
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#182D3B] whitespace-nowrap shrink-0"
          >
            VISUAL LEARN
          </a>
        </div>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.target)}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#182D3B] ${
                item.isActive
                  ? 'text-[#182D3B] border-[#73968A]'
                  : 'text-[#182D3B]/70 border-transparent hover:text-[#182D3B] hover:border-[#182D3B]/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action / Account Control */}
        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-[#182D3B] bg-[#DCE8E4]/70 hover:bg-[#DCE8E4] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182D3B]"
                title={`Signed in as ${user.email}`}
              >
                <User className="w-4 h-4 text-[#5A7B70]" />
                <span className="max-w-[130px] truncate">{user.name}</span>
              </button>
              <button
                type="button"
                onClick={signOut}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#182D3B]/70 hover:text-[#182D3B] hover:bg-[#182D3B]/5 transition-colors cursor-pointer"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182D3B]"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
