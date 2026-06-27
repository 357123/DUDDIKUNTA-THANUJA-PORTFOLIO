import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import { PERSONAL_INFO } from './data';
import { Sparkles, Terminal, Activity, ArrowUp } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [liveUtc, setLiveUtc] = useState('');

  // Handle scrolling and scroll to top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update real-time clock in footer (JetBrains Mono tech feel)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveUtc(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cyber-black text-white relative font-sans antialiased selection:bg-neon-purple/30 selection:text-white space-bg overflow-x-hidden">
      
      {/* Absolute top glowing background spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-200px] left-[15%] w-[450px] h-[450px] bg-neon-purple/10 rounded-full blur-[110px] animate-pulse-glow" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[-150px] right-[15%] w-[450px] h-[450px] bg-neon-blue/10 rounded-full blur-[110px] animate-pulse-glow" style={{ animationDuration: '15s' }} />
      </div>

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>

      {/* Modern Cinematic Tech Footer */}
      <footer className="relative z-20 bg-slate-950/80 border-t border-white/5 py-12 px-6 font-mono text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright details */}
          <div className="flex flex-col gap-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1.5 text-white font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-neon-purple" />
              <span>DUDDIKUNTA THANUJA</span>
            </div>
            <p className="text-slate-500 text-[10px]">
              © {new Date().getFullYear()} · Created with React 19 & Framer Motion.
            </p>
          </div>

          {/* Real-time telemetry clock */}
          <div className="flex items-center gap-3 bg-slate-900/60 px-4 py-2 rounded-xl border border-white/5 shadow-inner">
            <Activity className="w-3.5 h-3.5 text-neon-pink animate-pulse" />
            <div className="flex flex-col text-[10px] items-start">
              <span className="text-[9px] text-slate-600 tracking-wider">SYSTEM COORDINATES:</span>
              <span className="text-white font-bold">{liveUtc || 'LOADING SECURE CLOCK...'}</span>
            </div>
          </div>

          {/* Core system status line */}
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold bg-emerald-950/20 px-3 py-1.5 rounded-lg border border-emerald-900/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>SSL Secured / Port: 3000 Node Active</span>
          </div>

        </div>
      </footer>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-slate-950/80 border border-white/10 hover:border-neon-purple text-slate-300 hover:text-white transition-all shadow-xl backdrop-blur-md cursor-pointer hover:-translate-y-1 active:scale-95"
          title="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}
