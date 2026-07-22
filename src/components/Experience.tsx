import { Briefcase, Smartphone } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-neutral-950 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-2">
            Professional Pathway
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="mt-4 text-neutral-400 max-w-2xl text-sm sm:text-base">
            Delivered mobile-first experiences through Flutter and Dart while collaborating on cross-platform development, API integration, and polished UI delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-neutral-800 bg-neutral-900 p-8 shadow-xl transition hover:-translate-y-1 hover:border-teal-500/40">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-950/40 border border-teal-900/30 text-teal-400">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-teal-400 font-semibold">Internship</p>
                  <h3 className="mt-3 text-2xl font-extrabold text-white">Flutter Developer Intern</h3>
                  <p className="mt-2 text-sm text-neutral-400">Gateway Software Solution · Remote/Hybrid · Coimbatore</p>
                </div>
              </div>

              <div className="mt-8 space-y-5 text-sm text-neutral-300 leading-relaxed">
                <p>
                  Built responsive cross-platform applications with Flutter and Dart, focusing on polished UI, seamless state management, and efficient API-driven workflows.
                </p>
                <p>
                  Collaborated with senior developers on feature delivery, bug fixes, and performance tuning to ensure production-ready mobile experiences.
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-neutral-950/80 border border-neutral-800 p-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-semibold">Focus</p>
                  <p className="mt-2 text-sm text-white">Flutter UI & interaction</p>
                </div>
                <div className="rounded-3xl bg-neutral-950/80 border border-neutral-800 p-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-semibold">Skills</p>
                  <p className="mt-2 text-sm text-white">Dart, REST APIs, responsive design</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-teal-900/30 bg-teal-950/10 p-8 text-teal-200 shadow-md">
              <div className="flex items-center gap-3 text-teal-400">
                <Smartphone className="w-5 h-5" />
                <h4 className="text-sm font-semibold uppercase tracking-[0.35em]">Platform Advantage</h4>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-teal-200/90">
                Flutter delivers a single codebase for mobile, web, and desktop, while Dart enables fast, compiled performance and consistent app behavior across devices. This made it possible to turn design concepts into smooth user journeys quickly.
              </p>
              <div className="mt-6 space-y-3 text-sm text-neutral-300">
                <div className="rounded-3xl bg-neutral-950/80 border border-neutral-800 p-4">
                  <p className="font-semibold text-white">Cross-platform delivery</p>
                  <p className="mt-1 text-neutral-400">One codebase for Android, iOS, and web.</p>
                </div>
                <div className="rounded-3xl bg-neutral-950/80 border border-neutral-800 p-4">
                  <p className="font-semibold text-white">Performance-first apps</p>
                  <p className="mt-1 text-neutral-400">GPU-accelerated rendering with native-like speed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
