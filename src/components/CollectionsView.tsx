import React, { useState } from 'react';
import { ArrowRight, FolderPlus, Plus, Trash2, Check } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_TOPICS, getTopicBySlug } from '../data/topicsIndex';

export const CollectionsView: React.FC = () => {
  const {
    studyData,
    createCollection,
    deleteCollection,
    toggleTopicInCollection,
    navigate,
  } = useLearning();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingColId, setEditingColId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createCollection(name, description);
    setName('');
    setDescription('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="border-b border-[#182D3B]/10 pb-4">
        <p className="text-xs font-semibold text-[#5A7B70] mb-1">Personal Study Organizer</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#182D3B]">Topic Collections</h1>
        <p className="text-sm text-[#182D3B]/70 mt-1">
          Group flashcards and study pages into custom playlists for exam prep, interviews, or weekly goals.
        </p>
      </div>

      {/* Create New Collection Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-[#182D3B]">
          <FolderPlus className="w-4 h-4 text-[#5A7B70]" />
          <span>Create New Topic Collection</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Collection title (e.g., NLP Finals)"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
            />
          </div>
          <div className="md:col-span-6">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description or study goal..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/15 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          </div>
        </div>
      </form>

      {/* Collections List */}
      {studyData.collections.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-10 text-center space-y-2">
          <h2 className="text-base font-bold text-[#182D3B]">No topic collections yet</h2>
          <p className="text-sm text-[#182D3B]/70">
            Create your first collection above to group related AI topics together.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {studyData.collections.map((col) => {
            const isEditing = editingColId === col.id;
            return (
              <div
                key={col.id}
                className="rounded-2xl bg-white border border-[#182D3B]/12 p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-bold text-[#182D3B]">{col.name}</h2>
                      <span className="text-xs font-mono text-[#5A7B70] tabular-nums">
                        {col.topicSlugs.length} topics
                      </span>
                    </div>
                    <p className="text-sm text-[#182D3B]/70 mt-0.5">{col.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingColId(isEditing ? null : col.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#DCE8E4]/70 text-[#182D3B] hover:bg-[#DCE8E4] cursor-pointer"
                    >
                      {isEditing ? 'Done Adding' : 'Add / Remove Topics'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollection(col.id)}
                      className="p-2 rounded-lg text-[#182D3B]/50 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                      aria-label={`Delete ${col.name}`}
                      title="Delete collection"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Inline Topic Selector when editing */}
                {isEditing && (
                  <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 space-y-2">
                    <div className="text-xs font-semibold text-[#182D3B]/75">
                      Toggle topics in &ldquo;{col.name}&rdquo;:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {ALL_TOPICS.map((t) => {
                        const included = col.topicSlugs.includes(t.slug);
                        return (
                          <button
                            key={t.slug}
                            type="button"
                            onClick={() => toggleTopicInCollection(col.id, t.slug)}
                            className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left cursor-pointer border ${
                              included
                                ? 'bg-[#182D3B] text-[#F7F6F0] border-[#182D3B]'
                                : 'bg-white text-[#182D3B] border-[#182D3B]/12 hover:bg-[#DCE8E4]/50'
                            }`}
                          >
                            <span className="truncate">{t.title}</span>
                            {included && <Check className="w-3.5 h-3.5 text-[#D8A66A] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Topics inside Collection */}
                {col.topicSlugs.length === 0 ? (
                  <p className="text-xs text-[#182D3B]/60">
                    No topics added yet. Click &ldquo;Add / Remove Topics&rdquo; to populate this collection.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {col.topicSlugs.map((slug) => {
                      const topic = getTopicBySlug(slug);
                      if (!topic) return null;
                      return (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => navigate({ view: 'topic', slug })}
                          className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F7F6F0] hover:bg-[#DCE8E4]/65 border border-[#182D3B]/10 text-left transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#182D3B] truncate">
                              {topic.title}
                            </div>
                            <div className="text-[11px] text-[#182D3B]/60">
                              {topic.difficulty} · {topic.estimatedTime}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#5A7B70] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
