export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type TopicCategory =
  | 'AI Foundations'
  | 'Machine Learning'
  | 'Deep Learning'
  | 'Generative AI & LLMs'
  | 'Prompting & Grounding'
  | 'AI Ethics & Safety'
  | 'Mathematical Foundations';

export type ResourceCategory =
  | 'Official Documentation'
  | 'University Courses & Lecture Notes'
  | 'Educational Articles'
  | 'Research Papers'
  | 'YouTube Video Lectures'
  | 'Interactive Tutorials'
  | 'Advanced Reading Materials';

export type DiagramType =
  | 'ai-hierarchy'
  | 'ml-pipeline'
  | 'deep-layers'
  | 'generative-diffusion-llm'
  | 'transformer-attention'
  | 'token-window'
  | 'prompt-anatomy'
  | 'hallucination-rag'
  | 'responsible-ai'
  | 'statistics-distribution'
  | 'supervised-boundary'
  | 'unsupervised-clusters'
  | 'rl-loop'
  | 'neural-perceptron'
  | 'optimization-loss';

export interface FlashcardData {
  question: string;
  answer: string;
  shortExplanation: string;
  keywords: string[];
  practicalExample: string;
}

export interface TerminologyItem {
  term: string;
  definition: string;
}

export interface StepItem {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ComponentItem {
  name: string;
  role: string;
}

export interface StudyResource {
  id: string;
  title: string;
  publisherOrAuthor: string;
  description: string;
  whyUseful: string;
  category: ResourceCategory;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  url: string;
  verified: boolean;
}

export interface StructuredNotesSections {
  introduction: string;
  coreConcepts: string[];
  howItWorks: string;
  importantComponents: string[];
  examples: string[];
  applications: string[];
  advantagesAndDisadvantages: {
    advantages: string[];
    disadvantages: string[];
  };
  keyTakeaways: string[];
  summary: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface TopicData {
  slug: string;
  title: string;
  category: TopicCategory;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  illustrationUrl?: string;
  illustrationCaption: string;
  diagramType: DiagramType;
  diagramTitle: string;
  diagramSubtitle: string;
  flashcard: FlashcardData;
  overview: {
    definition: string;
    introduction: string;
    objectives: string[];
    prerequisites: string[]; // topic slugs
  };
  explanation: {
    conceptual: string[];
    terminology: TerminologyItem[];
    stepByStep: StepItem[];
    components: ComponentItem[];
    realWorldExamples: string[];
    applications: string[];
    advantages: string[];
    limitations: string[];
    misconceptions: { myth: string; reality: string }[];
  };
  notes: StructuredNotesSections;
  resources: StudyResource[];
  relatedPath: {
    prerequisites: string[]; // slugs
    related: string[]; // slugs
    advanced: string[]; // slugs
    nextFlashcards: string[]; // slugs
  };
  quiz: QuizQuestion[];
}

export interface TopicCollection {
  id: string;
  name: string;
  description: string;
  topicSlugs: string[];
  createdAt: string;
}

export interface RecentTopicEntry {
  slug: string;
  visitedAt: string;
}

export interface QuizAttemptRecord {
  score: number;
  total: number;
  completedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  roleLabel: string;
}

export interface UserStudyData {
  bookmarkedFlashcards: string[];
  knownFlashcards: string[];
  revisionFlashcards: string[];
  completedLessons: string[];
  bookmarkedResources: string[];
  savedStudyNotes: string[];
  personalNotes: Record<string, string>;
  collections: TopicCollection[];
  recentTopics: RecentTopicEntry[];
  quizScores: Record<string, QuizAttemptRecord>;
}

export type AppRoute =
  | { view: 'dashboard' }
  | { view: 'flashcards' }
  | { view: 'library' }
  | { view: 'topic'; slug: string }
  | { view: 'collections' }
  | { view: 'saved' };
