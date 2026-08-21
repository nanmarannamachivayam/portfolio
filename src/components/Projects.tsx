<<<<<<< HEAD
import { useRef } from 'react';
import { FileText, Mic, Smartphone, Sparkles, Stethoscope } from 'lucide-react';
import { motion } from 'motion/react';
=======
import { Database, ExternalLink } from 'lucide-react';
>>>>>>> 594193a8153e772ba1a0e6f6ad0394bcd1d6e301

const projects = [
  {
<<<<<<< HEAD
    title: 'FLUTTER PROJECT',
    category: 'Mobile App Creation',
    description: 'A modern mobile application built with Flutter for practical, polished experiences.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    gradient: 'project-gradient-flutter',
    icon: Smartphone,
  },
  {
    title: 'QUESTION PAPER PREPARATION AUTOMATION SYSTEM',
    category: 'Automation Platform',
    description: 'Transforming exam preparation workflows with an organized question paper system.',
    technologies: ['Automation', 'Data', 'Education'],
    gradient: 'project-gradient-question-paper',
    icon: FileText,
  },
  {
    title: 'NURSING WEBSITE',
    category: 'Healthcare',
    description: 'A clean, responsive website focused on nursing information and accessibility.',
    technologies: ['Web', 'Responsive', 'UI'],
    gradient: 'project-gradient-nursing',
    icon: Stethoscope,
  },
  {
    title: 'AI COVER LETTER GENERATOR',
    category: 'AI / Career Automation',
    description: 'Generates personalized cover letters from a resume, job description, skills, and experience.',
    technologies: ['AI', 'NLP', 'React'],
    gradient: 'project-gradient-cover-letter',
    icon: Sparkles,
  },
  {
    title: 'SYMPOSIUM POSTER',
    category: 'Creative Banner',
    description: 'Empowering Intelligent Algorithms through a bold academic symposium poster.',
    technologies: ['Design', 'Canva'],
    gradient: 'project-gradient-symposium',
    icon: Mic,
=======
    title: 'SYMPOSIUM POSTER',
    type: 'Creative Banner',
    color: 'from-blue-600 to-indigo-800',
    tagline: 'Empowering Intelligent Algorithms',
    event: 'MZCET THINKBIT',
    theme: 'Deep holographic cyberpunk aesthetic',
  },
  {
    title: 'FLUTTER PROJECT',
    type: 'MOBILE APP CREATION',
    color: 'from-teal-500 to-emerald-700',
    tagline: 'Certificate of Practical Mastery',
    event: 'Turn your app ideas into reality using Flutter',
    theme: 'Clean modern minimalist frame',
  },
  {
    title: 'Question Paper Preparation Automation System',
    type: 'Automation Platform',
    color: 'from-rose-500 to-orange-600',
    tagline: 'Transforming exam preparation workflows',
    event: 'MZCET Question Paper Generator (AUTONOMOUS)',
    theme: 'Data-driven test assembly interface',
>>>>>>> 594193a8153e772ba1a0e6f6ad0394bcd1d6e301
  },
];

export default function Projects() {
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  const handlePointerMove = (event: React.MouseEvent<HTMLElement> | React.PointerEvent<HTMLElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card || ('pointerType' in event && event.pointerType === 'touch')) return;
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const distance = Math.hypot(x - bounds.width / 2, y - bounds.height / 2);
    const proximity = Math.max(0, 1 - distance / Math.hypot(bounds.width / 2, bounds.height / 2));
    const moveX = (x / bounds.width - 0.5) * 8 * proximity;
    const moveY = (y / bounds.height - 0.5) * 6 * proximity;
    const tiltX = (y / bounds.height - 0.5) * -3 * proximity;
    const tiltY = (x / bounds.width - 0.5) * 3 * proximity;
    card.style.setProperty('--pointer-x', `${x}px`);
    card.style.setProperty('--pointer-y', `${y}px`);
    card.style.setProperty('--magnet-x', `${moveX}px`);
    card.style.setProperty('--magnet-y', `${moveY}px`);
    card.style.setProperty('--tilt-x', `${tiltX}deg`);
    card.style.setProperty('--tilt-y', `${tiltY}deg`);
    card.style.setProperty('--proximity', proximity.toFixed(2));
  };

  const resetCard = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.setProperty('--magnet-x', '0px');
    card.style.setProperty('--magnet-y', '0px');
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--proximity', '0');
  };

  return (
    <section id="projects" className="projects-section py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-2">
            My Creative Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Selected Projects
          </h2>
          <p className="text-neutral-400 mt-2 text-base max-w-[70ch]">
            A small collection of practical, creative, and useful things I have built.
          </p>
        </div>

<<<<<<< HEAD
        <div className="projects-grid mt-16">
          {projects.map((card, index) => (
            <motion.article
              key={card.title}
              ref={(element) => { cardsRef.current[index] = element; }}
              className={`project-card ${card.gradient}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onPointerMove={(event) => handlePointerMove(event, index)}
              onMouseMove={(event) => handlePointerMove(event, index)}
              onPointerLeave={() => resetCard(index)}
              onMouseLeave={() => resetCard(index)}
            >
              <div className="project-card-visual">
                <div className="project-card-orb project-card-orb-one" />
                <div className="project-card-orb project-card-orb-two" />
                <div className="project-card-icon" aria-hidden="true">
                  <card.icon />
                </div>
                <span className="project-card-category">{card.category}</span>
              </div>
              <div className="project-card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="project-card-tags" aria-label="Technologies used">
                  {card.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            </motion.article>
=======
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {featureCards.map((card) => (
            <div key={card.title} className={`rounded-[2rem] border border-neutral-800 bg-neutral-900 overflow-hidden shadow-xl transition hover:-translate-y-1 hover:border-teal-500/40`}>
              <div className={`h-40 bg-gradient-to-br ${card.color} p-6 text-white flex flex-col justify-end`} style={{ backgroundBlendMode: 'multiply' }}>
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-white/75">{card.type}</span>
                <h3 className="mt-3 text-xl font-extrabold leading-tight">{card.title}</h3>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-neutral-300 leading-relaxed">{card.tagline}</p>
                <div className="space-y-3 text-sm text-neutral-300">
                  <div className="rounded-3xl bg-neutral-950/80 border border-neutral-800 p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">Event</p>
                    <p className="mt-2 text-white">{card.event}</p>
                  </div>
                  <div className="rounded-3xl bg-neutral-950/80 border border-neutral-800 p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">Theme</p>
                    <p className="mt-2 text-white">{card.theme}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                  <button className="text-xs uppercase tracking-[0.2em] font-semibold text-white/90 transition hover:text-teal-400">
                    View Mockup
                  </button>
                  <ExternalLink className="w-4 h-4 text-neutral-400 transition hover:text-teal-400" />
                </div>
              </div>
            </div>
>>>>>>> 594193a8153e772ba1a0e6f6ad0394bcd1d6e301
          ))}
        </div>
      </div>
    </section>
  );
}
