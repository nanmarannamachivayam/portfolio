import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import resumePdf from '../assets/images/RESUME.pdf';

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
  onOpenCvModal: () => void;
}

export default function Hero({ onScrollToProjects, onScrollToContact, onOpenCvModal }: HeroProps) {
  const emailAddress = 'nanmaran9459@gmail.com';

  return (
    <section id="home" className="hero-shell relative min-h-screen overflow-hidden pt-24 pb-12">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-left" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-right" aria-hidden="true" />
      <div className="hero-shard hero-shard-one" aria-hidden="true" />
      <div className="hero-shard hero-shard-two" aria-hidden="true" />
      <div className="hero-shard hero-shard-three" aria-hidden="true" />
      <div className="hero-shard hero-shard-four" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl flex-col items-center justify-center px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-black/25 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-purple-200 backdrop-blur-md sm:text-xs"
        >
          AI &amp; DATA SCIENCE ENGINEER | BUILDING INTELLIGENT SOLUTIONS
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
          className="hero-title hero-name-interactive max-w-full font-bold uppercase text-white"
        >
          NANMARAN N
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.23, ease: 'easeOut' }}
          className="mt-7 max-w-2xl text-sm font-medium uppercase tracking-[0.16em] text-neutral-300 sm:text-base"
        >
          ASPIRING AI/ML ENGINEER <span className="mx-2 text-purple-400">/</span> FULL-STACK DEVELOPER
        </motion.p>

<<<<<<< HEAD
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36, ease: 'easeOut' }}
          className="mt-10 flex items-center gap-3"
        >
          <a className="hero-social" href="https://www.linkedin.com/in/nanmarann" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-[18px] w-[18px]" />
          </a>
          <a className="hero-social" href="https://github.com/nanmarannamachivayam" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github className="h-[18px] w-[18px]" />
          </a>
          <a className="hero-social" href={`mailto:${emailAddress}`} aria-label="Email Nanmaran">
            <Mail className="h-[18px] w-[18px]" />
          </a>
        </motion.div>
=======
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
>>>>>>> 594193a8153e772ba1a0e6f6ad0394bcd1d6e301

        <motion.a
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: 'easeOut' }}
          className="hero-resume-box"
          href={resumePdf}
          target="_blank"
          rel="noreferrer"
          aria-label="Open resume"
        >
          <span>RESUME</span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.52 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          <button className="hero-primary-action" onClick={onScrollToProjects}>
            Explore my work
          </button>
          <button className="hero-secondary-action" onClick={onScrollToContact}>
            Start a conversation
          </button>
        </motion.div>

        <button className="hero-scroll-cue" onClick={onScrollToProjects} aria-label="Scroll to projects">
          <span>Scroll to explore</span>
          <ArrowDown className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
