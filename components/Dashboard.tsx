
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, CheckCircle2, Trash2, Plus, Edit2, PlayCircle, Activity, BookOpen, Flame } from 'lucide-react';
import { UserStats, View, DailyTarget, UserProfile } from '../types';

interface DashboardProps {
  stats: UserStats;
  onNavigate: (view: View) => void;
  examDate: Date;
  onDateChange: (date: Date) => void;
  dailyTargets: DailyTarget[];
  onAddTarget: (label: string) => void;
  onToggleTarget: (id: string) => void;
  onDeleteTarget: (id: string) => void;
  userProfile: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  stats, 
  onNavigate, 
  examDate, 
  onDateChange,
  dailyTargets,
  onAddTarget,
  onToggleTarget,
  onDeleteTarget,
  userProfile
}) => {
  const daysRemaining = Math.ceil((examDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  const [isEditingDate, setIsEditingDate] = useState(false);
  const [newTargetText, setNewTargetText] = useState('');
  const [isAddingTarget, setIsAddingTarget] = useState(false);

  const completedCount = dailyTargets.length > 0 ? dailyTargets.filter(t => t.completed).length : 0;
  const progressPercentage = dailyTargets.length > 0 ? Math.round((completedCount / dailyTargets.length) * 100) : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-8"
    >
      
      {/* Greeting */}
      <div className="flex items-end justify-between">
        <div>
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Welcome back</p>
           <h2 className="text-3xl font-black text-gray-900 ayurveda-heading tracking-tight leading-none">Dr. {userProfile.name}</h2>
        </div>
        <div className="bg-white border border-gray-100 shadow-sm text-emerald-800 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Rank #1 Goal
        </div>
      </div>

      {/* Exam Countdown - Hero Card */}
      <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-emerald-900/5 group">
        <div className="absolute inset-0 bg-gray-900"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl transform translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl transform -translate-x-10 translate-y-10"></div>
        
        <div className="relative z-10 p-6 text-white">
          <div className="flex justify-between items-start mb-8">
            <div className="flex flex-col">
                 <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1.5">Target Exam</span>
                 <div className="inline-flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg backdrop-blur-md border border-white/10">
                    <span className="text-xs font-semibold tracking-wide text-gray-200">AIAPGET {userProfile.examYear}</span>
                 </div>
            </div>
            <button 
              onClick={() => setIsEditingDate(!isEditingDate)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all backdrop-blur-md active:scale-95"
            >
              <Edit2 size={14} />
            </button>
          </div>
          
          {isEditingDate ? (
            <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md border border-white/10 mb-4">
                <input 
                    type="date" 
                    value={examDate.toISOString().split('T')[0]}
                    onChange={(e) => {
                        if(e.target.valueAsDate) {
                            onDateChange(e.target.valueAsDate);
                            setIsEditingDate(false);
                        }
                    }}
                    className="w-full bg-transparent text-white border-b border-emerald-500/50 p-2 focus:outline-none focus:border-emerald-400 font-mono text-lg"
                />
            </div>
          ) : (
            <div className="flex items-baseline gap-3 mb-8">
                <span className="text-6xl font-light tracking-tighter text-white">{daysRemaining}</span>
                <span className="text-gray-400 text-lg font-medium">days left</span>
            </div>
          )}
          
          <div>
             <div className="flex justify-between text-[10px] text-gray-400 mb-2 font-bold uppercase tracking-wider">
                <span>Progress to Goal</span>
                <span>{userProfile.targetScore}+ / 480</span>
             </div>
             <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden backdrop-blur-md">
                <div className="bg-emerald-500 h-full rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          whileHover={{ y: -2 }} 
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                <Activity size={18} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-lg">Avg</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-gray-900 tracking-tight">{stats.accuracy}</span>
            <span className="text-sm font-semibold text-gray-400">%</span>
          </div>
          <p className="text-[10px] text-gray-400 font-medium mt-1">Accuracy Rate</p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -2 }} 
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden"
        >
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-orange-50 rounded-xl text-orange-600">
                <Flame size={18} />
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-lg">Streak</span>
          </div>
          <div className="flex items-baseline gap-1">
             <span className="text-3xl font-bold text-gray-900 tracking-tight">{stats.daysStreak}</span>
             <span className="text-sm font-semibold text-gray-400">days</span>
          </div>
          <p className="text-[10px] text-gray-400 font-medium mt-1">Consistency</p>
        </motion.div>
      </div>

      {/* Daily Targets */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-lg shadow-gray-200">
                <Target size={18} />
             </div>
             <div>
                <h3 className="font-bold text-gray-900 text-sm">Today's Focus</h3>
                <p className="text-[10px] text-gray-400 font-medium mt-0.5">{completedCount}/{dailyTargets.length} completed</p>
             </div>
          </div>
          
          {/* Circular Progress */}
          <div className="w-10 h-10 relative flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="20" cy="20" r="16" stroke="#f3f4f6" strokeWidth="3" fill="none" />
                <circle cx="20" cy="20" r="16" stroke="#10b981" strokeWidth="3" fill="none" strokeDasharray="100.5" strokeDashoffset={100.5 * (1 - progressPercentage/100)} className="transition-all duration-1000 ease-out" strokeLinecap="round" />
             </svg>
             <span className="absolute text-[9px] font-bold text-gray-700">{progressPercentage}%</span>
          </div>
        </div>

        <div className="space-y-2">
          {dailyTargets.map((target) => (
            <TargetItem 
              key={target.id} 
              target={target} 
              onToggle={() => onToggleTarget(target.id)}
              onDelete={() => onDeleteTarget(target.id)}
            />
          ))}
          
          {dailyTargets.length === 0 && !isAddingTarget && (
            <div className="text-center py-8 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
               <p className="text-gray-400 text-xs font-medium">No goals set for today.</p>
            </div>
          )}

          {isAddingTarget ? (
             <div className="mt-2 bg-gray-50 p-3 rounded-2xl border border-gray-200 animate-in fade-in slide-in-from-top-2">
               <input
                 type="text"
                 value={newTargetText}
                 onChange={(e) => setNewTargetText(e.target.value)}
                 placeholder="What's your goal?"
                 className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all mb-3"
                 autoFocus
                 onKeyDown={(e) => {
                    if (e.key === 'Enter' && newTargetText.trim()) {
                      onAddTarget(newTargetText);
                      setNewTargetText('');
                      setIsAddingTarget(false);
                    }
                  }}
               />
               <div className="flex gap-2">
                   <button 
                     onClick={() => {
                       if (newTargetText.trim()) {
                         onAddTarget(newTargetText);
                         setNewTargetText('');
                       }
                       setIsAddingTarget(false);
                     }}
                     className="flex-1 bg-gray-900 text-white py-2.5 rounded-xl text-xs font-bold shadow-md active:scale-95 hover:bg-black transition-colors"
                   >
                     Confirm
                   </button>
                   <button 
                      onClick={() => setIsAddingTarget(false)}
                      className="px-4 text-gray-500 hover:bg-gray-200 rounded-xl text-xs font-bold transition-colors"
                   >
                      Cancel
                   </button>
               </div>
             </div>
          ) : (
             <button 
               onClick={() => setIsAddingTarget(true)}
               className="w-full mt-2 py-3 border border-dashed border-gray-200 rounded-2xl text-gray-400 text-xs font-bold hover:border-emerald-400 hover:text-emerald-600 hover:bg-emerald-50/30 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
             >
               <Plus size={14} /> Add Goal
             </button>
          )}
        </div>
      </div>

      <div className="pt-2">
          <button 
            onClick={() => onNavigate(View.SUBJECTS)}
            className="w-full bg-gray-900 text-white font-bold py-4.5 rounded-[1.5rem] shadow-xl shadow-gray-200 flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:bg-black group border border-gray-800"
          >
            <PlayCircle size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-lg">Start Practice Session</span>
          </button>
      </div>
    </motion.div>
  );
};

const TargetItem: React.FC<{ target: DailyTarget; onToggle: () => void; onDelete: () => void }> = ({ target, onToggle, onDelete }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group border ${target.completed ? 'bg-emerald-50/50 border-emerald-100' : 'bg-white border-gray-100 hover:border-emerald-200 hover:shadow-sm'}`}
  >
    <button 
      onClick={onToggle} 
      className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center border-2 transition-all duration-300 ${target.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 hover:border-emerald-400 bg-white'}`}
    >
      {target.completed && <CheckCircle2 size={14} />}
    </button>
    <span className={`flex-1 text-sm font-medium transition-all duration-300 ${target.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{target.label}</span>
    
    <button 
      onClick={onDelete} 
      className="text-gray-300 hover:text-red-500 transition-all p-2 hover:bg-red-50 rounded-xl opacity-0 group-hover:opacity-100"
    >
      <Trash2 size={16} />
    </button>
  </motion.div>
);

export default Dashboard;
