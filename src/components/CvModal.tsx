import { X, Printer, Copy, Check, Download, GraduationCap, Briefcase, Code, Cpu, Award } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface CvModalProps {
  onClose: () => void;
}

export default function CvModal({ onClose }: CvModalProps) {
  const [copied, setCopied] = useState(false);

  const resumeText = `NANMARAN N
AI & Data Science Student | Flutter & Web Developer
Email: nanmaran9459@gmail.com
Phone: +91 8637459741
Location: Pudukkottai, Tamil Nadu, India

PROFESSIONAL SUMMARY
Aspiring AI and Full Stack Developer with practical experience in Flutter, Web Development, Python, SQL, and automation projects. Passionate about developing scalable applications, creating responsive user interfaces, and solving real-world challenges through technology. Seeking opportunities to contribute to innovative software development while continuously expanding my technical expertise.

EDUCATION
Bachelor of Technology (B.Tech) - Artificial Intelligence and Data Science
Mount Zion College of Engineering and Technology
Expected Graduation: 2027

EXPERIENCE
Flutter Developer Intern - Gateway Software Solution
- Developed cross-platform mobile applications using Flutter and Dart.
- Designed responsive and user-friendly mobile interfaces.
- Worked with REST APIs and application debugging.
- Collaborated with developers to build high-quality applications.
- Improved coding standards and software development practices through real-time projects.

PROJECTS
1. Question Paper Preparation Automation
Developed an automated Question Paper Preparation System that streamlines the process of generating examination question papers. Minimizes manual effort, improves accuracy, organizes questions, and saves preparation time.
Technologies: Python, SQL, Automation

2. College Website Development
Designed and developed responsive web pages for the college website with modern UI principles, improved user experience, and mobile responsiveness. Contributed to website maintenance.
Technologies: HTML, CSS, JavaScript

3. Canva Graphic Designing
Designed posters, banners, social media creatives, certificates, presentations, brochures, and promotional materials for academic events using Canva.

TECHNICAL SKILLS
- Programming: Python, Java, JavaScript, SQL, Dart
- Web: HTML5, CSS3, JavaScript, Responsive Web Design, Bootstrap
- Mobile: Flutter, Dart
- Database: SQL
- Tools: Git, GitHub, VS Code, Canva
- Soft Skills: Problem Solving, Teamwork, Communication, Collaboration, Leadership, Time Management, Quick Learning`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-neutral-900 w-full max-w-4xl rounded-2xl shadow-xl border border-neutral-800 max-h-[90vh] flex flex-col"
      >
        
        {/* Modal Toolbar Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950 rounded-t-2xl">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center space-x-2">
              <Award className="w-5 h-5 text-teal-400" />
              <span>Nanmaran N — Printable CV Worksheet</span>
            </h3>
            <p className="text-xs text-neutral-400">Official resume formatted to standard print layout</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="p-2 hover:bg-neutral-800 text-neutral-300 rounded-lg transition-colors flex items-center space-x-1 text-xs font-semibold uppercase cursor-pointer"
              title="Print Resume (PDF)"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              onClick={handleCopyText}
              className="p-2 hover:bg-neutral-800 text-neutral-300 rounded-lg transition-colors flex items-center space-x-1 text-xs font-semibold uppercase cursor-pointer"
              title="Copy Resume Plaintext"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span className="hidden sm:inline">Copy Plaintext</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neutral-800 text-neutral-400 rounded-lg transition-colors cursor-pointer"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable CV Sheet Container */}
        <div id="printable-cv-sheet" className="flex-1 overflow-y-auto p-6 sm:p-10 bg-neutral-950">
          <div className="bg-neutral-900 rounded-xl border border-neutral-800 shadow-md p-6 sm:p-12 text-neutral-300 font-serif text-sm leading-relaxed max-w-3xl mx-auto space-y-8">
            
            {/* Header Contact Block */}
            <div className="text-center space-y-2 border-b border-neutral-800 pb-6">
              <h1 className="text-3xl font-extrabold text-white tracking-tight font-sans">
                NANMARAN N
              </h1>
              <h2 className="text-sm font-bold text-teal-400 tracking-widest uppercase font-sans">
                AI & Data Science Student | Flutter & Web Developer
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs font-sans text-neutral-400 mt-3">
                <span className="flex items-center space-x-1">
                  <span className="font-semibold text-neutral-350">Email:</span>
                  <a href="mailto:nanmaran9459@gmail.com" className="hover:underline">nanmaran9459@gmail.com</a>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="font-semibold text-neutral-350">Phone:</span>
                  <a href="tel:+918637459741" className="hover:underline">+91 8637459741</a>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="font-semibold text-neutral-350">Location:</span>
                  <span>Pudukkottai, Tamil Nadu, India</span>
                </span>
              </div>
            </div>

            {/* Summary Section */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1 font-sans">
                PROFESSIONAL SUMMARY
              </h3>
              <p className="text-justify leading-relaxed">
                Aspiring AI and Full Stack Developer with practical experience in Flutter, Web Development, Python, SQL, and automation projects. Passionate about developing scalable applications, creating responsive user interfaces, and solving real-world challenges through technology. Seeking opportunities to contribute to innovative software development while continuously expanding my technical expertise.
              </p>
            </div>

            {/* Education Section */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1 font-sans">
                EDUCATION
              </h3>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-white font-sans text-sm sm:text-base">
                    Bachelor of Technology (B.Tech)
                  </h4>
                  <div className="font-semibold text-neutral-200">
                    Artificial Intelligence and Data Science
                  </div>
                  <div className="text-xs text-neutral-450 mt-0.5">
                    Mount Zion College of Engineering and Technology
                  </div>
                </div>
                <div className="text-right font-sans text-xs text-neutral-400 shrink-0">
                  <div className="font-bold">Graduating: 2027</div>
                  <div>Tamil Nadu, India</div>
                </div>
              </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1 font-sans">
                EXPERIENCE
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-white font-sans text-sm sm:text-base">
                      Flutter Developer Intern
                    </h4>
                    <div className="font-semibold text-neutral-200">
                      Gateway Software Solution
                    </div>
                  </div>
                  <div className="text-right font-sans text-xs text-neutral-400 shrink-0">
                    <div className="font-bold">Coimbatore (Remote)</div>
                    <div>6-Week Internship</div>
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-neutral-350">
                  <li>Developed cross-platform mobile applications using Flutter and Dart.</li>
                  <li>Designed responsive and user-friendly mobile interfaces.</li>
                  <li>Worked with REST APIs and application debugging.</li>
                  <li>Collaborated with developers to build high-quality applications.</li>
                  <li>Improved coding standards and software development practices through real-time projects.</li>
                </ul>
              </div>
            </div>

            {/* Projects Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1 font-sans">
                PROJECTS
              </h3>
              
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-white font-sans">
                    Question Paper Preparation Automation System
                  </h4>
                  <span className="font-sans text-xs font-bold text-neutral-450">Python, SQL, Automation</span>
                </div>
                <p className="text-neutral-350 text-justify">
                  Developed an automated Question Paper Preparation System that streamlines the process of generating examination question papers. The system minimizes manual effort, improves accuracy, organizes questions efficiently, and saves significant preparation time.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-white font-sans">
                    College Website Development
                  </h4>
                  <span className="font-sans text-xs font-bold text-neutral-450">HTML5, CSS3, JavaScript</span>
                </div>
                <p className="text-neutral-350 text-justify">
                  Designed and developed responsive web pages for the college website with modern UI principles, improved user experience, and mobile responsiveness. Contributed to website maintenance and performance improvements.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-white font-sans">
                  Canva Graphic Designing
                </h4>
                <p className="text-neutral-350 text-justify">
                  Designed posters, banners, social media creatives, certificates, presentations, brochures, and promotional materials for academic events and college activities using Canva.
                </p>
              </div>
            </div>

            {/* Technical Skills Section */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1 font-sans">
                TECHNICAL SKILLS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-xs text-neutral-350">
                <div>
                  <span className="font-bold text-white">Programming Languages:</span> Python, Java, JavaScript, SQL, Dart
                </div>
                <div>
                  <span className="font-bold text-white">Web Technologies:</span> HTML5, CSS3, JavaScript, Bootstrap
                </div>
                <div>
                  <span className="font-bold text-white">Mobile Development:</span> Flutter, Dart
                </div>
                <div>
                  <span className="font-bold text-white">Databases:</span> SQL
                </div>
                <div>
                  <span className="font-bold text-white">Tools:</span> Git, GitHub, VS Code, Canva
                </div>
                <div>
                  <span className="font-bold text-white">Soft Skills:</span> Problem Solving, Teamwork, Collaboration, Leadership, Time Management
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Modal footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950 rounded-b-2xl text-center text-xs text-neutral-500 font-semibold uppercase tracking-wider">
          © 2026 Nanmaran N • Printable Academic Resume Worksheet
        </div>

      </motion.div>
    </div>
  );
}
