import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, Globe, Layout, Palette, ShieldAlert, Cpu, Check, Calculator, Clock, ChevronRight } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  onPreFillContact: (message: string) => void;
}

export default function Services({ onPreFillContact }: ServicesProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('flutter-dev');

  const services: Service[] = [
    {
      id: 'flutter-dev',
      title: 'Flutter Mobile App Development',
      description: 'Design and deploy natively compiled, fast cross-platform apps for Android, iOS, and Web from a single streamlined Dart codebase.',
      deliveryTime: '15 - 25 Days',
      technologies: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'State Management'],
      basePrice: '100 rs only',
      features: ['Natively compiled speed', 'Modern custom widget designs', 'REST endpoint JSON parsing', 'Secure local data caches', 'Play Store publishing setup'],
    },
    {
      id: 'responsive-web',
      title: 'Responsive Website Development',
      description: 'Build fast-loading, highly-responsive web pages that adapt from mobile to wide screen devices, optimizing user flow and design aesthetic.',
      deliveryTime: '7 - 14 Days',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React & Tailwind'],
      basePrice: '$500+',
      features: ['Adaptive liquid layouts', 'Mobile touch-target padding', 'W3C verified clean structures', 'Dynamic DOM events', 'SEO optimized meta-data structures'],
    },
    {
      id: 'ui-design',
      title: 'Mobile & Web UI Designing',
      description: 'Establish structural blueprints, user journey wires, and refined interactive design mockups for applications, prior to coding.',
      deliveryTime: '5 - 10 Days',
      technologies: ['Canva Graphics', 'Figma Wireframing', 'Responsive Design Theory'],
      basePrice: '$300+',
      features: ['Mathematical typography scales', 'Refined brand-specific grids', 'Interactive component states', 'Clean vector illustrations', 'High-fidelity assets'],
    },
    {
      id: 'automation-solutions',
      title: 'Data & Automation Solutions',
      description: 'Replace manual file adjustments, formatting routines, and question-paper structures with high-accuracy automated background processors.',
      deliveryTime: '6 - 12 Days',
      technologies: ['Python Programming', 'SQL Relational Tables', 'Automation Scripts'],
      basePrice: '$400+',
      features: ['Automatic database record parsing', 'Difficulty matching statistics', 'Duplication prevention caches', 'HTML / PDF export wrappers', 'Local scheduled task setup'],
    },
    {
      id: 'web-maintenance',
      title: 'Website Performance & Maintenance',
      description: 'Evaluate webpage asset weights, streamline script executions, and repair responsive scaling breakages for existing college websites.',
      deliveryTime: 'Ongoing / 4 Days',
      technologies: ['DOM Performance Audit', 'Vanilla Refactoring', 'CSS Grids Repair'],
      basePrice: '$200+',
      features: ['Clean up deprecated selectors', 'Refactor inline styling blocks', 'Audit image ratios and scales', 'Secure standard access scores', 'Mobile load optimizations'],
    },
    {
      id: 'canva-designing',
      title: 'Canva Academic Graphic Design',
      description: 'Create high-fidelity graphic assets, posters, completion credentials, and presentations supporting departmental workshops and college symposia.',
      deliveryTime: '2 - 4 Days',
      technologies: ['Canva Pro Suite', 'Color Theory', 'Typographic Spacing'],
      basePrice: '$100+',
      features: ['Event poster arrangements', 'Professional certificate borders', 'Dynamic tri-fold booklet guides', 'High-contrast presentation slide stacks', 'Print-ready vector export exports'],
    },
  ];

  const activeService = services.find(s => s.id === selectedServiceId) || services[0];

  const handleInquiryRedirect = () => {
    const defaultMsg = `Hi Nanmaran,\n\nI am interested in your "${activeService.title}" service.\nEstimated Timeline: ${activeService.deliveryTime}\nTechnologies: ${activeService.technologies.join(', ')}\n\nLet's coordinate on this!`;
    onPreFillContact(defaultMsg);
  };

  return (
    <section id="services" className="py-24 bg-neutral-950 border-b border-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-2">
            Professional Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Services & Value Proposition
          </h2>
          <p className="text-neutral-400 mt-2 text-base max-w-[70ch]">
            Check out my categorized tech services. Select an offering to calculate estimated durations and pre-populate an inquiry message.
          </p>
        </div>

        {/* Services Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Service Cards Left Selector - 6 columns */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map(service => {
              // Icon assignment based on category key
              let ServiceIcon = Globe;
              if (service.id === 'flutter-dev') ServiceIcon = Smartphone;
              if (service.id === 'ui-design') ServiceIcon = Layout;
              if (service.id === 'canva-designing') ServiceIcon = Palette;
              if (service.id === 'automation-solutions') ServiceIcon = Cpu;
              if (service.id === 'web-maintenance') ServiceIcon = ShieldAlert;

              return (
                <button
                  key={service.id}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer group h-48 ${
                    selectedServiceId === service.id
                      ? 'bg-neutral-900 border-teal-400 ring-1 ring-teal-400'
                      : 'bg-neutral-900/40 border-neutral-850 hover:border-neutral-700 hover:bg-neutral-900/60'
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg bg-teal-950/40 border border-teal-900/30 flex items-center justify-center text-teal-400 shrink-0 mb-3 group-hover:scale-105 transition-transform">
                    <ServiceIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-snug group-hover:text-teal-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[11px] text-neutral-400/85 mt-1 line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Specification Summary - 6 columns */}
          <div className="lg:col-span-6">
            <div className="bg-neutral-900 rounded-2xl border border-neutral-850 p-6 shadow-lg min-h-[400px] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-bl-full pointer-events-none"></div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Service Top Details */}
                  <div className="border-b border-neutral-800 pb-4">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-neutral-450 uppercase tracking-widest">Selected Offering</span>
                      <span className="font-bold text-teal-400 bg-teal-950/40 px-2 py-0.5 rounded-md border border-teal-900/30 uppercase tracking-wider font-mono">
                        Base: {activeService.basePrice}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white">{activeService.title}</h3>
                    <p className="text-neutral-300 text-sm mt-2 leading-relaxed">
                      {activeService.description}
                    </p>
                  </div>

                  {/* Estimated Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl flex items-center space-x-3 shadow-md">
                      <Clock className="w-5 h-5 text-teal-400 shrink-0" />
                      <div>
                        <div className="text-[9px] font-bold text-neutral-505 uppercase tracking-wider">Est. Delivery</div>
                        <div className="text-sm font-bold text-neutral-200 mt-0.5">{activeService.deliveryTime}</div>
                      </div>
                    </div>
                    <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl flex items-center space-x-3 shadow-md">
                      <Calculator className="w-5 h-5 text-teal-400 shrink-0" />
                      <div>
                        <div className="text-[9px] font-bold text-neutral-505 uppercase tracking-wider">Timeline Grade</div>
                        <div className="text-sm font-bold text-neutral-200 mt-0.5">Verified Agile</div>
                      </div>
                    </div>
                  </div>

                  {/* Core Features list */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                      What is Included in Delivery
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                      {activeService.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs text-neutral-300">
                          <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stack Tech Badge list */}
                  <div className="pt-2 border-t border-neutral-800">
                    <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest block mb-2">Integrated Stack</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.technologies.map(tech => (
                        <span key={tech} className="px-2 py-0.5 rounded-md text-[10px] font-bold font-mono bg-neutral-950 text-neutral-300 border border-neutral-850 shadow-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Quote and CTA */}
              <div className="mt-8 border-t border-neutral-800 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-left">
                  <span className="text-[9px] text-neutral-550 font-bold uppercase tracking-wider block">Estimated Base Charge</span>
                  <div className="text-xl font-extrabold text-white mt-0.5">
                    {activeService.basePrice}
                    <span className="text-xs font-normal text-neutral-450 ml-1"> / fully packaged</span>
                  </div>
                </div>
                <button
                  onClick={handleInquiryRedirect}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-950 bg-white hover:bg-neutral-100 rounded-lg shadow-2xs hover:shadow-xs transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>Build Quote Inquiry</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
