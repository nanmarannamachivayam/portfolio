import { Database, ExternalLink } from 'lucide-react';

const featureCards = [
  {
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
  },
];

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
