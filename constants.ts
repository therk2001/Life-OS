

import { Subject, MCQ } from './types';

export const AIAPGET_EXAM_DATE = new Date('2025-07-15');

export const SUBJECTS: Subject[] = [
  // Samhitas (Major)
  { 
    id: 'cv', 
    name: 'Charaka Samhita', 
    icon: '📜', 
    color: 'bg-amber-100 text-amber-800', 
    totalChapters: 120, 
    completedChapters: 45,
    chapters: [
      { id: 'cs-1', title: 'Sutra Sthana', subtitle: '30 Chapters - Basic Principles' },
      { id: 'cs-2', title: 'Nidan Sthana', subtitle: '8 Chapters - Diagnosis' },
      { id: 'cs-3', title: 'Vimana Sthana', subtitle: '8 Chapters - Specific Knowledge' },
      { id: 'cs-4', title: 'Sharira Sthana', subtitle: '8 Chapters - Anatomy & Embryology' },
      { id: 'cs-5', title: 'Indriya Sthana', subtitle: '12 Chapters - Prognostic Signs' },
      { id: 'cs-6', title: 'Chikitsa Sthana', subtitle: '30 Chapters - Therapeutics' },
      { id: 'cs-7', title: 'Kalpa Sthana', subtitle: '12 Chapters - Pharmaceutics' },
      { id: 'cs-8', title: 'Siddhi Sthana', subtitle: '12 Chapters - Purification Therapy' }
    ]
  },
  { 
    id: 'ss', 
    name: 'Sushruta Samhita', 
    icon: '⚔️', 
    color: 'bg-rose-100 text-rose-800', 
    totalChapters: 186, 
    completedChapters: 30,
    chapters: [
      { id: 'ss-1', title: 'Sutra Sthana', subtitle: '46 Chapters' },
      { id: 'ss-2', title: 'Nidan Sthana', subtitle: '16 Chapters' },
      { id: 'ss-3', title: 'Sharira Sthana', subtitle: '10 Chapters' },
      { id: 'ss-4', title: 'Chikitsa Sthana', subtitle: '40 Chapters' },
      { id: 'ss-5', title: 'Kalpa Sthana', subtitle: '8 Chapters' },
      { id: 'ss-6', title: 'Uttara Tantra', subtitle: '66 Chapters' }
    ]
  },
  { 
    id: 'ah', 
    name: 'Ashtanga Hridaya', 
    icon: '🌿', 
    color: 'bg-emerald-100 text-emerald-800', 
    totalChapters: 120, 
    completedChapters: 15,
    chapters: [
      { id: 'ah-1', title: 'Sutra Sthana', subtitle: '30 Chapters' },
      { id: 'ah-2', title: 'Sharira Sthana', subtitle: '6 Chapters' },
      { id: 'ah-3', title: 'Nidan Sthana', subtitle: '16 Chapters' },
      { id: 'ah-4', title: 'Chikitsa Sthana', subtitle: '22 Chapters' },
      { id: 'ah-5', title: 'Kalpa-Siddhi Sthana', subtitle: '6 Chapters' },
      { id: 'ah-6', title: 'Uttara Sthana', subtitle: '40 Chapters' }
    ]
  },
  { 
    id: 'as', 
    name: 'Ashtanga Samgraha', 
    icon: '🏺', 
    color: 'bg-teal-100 text-teal-800', 
    totalChapters: 150, 
    completedChapters: 5,
    chapters: [
      { id: 'as-1', title: 'Sutra Sthana', subtitle: '40 Chapters' },
      { id: 'as-2', title: 'Sharira Sthana', subtitle: '12 Chapters' },
      { id: 'as-3', title: 'Nidan Sthana', subtitle: '16 Chapters' },
      { id: 'as-4', title: 'Chikitsa Sthana', subtitle: '24 Chapters' },
      { id: 'as-5', title: 'Kalpa Sthana', subtitle: '8 Chapters' },
      { id: 'as-6', title: 'Uttara Sthana', subtitle: '50 Chapters' }
    ]
  },
  
  // Basic Sciences
  { 
    id: 'pv', 
    name: 'Padartha Vigyan', 
    icon: '⚛️', 
    color: 'bg-indigo-100 text-indigo-800', 
    totalChapters: 15, 
    completedChapters: 8,
    chapters: [
      { id: 'pv-1', title: 'Ayurveda Nirupana', subtitle: 'Intro to Ayurveda' },
      { id: 'pv-2', title: 'Dravya Vigyan', subtitle: 'Substance Science' },
      { id: 'pv-3', title: 'Guna Vigyan', subtitle: 'Quality Science' },
      { id: 'pv-4', title: 'Karma Vigyan', subtitle: 'Action Science' },
      { id: 'pv-5', title: 'Samanya & Vishesha', subtitle: 'Generality & Speciality' },
      { id: 'pv-6', title: 'Samavaya', subtitle: 'Inherence' },
      { id: 'pv-7', title: 'Abhava', subtitle: 'Non-existence' }
    ]
  },
  { 
    id: 'rs', 
    name: 'Rachana Sharira', 
    icon: '🦴', 
    color: 'bg-blue-100 text-blue-800', 
    totalChapters: 25, 
    completedChapters: 5,
    chapters: [
      { id: 'rs-1', title: 'Asthi Sharira', subtitle: 'Osteology' },
      { id: 'rs-2', title: 'Sandhi Sharira', subtitle: 'Arthrology' },
      { id: 'rs-3', title: 'Peshī Sharira', subtitle: 'Myology' },
      { id: 'rs-4', title: 'Sira Dhamani', subtitle: 'Angiology' },
      { id: 'rs-5', title: 'Marma Sharira', subtitle: 'Vital Points' },
      { id: 'rs-6', title: 'Indriya Sharira', subtitle: 'Sensory Organs' }
    ]
  },
  { 
    id: 'ks', 
    name: 'Kriya Sharira', 
    icon: '🧘', 
    color: 'bg-cyan-100 text-cyan-800', 
    totalChapters: 20, 
    completedChapters: 2,
    chapters: [
      { id: 'ks-1', title: 'Dosha', subtitle: 'Vata, Pitta, Kapha' },
      { id: 'ks-2', title: 'Dhatu', subtitle: 'Rasa to Shukra' },
      { id: 'ks-3', title: 'Mala', subtitle: 'Waste Products' },
      { id: 'ks-4', title: 'Agni', subtitle: 'Digestive Fire' },
      { id: 'ks-5', title: 'Prakriti', subtitle: 'Constitution' },
      { id: 'ks-6', title: 'Ojas', subtitle: 'Vitality' }
    ]
  },
  { 
    id: 'san', 
    name: 'Sanskrit', 
    icon: '🕉️', 
    color: 'bg-fuchsia-100 text-fuchsia-800', 
    totalChapters: 10, 
    completedChapters: 1,
    chapters: [
      { id: 'san-1', title: 'Maheshwara Sutra' },
      { id: 'san-2', title: 'Sandhi' },
      { id: 'san-3', title: 'Samasa' },
      { id: 'san-4', title: 'Karak' },
      { id: 'san-5', title: 'Pratyaya' }
    ]
  },

  // Para-Clinical
  { 
    id: 'dg', 
    name: 'Dravyaguna Vigyan', 
    icon: '🍃', 
    color: 'bg-green-100 text-green-800', 
    totalChapters: 60, 
    completedChapters: 12,
    chapters: [
      { id: 'dg-1', title: 'Rasa-Panchaka', subtitle: 'Pharmacodynamics' },
      { id: 'dg-2', title: 'Haritakyadi Varga', subtitle: 'Terminalia etc.' },
      { id: 'dg-3', title: 'Guduchyadi Varga', subtitle: 'Tinospora etc.' },
      { id: 'dg-4', title: 'Pushpa Varga', subtitle: 'Flowers' },
      { id: 'dg-5', title: 'Phala Varga', subtitle: 'Fruits' }
    ]
  },
  { 
    id: 'rsh', 
    name: 'Rasa Shastra', 
    icon: '⚗️', 
    color: 'bg-slate-100 text-slate-800', 
    totalChapters: 30, 
    completedChapters: 4,
    chapters: [
      { id: 'rsh-1', title: 'Parada', subtitle: 'Mercury' },
      { id: 'rsh-2', title: 'Maharasa', subtitle: 'Major Minerals' },
      { id: 'rsh-3', title: 'Uparasa', subtitle: 'Minor Minerals' },
      { id: 'rsh-4', title: 'Sadharanarasa', subtitle: 'Common Minerals' },
      { id: 'rsh-5', title: 'Yantra & Puta', subtitle: 'Instruments & Heating' }
    ]
  },
  { 
    id: 'bk', 
    name: 'Bhaishajya Kalpana', 
    icon: '🧪', 
    color: 'bg-purple-100 text-purple-800', 
    totalChapters: 25, 
    completedChapters: 3,
    chapters: [
      { id: 'bk-1', title: 'Panchavidha Kashaya', subtitle: '5 Basic Forms' },
      { id: 'bk-2', title: 'Sneha Kalpana', subtitle: 'Medicated Oils/Ghee' },
      { id: 'bk-3', title: 'Sandhana Kalpana', subtitle: 'Fermentation' },
      { id: 'bk-4', title: 'Vati & Gutika', subtitle: 'Tablets & Pills' },
      { id: 'bk-5', title: 'Lepa & Malahara', subtitle: 'External Applications' }
    ]
  },
  { 
    id: 'rn', 
    name: 'Roga Nidan', 
    icon: '🦠', 
    color: 'bg-orange-100 text-orange-800', 
    totalChapters: 35, 
    completedChapters: 6,
    chapters: [
      { id: 'rn-1', title: 'Dosha-Dushya', subtitle: 'Pathogenesis' },
      { id: 'rn-2', title: 'Nidan Panchaka', subtitle: '5 Diagnostic Tools' },
      { id: 'rn-3', title: 'Jwara', subtitle: 'Fever' },
      { id: 'rn-4', title: 'Raktapitta', subtitle: 'Bleeding Disorders' },
      { id: 'rn-5', title: 'Prameha', subtitle: 'Diabetes' }
    ]
  },
  { 
    id: 'at', 
    name: 'Agada Tantra', 
    icon: '🐍', 
    color: 'bg-red-100 text-red-800', 
    totalChapters: 18, 
    completedChapters: 2,
    chapters: [
      { id: 'at-1', title: 'Visha Utpatti', subtitle: 'Origin of Poison' },
      { id: 'at-2', title: 'Sthavara Visha', subtitle: 'Plant/Mineral Poisons' },
      { id: 'at-3', title: 'Jangama Visha', subtitle: 'Animal Poisons' },
      { id: 'at-4', title: 'Dushi Visha', subtitle: 'Cumulative Poison' },
      { id: 'at-5', title: 'Madya Visha', subtitle: 'Alcohol Intoxication' }
    ]
  },
  { 
    id: 'sv', 
    name: 'Swasthavritta', 
    icon: '☀️', 
    color: 'bg-lime-100 text-lime-800', 
    totalChapters: 22, 
    completedChapters: 0,
    chapters: [
      { id: 'sv-1', title: 'Dinacharya', subtitle: 'Daily Regimen' },
      { id: 'sv-2', title: 'Ritucharya', subtitle: 'Seasonal Regimen' },
      { id: 'sv-3', title: 'Sadvritta', subtitle: 'Code of Conduct' },
      { id: 'sv-4', title: 'Yoga & Pranayama', subtitle: 'Yoga Therapy' },
      { id: 'sv-5', title: 'Nisargopachara', subtitle: 'Naturopathy' }
    ]
  },

  // Clinical Subjects
  { 
    id: 'kc', 
    name: 'Kayachikitsa', 
    icon: '🩺', 
    color: 'bg-sky-100 text-sky-800', 
    totalChapters: 45, 
    completedChapters: 0,
    chapters: [
      { id: 'kc-1', title: 'Jwara Chikitsa', subtitle: 'Fever Mgmt' },
      { id: 'kc-2', title: 'Vatavyadhi', subtitle: 'Neurological Disorders' },
      { id: 'kc-3', title: 'Pandu & Kamala', subtitle: 'Anemia & Jaundice' },
      { id: 'kc-4', title: 'Kushtha', subtitle: 'Skin Diseases' },
      { id: 'kc-5', title: 'Rajayakshma', subtitle: 'Tuberculosis' }
    ]
  },
  { 
    id: 'sht', 
    name: 'Shalya Tantra', 
    icon: '🔪', 
    color: 'bg-rose-50 text-rose-900', 
    totalChapters: 40, 
    completedChapters: 0,
    chapters: [
      { id: 'sht-1', title: 'Yantra & Shastra', subtitle: 'Surgical Instruments' },
      { id: 'sht-2', title: 'Kshara & Agni Karma', subtitle: 'Cauterization' },
      { id: 'sht-3', title: 'Bhagna', subtitle: 'Fractures' },
      { id: 'sht-4', title: 'Vrana', subtitle: 'Wounds' },
      { id: 'sht-5', title: 'Arsha & Bhagandara', subtitle: 'Piles & Fistula' }
    ]
  },
  { 
    id: 'skt', 
    name: 'Shalakya Tantra', 
    icon: '👁️', 
    color: 'bg-violet-100 text-violet-800', 
    totalChapters: 30, 
    completedChapters: 0,
    chapters: [
      { id: 'skt-1', title: 'Netra Roga', subtitle: 'Eye Diseases' },
      { id: 'skt-2', title: 'Karna Roga', subtitle: 'Ear Diseases' },
      { id: 'skt-3', title: 'Nasa Roga', subtitle: 'Nose Diseases' },
      { id: 'skt-4', title: 'Mukha Roga', subtitle: 'Oral Diseases' },
      { id: 'skt-5', title: 'Shiro Roga', subtitle: 'Head Diseases' }
    ]
  },
  { 
    id: 'psr', 
    name: 'Prasuti & Stri Roga', 
    icon: '👩‍🍼', 
    color: 'bg-pink-100 text-pink-800', 
    totalChapters: 35, 
    completedChapters: 0,
    chapters: [
      { id: 'psr-1', title: 'Ritumati Charya', subtitle: 'Menstruation' },
      { id: 'psr-2', title: 'Garbha Vigyan', subtitle: 'Pregnancy' },
      { id: 'psr-3', title: 'Prasava', subtitle: 'Labor' },
      { id: 'psr-4', title: 'Sutika Paricharya', subtitle: 'Puerperium' },
      { id: 'psr-5', title: 'Yoni Vyapat', subtitle: 'Gynae Disorders' }
    ]
  },
  { 
    id: 'kb', 
    name: 'Kaumarbhritya', 
    icon: '👶', 
    color: 'bg-yellow-100 text-yellow-800', 
    totalChapters: 20, 
    completedChapters: 0,
    chapters: [
      { id: 'kb-1', title: 'Navajata Shishu', subtitle: 'Newborn Care' },
      { id: 'kb-2', title: 'Vayobheda', subtitle: 'Age Classification' },
      { id: 'kb-3', title: 'Samskara', subtitle: 'Rituals' },
      { id: 'kb-4', title: 'Balagraha', subtitle: 'Pediatric Psychological Disorders' },
      { id: 'kb-5', title: 'Kuposhan', subtitle: 'Malnutrition' }
    ]
  },
  { 
    id: 'pk', 
    name: 'Panchakarma', 
    icon: '💆', 
    color: 'bg-amber-50 text-amber-900', 
    totalChapters: 25, 
    completedChapters: 0,
    chapters: [
      { id: 'pk-1', title: 'Purva Karma', subtitle: 'Prep Procedures' },
      { id: 'pk-2', title: 'Vamana', subtitle: 'Emesis' },
      { id: 'pk-3', title: 'Virechana', subtitle: 'Purgation' },
      { id: 'pk-4', title: 'Basti', subtitle: 'Enema' },
      { id: 'pk-5', title: 'Nasya', subtitle: 'Nasal Meds' }
    ]
  },

  // Modern & Others
  { 
    id: 'rms', 
    name: 'Research & Stats', 
    icon: '📊', 
    color: 'bg-gray-100 text-gray-800', 
    totalChapters: 12, 
    completedChapters: 0,
    chapters: [
      { id: 'rms-1', title: 'Research Methodology', subtitle: 'Basics' },
      { id: 'rms-2', title: 'Medical Statistics', subtitle: 'Data Analysis' },
      { id: 'rms-3', title: 'Evidence Based Medicine', subtitle: 'EBM' }
    ]
  },
];

export const SAMPLE_MCQS: MCQ[] = [
  {
    id: 'm1',
    subjectId: 'cv',
    chapterId: 'cs-1',
    question: "According to Charaka, how many types of 'Sneha' are described in Sutra Sthana?",
    options: ["2", "4", "6", "8"],
    correctAnswer: 1, // 4 types: Ghrita, Taila, Vasa, Majja
    explanation: "Charaka Sutra 13 mentions 4 main types of Sneha: Ghrita, Taila, Vasa, and Majja.",
    isPYQ: true,
    year: 2022,
    difficulty: 'Easy'
  },
  {
    id: 'm2',
    subjectId: 'pv',
    chapterId: 'pv-1',
    question: "Which Nyaya is used to explain the concept of 'Arambhavaada'?",
    options: ["Pilupaaka", "Pitharapaaka", "Asatkaryavaada", "Satkaryavaada"],
    correctAnswer: 2,
    explanation: "Arambhavaada is supported by Nyaya-Vaisheshika and is synonymous with Asatkaryavaada.",
    isPYQ: false,
    difficulty: 'Medium'
  },
  {
    id: 'm3',
    subjectId: 'ss',
    chapterId: 'ss-1',
    question: "Sushruta mentions how many types of 'Yantra' in Sutra Sthana?",
    options: ["20", "101", "112", "121"],
    correctAnswer: 1,
    explanation: "Sushruta defines 101 types of Yantras, where 'Hasta' (hand) is considered the prime Yantra.",
    isPYQ: true,
    year: 2021,
    difficulty: 'Easy'
  },
  {
    id: 'm4',
    subjectId: 'ah',
    chapterId: 'ah-1',
    question: "The seat of 'Sadhaka Pitta' according to Vagbhata is:",
    options: ["Hridaya", "Nabhi", "Amasaya", "Yakrit"],
    correctAnswer: 0,
    explanation: "In Ashtanga Hridaya, Sadhaka Pitta is located in the Hridaya (Heart).",
    isPYQ: true,
    year: 2023,
    difficulty: 'Medium'
  }
];
