import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, RefreshCw, Star, Puzzle, Bot, Folder, ArrowRight } from 'lucide-react';
import { MCQ, MistakeLog } from '../types';
import { getRevisionStrategySummary } from '../services/gemini';

interface RevisionProps {
  mcqs: MCQ[];
  mistakes: MistakeLog[];
  bookmarks: string[];
}

const RevisionSystem: React.FC<RevisionProps> = ({ mcqs, mistakes, bookmarks }) => {
  const bookmarkedQuestions = mcqs.filter(q => bookmarks.includes(q.id));
  const recentMistakes = mcqs.filter(q => mistakes.slice(-10).some(m => m.mcqId === q.id));

  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCardClick = async (title: string, count: number, subtitle: string) => {
    if (activeCard === title) {
      setActiveCard(null);
      setAiSummary(null);
      return;
    }

    setActiveCard(title);
    setIsLoading(true);
    setAiSummary(null);

    const summary = await getRevisionStrategySummary(title, count, subtitle);
    setAiSummary(summary);
    setIsLoading(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 space-y-8 pb-24"
    >
      <div className="flex items-center justify-between px-1">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">Revision System</h2>
            <p className="text-gray-500 text-xs font-medium mt-1">Spaced repetition & smart review</p>
        </div>
      </div>
      
      {/* Active Cycles */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Active Cycles</h3>
        
        <div className="space-y-3">
          <RevisionCard 
            title="Daily Revision" 
            count={recentMistakes.length} 
            subtitle="Mistakes from last 24h" 
            color="bg-emerald-600"
            icon={<Zap size={20} />}
            isActive={activeCard === "Daily Revision"}
            onClick={() => handleCardClick("Daily Revision", recentMistakes.length, "Mistakes from last 24h")}
          />
          <AnimatePresence>
            {activeCard === "Daily Revision" && (
              <AIInsightBox loading={isLoading} content={aiSummary} />
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-3">
          <RevisionCard 
            title="3-Day Cycle" 
            count={12} 
            subtitle="Topics covered 3 days ago" 
            color="bg-indigo-600"
            icon={<RefreshCw size={20} />}
            isActive={activeCard === "3-Day Cycle"}
            onClick={() => handleCardClick("3-Day Cycle", 12, "Topics covered 3 days ago")}
          />
          <AnimatePresence>
            {activeCard === "3-Day Cycle" && (
              <AIInsightBox loading={isLoading} content={aiSummary} />
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-3">
          <RevisionCard 
            title="Weekly Mastery" 
            count={bookmarkedQuestions.length} 
            subtitle="High-yield bookmarks" 
            color="bg-amber-600"
            icon={<Star size={20} />}
            isActive={activeCard === "Weekly Mastery"}
            onClick={() => handleCardClick("Weekly Mastery", bookmarkedQuestions.length, "High-yield bookmarks")}
          />
          <AnimatePresence>
            {activeCard === "Weekly Mastery" && (
              <AIInsightBox loading={isLoading} content={aiSummary} />
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-gray-900 rounded-3xl p-6 text-center relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-800 to-black opacity-50"></div>
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl group-hover:bg-emerald-500/30 transition-colors"></div>
        
        <div className="relative z-10">
            <div className="inline-flex p-3 bg-white/10 rounded-2xl mb-4 shadow-inner text-emerald-400 backdrop-blur-sm border border-white/10">
                <Puzzle size={24} />
            </div>
            <h4 className="font-bold text-white text-lg mb-2 font-serif">Crash Course Mode</h4>
            <p className="text-xs text-gray-400 mb-6 px-4 leading-relaxed font-medium">Focus only on high-weightage Samhita topics (Sutra & Sharira) for the next 30 days.</p>
            <button className="bg-white text-gray-900 text-sm font-bold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-lg active:scale-95 flex items-center gap-2 mx-auto">
            Activate Plan <ArrowRight size={16} />
            </button>
        </div>
      </div>

      <div className="pt-2">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">High Yield Flashcards</h3>
          <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar -mx-6 px-6">
              <FlashcardTopic label="Dravya Rasa" color="bg-rose-50 border-rose-100 text-rose-700" iconColor="text-rose-500" />
              <FlashcardTopic label="Srotas Mula" color="bg-blue-50 border-blue-100 text-blue-700" iconColor="text-blue-500" />
              <FlashcardTopic label="Agni Types" color="bg-amber-50 border-amber-100 text-amber-700" iconColor="text-amber-500" />
              <FlashcardTopic label="Basti Vidhi" color="bg-emerald-50 border-emerald-100 text-emerald-700" iconColor="text-emerald-500" />
          </div>
      </div>
    </motion.div>
  );
};

const RevisionCard: React.FC<{ title: string; count: number; subtitle: string; color: string; icon: React.ReactNode; isActive: boolean; onClick: () => void }> = ({ title, count, subtitle, color, icon, isActive, onClick }) => (
  <motion.button 
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`w-full bg-white border rounded-3xl p-5 flex items-center gap-5 shadow-sm transition-all cursor-pointer text-left group ${isActive ? 'border-emerald-500 ring-4 ring-emerald-50 shadow-xl z-10' : 'border-gray-100 hover:border-gray-200 hover:shadow-md'}`}
  >
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl text-white ${color} shadow-md group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="font-bold text-gray-900 text-base">{title}</h4>
      <p className="text-xs text-gray-500 font-medium mt-0.5 truncate">{subtitle}</p>
    </div>
    <div className="text-right">
      <p className="text-xl font-black text-gray-900 leading-none">{count}</p>
      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mt-1">Items</p>
    </div>
  </motion.button>
);

const AIInsightBox: React.FC<{ loading: boolean; content: string | null }> = ({ loading, content }) => (
  <motion.div 
    initial={{ opacity: 0, height: 0, marginTop: 0 }}
    animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
    exit={{ opacity: 0, height: 0, marginTop: 0 }}
    className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-5 relative overflow-hidden shadow-inner"
  >
    <div className="absolute -left-2 top-6 w-4 h-4 bg-blue-50 border-l border-b border-blue-100 transform rotate-45"></div>
    <div className="flex items-start gap-4">
      <div className="mt-1 w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm flex-shrink-0"><Bot size={18} /></div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
           <h4 className="text-[10px] font-extrabold text-blue-800 uppercase tracking-widest">AI Strategy Insight</h4>
           {loading && <span className="text-[10px] text-blue-400 animate-pulse font-bold">Thinking...</span>}
        </div>
        
        {loading ? (
          <div className="space-y-2.5">
            <div className="h-2 bg-blue-200/50 rounded-full w-3/4 animate-pulse"></div>
            <div className="h-2 bg-blue-200/50 rounded-full w-1/2 animate-pulse"></div>
            <div className="h-2 bg-blue-200/50 rounded-full w-5/6 animate-pulse"></div>
          </div>
        ) : (
          <p className="text-sm text-blue-900 leading-relaxed font-medium">
            {content}
          </p>
        )}
      </div>
    </div>
  </motion.div>
);

const FlashcardTopic: React.FC<{ label: string; color: string; iconColor: string }> = ({ label, color, iconColor }) => (
    <motion.button 
      whileHover={{ y: -4 }}
      className={`flex-shrink-0 w-32 h-32 ${color} rounded-3xl border p-4 flex flex-col justify-between items-start text-left shadow-sm hover:shadow-md transition-all`}
    >
        <div className={`w-10 h-10 bg-white rounded-2xl flex items-center justify-center ${iconColor} shadow-sm`}>
            <Folder size={18} />
        </div>
        <span className="text-xs font-bold leading-tight">{label}</span>
    </motion.button>
);

export default RevisionSystem;