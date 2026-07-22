import { Layers, Mail, Phone, MessageSquare, Heart } from 'lucide-react';

export default function Footer() {
  const emailAddress = 'nanmaran9459@gmail.com';
  const phoneNumber = '+918637459741';
  const whatsappUrl = 'https://wa.me/918637459741?text=Hi%20Nanmaran%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20collaborate!';

  return (
    <footer className="bg-neutral-900 text-neutral-400 py-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-neutral-800 pb-10">
          
          {/* Logo Brand Name - 4 columns */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-3">
            <div className="flex items-center space-x-2">
              <span className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-base shadow-sm">
                N
              </span>
              <span className="text-base font-extrabold text-white">
                Nanmaran N
              </span>
            </div>
            <p className="text-xs text-neutral-500 max-w-[28ch] leading-relaxed">
              AI & Data Science Student at Mount Zion • Flutter Developer Intern at Gateway Software.
            </p>
          </div>

          {/* Quick statement - 4 columns */}
          <div className="md:col-span-4 flex flex-col items-center text-center space-y-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-widest">WHY WORK WITH ME</span>
            <p className="text-xs text-neutral-400 max-w-[32ch] leading-relaxed">
              Writing clean, maintainable, and highly responsive cross-platform architectures tailored to strict deadlines.
            </p>
          </div>

          {/* Direct channels - 4 columns */}
          <div className="md:col-span-4 flex justify-center md:justify-end space-x-4">
            <a
              href={`mailto:${emailAddress}`}
              className="w-9 h-9 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg flex items-center justify-center transition-colors shadow-2xs"
              title="Mail Nanmaran"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
            <a
              href={`tel:${phoneNumber}`}
              className="w-9 h-9 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg flex items-center justify-center transition-colors shadow-2xs"
              title="Call Nanmaran"
            >
              <Phone className="w-4.5 h-4.5" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-400 rounded-lg flex items-center justify-center transition-colors border border-emerald-900/40 shadow-2xs"
              title="WhatsApp Nanmaran"
            >
              <MessageSquare className="w-4.5 h-4.5 fill-current" />
            </a>
          </div>

        </div>

        {/* Brand Bottom Metadata */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium text-neutral-500 uppercase tracking-widest">
          <div className="text-center sm:text-left leading-relaxed">
            <div>© 2026 Nanmaran N. All Rights Reserved.</div>
            <div className="text-[10px] text-neutral-600 mt-1 lowercase font-semibold tracking-normal">
              designed & compiled as a dynamic, interactive React application.
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <span>Designed and Developed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span>by Nanmaran N</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
