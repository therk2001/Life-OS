
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, ArrowLeft, RefreshCw, Sparkles, BookOpen, Check } from 'lucide-react';
import { Subject, Chapter } from '../types';
import { generateStudyNotes } from '../services/gemini';

interface NotesSystemProps {
  subjects: Subject[];
}

const MarkdownRenderer = ({ content }: { content: string }) => {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  
  let currentList: React.ReactNode[] = [];
  let listKey = 0;

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    // Flush list if we encounter a non-list item
    if (!trimmed.startsWith('-') && !trimmed.startsWith('•') && currentList.length > 0) {
        elements.push(<ul key={`list-${listKey++}`} className="list-none space-y-3 mb-8 ml-1">{[...currentList]}</ul>);
        currentList = [];
    }

    if (trimmed.startsWith('**') && trimmed.endsWith('**') && trimmed.length < 60) {
        // Headers
        elements.push(
            <h3 key={index} className="text-2xl font-bold text-gray-900 mt-10 mb-5 pb-2 border-b border-gray-100 flex items-center gap-3 font-serif tracking-tight">
                <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
                {trimmed.replace(/\*\*/g, '')}
            </h3>
        );
    } else if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
        // List Items
        currentList.push(
            <li key={index} className="flex gap-4 text-gray-700 leading-relaxed bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:border-emerald-100 hover:shadow-md transition-all group">
                <span className="text-emerald-500 font-bold mt-0.5 group-hover:scale-125 transition-transform text-lg">•</span>
                <span className="flex-1 text-[15px] font-medium text-gray-600">
                    {trimmed.replace(/^[-•]\s*/, '').split('**').map((part, i) => 
                        i % 2 === 1 ? <strong key={i} className="text-gray-900 font-bold bg-yellow-50 px-1.5 py-0.5 rounded-md border border-yellow-100 text-emerald-950">{part}</strong> : part
                    )}
                </span>
            </li>
        );
    } else {
        // Paragraphs
        elements.push(
            <p key={index} className="mb-6 text-gray-600 leading-7 text-[16px] font-normal tracking-wide">
                {trimmed.split('**').map((part, i) => 
                    i % 2 === 1 ? <strong key={i} className="text-gray-900 font-bold">{part}</strong> : part
                )}
            </p>
        );
    }
  });

  // Flush remaining list
  if (currentList.length > 0) {
      elements.push(<ul key={`list-${listKey++}`} className="list-none space-y-3 mb-8 ml-1">{[...currentList]}</ul>);
  }

  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>{elements}</motion.div>;
};

const NotesSystem: React.FC<NotesSystemProps> = ({ subjects }) => {
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<{ subjectId: string; subjectName: string; chapter: Chapter } | null>(null);
  const [notesContent, setNotesContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Load saved notes cache
  const [savedNotes, setSavedNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('lifeos_notes_cache');
    return saved ? JSON.parse(saved) : {};
  });

  const totalNotesSaved = Object.keys(savedNotes).length;

  const filteredSubjects = useMemo(() => {
    if (!searchQuery) return subjects;
    return subjects.map(sub => ({
      ...sub,
      chapters: sub.chapters.filter(ch => 
        ch.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        sub.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(sub => sub.chapters.length > 0);
  }, [subjects, searchQuery]);

  const toggleSubject = (id: string) => {
    setExpandedSubjectId(expandedSubjectId === id ? null : id);
  };

  const handleChapterClick = async (subjectId: string, subjectName: string, chapter: Chapter) => {
    const noteKey = `${subjectId}-${chapter.id}`;
    setSelectedChapter({ subjectId, subjectName, chapter });
    
    if (savedNotes[noteKey]) {
        setNotesContent(savedNotes[noteKey]);
        setLoading(false);
        return;
    }

    setNotesContent(null);
    setLoading(true);

    const notes = await generateStudyNotes(subjectName, chapter.title);
    
    if (notes) {
        setNotesContent(notes);
        const updatedCache = { ...savedNotes, [noteKey]: notes };
        setSavedNotes(updatedCache);
        localStorage.setItem('lifeos_notes_cache', JSON.stringify(updatedCache));
    } else {
        setNotesContent("Failed to generate notes. Please check your connection and try again.");
    }
    setLoading(false);
  };

  const handleRegenerate = async () => {
    if (!selectedChapter) return;
    setLoading(true);
    const notes = await generateStudyNotes(selectedChapter.subjectName, selectedChapter.chapter.title);
    
    if (notes) {
        setNotesContent(notes);
        const noteKey = `${selectedChapter.subjectId}-${selectedChapter.chapter.id}`;
        const updatedCache = { ...savedNotes, [noteKey]: notes };
        setSavedNotes(updatedCache);
        localStorage.setItem('lifeos_notes_cache', JSON.stringify(updatedCache));
    }
    setLoading(false);
  };

  const handleBack = () => {
    setSelectedChapter(null);
    setNotesContent(null);
  };

  // View: Notes Display
  if (selectedChapter) {
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex flex-col h-full bg-white"
      >
        <div className="p-4 border-b border-gray-100 flex items-center gap-3 bg-white/80 backdrop-blur sticky top-0 z-20 shadow-sm">
          <button 
            onClick={handleBack}
            className="p-2.5 rounded-full hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-all border border-transparent hover:border-gray-200 active:scale-95"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 min-w-0">
             <h2 className="text-lg font-bold text-gray-900 leading-tight truncate font-serif">{selectedChapter.chapter.title}</h2>
             <p className="text-xs text-gray-500 truncate mt-0.5 font-medium">{selectedChapter.subjectName}</p>
          </div>
          <button 
             onClick={handleRegenerate} 
             disabled={loading}
             className="text-emerald-600 p-2.5 rounded-full hover:bg-emerald-50 transition-all border border-transparent hover:border-emerald-100 active:scale-95"
             title="Regenerate with AI"
          >
             <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-white">
           {loading ? (
             <div className="flex flex-col items-center justify-center h-full space-y-8 -mt-10">
                <div className="relative">
                    <div className="w-24 h-24 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin"></div>
                    <div className="w-16 h-16 border-4 border-emerald-50 border-b-emerald-400 rounded-full animate-spin absolute inset-0 m-auto animation-delay-500"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
                      <BookOpen size={32} className="animate-pulse" />
                    </div>
                </div>
                <div className="text-center space-y-3">
                  <p className="text-emerald-900 font-bold text-2xl font-serif animate-pulse">Consulting the Samhitas...</p>
                  <p className="text-sm text-gray-400 font-medium tracking-wide">Synthesizing ancient wisdom for {selectedChapter.chapter.title}</p>
                </div>
             </div>
           ) : (
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-3xl mx-auto"
             >
                <div className="flex items-center gap-3 mb-10 p-4 bg-emerald-50/50 text-emerald-800 rounded-2xl text-sm font-medium border border-emerald-100/50 shadow-sm">
                  <Sparkles size={20} className="text-emerald-500" />
                  <span>AI-generated high-yield notes for quick revision.</span>
                </div>
                
                {notesContent && <MarkdownRenderer content={notesContent} />}

                <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center text-gray-400">
                   <span className="text-xs font-medium uppercase tracking-wider">Saved to Notebook</span>
                   <span className="text-xs flex items-center gap-1.5 font-medium">
                     Powered by Gemini <Sparkles size={14} className="text-emerald-400" />
                   </span>
                </div>
             </motion.div>
           )}
        </div>
      </motion.div>
    );
  }

  // View: Topic Selection
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6 min-h-full pb-24"
    >
      
      {/* Header & Stats */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <div>
             <h2 className="text-2xl font-bold text-gray-900 font-serif">Smart Notebook</h2>
             <p className="text-xs text-gray-500 mt-1 font-medium">AI-Generated Revision Notes</p>
          </div>
          <div className="text-center bg-white border border-gray-100 px-4 py-2 rounded-2xl shadow-sm">
             <p className="text-xl font-black text-emerald-600 leading-none">{totalNotesSaved}</p>
             <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Saved</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search size={20} className="text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
            </div>
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm text-sm font-medium"
                placeholder="Search topics, chapters, or samhitas..."
            />
        </div>
        
        {/* Quick Access / Stats Card */}
        {totalNotesSaved > 0 && !searchQuery && (
            <div className="bg-gray-900 rounded-3xl p-5 text-white shadow-xl shadow-gray-200 flex items-center justify-between overflow-hidden relative group cursor-pointer hover:scale-[1.01] transition-transform">
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-3xl transform translate-x-10 -translate-y-10 group-hover:bg-emerald-500/20 transition-colors"></div>
                <div className="relative z-10">
                   <h3 className="font-bold text-base mb-1">Knowledge Base</h3>
                   <p className="text-xs text-gray-400 font-medium">Review your generated notes to strengthen memory.</p>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 relative z-10">
                    <BookOpen size={18} />
                </div>
            </div>
        )}
      </div>

      {/* Subject List */}
      <div className="space-y-4">
        {filteredSubjects.map((subject) => {
          const isExpanded = expandedSubjectId === subject.id || searchQuery.length > 0;
          const subjectNoteCount = subject.chapters.filter(ch => savedNotes[`${subject.id}-${ch.id}`]).length;
          const progressPercent = Math.round((subjectNoteCount / subject.chapters.length) * 100) || 0;
          
          // Color extraction
          const colorMatch = subject.color.match(/bg-(\w+)-/);
          const baseColor = colorMatch ? colorMatch[1] : 'emerald';
          
          return (
            <div key={subject.id} className={`bg-white border rounded-3xl overflow-hidden transition-all duration-300 shadow-sm ${isExpanded ? `border-${baseColor}-200 ring-4 ring-${baseColor}-50` : 'border-gray-100 hover:border-gray-200 hover:shadow-md'}`}>
              <button
                onClick={() => toggleSubject(subject.id)}
                className="w-full p-5 flex items-center gap-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm ${subject.color}`}>
                  {subject.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1.5">
                      <h3 className="font-bold text-gray-900 truncate">{subject.name}</h3>
                      <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-2 py-0.5 rounded-full">{subjectNoteCount}/{subject.chapters.length}</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`bg-${baseColor}-500 h-full rounded-full transition-all duration-700`} 
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                  </div>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-gray-400 transition-all duration-300 border border-transparent ${isExpanded ? `rotate-180 bg-${baseColor}-50 text-${baseColor}-600 border-${baseColor}-100` : 'bg-gray-50 group-hover:bg-gray-100'}`}>
                  <ChevronDown size={16} />
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-gray-100 bg-gray-50/30 overflow-hidden"
                  >
                    {subject.chapters.length > 0 ? (
                      <div className="divide-y divide-gray-100">
                        {subject.chapters.map((chapter) => {
                          const hasNote = !!savedNotes[`${subject.id}-${chapter.id}`];
                          return (
                              <button
                              key={chapter.id}
                              onClick={() => handleChapterClick(subject.id, subject.name, chapter)}
                              className="w-full p-4 pl-20 text-left hover:bg-white hover:text-emerald-700 transition-all flex items-center justify-between group"
                              >
                              <div className="min-w-0 pr-2">
                                  <p className="text-sm font-semibold text-gray-700 group-hover:text-emerald-800 truncate flex items-center gap-2">
                                      {chapter.title}
                                      {hasNote && <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-md flex items-center gap-1 font-bold"><Check size={10} /> Saved</span>}
                                  </p>
                                  {chapter.subtitle && <p className="text-[10px] text-gray-400 mt-0.5 truncate font-medium">{chapter.subtitle}</p>}
                              </div>
                              <span className={`flex-shrink-0 text-[10px] font-bold px-3 py-1.5 rounded-xl border shadow-sm transition-all ${
                                  hasNote 
                                  ? 'bg-white text-emerald-600 border-emerald-200' 
                                  : 'opacity-0 group-hover:opacity-100 text-gray-500 bg-white border-gray-200 group-hover:border-emerald-200 group-hover:text-emerald-600'
                              }`}>
                                  {hasNote ? 'Read' : 'Create'}
                              </span>
                              </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-6 text-center text-xs text-gray-400 italic font-medium">No chapters matching search.</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        
        {filteredSubjects.length === 0 && (
            <div className="text-center py-12">
                <p className="text-gray-400 font-medium">No subjects found matching "{searchQuery}"</p>
            </div>
        )}
      </div>
    </motion.div>
  );
};

export default NotesSystem;
