
import React from 'react';
import { motion } from 'motion/react';
import { Target, Trash2, AlertCircle, CheckCircle, XCircle, BookOpen } from 'lucide-react';
import { MistakeLog, MCQ } from '../types';

interface ErrorNotebookProps {
  mistakes: MistakeLog[];
  mcqs: MCQ[];
  onClear: () => void;
}

const ErrorNotebook: React.FC<ErrorNotebookProps> = ({ mistakes, mcqs, onClear }) => {
  const mistakeData = mistakes.map(m => ({
    ...m,
    question: mcqs.find(q => q.id === m.mcqId)
  })).filter(m => m.question).reverse();

  if (mistakes.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full p-8 text-center space-y-6 pb-24"
      >
        <div className="w-32 h-32 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 shadow-inner mb-2 ring-1 ring-emerald-100">
          <Target size={56} className="opacity-80" />
        </div>
        <div>
            <h2 className="text-2xl font-bold text-gray-900 font-serif mb-2">Your Notebook is Clean!</h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">Every mistake is a stepping stone to your AIAPGET rank. Solve some MCQs to see your weak areas here.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 space-y-6 pb-24"
    >
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 font-serif">Error Notebook</h2>
          <p className="text-gray-500 text-xs font-medium mt-1">Review & master {mistakes.length} weak concepts</p>
        </div>
        <button 
          onClick={onClear}
          className="text-rose-500 text-xs font-bold hover:bg-rose-50 px-4 py-2 rounded-xl flex items-center gap-2 transition-all border border-transparent hover:border-rose-100 active:scale-95"
        >
          <Trash2 size={14} /> Clear All
        </button>
      </div>

      <div className="space-y-4">
        {mistakeData.map((mistake, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={idx} 
            className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500"></div>
            
            <div className="flex justify-between items-start mb-3 pl-2">
              <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                <BookOpen size={10} />
                {mistake.question?.subjectId.toUpperCase()}
              </span>
              <span className="text-[10px] text-gray-400 font-medium tabular-nums">{new Date(mistake.timestamp).toLocaleDateString()}</span>
            </div>
            
            <h3 className="text-base font-bold text-gray-900 mb-4 pl-2 leading-snug font-serif">
                {mistake.question?.question}
            </h3>
            
            <div className="grid grid-cols-1 gap-3 pl-2">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-rose-50/50 border border-rose-100">
                <div className="mt-0.5 text-rose-500"><XCircle size={16} /></div>
                <div>
                    <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wide mb-0.5">Your Answer</p>
                    <p className="text-sm font-medium text-rose-900">{mistake.question?.options[mistake.userAnswer]}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                <div className="mt-0.5 text-emerald-500"><CheckCircle size={16} /></div>
                <div>
                    <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide mb-0.5">Correct Answer</p>
                    <p className="text-sm font-medium text-emerald-900">{mistake.question?.options[mistake.question?.correctAnswer || 0]}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pl-2 pt-3 border-t border-gray-50">
                <div className="flex gap-2 items-start">
                    <AlertCircle size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-gray-500 leading-relaxed italic">
                        <span className="font-bold text-gray-600 not-italic">Note: </span>
                        {mistake.question?.explanation.substring(0, 120)}...
                    </p>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ErrorNotebook;
