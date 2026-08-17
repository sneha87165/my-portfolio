import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Code, Cpu, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import Hero3D from './Hero3D';

export default function HeroSection({ onOpenResume }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden cyber-grid">
      {/* 3D WebGL Interactive Background */}
      <Hero3D />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Cyber Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-cyber-cyan/30 text-cyber-cyan mb-8 shadow-neon-cyan/20"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-emerald"></span>
          </span>
          <span className="text-xs font-mono tracking-wide">
            AVAILABLE FOR FREELANCE & FULL-TIME ROLES
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/40">
            HORIZON FRONTEND
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4 max-w-4xl"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-tight">
            Hi, I'm{' '}
            <span className="text-gradient-cyber text-glow-cyan">
              Sneha Rajput.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-2xl font-light text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Full-Stack <span className="text-cyber-cyan font-semibold">MERN Developer</span> &{' '}
            <span className="text-cyber-purple font-semibold">UI/UX Designer</span> crafting seamless, high-performance digital experiences.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 rounded-2xl btn-cyber-primary shadow-neon-cyan group text-sm uppercase tracking-wider"
          >
            <span>View My Work</span>
            <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
          </a>

          <button
            onClick={onOpenResume}
            className="w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 rounded-2xl btn-cyber-outline text-sm uppercase tracking-wider group"
          >
            <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Download Resume</span>
          </button>
        </motion.div>

        {/* Floating Quick Stats Ticker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl"
        >
          <div className="glass-panel p-4 rounded-2xl border border-cyber-cyan/20 flex items-center space-x-3 hover:border-cyber-cyan/50 transition-all">
            <div className="p-3 rounded-xl bg-cyber-cyan/10 text-cyber-cyan">
              <Code className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Core Stack</p>
              <p className="text-sm font-bold text-white">MERN & Next.js 14</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-cyber-purple/20 flex items-center space-x-3 hover:border-cyber-purple/50 transition-all">
            <div className="p-3 rounded-xl bg-cyber-purple/10 text-cyber-purple">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">150-Day DSA Challenge</p>
              <p className="text-sm font-bold text-cyber-emerald">Day 118 / 150 Active</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-cyber-pink/20 flex items-center space-x-3 hover:border-cyber-pink/50 transition-all">
            <div className="p-3 rounded-xl bg-cyber-pink/10 text-cyber-pink">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Open Source</p>
              <p className="text-sm font-bold text-white">GSSoC & GSoC 2026</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
