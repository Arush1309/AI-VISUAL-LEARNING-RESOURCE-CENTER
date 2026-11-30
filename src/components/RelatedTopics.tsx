import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { getTopicBySlug } from '../data/topicsIndex';
import { TopicData } from '../types/learning';

interface RelatedTopicsProps {
  relatedPath: TopicData['relatedPath'];
  onOpenTopic: (slug: string) => void;
}

export const RelatedTopics: React.FC<RelatedTopicsProps> = ({ relatedPath, onOpenTopic }) => {
  const groups: { title: string; subtitle: string; slugs: string[] }[] = [
    {
      title: 'Prerequisite Concepts',
      subtitle: 'Build these foundations first',
      slugs: relatedPath.prerequisites,
    },
    {
      title: 'Related Topics',
      subtitle: 'Parallel concepts in the same ecosystem',
      slugs: relatedPath.related,
    },
    {
      title: 'Advanced Concepts',
      subtitle: 'Where this topic leads next',
      slugs: relatedPath.advanced,
    },
    {
      title: 'Recommended Next Flashcards',
      subtitle: 'Continue your study streak',
      slugs: relatedPath.nextFlashcards,
    },
  ].filter((g) => g.slugs.length > 0);

  return (
    <section id="section-related" className="space-y-5">
      <div className="border-b border-[#182D3B]/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#5A7B70] mb-1">
          <Compass className="w-4 h-4" />
          <span>Learning Path Navigation</span>
        </div>
        <h2 className="text-2xl font-bold text-[#182D3B]">Related Topics &amp; Next Steps</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl bg-white border border-[#182D3B]/12 p-5 space-y-3"
          >
            <div>
              <h3 className="text-sm font-bold text-[#182D3B]">{group.title}</h3>
              <p className="text-xs text-[#182D3B]/60">{group.subtitle}</p>
            </div>
            <div className="space-y-2">
              {group.slugs.map((slug) => {
                const target = getTopicBySlug(slug);
                if (!target) return null;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => onOpenTopic(slug)}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#F7F6F0] hover:bg-[#DCE8E4]/65 border border-[#182D3B]/10 text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#182D3B] truncate">
                        {target.title}
                      </div>
                      <div className="text-[11px] text-[#182D3B]/60">
                        {target.category} · {target.difficulty}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#5A7B70] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
