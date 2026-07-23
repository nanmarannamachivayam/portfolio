import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Clock, Copy, Check } from 'lucide-react';

interface ContactProps {
  preFilledMessage: string;
}

export default function Contact({ preFilledMessage }: ContactProps) {
  const emailAddress = 'nanmaran9459@gmail.com';
  const phoneNumber = '+918637459741';
  const whatsappUrl = 'https://wa.me/918637459741?text=Hi%20Nanmaran%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20collaborate!';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [indianTime, setIndianTime] = useState('');

  // Pre-fill message if provided by services
  useEffect(() => {
    if (preFilledMessage) {
      setFormData(prev => ({ ...prev, message: preFilledMessage }));
      // Scroll to contact form smoothly
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preFilledMessage]);

  // Live India Time (IST) Clock
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIndianTime(new Date().toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Mocking standard API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: 'Project Collaboration', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-neutral-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400 block mb-2">
            Inquire & Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Build Something Amazing Together!
          </h2>
          <p className="text-neutral-400 mt-2 text-base max-w-[70ch]">
            Have a project idea, mobile design, automation challenge, or a website that needs optimization? Get in touch and let's craft a solution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Details: Cards and Time - 5 columns */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Copy Contact Card */}
            <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 shadow-lg space-y-5">
              <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest">
                DIRECT CHANNELS
              </h3>
              
              <div className="space-y-4">
                {/* Email Channel */}
                <div className="flex items-center justify-between p-3 bg-neutral-950 border border-neutral-850 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-950/40 border border-teal-900/30 flex items-center justify-center text-teal-400 shrink-0">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Send Email</span>
                      <a href={`mailto:${emailAddress}`} className="text-sm font-bold text-neutral-200 hover:text-teal-400 transition-colors">
                        {emailAddress}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-400 transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Call Channel */}
                <div className="flex items-center justify-between p-3 bg-neutral-950 border border-neutral-850 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-950/40 border border-teal-900/30 flex items-center justify-center text-teal-400 shrink-0">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Call Directly</span>
                      <a href={`tel:${phoneNumber}`} className="text-sm font-bold text-neutral-200 hover:text-teal-400 transition-colors">
                        +91 86374 59741
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Channel */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-900/30 rounded-xl group transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4.5 h-4.5 fill-current" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-emerald-500 font-semibold uppercase tracking-wider">WhatsApp chat</span>
                      <span className="text-sm font-bold text-emerald-300">
                        Connect Instantly
                      </span>
                    </div>
                  </div>
                  <Send className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Location & Time Zone Card */}
            <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest">
                LOCATION & REGIONAL OFFICE
              </h3>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-teal-950/40 border border-teal-900/30 flex items-center justify-center text-teal-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-none">Pudukkottai, Tamil Nadu</h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    India (GMT+5:30) • Open to Hybrid work & remote collaborations worldwide.
                  </p>
                </div>
              </div>

              {/* Indian Local Time Display Widget */}
              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-neutral-400 text-xs font-semibold">
                  <Clock className="w-4 h-4 text-teal-400" />
                  <span>Indian Standard Time (IST)</span>
                </div>
                <span className="text-sm font-mono font-bold text-neutral-200 bg-neutral-950 px-3 py-1 rounded-md border border-neutral-850">
                  {indianTime || '09:42 AM'}
                </span>
              </div>
            </div>

          </div>

          {/* Contact Form - 7 columns */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 shadow-lg relative">
              <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-6">
                PROPOSAL FORM & INQUIRIES
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nanmaran"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-teal-500/30 focus:border-teal-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nanmaran9459@gmail.com"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-teal-500/30 focus:border-teal-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                    Inquiry Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-teal-550/30 focus:border-teal-500 font-semibold"
                  >
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="Flutter App Inquiry">Flutter Mobile App Development</option>
                    <option value="Responsive Web Project">Responsive Web Development</option>
                    <option value="Custom Automation">Custom Script & Automation</option>
                    <option value="Consulting / Freelance">Consulting / Freelance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                    Project details & Requirements
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide a description of your project scope, ideal outcomes, and timelines..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-teal-500/30 focus:border-teal-500 font-medium leading-relaxed"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 font-semibold uppercase tracking-wider text-neutral-950 bg-white hover:bg-neutral-100 rounded-lg shadow-2xs hover:shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-neutral-950/30 border-t-neutral-950 animate-spin"></span>
                        <span>Routing inquiry package...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Transmit Proposal Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Success Notification Banner */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-x-6 bottom-6 bg-teal-950 border border-teal-900 rounded-xl p-4 flex items-start space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-teal-200">Message Delivered Successfully!</h4>
                      <p className="text-[11px] text-teal-400 mt-1">
                        Thank you for your proposal. A simulator receipt has been generated. Nanmaran will reply to your provided email address shortly!
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
