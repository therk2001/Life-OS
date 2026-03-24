
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, PlayCircle, Lock, BookOpen } from 'lucide-react';
import { Subject } from '../types';

interface SubjectListProps {
  subjects: Subject[];
  onSelectSubject: (subjectId: string, chapterId?: string) => void;
}

const SubjectList: React.FC<SubjectListProps> = ({ subjects, onSelectSubject }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 space-y-6 pb-24"
    >
      <div className="flex items-center justify-between px-1">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">Syllabus</h2>
            <p className="text-gray-500 text-xs font-medium mt-1">Select a subject to start practicing</p>
        </div>
        <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold border border-gray-200">
            {subjects.length} Subjects
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {subjects.map((subject) => {
          const progress = Math.round((subject.completedChapters / subject.totalChapters) * 100);
          const isExpanded = expandedId === subject.id;
          
          const colorMatch = subject.color.match(/bg-(\w+)-/);
          const baseColor = colorMatch ? colorMatch[1] : 'emerald';
          
          // Dynamic classes
          const progressColorClass = `bg-${baseColor}-500`;
          const activeBorderClass = `border-${baseColor}-200`;
          const activeRingClass = `ring-${baseColor}-100`;
          const activeBgClass = `bg-${baseColor}-50`;
          const activeTextClass = `text-${baseColor}-700`;

          return (
            <motion.div 
              key={subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * Number(subject.id), type: "spring", stiffness: 100 }}
              className={`bg-white border rounded-3xl transition-all duration-300 overflow-hidden relative ${isExpanded ? `${activeBorderClass} ring-4 ${activeRingClass} shadow-xl z-10` : 'border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md hover:-translate-y-1'}`}
            >
              {isExpanded && (
                 <div className={`absolute top-0 right-0 w-64 h-64 ${activeBgClass} rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none`}></div>
              )}
              
              <button
                onClick={() => toggleExpand(subject.id)}
                className="w-full p-5 flex items-center gap-5 text-left group relative z-10"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${subject.color} flex-shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  {subject.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 truncate text-lg leading-tight group-hover:text-emerald-900 transition-colors font-serif tracking-tight">{subject.name}</h3>
                  
                  <div className="mt-2.5 flex items-center gap-3">
                     <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          className={`h-full rounded-full ${progressColorClass} relative overflow-hidden`} 
                        >
                        </motion.div>
                     </div>
                     <span className="text-[10px] font-bold text-gray-400 tabular-nums min-w-[3ch] text-right">{progress}%</span>
                  </div>
                </div>
                <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-all duration-300 border border-transparent ${isExpanded ? `rotate-180 ${activeBgClass} ${activeTextClass} border-${baseColor}-200` : 'group-hover:bg-gray-100 group-hover:border-gray-200'}`}>
                  <ChevronDown size={16} />
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-gray-50/30 border-t border-gray-100/50 overflow-hidden"
                  >
                    <div className="p-5 pt-2">
                       <div className="mb-6 mt-2">
                            <button 
                                onClick={() => onSelectSubject(subject.id)}
                                className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all hover:bg-black group border border-gray-700 hover:shadow-xl"
                                >
                                <PlayCircle size={18} className="group-hover:scale-110 transition-transform" /> 
                                <span className="text-sm">Full Subject Quiz</span>
                            </button>
                       </div>
                    
                    <div className="relative pl-2 ml-2 border-l-2 border-gray-200/60 space-y-4 py-2">
                      {subject.chapters.map((chapter, idx) => (
                        <motion.div 
                          key={chapter.id} 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + (idx * 0.05) }}
                          className="relative pl-6 group"
                        >
                          {/* Timeline dot */}
                          <div className={`absolute -left-[1.35rem] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm transition-colors ${idx < subject.completedChapters ? 'bg-emerald-500' : 'bg-gray-200 group-hover:bg-emerald-300'}`}></div>
                          
                          <div className="flex justify-between items-start bg-white p-3 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all cursor-pointer group-hover:translate-x-1" onClick={() => onSelectSubject(subject.id, chapter.id)}>
                              <div className="flex-1 pr-2">
                                 <h5 className="text-sm font-bold text-gray-800 group-hover:text-emerald-800 transition-colors">{chapter.title}</h5>
                                 {chapter.subtitle && <p className="text-[10px] text-gray-400 mt-0.5 font-medium">{chapter.subtitle}</p>}
                              </div>
                              <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectSubject(subject.id, chapter.id);
                                }}
                                className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all ${activeBgClass} ${activeTextClass} ${activeBorderClass} border-opacity-50 hover:bg-white hover:shadow-sm active:scale-95 flex items-center gap-1`}
                              >
                                <BookOpen size={10} /> MCQ
                              </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {subject.chapters.length === 0 && (
                         <div className="p-6 text-center bg-white rounded-xl border border-dashed border-gray-200">
                             <p className="text-xs text-gray-400 italic font-medium">Detailed syllabus coming soon...</p>
                         </div>
                    )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SubjectList;
