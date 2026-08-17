import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Download, Code2 } from 'lucide-react';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#05070c]/85 backdrop-blur-xl border-b border-cyber-cyan/20 shadow-neon-cyan/10' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Simple Clean Logo & Title: Sneha Rajput */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-cyan to-cyber-purple p-[1px] shadow-neon-cyan/30 group-hover:shadow-neon-cyan transition-all duration-300">
              <div className="w-full h-full bg-[#07090e] rounded-[11px] flex items-center justify-center font-mono font-extrabold text-sm text-cyber-cyan group-hover:rotate-6 transition-transform">
                SR
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-extrabold text-xl text-white tracking-tight group-hover:text-cyber-cyan transition-colors">
                  Sneha Rajput
                </span>
                <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
              </div>
              <p className="text-[11px] font-mono text-slate-400 tracking-wider">
                Full-Stack MERN & UI/UX
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-cyber-cyan transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyber-cyan to-cyber-purple group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenResume}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-cyber-cyan border border-cyber-cyan/30 hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all duration-300 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="flex items-center space-x-2 px-5 py-2 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-cyber-cyan via-cyber-emerald to-cyber-cyan bg-[length:200%_auto] hover:bg-right transition-all duration-500 shadow-neon-cyan/40 hover:shadow-neon-cyan hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900/80 border border-cyber-cyan/30 text-cyber-cyan hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#07090e]/95 backdrop-blur-2xl border-b border-cyber-cyan/20 px-6 py-6 transition-all animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-cyber-cyan transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-cyber-cyan border border-cyber-cyan/40 bg-cyber-cyan/5"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-bold text-black bg-cyber-cyan shadow-neon-cyan text-center"
              >
                <Sparkles className="w-4 h-4" />
                <span>Hire Me</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
