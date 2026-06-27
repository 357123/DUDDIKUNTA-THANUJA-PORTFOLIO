import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChevronDown, Github, Linkedin, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const handleScrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-cyber-black" id="home">
      {/* Cinematic Loop Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-35"
        referrerPolicy="no-referrer"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32124-large.mp4"
          type="video/mp4"
        />
        {/* Dynamic fallback gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cyber-black via-cyber-dark/80 to-cyber-black" />
      </video>

      {/* Cinematic ambient shadows and neon spots */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-black/20 via-cyber-black/70 to-cyber-black pointer-events-none" />
      <div className="absolute -top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute -bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] animate-pulse-glow" />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" 
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-4 flex flex-col items-center">
        {/* Futuristic glowing badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-white tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(255,255,255,0.03)] backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-neon-purple animate-pulse" />
          <span>Cinematic Portfolio v1.0</span>
        </motion.div>

        {/* Name with elegant letter staggered slide in */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-5xl md:text-8xl font-display font-extrabold tracking-tight text-white mb-6 select-none"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-400">
            Duddikunta
          </span>{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue neon-text-purple">
            Thanuja
          </span>
        </motion.h1>

        {/* Role titles with slide animations */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-xl md:text-2xl font-sans text-slate-300 font-light tracking-wide max-w-2xl mb-8 leading-relaxed"
        >
          AI & ML Student <span className="text-neon-purple font-medium">|</span> Web Developer
        </motion.p>

        {/* Tagline details */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xs md:text-sm font-mono text-slate-400 max-w-lg mb-10 leading-relaxed"
        >
          {PERSONAL_INFO.tagline}
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-6 py-3.5 rounded-xl bg-white text-cyber-black font-semibold text-sm transition-all hover:bg-neon-purple hover:text-white shadow-lg hover:shadow-neon-purple/20 flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 font-semibold text-sm transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <span>Contact Me</span>
          </button>
        </motion.div>

        {/* Micro social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex items-center gap-6 text-slate-500"
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-blue transition-colors cursor-pointer"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-purple transition-colors cursor-pointer"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      {/* Smooth scroll indicator */}
      <motion.button
        onClick={handleScrollDown}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1,
          duration: 0.8,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-neon-purple transition-colors flex flex-col items-center gap-1.5 cursor-pointer"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll Down</span>
        <ChevronDown className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
