import React from 'react';
import { Bookmark, ExternalLink, ShieldCheck } from 'lucide-react';
import { StudyResource } from '../types/learning';

interface ResourceCardProps {
  resource: StudyResource;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  isBookmarked,
  onToggleBookmark,
}) => {
  return (
    <article className="flex flex-col justify-between rounded-xl bg-white border border-[#182D3B]/12 p-5 transition-colors hover:border-[#73968A]/60">
      <div className="space-y-3">
        {/* Unboxed clean metadata header */}
        <div className="flex items-start justify-between gap-3">
          <div className="text-xs font-medium text-[#182D3B]/65 leading-snug">
            <span className="font-semibold text-[#5A7B70]">{resource.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{resource.difficulty}</span>
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{resource.estimatedTime}</span>
          </div>

          <button
            type="button"
            onClick={onToggleBookmark}
            className={`p-1.5 rounded-lg shrink-0 transition-colors cursor-pointer ${
              isBookmarked
                ? 'text-[#B88649] bg-[#D8A66A]/15'
                : 'text-[#182D3B]/45 hover:text-[#182D3B] hover:bg-[#DCE8E4]/50'
            }`}
            aria-label={isBookmarked ? 'Remove resource bookmark' : 'Bookmark resource'}
            title={isBookmarked ? 'Remove resource bookmark' : 'Bookmark resource'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#182D3B] leading-snug">
            {resource.title}
          </h3>
          <p className="text-xs font-medium text-[#182D3B]/65 mt-0.5">
            {resource.publisherOrAuthor}
          </p>
        </div>

        <p className="text-sm text-[#182D3B]/80 leading-relaxed">
          {resource.description}
        </p>

        <div className="p-3 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/8 text-xs text-[#182D3B]/80 leading-relaxed">
          <strong className="text-[#182D3B]">Why it is useful:</strong> {resource.whyUseful}
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#182D3B]/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 min-w-0 text-[11px] text-[#5A7B70]">
          {resource.verified && <ShieldCheck className="w-3.5 h-3.5 shrink-0" />}
          <span className="truncate font-mono" title={resource.url}>
            {resource.url.replace(/^https?:\/\//, '')}
          </span>
        </div>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open Resource</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
};
