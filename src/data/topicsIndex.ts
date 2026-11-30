import { ResourceCategory, TopicCategory, TopicData } from '../types/learning';
import { TOPICS_PART_1 } from './topicsPart1';
import { TOPICS_PART_2 } from './topicsPart2';
import { TOPICS_PART_3 } from './topicsPart3';

export const ALL_TOPICS: TopicData[] = [
  ...TOPICS_PART_1,
  ...TOPICS_PART_2,
  ...TOPICS_PART_3,
];

export const TOPICS_BY_SLUG: Record<string, TopicData> = ALL_TOPICS.reduce(
  (acc, topic) => {
    acc[topic.slug] = topic;
    return acc;
  },
  {} as Record<string, TopicData>
);

export function getTopicBySlug(slug: string): TopicData | undefined {
  return TOPICS_BY_SLUG[slug];
}

export const ALL_CATEGORIES: TopicCategory[] = [
  'AI Foundations',
  'Machine Learning',
  'Deep Learning',
  'Generative AI & LLMs',
  'Prompting & Grounding',
  'AI Ethics & Safety',
  'Mathematical Foundations',
];

export const ALL_RESOURCE_CATEGORIES: ResourceCategory[] = [
  'Official Documentation',
  'University Courses & Lecture Notes',
  'Educational Articles',
  'Research Papers',
  'YouTube Video Lectures',
  'Interactive Tutorials',
  'Advanced Reading Materials',
];

export const CORE_AI_CURRICULUM_SLUGS: string[] = [
  'artificial-intelligence',
  'machine-learning',
  'deep-learning',
  'generative-ai',
  'large-language-models',
  'tokens-and-context-windows',
  'prompt-engineering',
  'ai-hallucinations',
  'responsible-ai',
];
