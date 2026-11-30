import React from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  RotateCw,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { TopicData } from '../types/learning';
import { TopicIllustration } from './TopicIllustration';

interface FlashcardProps {
  topic: TopicData;
  isFlipped: boolean;
  onFlip: () => void;
  isBookmarked: boolean;
  status: 'known' | 'revision' | 'unmarked';
  onToggleBookmark: () => void;
  onMarkKnown: () => void;
  onMarkRevision: () => void;
  onStudyInDepth: () => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({
  topic,
  isFlipped,
  onFlip,
  isBookmarked,
  status,
  onToggleBookmark,
  onMarkKnown,
  onMarkRevision,
  onStudyInDepth,
}) => {
  return (
    <div className="w-full space-y-4">
      {/* 3D Flip Container */}
      <div className="perspective-1200 w-full">
        <div
          className={`relative w-full min-h-[470px] sm:min-h-[490px] transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT FACE */}
          <div
            className={`absolute inset-0 backface-hidden rounded-2xl bg-white border border-[#182D3B]/12 shadow-sm p-6 sm:p-8 flex flex-col justify-between ${
              isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            {/* Top Metadata Bar (Clean unboxed typography, zero static pills) */}
            <div className="flex items-center justify-between gap-4 border-b border-[#182D3B]/10 pb-3.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#182D3B]/65 truncate">
                <span className="text-[#5A7B70] font-semibold">{topic.category}</span>
                <span aria-hidden="true">·</span>
                <span>{topic.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{topic.estimatedTime}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {status === 'known' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A7B70]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Known
                  </span>
                )}
                {status === 'revision' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B88649]">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Needs Revision
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark();
                  }}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'text-[#B88649] bg-[#D8A66A]/15'
                      : 'text-[#182D3B]/45 hover:text-[#182D3B] hover:bg-[#DCE8E4]/50'
                  }`}
                  aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark flashcard'}
                  title={isBookmarked ? 'Remove bookmark' : 'Bookmark flashcard'}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Front Body: Title + Question + Educational Illustration */}
            <div
              onClick={onFlip}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onFlip();
                }
              }}
              aria-label={`Flip flashcard for ${topic.title}`}
              className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#182D3B] rounded-xl"
            >
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#5A7B70]">
                  Flashcard Front
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#182D3B] leading-tight">
                  {topic.title}
                </h2>
                <p className="text-base sm:text-lg text-[#182D3B]/85 leading-relaxed">
                  {topic.flashcard.question}
                </p>
              </div>

              <div className="md:col-span-5">
                <TopicIllustration
                  imageUrl={topic.illustrationUrl}
                  title={topic.title}
                  category={topic.category}
                  className="w-full h-44 sm:h-52 rounded-xl"
                />
              </div>
            </div>

            {/* Front Footer */}
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#182D3B]/10">
              <span className="text-xs text-[#182D3B]/55">
                Click card or press Space to reveal answer
              </span>
              <button
                type="button"
                onClick={onFlip}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Flip Card</span>
              </button>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[#DCE8E4]/35 border border-[#73968A]/35 shadow-sm p-6 sm:p-8 flex flex-col justify-between overflow-y-auto ${
              isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {/* Back Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#182D3B]/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#182D3B]/70">
                <span className="font-bold text-[#182D3B]">{topic.title}</span>
                <span aria-hidden="true">·</span>
                <span>Answer &amp; Key Concepts</span>
              </div>
              <button
                type="button"
                onClick={onFlip}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#182D3B]/75 hover:text-[#182D3B] cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Show Question</span>
              </button>
            </div>

            {/* Back Content */}
            <div className="flex-1 py-4 space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-[#5A7B70] mb-1">Core Answer</h3>
                <p className="text-base sm:text-lg font-semibold text-[#182D3B] leading-snug">
                  {topic.flashcard.answer}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#182D3B]/65 mb-1">Concise Explanation</h3>
                <p className="text-sm text-[#182D3B]/85 leading-relaxed">
                  {topic.flashcard.shortExplanation}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="bg-white/85 rounded-xl p-3.5 border border-[#182D3B]/10">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B88649] mb-1">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Practical Example</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#182D3B]/80 leading-relaxed">
                    {topic.flashcard.practicalExample}
                  </p>
                </div>

                <div className="bg-white/85 rounded-xl p-3.5 border border-[#182D3B]/10">
                  <h4 className="text-xs font-semibold text-[#5A7B70] mb-1.5">
                    Important Keywords
                  </h4>
                  <p className="text-xs sm:text-sm text-[#182D3B]/85 leading-relaxed">
                    {topic.flashcard.keywords.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Back Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#182D3B]/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onMarkKnown}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    status === 'known'
                      ? 'bg-[#73968A] text-white'
                      : 'bg-white text-[#182D3B] border border-[#182D3B]/15 hover:bg-[#DCE8E4]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark as Known</span>
                </button>
                <button
                  type="button"
                  onClick={onMarkRevision}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    status === 'revision'
                      ? 'bg-[#D8A66A] text-[#182D3B]'
                      : 'bg-white text-[#182D3B] border border-[#182D3B]/15 hover:bg-[#D8A66A]/20'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Need Revision</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onStudyInDepth}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Study This Topic in Depth</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
