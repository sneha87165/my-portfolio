import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Cpu, Flame, Layers, Sparkles, Terminal, UserCheck } from 'lucide-react';

export default function AboutSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - card.left) / card.width - 0.5;
    const y = (e.clientY - card.top) / card.height - 0.5;
    setTilt({ x: x * 20, y: -y * 20 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#07090e]/60">
      {/* Background Accent Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 // WHO I AM</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            Blending Logic & <span className="text-gradient-cyber">Pixel-Perfect Design</span>
          </h2>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: 3D Tilt Animated Avatar Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{ rotateY: tilt.x, rotateX: tilt.y }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full max-w-md glass-panel rounded-3xl p-4 border border-cyber-cyan/30 shadow-neon-cyan/20 group cursor-pointer"
            >
              {/* Glowing Corner Accents */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyber-cyan" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan" />

              {/* Avatar Image Frame */}
              <div className="relative overflow-hidden rounded-2xl aspect-square border border-slate-800">
                <img
                  src="/assets/sneha_avatar.jpg"
                  alt="Sneha Rajput - Horizon Frontend Animated Coder Avatar"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Cyber Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-transparent opacity-80" />

                {/* Floating Badges inside Card */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-xl glass-panel text-xs font-mono font-bold text-cyber-cyan border border-cyber-cyan/40">
                    SNEHA RAJPUT
                  </div>
                  <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-cyber-purple/80 text-white text-xs font-mono font-bold shadow-neon-purple">
                    <Flame className="w-3.5 h-3.5 text-cyber-emerald" />
                    <span>Horizon Frontend</span>
                  </div>
                </div>
              </div>

              {/* Floating Bottom Card Status */}
              <div className="mt-4 p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-emerald animate-pulse" />
                  <span className="text-xs font-mono text-slate-300">Status: Building Cyber Apps</span>
                </div>
                <span className="text-[10px] font-mono text-cyber-cyan px-2 py-0.5 rounded bg-cyber-cyan/10">
                  Full-Stack MERN
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: Bio & 150-Day DSA Tracker */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Engineer by Logic, <span className="text-cyber-cyan">Designer by Heart.</span>
              </h3>

              <p className="text-slate-300 leading-relaxed text-base">
                I'm a passionate tech student and Full-Stack Developer operating as <strong className="text-white">Horizon Frontend</strong>. I specialize in building scalable MERN stack web applications (MongoDB, Express, React, Node.js, Next.js) and modern UI/UX interfaces that blend high performance with stunning aesthetic details.
              </p>

              <p className="text-slate-300 leading-relaxed text-base">
                Whether architecting robust backend APIs or crafting fluid glassmorphic micro-interactions, I believe code should be as clean as the design is beautiful.
              </p>
            </div>

            {/* 150-Day DSA Challenge Milestone Widget */}
            <div className="glass-panel p-6 rounded-2xl border border-cyber-emerald/30 shadow-neon-cyan/10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-5 h-5 text-cyber-emerald" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    150-Day Data Structures & Algorithms Challenge
                  </h4>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyber-emerald/20 text-cyber-emerald font-bold border border-cyber-emerald/40">
                  78.6% Complete
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '78.6%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-emerald to-cyber-purple rounded-full shadow-neon-cyan"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Day 118 / 150 Active</span>
                <span>LeetCode & GFG Daily Solver</span>
              </div>
            </div>

            {/* 3 Core Highlights Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl glass-panel border border-cyber-cyan/20">
                <Code2 className="w-6 h-6 text-cyber-cyan mb-2" />
                <h5 className="text-sm font-bold text-white">Full-Stack MERN</h5>
                <p className="text-xs text-slate-400 mt-1">Scalable REST APIs, MongoDB schemas & React hooks.</p>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-cyber-purple/20">
                <Layers className="w-6 h-6 text-cyber-purple mb-2" />
                <h5 className="text-sm font-bold text-white">UI/UX Design</h5>
                <p className="text-xs text-slate-400 mt-1">Figma wireframes, design systems & micro-interactions.</p>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-cyber-pink/20">
                <Award className="w-6 h-6 text-cyber-pink mb-2" />
                <h5 className="text-sm font-bold text-white">Open Source</h5>
                <p className="text-xs text-slate-400 mt-1">Active contributor to GSSoC & GSoC projects.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
