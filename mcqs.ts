import { MCQ, Subject, Chapter } from './types';
import { SUBJECTS, SAMPLE_MCQS } from './constants';

const CONCEPTS = [
  "Dosha dominance", "Dhatu nourishment", "Mala excretion", "Agni state", 
  "Srotas channel", "Ojas vitality", "Prakriti assessment", "Vikriti pathology", 
  "Rasa taste", "Guna quality", "Virya potency", "Vipaka post-digestive effect", 
  "Prabhava special potency", "Karma action", "Samanya principle", 
  "Vishesha principle", "Samavaya inherence", "Dravya substance", 
  "Kriya activity", "Kala time factor", "Ritu regimen", "Dina regimen",
  "Vega suppression", "Panchakarma procedure", "Shastra weapon",
  "Yantra instrument", "Marma point", "Nadi pulse", "Mutra urine",
  "Purisha stool", "Jihva tongue", "Sparsha touch", "Drik vision",
  "Akriti form", "Shabda sound"
];

const DIFFICULTIES: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];

const generateMCQsForChapter = (subject: Subject, chapter: Chapter): MCQ[] => {
  const chapterMcqs: MCQ[] = [];
  
  for (let i = 1; i <= 100; i++) {
    const concept = CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)];
    const difficulty = DIFFICULTIES[Math.floor(Math.random() * DIFFICULTIES.length)];
    const isPYQ = Math.random() > 0.8; // 20% chance of being a PYQ
    const year = isPYQ ? 2018 + Math.floor(Math.random() * 7) : undefined;
    
    // Generate distinct options
    const options = [
      `It increases ${concept} drastically`,
      `It decreases ${concept} significantly`,
      `It balances ${concept} effectively`,
      `It has no relation to ${concept}`
    ];
    
    // Shuffle options (simple shuffle)
    for (let j = options.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [options[j], options[k]] = [options[k], options[j]];
    }

    chapterMcqs.push({
      id: `${subject.id}-${chapter.id}-gen-${i}`,
      subjectId: subject.id,
      chapterId: chapter.id,
      question: `Regarding ${chapter.title}, what is the significance of ${concept} in the context of ${chapter.subtitle || 'Ayurveda'}? (Q${i})`,
      options: options,
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: `This is a generated explanation for Question ${i} of ${chapter.title}. In the context of ${concept}, it is important to understand the fundamental principles described in ${subject.name}.`,
      isPYQ,
      year,
      difficulty
    });
  }
  
  return chapterMcqs;
};

const generateAllMCQs = (): MCQ[] => {
  let allMcqs: MCQ[] = [...SAMPLE_MCQS]; // Start with real samples
  
  SUBJECTS.forEach(subject => {
    subject.chapters.forEach(chapter => {
      const generated = generateMCQsForChapter(subject, chapter);
      allMcqs = [...allMcqs, ...generated];
    });
  });
  
  return allMcqs;
};

export const ALL_MCQS = generateAllMCQs();
