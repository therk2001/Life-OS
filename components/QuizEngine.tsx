
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize, Minimize, Clock, Bookmark, Check, X, Lightbulb, Sparkles, ArrowRight, Bot, Crown } from 'lucide-react';
import { MCQ } from '../types';
import { getAIExplanation } from '../services/gemini';

interface QuizEngineProps {
  mcqs: MCQ[];
  onFinish: () => void;
  onSaveMistake: (id: string, answer: number) => void;
  onToggleBookmark: (id: string) => void;
  bookmarks: string[];
}

const QuizEngine: React.FC<QuizEngineProps> = ({ mcqs, onFinish, onSaveMistake, onToggleBookmark, bookmarks }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60); 
  const [score, setScore] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const timerRef = useRef<any>(null);
  const currentMcq = mcqs[currentIndex];

  useEffect(() => {
    if (!isAnswered && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAnswered, timeLeft]);

  // Fullscreen event listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const [shake, setShake] = useState(false);

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentMcq.correctAnswer) {
      setScore(prev => prev + 4);
    } else {
      setScore(prev => prev - 1); 
      onSaveMistake(currentMcq.id, index);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleNext = () => {
    if (currentIndex < mcqs.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setAiExplanation(null);
      setTimeLeft(60);
    } else {
      onFinish();
    }
  };

  const askAI = async () => {
    setIsAiLoading(true);
    const expl = await getAIExplanation(
      currentMcq.question, 
      currentMcq.options, 
      currentMcq.options[currentMcq.correctAnswer]
    );
    setAiExplanation(expl);
    setIsAiLoading(false);
  };

  if (!currentMcq) return <div className="p-8 text-center text-gray-500 font-medium">No questions available for this subject yet.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full bg-gray-50/50 relative"
    >
      {/* Progress Bar (Top Line) */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-100 z-50">
          <motion.div 
            className="bg-emerald-500 h-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / mcqs.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
      </div>

      {/* Quiz Header (Floating) */}
      <div className="sticky top-4 z-40 px-4 mb-4">
        <div className="bg-white/80 backdrop-blur-xl border border-white/20 shadow-lg shadow-gray-200/50 rounded-2xl p-3 flex items-center justify-between ring-1 ring-black/5">
          <div className="flex items-center gap-4">
            <div className="flex flex-col pl-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Question {currentIndex + 1} / {mcqs.length}</span>
                <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-gray-900 leading-none">{score}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">pts</span>
                    <AnimatePresence>
                        {isAnswered && (
                        <motion.span 
                            initial={{ opacity: 0, y: 10, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${selectedOption === currentMcq.correctAnswer ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}
                        >
                            {selectedOption === currentMcq.correctAnswer ? '+4' : '-1'}
                        </motion.span>
                        )}
                    </AnimatePresence>
                </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleFullScreen}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all active:scale-95"
            >
              {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>

            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors duration-300 border ${timeLeft < 10 ? 'bg-red-50 border-red-100 text-red-600 animate-pulse' : 'bg-gray-50 border-gray-100 text-gray-600'}`}>
              <Clock size={14} />
              <span className="font-mono font-bold text-sm tabular-nums">{timeLeft}s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Question Area */}
      <div className="px-6 pb-32 flex-1 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-4 mb-6 mt-2">
              <div className="flex-1 space-y-4">
                {currentMcq.isPYQ && (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full tracking-wide uppercase shadow-sm">
                       <Crown size={12} className="text-amber-600" /> PYQ {currentMcq.year}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide shadow-sm ${currentMcq.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : currentMcq.difficulty === 'Medium' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-purple-50 text-purple-700 border-purple-200'}`}>
                      {currentMcq.difficulty}
                    </span>
                  </div>
                )}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight font-serif tracking-tight">
                  {currentMcq.question}
                </h2>
              </div>
              <button 
                onClick={() => onToggleBookmark(currentMcq.id)}
                className={`p-3 rounded-full transition-all duration-200 active:scale-90 shadow-sm border ${bookmarks.includes(currentMcq.id) ? 'text-amber-500 bg-amber-50 border-amber-100' : 'text-gray-300 hover:text-gray-400 bg-white border-gray-100'}`}
              >
                <Bookmark size={20} className={bookmarks.includes(currentMcq.id) ? "fill-current" : ""} />
              </button>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentMcq.options.map((option, idx) => {
                let stateClass = "border-gray-200 bg-white hover:border-emerald-200 hover:shadow-md shadow-sm";
                
                if (isAnswered) {
                  if (idx === currentMcq.correctAnswer) {
                    stateClass = "bg-emerald-50 border-emerald-500 text-emerald-900 shadow-md ring-1 ring-emerald-500 z-10";
                  } else if (idx === selectedOption) {
                    stateClass = "bg-red-50 border-red-500 text-red-900 shadow-inner ring-1 ring-red-500 z-10";
                  } else {
                    stateClass = "border-gray-100 text-gray-300 bg-gray-50 opacity-50 grayscale";
                  }
                } else if (selectedOption === idx) {
                  stateClass = "border-emerald-600 ring-4 ring-emerald-50 bg-emerald-50 text-emerald-900 font-medium scale-[1.01]";
                }

                const isSelectedIncorrect = isAnswered && idx === selectedOption && idx !== currentMcq.correctAnswer;

                return (
                  <motion.button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelect(idx)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ 
                        opacity: 1, 
                        x: isSelectedIncorrect && shake ? [0, -10, 10, -10, 10, 0] : 0,
                        transition: { 
                            delay: idx * 0.05,
                            x: isSelectedIncorrect && shake ? { duration: 0.4, type: "tween" } : { type: "spring", duration: 0.4 } 
                        }
                    }}
                    whileHover={!isAnswered ? { scale: 1.01, backgroundColor: "rgba(255, 255, 255, 1)" } : {}}
                    whileTap={!isAnswered ? { scale: 0.98 } : {}}
                    className={`w-full p-5 text-left rounded-2xl border-2 font-medium transition-all duration-200 ease-out flex items-center justify-between group ${stateClass}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold border transition-all duration-300 flex-shrink-0 ${
                        isAnswered && idx === currentMcq.correctAnswer ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200' : 
                        isAnswered && idx === selectedOption ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-200' : 
                        selectedOption === idx ? 'bg-emerald-600 border-emerald-600 text-white scale-110' : 'border-gray-200 text-gray-400 group-hover:border-emerald-400 group-hover:text-emerald-500 bg-gray-50'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 leading-snug text-[16px]">{option}</span>
                    </div>
                    
                    <div className="flex items-center">
                      {isAnswered && idx === currentMcq.correctAnswer && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-emerald-100 rounded-full p-1.5 shadow-sm">
                          <Check size={16} className="text-emerald-600" />
                        </motion.div>
                      )}
                      {isAnswered && idx === selectedOption && idx !== currentMcq.correctAnswer && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-red-100 rounded-full p-1.5 shadow-sm">
                          <X size={16} className="text-red-600" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explanation Section */}
        <AnimatePresence>
          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 space-y-5 pb-4"
            >
              <div className="p-6 bg-gradient-to-br from-white to-emerald-50/50 rounded-3xl border border-emerald-100/60 shadow-xl shadow-emerald-900/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/30 rounded-full blur-3xl -translate-y-16 translate-x-16"></div>
                
                <div className="flex items-center gap-2.5 mb-3 relative z-10">
                  <span className="flex items-center justify-center w-8 h-8 bg-emerald-100 text-emerald-600 rounded-xl shadow-sm">
                    <Lightbulb size={16} />
                  </span>
                  <p className="text-xs font-extrabold text-emerald-800 uppercase tracking-widest">Expert Explanation</p>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed font-medium relative z-10 tracking-wide">{currentMcq.explanation}</p>
              </div>

              {aiExplanation ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl border border-blue-100 shadow-md relative overflow-hidden"
                >
                  <div className="flex items-center gap-2.5 mb-3 relative z-10">
                    <span className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-xl shadow-sm">
                      <Bot size={16} />
                    </span>
                    <p className="text-xs font-extrabold text-blue-800 uppercase tracking-widest">AI Insight</p>
                  </div>
                  <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap relative z-10 font-medium">{aiExplanation}</div>
                </motion.div>
              ) : (
                <button 
                  onClick={askAI}
                  disabled={isAiLoading}
                  className="w-full group flex items-center justify-center gap-3 py-4 bg-gray-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-gray-200 hover:bg-black transition-all active:scale-[0.98] disabled:opacity-70 disabled:scale-100"
                >
                  {isAiLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Sparkles size={20} className="transition-transform group-hover:rotate-12 group-hover:scale-110" /> 
                      Analyze with AI
                    </>
                  )}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <AnimatePresence>
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-white via-white/90 to-transparent z-40 max-w-md mx-auto pointer-events-none flex justify-center pb-8 gap-3"
        >
            {!isAnswered && (
                <button 
                    onClick={handleNext}
                    className="w-1/3 bg-white text-gray-500 font-bold py-4 rounded-2xl shadow-lg shadow-gray-100 transition-all active:scale-95 flex items-center justify-center gap-2 hover:bg-gray-50 pointer-events-auto border border-gray-200 hover:border-gray-300"
                >
                    Skip
                </button>
            )}
            
            <button 
                onClick={handleNext}
                disabled={!isAnswered}
                className={`flex-1 font-bold py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 pointer-events-auto border group ${isAnswered ? 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700 border-emerald-500' : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-0 hidden'}`}
            >
                <span className="text-lg">
                {currentIndex === mcqs.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default QuizEngine;
