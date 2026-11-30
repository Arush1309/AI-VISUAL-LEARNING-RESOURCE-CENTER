import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Bookmark,
  Download,
  Save,
  NotebookPen,
} from 'lucide-react';
import { StructuredNotesSections } from '../types/learning';

interface StudyNotesProps {
  topicTitle: string;
  notes: StructuredNotesSections;
  isSavedToBinder: boolean;
  onToggleSaveToBinder: () => void;
  personalNote: string;
  onSavePersonalNote: (text: string) => void;
}

export const StudyNotes: React.FC<StudyNotesProps> = ({
  topicTitle,
  notes,
  isSavedToBinder,
  onToggleSaveToBinder,
  personalNote,
  onSavePersonalNote,
}) => {
  const sections: { id: string; number: string; title: string; content: React.ReactNode }[] = [
    {
      id: 'intro',
      number: '01.',
      title: 'Introduction',
      content: <p className="text-sm text-[#182D3B]/85 leading-relaxed">{notes.introduction}</p>,
    },
    {
      id: 'core',
      number: '02.',
      title: 'Core Concepts',
      content: (
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
          {notes.coreConcepts.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'how',
      number: '03.',
      title: 'How It Works',
      content: <p className="text-sm text-[#182D3B]/85 leading-relaxed">{notes.howItWorks}</p>,
    },
    {
      id: 'components',
      number: '04.',
      title: 'Important Components',
      content: (
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
          {notes.importantComponents.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'examples',
      number: '05.',
      title: 'Examples',
      content: (
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
          {notes.examples.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'applications',
      number: '06.',
      title: 'Applications',
      content: (
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
          {notes.applications.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'proscons',
      number: '07.',
      title: 'Advantages and Disadvantages',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-3.5 rounded-lg bg-[#DCE8E4]/45 border border-[#73968A]/25">
            <h5 className="font-semibold text-[#5A7B70] mb-2">Advantages</h5>
            <ul className="list-disc pl-4 space-y-1 text-[#182D3B]/85">
              {notes.advantagesAndDisadvantages.advantages.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="p-3.5 rounded-lg bg-[#D8A66A]/15 border border-[#D8A66A]/30">
            <h5 className="font-semibold text-[#B88649] mb-2">Disadvantages &amp; Trade-offs</h5>
            <ul className="list-disc pl-4 space-y-1 text-[#182D3B]/85">
              {notes.advantagesAndDisadvantages.disadvantages.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'takeaways',
      number: '08.',
      title: 'Key Takeaways',
      content: (
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#182D3B]/85">
          {notes.keyTakeaways.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'summary',
      number: '09.',
      title: 'Summary',
      content: <p className="text-sm text-[#182D3B]/85 leading-relaxed font-medium">{notes.summary}</p>,
    },
  ];

  const [openIds, setOpenIds] = useState<string[]>(['intro', 'core', 'takeaways']);
  const [draftNote, setDraftNote] = useState(personalNote);

  useEffect(() => {
    setDraftNote(personalNote);
  }, [personalNote, topicTitle]);

  const toggleSection = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const expandAll = () => setOpenIds(sections.map((s) => s.id));
  const collapseAll = () => setOpenIds([]);

  const handlePrintPdf = () => {
    expandAll();
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  return (
    <section id="section-notes" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#182D3B]/10 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-[#182D3B]">D. Structured Study Notes</h2>
          <p className="text-sm text-[#182D3B]/70 mt-0.5">
            Expandable revision outline for {topicTitle}. Save to your binder or print as PDF.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openIds.length === sections.length ? collapseAll : expandAll}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#182D3B] bg-[#DCE8E4]/70 hover:bg-[#DCE8E4] transition-colors cursor-pointer"
          >
            {openIds.length === sections.length ? 'Collapse All' : 'Expand All'}
          </button>
          <button
            type="button"
            onClick={onToggleSaveToBinder}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              isSavedToBinder
                ? 'bg-[#73968A] text-white'
                : 'bg-white text-[#182D3B] border border-[#182D3B]/15 hover:bg-[#DCE8E4]/50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSavedToBinder ? 'fill-current' : ''}`} />
            <span>{isSavedToBinder ? 'Saved to Binder' : 'Save Study Notes'}</span>
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Notes as PDF</span>
          </button>
        </div>
      </div>

      {/* Expandable / Collapsible 9-Section Outline */}
      <div className="divide-y divide-[#182D3B]/10 rounded-2xl bg-white border border-[#182D3B]/12 overflow-hidden">
        {sections.map((section) => {
          const isOpen = openIds.includes(section.id);
          return (
            <div key={section.id} className="print-break-inside-avoid">
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F7F6F0]/70 transition-colors cursor-pointer"
              >
                <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#182D3B]">
                  <span className="font-mono text-xs text-[#5A7B70] mr-2.5">{section.number}</span>
                  {section.title}
                </span>
                {isOpen ? (
                  <ChevronDown className="no-print w-4 h-4 text-[#182D3B]/60 shrink-0" />
                ) : (
                  <ChevronRight className="no-print w-4 h-4 text-[#182D3B]/60 shrink-0" />
                )}
              </button>
              <div className={`${isOpen ? 'block' : 'hidden'} print-expand-all px-5 pb-5 pt-1`}>
                {section.content}
              </div>
            </div>
          );
        })}
      </div>

      {/* Personal Study Notes Editor */}
      <div className="rounded-2xl bg-[#DCE8E4]/35 border border-[#73968A]/30 p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <NotebookPen className="w-4 h-4 text-[#5A7B70]" />
            <h3 className="text-sm font-bold text-[#182D3B]">Your Personal Study Notes</h3>
          </div>
          <span className="text-xs text-[#182D3B]/60">
            Saved privately per learner account
          </span>
        </div>
        <textarea
          rows={4}
          value={draftNote}
          onChange={(e) => setDraftNote(e.target.value)}
          placeholder={`Write personal takeaways, exam formulas, or questions about ${topicTitle}...`}
          className="w-full rounded-xl bg-white border border-[#182D3B]/15 p-3.5 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
        />
        <div className="no-print flex items-center justify-between gap-3">
          <span className="text-xs text-[#182D3B]/60">
            {draftNote !== personalNote ? 'Unsaved edits' : personalNote ? 'All changes saved' : 'No personal notes yet'}
          </span>
          <button
            type="button"
            onClick={() => onSavePersonalNote(draftNote)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Personal Note</span>
          </button>
        </div>
      </div>
    </section>
  );
};
