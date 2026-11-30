import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppRoute,
  TopicCollection,
  UserProfile,
  UserStudyData,
} from '../types/learning';

const AUTH_SESSION_KEY = 'visual_learn_active_user_v1';
const USERS_REGISTRY_KEY = 'visual_learn_users_v1';
const STUDY_DATA_PREFIX = 'visual_learn_study_v1_';

const DEFAULT_USER: UserProfile = {
  id: 'learner-taanisha',
  name: 'Taanisha A.',
  email: 'btech2026.taanishaa@isu.ac.in',
  roleLabel: 'B.Tech AI & ML Learner',
};

const createSeededStudyData = (): UserStudyData => ({
  bookmarkedFlashcards: ['machine-learning', 'large-language-models'],
  knownFlashcards: ['artificial-intelligence'],
  revisionFlashcards: ['tokens-and-context-windows'],
  completedLessons: ['artificial-intelligence'],
  bookmarkedResources: ['ml-res-1', 'llm-res-1'],
  savedStudyNotes: ['machine-learning'],
  personalNotes: {
    'machine-learning':
      'Key reminder: Fit StandardScaler strictly on X_train before transforming X_val and X_test to prevent data leakage.',
  },
  collections: [
    {
      id: 'col-core-ai',
      name: 'Core AI & LLM Foundations',
      description: 'Essential concepts from classical AI through Transformers, tokenization, and Responsible AI.',
      topicSlugs: [
        'artificial-intelligence',
        'machine-learning',
        'deep-learning',
        'large-language-models',
        'prompt-engineering',
      ],
      createdAt: new Date().toISOString(),
    },
  ],
  recentTopics: [
    { slug: 'machine-learning', visitedAt: new Date(Date.now() - 3600_000).toISOString() },
    { slug: 'artificial-intelligence', visitedAt: new Date(Date.now() - 7200_000).toISOString() },
  ],
  quizScores: {
    'artificial-intelligence': {
      score: 5,
      total: 5,
      completedAt: new Date(Date.now() - 7200_000).toISOString(),
    },
  },
});

const createEmptyStudyData = (): UserStudyData => ({
  bookmarkedFlashcards: [],
  knownFlashcards: [],
  revisionFlashcards: [],
  completedLessons: [],
  bookmarkedResources: [],
  savedStudyNotes: [],
  personalNotes: {},
  collections: [],
  recentTopics: [],
  quizScores: {},
});

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'dashboard') {
    return { view: 'dashboard' };
  }
  if (cleaned === 'flashcards') {
    return { view: 'flashcards' };
  }
  if (cleaned === 'library') {
    return { view: 'library' };
  }
  if (cleaned === 'collections') {
    return { view: 'collections' };
  }
  if (cleaned === 'saved') {
    return { view: 'saved' };
  }
  if (cleaned.startsWith('topic/')) {
    const slug = decodeURIComponent(cleaned.slice('topic/'.length)).replace(/\/+$/, '');
    return { view: 'topic', slug };
  }
  return { view: 'dashboard' };
}

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'dashboard':
      return '#/dashboard';
    case 'flashcards':
      return '#/flashcards';
    case 'library':
      return '#/library';
    case 'collections':
      return '#/collections';
    case 'saved':
      return '#/saved';
    case 'topic':
      return `#/topic/${encodeURIComponent(route.slug)}`;
  }
}

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

interface LearningContextValue {
  route: AppRoute;
  navigate: (route: AppRoute) => void;
  user: UserProfile | null;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  studyData: UserStudyData;
  toggleBookmarkFlashcard: (slug: string) => void;
  markFlashcardStatus: (slug: string, status: 'known' | 'revision' | 'clear') => void;
  toggleLessonCompleted: (slug: string) => void;
  toggleBookmarkResource: (resourceId: string) => void;
  toggleSaveStudyNotes: (slug: string) => void;
  savePersonalNote: (slug: string, note: string) => void;
  createCollection: (name: string, description: string, initialTopicSlug?: string) => TopicCollection | null;
  deleteCollection: (collectionId: string) => void;
  toggleTopicInCollection: (collectionId: string, slug: string) => void;
  recordRecentTopic: (slug: string) => void;
  recordQuizScore: (slug: string, score: number, total: number) => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

function loadStoredUsers(): UserProfile[] {
  try {
    const raw = localStorage.getItem(USERS_REGISTRY_KEY);
    if (!raw) {
      localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify([DEFAULT_USER]));
      return [DEFAULT_USER];
    }
    const parsed = JSON.parse(raw) as UserProfile[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEFAULT_USER];
  } catch {
    return [DEFAULT_USER];
  }
}

function loadInitialUser(): UserProfile | null {
  try {
    const sessionRaw = localStorage.getItem(AUTH_SESSION_KEY);
    if (sessionRaw === 'signed_out') {
      return null;
    }
    if (!sessionRaw) {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(DEFAULT_USER));
      return DEFAULT_USER;
    }
    return JSON.parse(sessionRaw) as UserProfile;
  } catch {
    return DEFAULT_USER;
  }
}

function loadUserStudyData(user: UserProfile | null): UserStudyData {
  if (!user) {
    return createEmptyStudyData();
  }
  try {
    const raw = localStorage.getItem(`${STUDY_DATA_PREFIX}${user.id}`);
    if (!raw) {
      const initial =
        user.id === DEFAULT_USER.id ? createSeededStudyData() : createEmptyStudyData();
      localStorage.setItem(`${STUDY_DATA_PREFIX}${user.id}`, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as UserStudyData;
  } catch {
    return createEmptyStudyData();
  }
}

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { view: 'dashboard' }
  );
  const [user, setUser] = useState<UserProfile | null>(() => loadInitialUser());
  const [studyData, setStudyData] = useState<UserStudyData>(() => loadUserStudyData(loadInitialUser()));
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3000);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    if (!window.location.hash) {
      window.location.hash = '#/dashboard';
    }
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!user) return;
    try {
      localStorage.setItem(`${STUDY_DATA_PREFIX}${user.id}`, JSON.stringify(studyData));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [studyData, user]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const signIn = useCallback(
    (email: string, name?: string) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail) return;
      const users = loadStoredUsers();
      let existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!existing) {
        const displayName =
          name && name.trim().length > 0
            ? name.trim()
            : normalizedEmail.split('@')[0].replace(/[._-]/g, ' ');
        existing = {
          id: `learner-${btoa(normalizedEmail).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`,
          name: displayName,
          email: normalizedEmail,
          roleLabel: 'Self-Paced Learner',
        };
        localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify([...users, existing]));
      }
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(existing));
      setUser(existing);
      setStudyData(loadUserStudyData(existing));
      setAuthModalOpen(false);
      showToast(`Signed in as ${existing.name}`, 'success');
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    localStorage.setItem(AUTH_SESSION_KEY, 'signed_out');
    setUser(null);
    setStudyData(createEmptyStudyData());
    showToast('Signed out. Sign in anytime to save your study progress.', 'info');
  }, [showToast]);

  const requireAuth = useCallback((): boolean => {
    if (!user) {
      setAuthModalOpen(true);
      showToast('Please sign in to save personal study progress.', 'warning');
      return false;
    }
    return true;
  }, [user, showToast]);

  const toggleBookmarkFlashcard = useCallback(
    (slug: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => {
        const exists = prev.bookmarkedFlashcards.includes(slug);
        const next = exists
          ? prev.bookmarkedFlashcards.filter((s) => s !== slug)
          : [...prev.bookmarkedFlashcards, slug];
        showToast(exists ? 'Removed flashcard bookmark' : 'Flashcard bookmarked', 'success');
        return { ...prev, bookmarkedFlashcards: next };
      });
    },
    [requireAuth, showToast]
  );

  const markFlashcardStatus = useCallback(
    (slug: string, status: 'known' | 'revision' | 'clear') => {
      if (!requireAuth()) return;
      setStudyData((prev) => {
        const known = prev.knownFlashcards.filter((s) => s !== slug);
        const revision = prev.revisionFlashcards.filter((s) => s !== slug);
        if (status === 'known') {
          known.push(slug);
          showToast('Marked as Known', 'success');
        } else if (status === 'revision') {
          revision.push(slug);
          showToast('Flagged for Revision', 'info');
        } else {
          showToast('Cleared flashcard status', 'info');
        }
        return {
          ...prev,
          knownFlashcards: known,
          revisionFlashcards: revision,
        };
      });
    },
    [requireAuth, showToast]
  );

  const toggleLessonCompleted = useCallback(
    (slug: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => {
        const exists = prev.completedLessons.includes(slug);
        const next = exists
          ? prev.completedLessons.filter((s) => s !== slug)
          : [...prev.completedLessons, slug];
        showToast(exists ? 'Lesson marked incomplete' : 'Lesson marked completed!', 'success');
        return { ...prev, completedLessons: next };
      });
    },
    [requireAuth, showToast]
  );

  const toggleBookmarkResource = useCallback(
    (resourceId: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => {
        const exists = prev.bookmarkedResources.includes(resourceId);
        const next = exists
          ? prev.bookmarkedResources.filter((id) => id !== resourceId)
          : [...prev.bookmarkedResources, resourceId];
        showToast(exists ? 'Resource removed from bookmarks' : 'Resource bookmarked', 'success');
        return { ...prev, bookmarkedResources: next };
      });
    },
    [requireAuth, showToast]
  );

  const toggleSaveStudyNotes = useCallback(
    (slug: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => {
        const exists = prev.savedStudyNotes.includes(slug);
        const next = exists
          ? prev.savedStudyNotes.filter((s) => s !== slug)
          : [...prev.savedStudyNotes, slug];
        showToast(
          exists ? 'Removed from saved study notes' : 'Study notes saved to your binder',
          'success'
        );
        return { ...prev, savedStudyNotes: next };
      });
    },
    [requireAuth, showToast]
  );

  const savePersonalNote = useCallback(
    (slug: string, note: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => ({
        ...prev,
        personalNotes: {
          ...prev.personalNotes,
          [slug]: note,
        },
      }));
      showToast('Personal notes saved', 'success');
    },
    [requireAuth, showToast]
  );

  const createCollection = useCallback(
    (name: string, description: string, initialTopicSlug?: string): TopicCollection | null => {
      if (!requireAuth()) return null;
      const trimmed = name.trim();
      if (!trimmed) return null;
      const newCol: TopicCollection = {
        id: `col-${Date.now()}`,
        name: trimmed,
        description: description.trim() || 'Custom topic collection',
        topicSlugs: initialTopicSlug ? [initialTopicSlug] : [],
        createdAt: new Date().toISOString(),
      };
      setStudyData((prev) => ({
        ...prev,
        collections: [newCol, ...prev.collections],
      }));
      showToast(`Collection "${trimmed}" created`, 'success');
      return newCol;
    },
    [requireAuth, showToast]
  );

  const deleteCollection = useCallback(
    (collectionId: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => ({
        ...prev,
        collections: prev.collections.filter((c) => c.id !== collectionId),
      }));
      showToast('Collection removed', 'info');
    },
    [requireAuth, showToast]
  );

  const toggleTopicInCollection = useCallback(
    (collectionId: string, slug: string) => {
      if (!requireAuth()) return;
      setStudyData((prev) => ({
        ...prev,
        collections: prev.collections.map((col) => {
          if (col.id !== collectionId) return col;
          const exists = col.topicSlugs.includes(slug);
          showToast(
            exists ? `Removed from "${col.name}"` : `Added to "${col.name}"`,
            'success'
          );
          return {
            ...col,
            topicSlugs: exists
              ? col.topicSlugs.filter((s) => s !== slug)
              : [...col.topicSlugs, slug],
          };
        }),
      }));
    },
    [requireAuth, showToast]
  );

  const recordRecentTopic = useCallback(
    (slug: string) => {
      if (!user) return;
      setStudyData((prev) => {
        const filtered = prev.recentTopics.filter((item) => item.slug !== slug);
        const updated = [{ slug, visitedAt: new Date().toISOString() }, ...filtered].slice(0, 8);
        return { ...prev, recentTopics: updated };
      });
    },
    [user]
  );

  const recordQuizScore = useCallback(
    (slug: string, score: number, total: number) => {
      if (!user) return;
      setStudyData((prev) => ({
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [slug]: {
            score,
            total,
            completedAt: new Date().toISOString(),
          },
        },
      }));
    },
    [user]
  );

  const value = useMemo(
    () => ({
      route,
      navigate,
      user,
      isAuthModalOpen,
      setAuthModalOpen,
      signIn,
      signOut,
      studyData,
      toggleBookmarkFlashcard,
      markFlashcardStatus,
      toggleLessonCompleted,
      toggleBookmarkResource,
      toggleSaveStudyNotes,
      savePersonalNote,
      createCollection,
      deleteCollection,
      toggleTopicInCollection,
      recordRecentTopic,
      recordQuizScore,
      toast,
      showToast,
    }),
    [
      route,
      navigate,
      user,
      isAuthModalOpen,
      signIn,
      signOut,
      studyData,
      toggleBookmarkFlashcard,
      markFlashcardStatus,
      toggleLessonCompleted,
      toggleBookmarkResource,
      toggleSaveStudyNotes,
      savePersonalNote,
      createCollection,
      deleteCollection,
      toggleTopicInCollection,
      recordRecentTopic,
      recordQuizScore,
      toast,
      showToast,
    ]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
