import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Briefcase, GraduationCap, Code, Award, CheckCircle2 } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Generate simple text download fallback
    const resumeText = `SNEHA RAJPUT
Full-Stack MERN Developer & UI/UX Designer | Horizon Frontend
Email: sneharajput.horizon@gmail.com | Portfolio: https://sneharajput.dev

SUMMARY:
Passionate tech student and Full-Stack MERN Developer (MongoDB, Express, React, Node.js, Next.js). Active participant in the 150-Day DSA Challenge. Open Source Contributor at GSSoC & GSoC 2026.

EXPERIENCE:
1. Frontend Developer Intern @ Algoniva (July 2025 - Sept 2025)
   - Built modular React components with 96 Lighthouse performance score.
2. Open Source Contributor @ GSSoC & GSoC (2026)
   - Merged 18+ PRs in web repositories.
3. Freelance Developer & Designer @ Horizon Frontend (Ongoing)
   - Built custom MERN stack applications for 8+ clients.

KEY PROJECTS:
- Prompt-o-Mania: MERN AI Prompt Sharing Platform
- TripAdvisor Redesign: UI/UX Figma Case Study
- DevConnect Hub: Developer Community & Code Snippet Feed
- CyberMart: Next.js + Node.js E-Commerce Platform
- AlgoVisualizer 3D: 3D Data Structures & Algorithm Visualizer

SKILLS:
- Languages: JavaScript, TypeScript, C++, HTML5, CSS3
- Frontend: React.js, Next.js, Tailwind CSS, Redux, Three.js, Framer Motion
- Backend: Node.js, Express.js, MongoDB, REST APIs, JWT, Socket.io
- Tools & Design: Figma, Git, GitHub, Postman, Vercel`;

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sneha_Rajput_Resume_HorizonFrontend.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#05070c]/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl glass-panel rounded-3xl border border-cyber-cyan/30 shadow-2xl z-10 overflow-hidden my-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#07090e] border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-cyber-cyan font-bold">
                RESUME_PREVIEW // SNEHA_RAJPUT.PDF
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyber-cyan text-xs font-bold text-black hover:bg-cyber-emerald transition-colors shadow-neon-cyan"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="p-6 sm:p-10 space-y-8 max-h-[75vh] overflow-y-auto custom-scrollbar bg-[#090d16]/90 text-slate-200">
            
            {/* Header */}
            <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white">SNEHA RAJPUT</h1>
                <p className="text-sm font-mono text-cyber-cyan mt-1">
                  Full-Stack MERN Developer & UI/UX Designer | Horizon Frontend
                </p>
              </div>

              <div className="text-xs font-mono text-slate-400 space-y-1">
                <p>Email: sneharajput.horizon@gmail.com</p>
                <p>GitHub: github.com/sneharajput</p>
                <p>Portfolio: horizon-frontend.dev</p>
              </div>
            </div>

            {/* Education & DSA */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyber-cyan flex items-center space-x-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education & Achievements</span>
              </h2>
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-white">B.Tech in Computer Science & Engineering</span>
                  <span className="font-mono text-xs text-slate-400">2023 - 2027</span>
                </div>
                <p className="text-xs text-slate-300">
                  Active 150-Day Data Structures & Algorithms Challenge Solver (LeetCode / GeeksforGeeks).
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyber-purple flex items-center space-x-2">
                <Briefcase className="w-4 h-4" />
                <span>Work Experience</span>
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex justify-between text-sm font-bold text-white">
                    <span>Frontend Developer Intern @ Algoniva</span>
                    <span className="font-mono text-xs text-slate-400">July 2025 - Sept 2025</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Developed high-performance React UI components, optimized Lighthouse scores, and collaborated on REST API integrations.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex justify-between text-sm font-bold text-white">
                    <span>Open Source Contributor @ GSSoC & GSoC</span>
                    <span className="font-mono text-xs text-slate-400">2026</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Merged 18+ pull requests across major open-source web platforms focusing on accessibility and frontend features.
                  </p>
                </div>
              </div>
            </div>

            {/* Key Skills */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyber-emerald flex items-center space-x-2">
                <Code className="w-4 h-4" />
                <span>Technical Stack</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-cyber-cyan block font-bold">MERN</span>
                  <span>MongoDB, Express, React, Node</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-cyber-purple block font-bold">Frameworks</span>
                  <span>Next.js 14, Tailwind CSS</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-cyber-pink block font-bold">3D & Motion</span>
                  <span>Three.js, Framer Motion</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-cyber-emerald block font-bold">Design</span>
                  <span>Figma UI/UX Wireframing</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
