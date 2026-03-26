
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BookOpen, PenTool, BookX, RefreshCw, FileText } from 'lucide-react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { View, Subject, MCQ, UserStats, MistakeLog, DailyTarget, UserProfile } from './types';
import { SUBJECTS, AIAPGET_EXAM_DATE } from './constants';
import { ALL_MCQS } from './mcqs';
import Dashboard from './components/Dashboard';
import SubjectList from './components/SubjectList';
import QuizEngine from './components/QuizEngine';
import ErrorNotebook from './components/ErrorNotebook';
import RevisionSystem from './components/RevisionSystem';
import NotesSystem from './components/NotesSystem';
import AIChatBot from './components/AIChatBot';
import ProfileModal from './components/ProfileModal';
import { Bot } from 'lucide-react';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [mistakeLog, setMistakeLog] = useState<MistakeLog[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  // Initialize exam date from local storage or constant
  const [examDate, setExamDate] = useState<Date>(() => {
    const saved = localStorage.getItem('lifeos_exam_date');
    return saved ? new Date(saved) : AIAPGET_EXAM_DATE;
  });

  // Initialize daily targets
  const [dailyTargets, setDailyTargets] = useState<DailyTarget[]>(() => {
    const saved = localStorage.getItem('lifeos_targets');
    return saved ? JSON.parse(saved) : [
      { id: '1', label: 'Charaka Sutra (Ch 13-15)', completed: true },
      { id: '2', label: 'Solve 50 MCQs (Samhitas)', completed: false },
      { id: '3', label: 'Review 15 Weak Questions', completed: true }
    ];
  });

  // Initialize User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('lifeos_profile');
    return saved ? JSON.parse(saved) : { name: 'Aspirant', targetScore: 420, examYear: 2025 };
  });

  // Persist data
  useEffect(() => {
    const initCapacitor = async () => {
      try {
        await StatusBar.setStyle({ style: Style.Light });
        await SplashScreen.hide();
      } catch (e) {
        // Not running on native device
      }
    };
    initCapacitor();

    const saved = localStorage.getItem('lifeos_mistakes');
    if (saved) setMistakeLog(JSON.parse(saved));
    const savedBookmarks = localStorage.getItem('lifeos_bookmarks');
    if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));
  }, []);

  const saveMistake = (mcqId: string, userAnswer: number) => {
    const newMistake = { mcqId, timestamp: Date.now(), userAnswer };
    const updated = [...mistakeLog, newMistake];
    setMistakeLog(updated);
    localStorage.setItem('lifeos_mistakes', JSON.stringify(updated));
  };

  const toggleBookmark = (mcqId: string) => {
    const updated = bookmarks.includes(mcqId) 
      ? bookmarks.filter(id => id !== mcqId)
      : [...bookmarks, mcqId];
    setBookmarks(updated);
    localStorage.setItem('lifeos_bookmarks', JSON.stringify(updated));
  };
  
  const handleDateChange = (newDate: Date) => {
    setExamDate(newDate);
    localStorage.setItem('lifeos_exam_date', newDate.toISOString());
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    localStorage.setItem('lifeos_profile', JSON.stringify(newProfile));
    setShowProfileModal(false);
  };

  // Target Handlers
  const handleAddTarget = (label: string) => {
    const newTarget: DailyTarget = { id: Date.now().toString(), label, completed: false };
    const updated = [...dailyTargets, newTarget];
    setDailyTargets(updated);
    localStorage.setItem('lifeos_targets', JSON.stringify(updated));
  };

  const handleToggleTarget = (id: string) => {
    const updated = dailyTargets.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setDailyTargets(updated);
    localStorage.setItem('lifeos_targets', JSON.stringify(updated));
  };

  const handleDeleteTarget = (id: string) => {
    const updated = dailyTargets.filter(t => t.id !== id);
    setDailyTargets(updated);
    localStorage.setItem('lifeos_targets', JSON.stringify(updated));
  };

  const userStats: UserStats = useMemo(() => {
    const totalSolved = mistakeLog.length + 120; // Simulated historical data
    return {
      totalMcqsSolved: totalSolved,
      accuracy: 78.5,
      daysStreak: 12,
      lastMockScore: 342,
      weakSubjects: ['Charaka Samhita', 'Dravyaguna'],
    };
  }, [mistakeLog]);

  const handleStartQuiz = (subjectId: string, chapterId?: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedChapterId(chapterId || null);
    navigate('/quiz');
  };

  const filteredMcqs = useMemo(() => {
    return ALL_MCQS.filter(m => {
      if (selectedSubjectId && m.subjectId !== selectedSubjectId) return false;
      if (selectedChapterId && m.chapterId !== selectedChapterId) return false;
      return true;
    });
  }, [selectedSubjectId, selectedChapterId]);

  const quizMcqs = filteredMcqs.length > 0 ? filteredMcqs : (selectedChapterId ? [] : ALL_MCQS.filter(m => m.subjectId === selectedSubjectId));

  const isQuizView = location.pathname === '/quiz';

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto shadow-2xl ring-1 ring-black/5 bg-gray-50/50 relative overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur-xl border-b border-white/40 sticky shadow-sm ring-1 ring-black/5">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowProfileModal(true)}
            className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold hover:shadow-lg hover:shadow-emerald-200 active:scale-95 transition-all shadow-md ring-2 ring-white"
          >
            {userProfile.name.charAt(0).toUpperCase()}
          </button>
          <div className="flex flex-col">
             <h1 className="text-xl font-extrabold text-gray-900 ayurveda-heading leading-none tracking-tight">Life OS</h1>
             <span className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mt-0.5 opacity-70">AIAPGET {userProfile.examYear}</span>
          </div>
        </div>
        <button 
          onClick={() => navigate('/notes')}
          className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-emerald-600 rounded-2xl hover:bg-emerald-50 transition-all active:scale-90 border border-transparent hover:border-emerald-100"
          title="Quick Notes"
        >
          <FileText size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32 scroll-smooth bg-gray-50/50">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <Dashboard 
                  stats={userStats} 
                  onNavigate={(v) => {
                    const routeMap: Record<View, string> = {
                      [View.DASHBOARD]: '/',
                      [View.SUBJECTS]: '/subjects',
                      [View.QUIZ]: '/quiz',
                      [View.NOTES]: '/notes',
                      [View.ERROR_NOTEBOOK]: '/mistakes',
                      [View.REVISION]: '/revise',
                      [View.AI_CHAT]: '/chat',
                      [View.MOCK_TESTS]: '/',
                      [View.AI_INSIGHTS]: '/'
                    };
                    navigate(routeMap[v] || '/');
                  }} 
                  examDate={examDate}
                  onDateChange={handleDateChange}
                  dailyTargets={dailyTargets}
                  onAddTarget={handleAddTarget}
                  onToggleTarget={handleToggleTarget}
                  onDeleteTarget={handleDeleteTarget}
                  userProfile={userProfile}
                />
              </motion.div>
            } />
            <Route path="/subjects" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <SubjectList subjects={SUBJECTS} onSelectSubject={handleStartQuiz} />
              </motion.div>
            } />
            <Route path="/quiz" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <QuizEngine 
                  mcqs={quizMcqs}
                  onFinish={() => navigate('/')}
                  onSaveMistake={saveMistake}
                  onToggleBookmark={toggleBookmark}
                  bookmarks={bookmarks}
                />
              </motion.div>
            } />
            <Route path="/notes" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <NotesSystem subjects={SUBJECTS} />
              </motion.div>
            } />
            <Route path="/chat" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <AIChatBot />
              </motion.div>
            } />
            <Route path="/mistakes" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <ErrorNotebook 
                  mistakes={mistakeLog} 
                  mcqs={ALL_MCQS} 
                  onClear={() => {
                      setMistakeLog([]);
                      localStorage.removeItem('lifeos_mistakes');
                  }}
                />
              </motion.div>
            } />
            <Route path="/revise" element={
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <RevisionSystem mcqs={ALL_MCQS} mistakes={mistakeLog} bookmarks={bookmarks} />
              </motion.div>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Navigation Bar - Floating Style */}
      {!isQuizView && (
        <nav className="fixed bottom-6 left-6 right-6 max-w-[calc(28rem-3rem)] mx-auto bg-white/90 backdrop-blur-xl border border-white/60 flex justify-around py-4 z-50 rounded-3xl shadow-2xl shadow-gray-200/80 ring-1 ring-black/5">
          <NavButton active={location.pathname === '/'} icon={<Home size={22} />} label="Home" onClick={() => navigate('/')} />
          <NavButton active={location.pathname === '/subjects'} icon={<BookOpen size={22} />} label="MCQ" onClick={() => navigate('/subjects')} />
          <NavButton active={location.pathname === '/chat'} icon={<Bot size={22} />} label="Chat" onClick={() => navigate('/chat')} />
          <NavButton active={location.pathname === '/mistakes'} icon={<BookX size={22} />} label="Mistakes" onClick={() => navigate('/mistakes')} />
          <NavButton active={location.pathname === '/revise'} icon={<RefreshCw size={22} />} label="Revise" onClick={() => navigate('/revise')} />
        </nav>
      )}

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfileModal && (
          <ProfileModal 
            profile={userProfile} 
            onSave={handleUpdateProfile} 
            onClose={() => setShowProfileModal(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; icon: React.ReactNode; label: string; onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className="relative flex flex-col items-center gap-1 p-1 w-14 group">
    <div className={`transition-all duration-300 ${active ? 'text-emerald-600 scale-110 -translate-y-1' : 'text-gray-400 group-hover:text-gray-600'}`}>
        <span className="flex items-center justify-center filter drop-shadow-sm">{icon}</span>
    </div>
    <span className={`text-[9px] font-bold leading-none tracking-wide transition-colors ${active ? 'text-emerald-700' : 'text-gray-400'}`}>
        {label}
    </span>
    {active && <motion.div layoutId="nav-indicator" className="absolute -bottom-2 w-1 h-1 bg-emerald-500 rounded-full"></motion.div>}
  </button>
);

export default App;
