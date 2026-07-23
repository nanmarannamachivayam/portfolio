import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowDown, Sparkles, Smartphone, Code, Cpu } from 'lucide-react';

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
  onOpenCvModal: () => void;
}

export default function Hero({ onScrollToProjects, onScrollToContact, onOpenCvModal }: HeroProps) {
  const emailAddress = 'nanmaran9459@gmail.com';
  const phoneNumber = '+918637459741';

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-neutral-950 pt-28 pb-16 overflow-hidden"
    >
      {/* Decorative Grid & Fluid Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy - 7 cols on desktop */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-teal-950/40 text-teal-400 rounded-full border border-teal-900/30 w-fit mb-6 shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
                AI & Data Science Student
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4"
            >
              Building the Future of <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                Mobile & Web Intelligence
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-neutral-300 mb-8 max-w-[65ch] leading-relaxed"
            >
              Hi, I'm <strong className="text-white font-semibold">Nanmaran N</strong>. I construct high-performance cross-platform mobile apps with Flutter, responsive full-stack websites, and smart data automation tools. Guided by academic rigors in Artificial Intelligence and practical industry internships.
            </motion.p>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <button
                onClick={onScrollToProjects}
                className="px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                Explore My Work
              </button>
              <button
                onClick={onScrollToContact}
                className="px-6 py-3 text-sm font-semibold text-neutral-200 bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 rounded-lg shadow-2xs transition-all duration-200 cursor-pointer"
              >
                Get In Touch
              </button>
              <button
                onClick={onOpenCvModal}
                className="px-6 py-3 text-sm font-semibold text-neutral-200 bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 rounded-lg shadow-2xs transition-all duration-200 cursor-pointer"
              >
                Resume Download
              </button>
            </motion.div>

            {/* Micro Contact Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-neutral-400 border-t border-neutral-800/80 pt-6"
            >
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center space-x-2 hover:text-teal-400 transition-colors group"
                title="Send Email"
              >
                <Mail className="w-4.5 h-4.5 text-neutral-500 group-hover:text-teal-400 transition-colors shrink-0" />
                <span className="font-medium whitespace-nowrap">{emailAddress}</span>
              </a>
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center space-x-2 hover:text-teal-400 transition-colors group"
                title="Call Phone"
              >
                <Phone className="w-4.5 h-4.5 text-neutral-500 group-hover:text-teal-400 transition-colors shrink-0" />
                <span className="font-medium whitespace-nowrap">+91 86374 59741</span>
              </a>
              <div className="flex items-center space-x-2 select-none">
                <MapPin className="w-4.5 h-4.5 text-neutral-500 shrink-0" />
                <span className="font-medium whitespace-nowrap">Tamil Nadu, India</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Tech Graphic / Card Stack - 5 cols on desktop */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-sm sm:max-w-md aspect-square bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xl p-6 flex flex-col justify-between"
            >
              {/* Dynamic decorative widget resembling phone/IDE */}
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-4 mb-4">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/85"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/85"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/85"></div>
                </div>
                <span className="text-xs font-mono text-neutral-500">nanmaran_portfolio.dart</span>
              </div>

              {/* Code preview block */}
              <div className="flex-1 font-mono text-[11px] sm:text-xs text-neutral-300 leading-relaxed overflow-hidden py-2">
                <p className="text-blue-400">import <span className="text-teal-400">'package:flutter/material.dart'</span>;</p>
                <p className="text-blue-400">import <span className="text-teal-400">'package:ai_data_science/core.dart'</span>;</p>
                <br />
                <p className="text-neutral-500">// My Primary Identity Definition</p>
                <p className="text-purple-400">class <span className="text-amber-400">Nanmaran</span> extends <span className="text-amber-400">Developer</span> {'{'}</p>
                <p className="pl-4 text-purple-400">final <span className="text-neutral-200">String</span> role = <span className="text-teal-400">"Flutter & AI"</span>;</p>
                <p className="pl-4 text-purple-400">final <span className="text-neutral-200">double</span> passion = <span className="text-teal-400">1.0</span>; <span className="text-neutral-500">// 100%</span></p>
                <br />
                <p className="pl-4 text-purple-400">@override</p>
                <p className="pl-4 text-purple-400"><span className="text-amber-400">Widget</span> build(<span className="text-amber-400">BuildContext</span> context) {'{'}</p>
                <p className="pl-8 text-neutral-200">return <span className="text-blue-400">SmartApp</span>(</p>
                <p className="pl-12 text-neutral-200">backend: <span className="text-amber-400">PythonAutomator</span>(),</p>
                <p className="pl-12 text-neutral-200">frontend: <span className="text-amber-400">FlutterUI</span>(),</p>
                <p className="pl-12 text-neutral-200">dataScience: <span className="text-amber-400">PredictiveModels</span>(),</p>
                <p className="pl-8 text-neutral-200">);</p>
                <p className="pl-4 text-purple-400">{'}'}</p>
                <p className="text-purple-400">{'}'}</p>
              </div>

              {/* Badges Overlay */}
              <div className="mt-4 border-t border-neutral-800 pt-4 flex justify-between items-center text-xs">
                <span className="flex items-center space-x-1 text-teal-400 bg-teal-950/40 px-2.5 py-1 rounded-md font-semibold border border-teal-900/30">
                  <Smartphone className="w-3.5 h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">Flutter & Dart</span>
                </span>
                <span className="flex items-center space-x-1 text-teal-400 bg-teal-950/40 px-2.5 py-1 rounded-md font-semibold border border-teal-900/30">
                  <Cpu className="w-3.5 h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">AI & Python</span>
                </span>
                <span className="flex items-center space-x-1 text-teal-400 bg-teal-950/40 px-2.5 py-1 rounded-md font-semibold border border-teal-900/30">
                  <Code className="w-3.5 h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">Web Dev</span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Portfolio Stats Section - Multi-metric bar (Non-slop styled) */}
        <div id="stats" className="mt-16 sm:mt-24 border-t border-neutral-800/80 pt-10">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-8 text-center sm:text-left">
            PORTFOLIO HIGHLIGHTS & STATS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-400 tracking-tight">1+</div>
              <div className="mt-2">
                <div className="text-sm font-bold text-neutral-200">Internship Completed</div>
                <div className="text-xs text-neutral-400 mt-1">Flutter Intern at Gateway Software</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-400 tracking-tight">3+</div>
              <div className="mt-2">
                <div className="text-sm font-bold text-neutral-200">Projects Completed</div>
                <div className="text-xs text-neutral-400 mt-1">Automation, Web & Flutter Apps</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-400 tracking-tight">10+</div>
              <div className="mt-2">
                <div className="text-sm font-bold text-neutral-200">Technologies Mastered</div>
                <div className="text-xs text-neutral-400 mt-1">Across Web, Mobile & AI domains</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-400 tracking-tight">100%</div>
              <div className="mt-2">
                <div className="text-sm font-bold text-neutral-200">Dedication to Learning</div>
                <div className="text-xs text-neutral-400 mt-1">Always exploring new AI technologies</div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex justify-center mt-12 sm:mt-16">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-neutral-400 flex flex-col items-center cursor-pointer"
            onClick={onScrollToProjects}
          >
            <span className="text-xs font-semibold uppercase tracking-widest mb-2 select-none">
              Scroll to explore
            </span>
            <ArrowDown className="w-4 h-4 text-teal-600" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
