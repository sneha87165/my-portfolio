import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Layout, GitBranch, Cpu, Terminal, Sparkles, Server, Flame } from 'lucide-react';

export default function SkillsToolkit() {
  const [activeCategory, setActiveCategory] = useState('All');

  const marqueeSkills = [
    { name: 'MongoDB', category: 'Backend', level: '92%' },
    { name: 'Express.js', category: 'Backend', level: '90%' },
    { name: 'React.js', category: 'Frontend', level: '96%' },
    { name: 'Node.js', category: 'Backend', level: '92%' },
    { name: 'Next.js 14', category: 'Frontend', level: '94%' },
    { name: 'Figma', category: 'Design', level: '95%' },
    { name: 'Git & GitHub', category: 'Tools', level: '93%' },
    { name: 'Tailwind CSS', category: 'Frontend', level: '98%' },
    { name: 'Data Structures', category: 'CS Core', level: '91%' },
    { name: 'TypeScript', category: 'Frontend', level: '88%' },
    { name: 'REST APIs', category: 'Backend', level: '95%' },
    { name: 'Three.js / WebGL', category: 'Frontend', level: '85%' },
  ];

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend & UI Engineering',
      icon: Layout,
      color: 'cyber-cyan',
      skills: [
        { name: 'React.js / Redux Toolkit', proficiency: 'Advanced', level: 96 },
        { name: 'Next.js 14 (App Router)', proficiency: 'Advanced', level: 94 },
        { name: 'Tailwind CSS / Glassmorphism', proficiency: 'Expert', level: 98 },
        { name: 'TypeScript & JavaScript (ES6+)', proficiency: 'Advanced', level: 90 },
        { name: 'Framer Motion & GSAP', proficiency: 'Intermediate', level: 88 },
        { name: 'Three.js / React Three Fiber', proficiency: 'Intermediate', level: 84 },
      ]
    },
    {
      id: 'backend',
      title: 'Backend & Database Architecture',
      icon: Server,
      color: 'cyber-purple',
      skills: [
        { name: 'Node.js & Express.js', proficiency: 'Advanced', level: 92 },
        { name: 'MongoDB & Mongoose Schemas', proficiency: 'Advanced', level: 92 },
        { name: 'RESTful API Architecture', proficiency: 'Expert', level: 95 },
        { name: 'JWT Auth & Middleware', proficiency: 'Advanced', level: 90 },
        { name: 'PostgreSQL / SQL Basics', proficiency: 'Intermediate', level: 82 },
        { name: 'Socket.io Real-Time Systems', proficiency: 'Intermediate', level: 85 },
      ]
    },
    {
      id: 'cs-core',
      title: 'CS Fundamentals & Tools',
      icon: Cpu,
      color: 'cyber-emerald',
      skills: [
        { name: 'Data Structures & Algorithms', proficiency: 'Active 150-Day Challenge', level: 91 },
        { name: 'Figma UI/UX & Wireframing', proficiency: 'Expert', level: 95 },
        { name: 'Git & GitHub Workflows', proficiency: 'Advanced', level: 94 },
        { name: 'Vite / Webpack Build Tools', proficiency: 'Advanced', level: 90 },
        { name: 'Postman API Testing', proficiency: 'Advanced', level: 93 },
        { name: 'Vercel / Netlify Deployment', proficiency: 'Advanced', level: 95 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#05070c]">
      {/* Glow Effects */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/30 text-cyber-emerald text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>04 // SKILLS & TOOLKIT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            Technologies I <span className="text-gradient-cyber">Master & Command</span>
          </h2>
        </div>

        {/* Continuous Scrolling Marquee Ticker */}
        <div className="relative w-full overflow-hidden py-4 glass-panel rounded-2xl border border-cyber-cyan/20 mb-16 shadow-neon-cyan/10">
          <div className="flex space-x-8 animate-marquee whitespace-nowrap">
            {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-mono"
              >
                <Flame className="w-4 h-4 text-cyber-cyan" />
                <span className="text-white font-bold">{skill.name}</span>
                <span className="text-xs text-cyber-emerald px-2 py-0.5 rounded bg-cyber-emerald/10 font-bold">
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Skill Category Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyber-cyan/20 glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-800">
                    <div className="p-3 rounded-2xl bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {cat.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">
                        {cat.skills.length} Core Competencies
                      </p>
                    </div>
                  </div>

                  {/* Individual Skill Progress Bars */}
                  <div className="space-y-4">
                    {cat.skills.map((s) => (
                      <div key={s.name} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-200 font-semibold">{s.name}</span>
                          <span className="text-cyber-cyan">{s.proficiency}</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Bottom Tag */}
                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Horizon Frontend Toolkit</span>
                  <span className="text-cyber-emerald font-bold">Verified</span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
