
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, X, Save, ChevronDown, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ profile, onSave, onClose }) => {
  const [formData, setFormData] = useState(profile);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gray-900/60 z-[100] flex items-center justify-center p-6 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl ring-1 ring-white/20"
      >
        <div className="p-6 pb-0 flex justify-between items-start">
          <div>
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
                <User size={24} />
              </div>
              <h2 className="font-bold text-2xl text-gray-900 font-serif">Edit Profile</h2>
              <p className="text-xs text-gray-500 font-medium mt-1">Personalize your learning journey</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-50 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2 ml-1">Your Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full border border-gray-200 rounded-2xl p-4 focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all bg-gray-50/50 focus:bg-white text-gray-900 font-bold placeholder:font-normal"
              placeholder="Dr. Aspirant"
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2 ml-1">Target Score</label>
            <div className="relative group">
                <input 
                type="number" 
                value={formData.targetScore}
                onChange={e => setFormData({...formData, targetScore: parseInt(e.target.value) || 0})}
                className="w-full border border-gray-200 rounded-2xl p-4 focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all bg-gray-50/50 focus:bg-white text-gray-900 font-bold"
                />
                <span className="absolute right-4 top-4 text-xs text-gray-400 font-bold bg-gray-100 px-2 py-0.5 rounded-md">/ 480</span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 ml-1">
                <Sparkles size={10} className="text-amber-500" />
                <p className="text-[10px] text-gray-400 font-medium">Aim for 420+ for a top rank.</p>
            </div>
          </div>
          
          <div>
            <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2 ml-1">Target Year</label>
            <div className="relative">
              <select 
                value={formData.examYear}
                onChange={e => setFormData({...formData, examYear: parseInt(e.target.value)})}
                className="w-full border border-gray-200 rounded-2xl p-4 focus:ring-4 focus:ring-emerald-50 focus:border-emerald-500 outline-none bg-gray-50/50 focus:bg-white appearance-none text-gray-900 font-bold"
              >
                  <option value={2025}>AIAPGET 2025</option>
                  <option value={2026}>AIAPGET 2026</option>
                  <option value={2027}>AIAPGET 2027</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                <ChevronDown size={18} />
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button 
              onClick={onClose}
              className="flex-1 bg-white border border-gray-200 text-gray-600 font-bold py-4 rounded-2xl transition-all hover:bg-gray-50 hover:border-gray-300 active:scale-95"
            >
              Cancel
            </button>
            <button 
              onClick={() => onSave(formData)}
              className="flex-1 bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-emerald-200 transition-all hover:bg-emerald-700 active:scale-95 flex items-center justify-center gap-2"
            >
              <Save size={18} /> Save Profile
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfileModal;
