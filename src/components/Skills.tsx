import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Terminal, Globe, Code, Hammer, Heart, HelpCircle, Check, ChevronRight } from 'lucide-react';
import { Skill } from '../types';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Programming' | 'Web' | 'Mobile' | 'Tools' | 'Soft Skills'>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const skillCategories = [
    { id: 'All', label: 'All Skillsets', icon: Layers },
    { id: 'Programming', label: 'Programming', icon: Terminal },
    { id: 'Mobile', label: 'Mobile Architecture', icon: Code },
    { id: 'Web', label: 'Web Systems', icon: Globe },
    { id: 'Tools', label: 'Tools & Utilities', icon: Hammer },
    { id: 'Soft Skills', label: 'Professional Qualities', icon: Heart },
  ] as const;

  const skillsData: Skill[] = [
    // Programming Languages
    {
      name: 'Python',
      category: 'Programming',
      level: 90,
      description: 'Used extensively to engineer automated Examination Question Paper generation algorithms and parsing data science structures.',
    },
    {
      name: 'Java',
      category: 'Programming',
      level: 80,
      description: 'Acquired strong structural object-oriented principles, design patterns, and algorithmic foundations during coursework.',
    },
    {
      name: 'JavaScript',
      category: 'Programming',
      level: 85,
      description: 'Constructed responsive client-side DOM actions, web interactions, and integrated REST APIs dynamically.',
    },
    {
      name: 'Dart',
      category: 'Programming',
      level: 92,
      description: 'Engineered cross-platform mobile applications with asynchronous loops and state architectures at Gateway Software.',
    },
    {
      name: 'SQL',
      category: 'Database', // Matches Programming / Database context
      level: 88,
      description: 'Structured database schemas, formulated joining queries, and organized storage tables for examination questions.',
    },
    
    // Web Technologies
    {
      name: 'HTML5 & CSS3',
      category: 'Web',
      level: 90,
      description: 'Designed robust webpage structures and sophisticated layout stylesheets adhering to W3C standards.',
    },
    {
      name: 'Responsive Web Design',
      category: 'Web',
      level: 92,
      description: 'Created highly adaptive column grids, fluid text matching, and media query ranges for multiple mobile device screens.',
    },
    {
      name: 'Bootstrap',
      category: 'Web',
      level: 85,
      description: 'Assembled responsive administrative layouts and clean landing mockups using standard layout templates.',
    },

    // Mobile Development
    {
      name: 'Flutter Framework',
      category: 'Mobile',
      level: 95,
      description: 'Constructed production-grade cross-platform apps using Material Design widgets, REST modules, and debugging toolsets.',
    },

    // Tools
    {
      name: 'Git & GitHub',
      category: 'Tools',
      level: 85,
      description: 'Tracked source changes, resolved layout branch merges, and organized code reviews in multi-developer networks.',
    },
    {
      name: 'VS Code',
      category: 'Tools',
      level: 90,
      description: 'Expertly configured developer workspace profiles, debug settings, and rapid command-line terminal scripts.',
    },
    {
      name: 'Canva Design Suite',
      category: 'Tools',
      level: 95,
      description: 'Arranged beautifully balanced academic symposium posters, participant awards, and department announcements.',
    },

    // Soft Skills
    {
      name: 'Problem Solving',
      category: 'Soft Skills',
      level: 95,
      description: 'Deconstructing complex engineering demands into logical algorithm blocks and structured schemas.',
    },
    {
      name: 'Teamwork & Collaboration',
      category: 'Soft Skills',
      level: 90,
      description: 'Coordinated alongside backend engineers and senior developers during Flutter internship sessions.',
    },
    {
      name: 'Leadership & Time Management',
      category: 'Soft Skills',
      level: 88,
      description: 'Led academic workshops, structured development sprint steps, and delivered project drafts under tight milestones.',
    },
  ];

  // Adjust SQL's category matching so it filters correctly under Programming category tab
  const filteredSkills = skillsData.filter(skill => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Programming' && (skill.category === 'Programming' || skill.category === 'Database')) return true;
    return skill.category === activeCategory;
  });

  return (
    <section id="skills" className="py-24 bg-neutral-950 border-b border-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-2">
            My Technical Core
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skillset & Capabilities
          </h2>
          <p className="text-neutral-400 mt-2 text-base max-w-[70ch]">
            Hover over or click on any skill badge to discover the exact context of how I implemented it in my active engineering work.
          </p>
        </div>

        {/* Skill Filter Tabs (Non-slop styled horizontal list) */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-neutral-800">
          {skillCategories.map(cat => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedSkill(null);
                }}
                className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap border ${
                  activeCategory === cat.id
                    ? 'bg-neutral-900 border-neutral-800 text-teal-400 shadow-lg'
                    : 'bg-transparent border-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-teal-400" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Layout Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Grid - 7 columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map(skill => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedSkill(skill)}
                  className={`bg-neutral-900 rounded-xl border p-4 shadow-lg hover:shadow-xl transition-all cursor-pointer text-left relative overflow-hidden flex flex-col justify-between ${
                    selectedSkill?.name === skill.name ? 'border-teal-400 ring-1 ring-teal-400' : 'border-neutral-850 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-white">{skill.name}</span>
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-neutral-500 font-mono">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Standard Metric bar representation */}
                  <div className="w-full h-1.5 bg-neutral-950 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-teal-500 rounded-full"
                    ></motion.div>
                  </div>

                  {/* Tiny card metadata footer */}
                  <div className="mt-3 flex items-center justify-between text-[10px] text-neutral-550">
                    <span className="capitalize">{skill.category.toLowerCase()} tech</span>
                    <span className="text-teal-400 hover:underline flex items-center space-x-0.5 font-bold">
                      <span>Details</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Context Sidebar Details Pane - 5 columns */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900 rounded-2xl border border-neutral-850 p-6 shadow-lg sticky top-28 min-h-[300px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {selectedSkill ? (
                  <motion.div
                    key={selectedSkill.name}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest font-extrabold text-teal-400 bg-teal-950/40 px-2 py-0.5 rounded-md border border-teal-900/35">
                          {selectedSkill.category} Capability
                        </span>
                        <h3 className="text-xl font-extrabold text-white mt-1.5">{selectedSkill.name}</h3>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black text-neutral-100">{selectedSkill.level}%</span>
                        <span className="block text-[8px] text-neutral-500 font-bold uppercase tracking-wider">Proficiency Level</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-xs font-bold text-neutral-550 uppercase tracking-widest mb-1.5">
                          How I Apply It
                        </h4>
                        <p className="text-neutral-300 text-sm leading-relaxed">
                          {selectedSkill.description}
                        </p>
                      </div>

                      <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg text-xs text-neutral-400 leading-relaxed flex items-start space-x-2">
                        <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>This skillset represents solid, production-verified knowledge used in my college and internship projects.</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-selection"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center my-auto py-12 space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-neutral-950 border border-neutral-850 flex items-center justify-center text-neutral-500">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-neutral-350">No Skill Selected</h4>
                      <p className="text-xs text-neutral-400 mt-1 max-w-[25ch] mx-auto">
                        Click on any technical skill card to view detailed workspace usage insights.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sidebar Footer */}
              <div className="mt-8 border-t border-neutral-800/60 pt-4 text-[10px] text-neutral-500 uppercase tracking-wider font-semibold flex items-center justify-between">
                <span>Domain Focus: Mobile & AI</span>
                <span>Tamil Nadu, IN</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
