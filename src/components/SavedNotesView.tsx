import React from 'react';
import {
  ArrowRight,
  Bookmark,
  Download,
  ExternalLink,
  NotebookPen,
  Layers,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_TOPICS, getTopicBySlug } from '../data/topicsIndex';
import { StudyResource } from '../types/learning';

export const SavedNotesView: React.FC = () => {
  const {
    studyData,
    navigate,
    toggleBookmarkFlashcard,
    toggleBookmarkResource,
    toggleSaveStudyNotes,
  } = useLearning();

  // Flatten all verified resources to look up bookmarked IDs
  const allResourcesMap = new Map<string, { resource: StudyResource; topicTitle: string; topicSlug: string }>();
  ALL_TOPICS.forEach((topic) => {
    topic.resources.forEach((res) => {
      allResourcesMap.set(res.id, {
        resource: res,
        topicTitle: topic.title,
        topicSlug: topic.slug,
      });
    });
  });

  const bookmarkedResources = studyData.bookmarkedResources
    .map((id) => allResourcesMap.get(id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const personalNoteEntries = Object.entries(studyData.personalNotes).filter(
    ([, text]) => text.trim().length > 0
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#182D3B]/10 pb-4">
        <div>
          <p className="text-xs font-semibold text-[#5A7B70] mb-1">Personal Study Binder</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182D3B]">
            Saved Notes &amp; Bookmarks
          </h1>
          <p className="text-sm text-[#182D3B]/70 mt-1">
            Revisit your bookmarked flashcards, saved study outlines, personal notes, and verified external links.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Binder as PDF</span>
        </button>
      </div>

      {/* Saved Study Notes & Personal Notes */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-[#182D3B]">
          <NotebookPen className="w-4 h-4 text-[#5A7B70]" />
          <h2>Saved Study Outlines &amp; Personal Notes</h2>
        </div>

        {studyData.savedStudyNotes.length === 0 && personalNoteEntries.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#182D3B]/12 p-6 text-sm text-[#182D3B]/65">
            No study notes saved yet. Open any topic&apos;s Study Page and click &ldquo;Save Study Notes&rdquo; or write personal takeaways.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from(
              new Set([
                ...studyData.savedStudyNotes,
                ...personalNoteEntries.map(([slug]) => slug),
              ])
            ).map((slug) => {
              const topic = getTopicBySlug(slug);
              if (!topic) return null;
              const isBinderSaved = studyData.savedStudyNotes.includes(slug);
              const personal = studyData.personalNotes[slug];
              return (
                <div
                  key={slug}
                  className="rounded-xl bg-white border border-[#182D3B]/12 p-5 flex flex-col justify-between space-y-4 print-break-inside-avoid"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-[#5A7B70]">
                          {topic.category}
                        </span>
                        <h3 className="text-base font-bold text-[#182D3B]">{topic.title}</h3>
                      </div>
                      {isBinderSaved && (
                        <button
                          type="button"
                          onClick={() => toggleSaveStudyNotes(slug)}
                          className="no-print text-xs text-[#182D3B]/55 hover:text-[#182D3B] cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-[#182D3B]/80 leading-relaxed">
                      <strong>Summary:</strong> {topic.notes.summary}
                    </p>

                    {personal && personal.trim().length > 0 && (
                      <div className="p-3 rounded-lg bg-[#DCE8E4]/40 border border-[#73968A]/25 text-xs text-[#182D3B]">
                        <strong className="text-[#5A7B70] block mb-1">Your Personal Note:</strong>
                        {personal}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate({ view: 'topic', slug })}
                    className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[#182D3B] hover:text-[#5A7B70] cursor-pointer"
                  >
                    <span>Open Full Study Page &amp; Edit Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bookmarked Flashcards */}
      <section className="no-print space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-[#182D3B]">
          <Layers className="w-4 h-4 text-[#B88649]" />
          <h2>Bookmarked Flashcards ({studyData.bookmarkedFlashcards.length})</h2>
        </div>

        {studyData.bookmarkedFlashcards.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#182D3B]/12 p-6 text-sm text-[#182D3B]/65">
            No flashcards bookmarked yet. Click the bookmark icon on any flashcard to save it here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {studyData.bookmarkedFlashcards.map((slug) => {
              const topic = getTopicBySlug(slug);
              if (!topic) return null;
              return (
                <div
                  key={slug}
                  className="rounded-xl bg-white border border-[#182D3B]/12 p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#182D3B] truncate">{topic.title}</div>
                    <p className="text-xs text-[#182D3B]/70 truncate">{topic.flashcard.question}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleBookmarkFlashcard(slug)}
                      className="p-1.5 rounded-lg text-[#B88649] bg-[#D8A66A]/15 cursor-pointer"
                      aria-label="Remove flashcard bookmark"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'topic', slug })}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#182D3B] text-[#F7F6F0] cursor-pointer"
                    >
                      Study
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bookmarked External Resources */}
      <section className="no-print space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-[#182D3B]">
          <Bookmark className="w-4 h-4 text-[#5A7B70]" />
          <h2>Bookmarked Verified Resources ({bookmarkedResources.length})</h2>
        </div>

        {bookmarkedResources.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#182D3B]/12 p-6 text-sm text-[#182D3B]/65">
            Bookmark any documentation, university lecture, or paper inside a Study Page to keep it in this list.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarkedResources.map(({ resource, topicTitle, topicSlug }) => (
              <div
                key={resource.id}
                className="rounded-xl bg-white border border-[#182D3B]/12 p-4 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#5A7B70] font-semibold">
                    <span>{resource.category} · {topicTitle}</span>
                    <button
                      type="button"
                      onClick={() => toggleBookmarkResource(resource.id)}
                      className="text-[#B88649] hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <h3 className="text-sm font-bold text-[#182D3B] mt-1">{resource.title}</h3>
                  <p className="text-xs text-[#182D3B]/70 mt-0.5">{resource.publisherOrAuthor}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#182D3B]/10">
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'topic', slug: topicSlug })}
                    className="text-xs font-medium text-[#5A7B70] hover:underline cursor-pointer"
                  >
                    Topic Page
                  </button>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#182D3B] text-[#F7F6F0] hover:bg-[#244052]"
                  >
                    <span>Open Resource</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
