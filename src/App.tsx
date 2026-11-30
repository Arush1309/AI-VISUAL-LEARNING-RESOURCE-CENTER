/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { LearningProvider, useLearning } from './context/LearningContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { AuthModal } from './components/AuthModal';
import { DashboardView } from './components/DashboardView';
import { FlashcardDeckView } from './components/FlashcardDeckView';
import { LibraryView } from './components/LibraryView';
import { StudyPage } from './components/StudyPage';
import { CollectionsView } from './components/CollectionsView';
import { SavedNotesView } from './components/SavedNotesView';

const AppShell: React.FC = () => {
  const { route, toast } = useLearning();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderView = () => {
    switch (route.view) {
      case 'dashboard':
        return <DashboardView />;
      case 'flashcards':
        return <FlashcardDeckView />;
      case 'library':
        return <LibraryView />;
      case 'topic':
        return <StudyPage slug={route.slug} />;
      case 'collections':
        return <CollectionsView />;
      case 'saved':
        return <SavedNotesView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#182D3B] flex flex-col">
      <Navbar onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8">
          {renderView()}
        </main>
      </div>

      <AuthModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border bg-[#182D3B] text-[#F7F6F0] border-[#73968A]/40 text-xs sm:text-sm font-medium"
        >
          {toast.tone === 'success' && <CheckCircle2 className="w-4 h-4 text-[#73968A] shrink-0" />}
          {toast.tone === 'info' && <Info className="w-4 h-4 text-[#DCE8E4] shrink-0" />}
          {toast.tone === 'warning' && <AlertCircle className="w-4 h-4 text-[#D8A66A] shrink-0" />}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <LearningProvider>
      <AppShell />
    </LearningProvider>
  );
}
