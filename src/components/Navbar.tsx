import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Headphones } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'education' },
    { name: 'Achievements', id: 'achievements' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background glass opacity change
      setIsScrolled(window.scrollY > 40);

      // Scroll active section spy
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 py-4 px-6 ${
          isScrolled
            ? 'bg-cyber-black/70 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
          >
            <div className="p-1.5 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-blue text-white shadow-lg shadow-neon-purple/20 group-hover:rotate-12 transition-transform duration-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-sm tracking-widest text-white uppercase group-hover:text-neon-purple transition-colors">
              Thanuja<span className="text-neon-blue font-light">.Dev</span>
            </span>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 bg-slate-950/40 p-1 rounded-xl border border-white/5 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs font-mono font-medium tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 rounded-lg bg-white/5 border border-white/10 shadow-[inset_0_0_8px_rgba(255,255,255,0.02)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-neon-purple shadow-[0_0_8px_#a855f7]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Connect Action Button */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-neon-purple hover:border-neon-purple hover:text-white text-white text-xs font-mono font-bold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Initialize Sync
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </motion.nav>

      {/* Mobile Menu Slide Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-40 md:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[260px] bg-cyber-dark border-l border-white/10 z-50 p-6 md:hidden flex flex-col justify-between"
            >
              <div className="space-y-8">
                {/* Brand header */}
                <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                  <div className="p-1.5 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-blue text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="font-display font-extrabold text-sm tracking-widest text-white uppercase">
                    Thanuja<span className="text-neon-blue font-light">.Dev</span>
                  </span>
                </div>

                {/* Nav Links */}
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`text-left px-3 py-2 rounded-lg text-sm font-mono tracking-wide transition-all flex items-center justify-between ${
                          isActive
                            ? 'bg-neon-purple/10 border-l-2 border-neon-purple text-white font-semibold pl-4'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-neon-purple shadow-[0_0_8px_#a855f7]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Secure connect action bottom drawer */}
              <div>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-xs font-mono font-bold tracking-wider transition-all shadow-md cursor-pointer text-center"
                >
                  INITIALIZE SECURE SYNC
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
