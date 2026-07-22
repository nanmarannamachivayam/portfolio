import { Database, Sparkles, Play, Check, ExternalLink } from 'lucide-react';

const featureCards = [
  {
    title: 'AI Symposium 2026 Poster',
    type: 'Creative Banner',
    color: 'from-blue-600 to-indigo-800',
    tagline: 'Empowering Intelligent Algorithms',
    event: 'Annual AI & Data Science Department Event',
    theme: 'Deep holographic cyberpunk aesthetic',
  },
  {
    title: 'B.Tech Flutter Workshop',
    type: 'Participant Certificate',
    color: 'from-teal-500 to-emerald-700',
    tagline: 'Certificate of Practical Mastery',
    event: 'Conducted for 120+ college delegates',
    theme: 'Clean modern minimalist frame',
  },
  {
    title: 'National Hackathon Brochure',
    type: 'Information Booklet',
    color: 'from-rose-500 to-orange-600',
    tagline: '24 hours of pure code & craft',
    event: 'Mount Zion National Hackathon Promotion',
    theme: 'Dynamic tri-fold layout mockup structure',
  },
];

const samplePaper = {
  title: 'Question Paper Preparation Automation System',
  subtitle: 'Python | SQL | Automated Exam Generator',
  description:
    'Exam preparation can consume dozens of hours of manual compilation. I built a smart administrative automation tool that accesses database question tables and automatically structures college examination papers based on strict difficulty bounds, syllabus units, and marking metrics.',
  highlights: [
    'Cuts preparation time by up to 90% for teachers.',
    'Ensures balanced question distribution across difficulty tiers.',
    'Secures database schema storage preventing duplication.',
  ],
  partA: [
    { q: 'Define standard Backpropagation and name its core activation requirements.', marks: 2 },
    { q: 'Explain the critical differences between Supervised and Unsupervised clustering model architectures.', marks: 2 },
    { q: 'What is the role of Loss Functions in Optimization Algorithms?', marks: 2 },
  ],
  partB: [
    { q: 'Describe how a normalized relational schema supports efficient exam paper generation.', marks: 16 },
    { q: 'Explain how a question bank can be dynamically filtered by syllabus unit and difficulty.', marks: 16 },
    { q: 'Outline the benefits of integrating a Python-driven backend with a web-based faculty portal.', marks: 16 },
  ],
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-2">
            My Creative Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects & Live Demos
          </h2>
          <p className="text-neutral-400 mt-2 text-base max-w-[70ch]">
            Rather than passive case studies, this section presents the product thinking behind my most impactful engineering work.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-teal-950/40 text-teal-400 rounded-full border border-teal-900/30 text-xs font-semibold">
              <Database className="w-3.5 h-3.5" />
              <span>Python | SQL | Automation</span>
            </div>

            <h3 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
              {samplePaper.title}
            </h3>

            <p className="text-neutral-300 leading-relaxed text-base">
              {samplePaper.description}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                PROJECT HIGHLIGHTS & OUTCOMES
              </h4>
              <ul className="space-y-2 text-sm text-neutral-300">
                {samplePaper.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-neutral-900 rounded-2xl border border-neutral-800 p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>Automated QP Compiler Workspace</span>
                </h4>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Configure curriculum parameters to generate exam papers instantly.
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-teal-400 bg-teal-950/40 border border-teal-900/30 px-2 py-0.5 rounded-md">
                SQL Engine Mock
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 text-xs">
              <div className="rounded-3xl border border-neutral-800 bg-neutral-950/80 p-4">
                <p className="text-neutral-400 text-[10px] uppercase tracking-[0.32em] font-semibold">Subject Syllabus</p>
                <p className="mt-2 text-sm text-white">AI & Data Science</p>
              </div>
              <div className="rounded-3xl border border-neutral-800 bg-neutral-950/80 p-4">
                <p className="text-neutral-400 text-[10px] uppercase tracking-[0.32em] font-semibold">Difficulty Curve</p>
                <p className="mt-2 text-sm text-white">Standard Balanced</p>
              </div>
              <div className="rounded-3xl border border-neutral-800 bg-neutral-950/80 p-4">
                <p className="text-neutral-400 text-[10px] uppercase tracking-[0.32em] font-semibold">Max Marks</p>
                <p className="mt-2 text-sm text-white">100 Marks (3 Hours)</p>
              </div>
            </div>

            <button className="w-full py-3 text-sm font-semibold text-neutral-950 bg-white hover:bg-neutral-100 rounded-lg shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2">
              <Play className="w-4 h-4" />
              Run Python QP Automation Pipeline
            </button>

            <div className="mt-6 bg-neutral-950 border border-neutral-850 rounded-2xl p-6 text-neutral-200 space-y-6">
              <div className="text-center border-b border-neutral-850 pb-4">
                <h5 className="font-extrabold uppercase text-white tracking-wide text-xs">
                  Mount Zion College of Engineering and Technology
                </h5>
                <span className="block text-[10px] text-neutral-400 mt-1">
                  Department of Artificial Intelligence and Data Science
                </span>
                <div className="mt-3 text-[10px] font-bold flex flex-col sm:flex-row sm:justify-center sm:gap-4 uppercase text-neutral-400">
                  <span>Course: AIDS-304</span>
                  <span>Marks: 100</span>
                  <span>Date: 2026</span>
                </div>
              </div>

              <div>
                <h6 className="font-bold border-b border-neutral-850 uppercase tracking-widest text-[9px] mb-3 text-neutral-450">
                  PART A – Short Answers (6 Marks)
                </h6>
                <ol className="list-decimal pl-4 space-y-2 text-sm text-neutral-300">
                  {samplePaper.partA.map((item, index) => (
                    <li key={index} className="flex justify-between items-start gap-3">
                      <span>{item.q}</span>
                      <span className="font-sans font-semibold text-neutral-500 text-[10px] shrink-0">({item.marks}m)</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h6 className="font-bold border-b border-neutral-850 uppercase tracking-widest text-[9px] mb-3 text-neutral-450">
                  PART B – Essay Questions (48 Marks)
                </h6>
                <ol className="list-decimal pl-4 space-y-4 text-sm text-neutral-300" start={samplePaper.partA.length + 1}>
                  {samplePaper.partB.map((item, index) => (
                    <li key={index} className="flex justify-between items-start gap-3">
                      <span>{item.q}</span>
                      <span className="font-sans font-semibold text-neutral-500 text-[10px] shrink-0">({item.marks}m)</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="text-center border-t border-neutral-850 pt-3 font-sans text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                *** End of Examination Paper ***
              </div>
            </div>
          </div>
        </div>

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
          ))}
        </div>
      </div>
    </section>
  );
}
