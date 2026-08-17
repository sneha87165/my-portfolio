import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#05070c] border-t border-cyber-cyan/20 py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          
          {/* Simple Clean Logo & Title: Sneha Rajput */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center font-mono font-extrabold text-sm text-cyber-cyan shadow-neon-cyan">
              SR
            </div>
            <div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Sneha Rajput
              </span>
              <p className="text-xs font-mono text-slate-400">
                Full-Stack MERN Developer & UI/UX Designer
              </p>
            </div>
          </div>

          {/* Live Clock Indicator */}
          <div className="flex items-center space-x-3 glass-panel px-4 py-2 rounded-xl border border-cyber-cyan/20 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
            <span className="text-slate-400">LOCAL TIME:</span>
            <span className="text-cyber-cyan font-bold">{time || '23:00:00'} IST</span>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl glass-panel border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan hover:text-black transition-all duration-300 shadow-neon-cyan/20 hover:shadow-neon-cyan"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Sneha Rajput. All rights reserved.</p>
          <div className="flex items-center space-x-1">
            <span>Built with React, Three.js &</span>
            <Heart className="w-3.5 h-3.5 text-cyber-pink fill-cyber-pink inline" />
          </div>
        </div>

      </div>
    </footer>
  );
}
