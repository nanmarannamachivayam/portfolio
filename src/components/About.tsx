import { motion } from 'motion/react';
import { GraduationCap, Calendar } from 'lucide-react';
import profilePhoto from '../assets/images/profile.jpg';

export default function About() {
  const learningStats = [
    { label: 'Academic Focus', value: 'AI, Machine Learning, Data Structures, DB Systems' },
    { label: 'Current Semester', value: 'Pre-final Year (B.Tech)' },
    { label: 'Location', value: 'Pudukkottai, Tamil Nadu' },
    { label: 'Key Goal', value: 'Full Stack & Intelligent Mobile System Architect' },
  ];

  return (
    <section id="about" className="about-section py-16 border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="about-heading mb-7 flex items-center gap-3">
          <span className="about-heading-mark" aria-hidden="true">↗</span>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-purple-300">A Look Inside</span>
            <h2 className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white">About Me</h2>
          </div>
        </div>

        <div className="about-frame about-frame-compact rounded-[2rem] border border-purple-300/20 p-3 sm:p-5 lg:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="about-photo-wrap group relative mx-auto max-w-xs">
                <div className="about-photo-glow absolute -inset-3 rounded-[2rem]" />
                <div className="about-photo relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-purple-300/40 bg-neutral-950 p-2 shadow-2xl">
                  <img
                    src={profilePhoto}
                    alt="Nanmaran N Profile Photo"
                    className="h-full w-full rounded-[1.15rem] object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-2 rounded-[1.15rem] bg-gradient-to-t from-neutral-950/65 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="about-status absolute -bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-fuchsia-300/30 bg-neutral-950/90 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-fuchsia-200 shadow-xl">
                  <span className="h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_12px_#d946ef]" />
                  Available for Roles
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 pt-1 lg:pt-3">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">About Nanmaran N</h3>
                <p className="mt-2.5 text-sm sm:text-base text-purple-200/80 leading-relaxed">
                  AI & Data Science Student • Flutter Mobile Developer • Full Stack Web Engineer
                </p>
              </div>

              <div className="text-neutral-300 text-base leading-relaxed">
                <p>
                  Flutter and Web Developer with hands-on experience in Flutter, Dart, website development, HTML, CSS, JavaScript, and Canva designing. I completed a summer internship at Gateway Software Solution, where I gained practical experience developing cross-platform mobile applications. I also contributed to a college website and created engaging digital designs for academic and promotional activities. I am passionate about building user-friendly applications, continuously learning new technologies, and delivering innovative software solutions with strong problem-solving and teamwork skills.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-3 border-t border-purple-300/15 pt-6">
            <div className="about-info-card relative overflow-hidden rounded-2xl border border-purple-300/15 bg-black/30 p-5">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-300/25 bg-purple-950/40 text-purple-200"><GraduationCap className="w-4.5 h-4.5" /></div>
                <div><span className="text-[10px] font-bold uppercase tracking-wider text-purple-300">Education</span><h3 className="text-base font-bold text-white">B.Tech Degree</h3></div>
              </div>
              <div className="space-y-3">
                <div><div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Major</div><div className="text-sm font-extrabold text-white mt-0.5">Artificial Intelligence and Data Science</div></div>
                <div><div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Institution</div><div className="text-xs font-bold text-neutral-300 mt-0.5">Mount Zion College of Engineering and Technology</div></div>
                <div className="flex items-center justify-between border-t border-purple-300/10 pt-3 mt-1"><div className="flex items-center space-x-1 text-[11px] text-neutral-400 font-medium"><Calendar className="w-3.5 h-3.5 text-neutral-500" /><span>May 2027</span></div><span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-purple-950/40 text-purple-200 border border-purple-300/20">Student</span></div>
              </div>
            </div>

            <div className="about-info-card rounded-2xl border border-purple-300/15 bg-black/30 p-5">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-3">ACADEMIC INSIGHTS</h4>
              <div className="divide-y divide-purple-300/10">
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
