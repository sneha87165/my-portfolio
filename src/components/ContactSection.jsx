import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Check, Copy, Sparkles, MessageSquare, User, AtSign } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FigmaIcon } from './CustomIcons';
import confetti from 'canvas-confetti';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailAddress = 'sneharajput.horizon@gmail.com';

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Valid email is required';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required';
    if (!formData.message.trim()) errs.message = 'Message cannot be empty';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      // Trigger neon confetti animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f3ff', '#b026ff', '#00ff9d']
      });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/sneharajput', icon: GithubIcon, color: 'hover:text-cyber-cyan hover:border-cyber-cyan' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/sneharajput', icon: LinkedinIcon, color: 'hover:text-cyber-cyan hover:border-cyber-cyan' },
    { name: 'Figma', href: 'https://figma.com/@sneharajput', icon: FigmaIcon, color: 'hover:text-cyber-purple hover:border-cyber-purple' },
    { name: 'Email', href: `mailto:${emailAddress}`, icon: Mail, color: 'hover:text-cyber-emerald hover:border-cyber-emerald' },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#07090e]/90">
      {/* Background Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyber-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-pink/10 border border-cyber-pink/30 text-cyber-pink text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>05 // INITIATE CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            Let's Build Something <span className="text-gradient-cyber">Extraordinary</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl mx-auto">
            Have a project in mind, a freelance inquiry, or an open-source collaboration? Drop a message below or connect directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel p-8 rounded-3xl border border-cyber-cyan/20 space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Sneha Rajput <span className="text-xs font-mono text-cyber-cyan block mt-1">// HORIZON FRONTEND</span>
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                Currently open for Full-Stack MERN developer roles, UI/UX design projects, and freelance client engagements.
              </p>

              {/* Copy Email Box */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <Mail className="w-5 h-5 text-cyber-cyan flex-shrink-0" />
                  <span className="text-xs font-mono text-slate-200 truncate">
                    {emailAddress}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex-shrink-0 ml-2"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-cyber-emerald" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Quick Status Pills */}
              <div className="space-y-2 text-xs font-mono text-slate-400">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-ping" />
                  <span>Response Time: &lt; 24 Hours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-cyber-cyan" />
                  <span>Location: Remote Worldwide / India</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-slate-800">
                <p className="text-xs font-mono uppercase text-slate-400 mb-3">
                  Connect Across Networks
                </p>
                <div className="flex items-center space-x-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`p-3 rounded-2xl glass-panel border border-slate-800 text-slate-300 transition-all duration-300 hover:scale-110 shadow-sm ${social.color}`}
                        title={social.name}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-cyber-cyan/30 shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name Field */}
                      <div className="space-y-2">
                        <label className="block text-xs font-mono font-semibold text-slate-300">
                          YOUR NAME *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Alex Mercer"
                            className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                              errors.name ? 'border-red-500' : 'border-slate-800 focus:border-cyber-cyan'
                            } text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all`}
                          />
                          <User className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
                        </div>
                        {errors.name && <p className="text-[11px] font-mono text-red-400">{errors.name}</p>}
                      </div>

                      {/* Email Field */}
                      <div className="space-y-2">
                        <label className="block text-xs font-mono font-semibold text-slate-300">
                          EMAIL ADDRESS *
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="alex@company.com"
                            className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                              errors.email ? 'border-red-500' : 'border-slate-800 focus:border-cyber-cyan'
                            } text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all`}
                          />
                          <AtSign className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
                        </div>
                        {errors.email && <p className="text-[11px] font-mono text-red-400">{errors.email}</p>}
                      </div>

                    </div>

                    {/* Subject Field */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono font-semibold text-slate-300">
                        SUBJECT *
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Full-Stack MERN Opportunity / Project Inquiry"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                          errors.subject ? 'border-red-500' : 'border-slate-800 focus:border-cyber-cyan'
                        } text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all`}
                      />
                      {errors.subject && <p className="text-[11px] font-mono text-red-400">{errors.subject}</p>}
                    </div>

                    {/* Message Field */}
                    <div className="space-y-2">
                      <label className="block text-xs font-mono font-semibold text-slate-300">
                        MESSAGE *
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project scope, timeline, or inquiry details..."
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                          errors.message ? 'border-red-500' : 'border-slate-800 focus:border-cyber-cyan'
                        } text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-all`}
                      />
                      {errors.message && <p className="text-[11px] font-mono text-red-400">{errors.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 rounded-2xl btn-cyber-primary shadow-neon-cyan flex items-center justify-center space-x-2 text-sm uppercase tracking-wider font-bold"
                    >
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-cyber-emerald/20 border border-cyber-emerald text-cyber-emerald mx-auto flex items-center justify-center shadow-neon-cyan">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      Message Transmitted Successfully!
                    </h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Thank you for reaching out to Horizon Frontend! Sneha will review your message and get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="mt-4 px-6 py-2.5 rounded-xl bg-slate-800 text-xs font-mono font-bold text-cyber-cyan hover:bg-slate-700 transition-colors"
                    >
                      Send Another Message
                    </button>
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
