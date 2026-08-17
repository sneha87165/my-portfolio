import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, GitPullRequest, Sparkles, Terminal, Calendar, Award } from 'lucide-react';

export default function ExperienceTimeline() {
  const experiences = [
    {
      id: 'algoniva',
      role: 'Frontend Developer Intern',
      company: 'Algoniva',
      period: 'July 2025 - September 2025',
      type: 'Internship',
      icon: Briefcase,
      color: 'cyber-cyan',
      description: 'Worked on building responsive, high-performance web applications using React.js and Tailwind CSS. Optimized component render cycles, implemented dark glassmorphism design systems, and collaborated with senior engineers.',
      highlights: [
        'Developed 12+ modular React UI components reducing design system tech debt by 25%.',
        'Implemented lazy loading and image optimizations, improving Lighthouse performance score to 96.',
        'Collaborated in Agile sprints with backend engineers to integrate RESTful API endpoints.'
      ],
      skills: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Git', 'Figma']
    },
    {
      id: 'gsoc-gssoc',
      role: 'Open Source Contributor',
      company: 'GSSoC & GSoC 2026',
      period: 'January 2026 - Present',
      type: 'Open Source',
      icon: GitPullRequest,
      color: 'cyber-purple',
      description: 'Active contributor to GirlScript Summer of Code (GSSoC) and Google Summer of Code (GSoC) organizations. Focused on web application repositories, frontend bug fixes, accessibility compliance, and developer documentation.',
      highlights: [
        'Merged 18+ pull requests across high-visibility open-source React & Node.js repositories.',
        'Fixed critical UI accessibility issues (WCAG 2.1 AA compliant keyboard navigation).',
        'Recognized as top contributor badge holder in community leaderboards.'
      ],
      skills: ['Open Source', 'GitHub Actions', 'React.js', 'TypeScript', 'Node.js']
    },
    {
      id: 'horizon-frontend',
      role: 'Freelance Developer & UI/UX Designer',
      company: 'Horizon Frontend',
      period: 'Ongoing',
      type: 'Freelance / Brand',
      icon: Sparkles,
      color: 'cyber-emerald',
      description: 'Operating under Horizon Frontend, delivering bespoke full-stack MERN web solutions, branding, and interactive UI/UX interfaces for global clients.',
      highlights: [
        'Architected end-to-end full-stack web applications for 8+ clients with 100% satisfaction.',
        'Crafted custom Figma design systems, wireframes, and responsive React/Next.js code bases.',
        'Integrated secure payment gateways, MongoDB databases, and headless CMS integrations.'
      ],
      skills: ['Full-Stack MERN', 'Next.js 14', 'UI/UX Design', 'Client Management', 'Tailwind']
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#07090e]/80">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>03 // CAREER & OPEN SOURCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            Experience & <span className="text-gradient-cyber">Contributions</span>
          </h2>
        </div>

        {/* Glowing Vertical Timeline */}
        <div className="relative">
          {/* Central Glowing Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-emerald -translate-x-1/2 shadow-neon-cyan" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Pulse Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#07090e] border-2 border-cyber-cyan flex items-center justify-center shadow-neon-cyan z-20">
                    <div className="w-3 h-3 rounded-full bg-cyber-cyan animate-pulse" />
                  </div>

                  {/* Card Content Container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                    isEven ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyber-cyan/20 glass-panel-hover space-y-4">
                      
                      {/* Card Top Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                        <div>
                          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                            {exp.type}
                          </span>
                          <h3 className="text-xl font-bold text-white mt-2">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-mono text-cyber-purple font-semibold">
                            @ {exp.company}
                          </p>
                        </div>

                        <div className="flex items-center space-x-1 text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
                          <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="space-y-2 pt-1">
                        {exp.highlights.map((h, i) => (
                          <div key={i} className="flex items-start space-x-2 text-xs text-slate-300">
                            <span className="text-cyber-cyan font-bold">•</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Skills Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded-md bg-slate-900 text-[11px] font-mono text-slate-300 border border-slate-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
