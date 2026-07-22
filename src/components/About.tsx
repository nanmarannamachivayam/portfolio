import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Clock, Calendar, CheckCircle2 } from 'lucide-react';
import profilePhoto from '../assets/images/pro.jpeg';

export default function About() {
  const learningStats = [
    { label: 'Academic Focus', value: 'AI, Machine Learning, Data Structures, DB Systems' },
    { label: 'Current Semester', value: 'Pre-final Year (B.Tech)' },
    { label: 'Location', value: 'Pudukkottai, Tamil Nadu' },
    { label: 'Key Goal', value: 'Full Stack & Intelligent Mobile System Architect' },
  ];

  return (
    <section id="about" className="py-24 bg-neutral-900 border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Block - Positioned upper than About Nanmaran N heading */}
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-8 lg:gap-14 mb-14 pb-12 border-b border-neutral-800/80">
          <div className="relative group shrink-0">
            {/* Ambient glow backdrop */}
            <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-[3rem] blur-2xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
            
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[480px] lg:h-[480px] xl:w-[540px] xl:h-[540px] rounded-[2.5rem] overflow-hidden border-2 border-teal-500/60 p-2.5 bg-neutral-950 shadow-2xl">
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                <img
                  src={profilePhoto}
                  alt="Nanmaran N Profile Photo"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/50 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-neutral-950 border border-teal-500/50 px-5 py-2 rounded-full shadow-2xl flex items-center space-x-2.5 whitespace-nowrap z-10">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-extrabold text-emerald-300 uppercase tracking-widest">Available for Roles</span>
            </div>
          </div>

          <div className="text-center lg:text-left pt-3 flex-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-1.5">
              A Look Inside
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight animate-fade-in">
              About Nanmaran N
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2.5 max-w-[65ch] leading-relaxed">
              AI & Data Science Student • Flutter Mobile Developer • Full Stack Web Engineer
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* About Text - 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-neutral-300 text-base leading-relaxed">
              <p>
                I am an <strong className="text-white font-semibold">Artificial Intelligence and Data Science</strong> student with hands-on experience in Flutter, Web Development, Python, JavaScript, SQL, and automation projects. During my internship at Gateway Software Solution, I gained practical experience in developing cross-platform mobile applications using Flutter and Dart while working in a collaborative, real-time development environment.
              </p>
              <p>
                I have contributed actively to college web initiatives and built custom utilities like an automated <strong className="text-white font-semibold">Question Paper Preparation System</strong> to reduce exam administration workload. I enjoy creating responsive websites, clean mobile interfaces, and AI-enabled apps that solve real-world troubles while retaining high accessibility standards.
              </p>
              <p>
                I'm a self-starting learner, passionate programmer, and enthusiastic problem solver who is always eager to explore emerging concepts, build robust codebases, and contribute to collaborative teams.
              </p>
            </div>

            {/* Quick Core Qualities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-800/80">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Adaptive Quick Learner</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Rapidly grasping new frameworks like Flutter & React.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">AI & Engineering Mindset</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Blending data structures and algorithm design with modern UI.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Clean Code Supporter</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Writing structured, documented, and maintainable software.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Collaborative Team Player</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Proven communication and coordination during internships.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Credentials & Education - 5 Columns */}
          <div className="lg:col-span-5 space-y-4">
            {/* Education Card */}
            <div className="bg-neutral-950 rounded-2xl border border-neutral-800/80 p-5 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-teal-500/5 rounded-bl-full pointer-events-none"></div>
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-teal-950/40 flex items-center justify-center text-teal-400 border border-teal-900/30">
                  <GraduationCap className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400">
                    Education
                  </span>
                  <h3 className="text-base font-bold text-white">B.Tech Degree</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Major</div>
                  <div className="text-sm font-extrabold text-white mt-0.5">
                    Artificial Intelligence and Data Science
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Institution</div>
                  <div className="text-xs font-bold text-neutral-300 mt-0.5">
                    Mount Zion College of Engineering and Technology
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-neutral-800/60 pt-3 mt-1">
                  <div className="flex items-center space-x-1 text-[11px] text-neutral-400 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>May 2027</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-teal-950/40 text-teal-400 border border-teal-900/30">
                    Student
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Context */}
            <div className="bg-neutral-950 rounded-2xl border border-neutral-800/80 p-5 shadow-xs">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-3">
                ACADEMIC INSIGHTS
              </h4>
              <div className="divide-y divide-neutral-800/60">
                {learningStats.map((stat, idx) => (
                  <div key={idx} className="py-2 first:pt-0 last:pb-0 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-0.5">
                    <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider shrink-0">{stat.label}</span>
                    <span className="text-xs font-bold text-neutral-200 xl:text-right line-clamp-1" title={stat.value}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
