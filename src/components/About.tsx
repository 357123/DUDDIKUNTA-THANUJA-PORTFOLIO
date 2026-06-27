import React from 'react';
import { motion } from 'motion/react';
import { User, Brain, Code, Target, MapPin, GraduationCap, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  return (
    <section className="relative py-24 px-4 bg-cyber-black text-white overflow-hidden" id="about">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-blue uppercase tracking-widest bg-neon-blue/10 px-3 py-1 rounded-full mb-3 border border-neon-blue/20"
          >
            <User className="w-3.5 h-3.5" />
            <span>01 . PROFILE OVERVIEW</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Decoding <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink neon-text-blue">My Mission</span>
          </motion.h2>
        </div>

        {/* Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Holographic Scanner Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[340px] aspect-[3/4] rounded-2xl glass-card border border-white/10 overflow-hidden group select-none shadow-[0_0_40px_rgba(6,182,212,0.05)]"
            >
              {/* Outer Scanning Frame decoration */}
              <div className="absolute inset-2 border border-dashed border-white/5 rounded-xl pointer-events-none" />
              
              {/* Holographic Laser Scanner Line */}
              <div className="absolute left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-neon-blue to-transparent shadow-[0_0_12px_rgba(6,182,212,0.8)] z-20 animate-bounce top-0" style={{ animationDuration: '6s' }} />

              {/* Digital Avatar Placeholder Pattern */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-slate-950/20">
                {/* Glowing Core */}
                <div className="relative w-36 h-36 rounded-full flex items-center justify-center border border-white/10 bg-slate-950/60 shadow-[inset_0_0_20px_rgba(255,255,255,0.03)] mb-6 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/10 via-neon-purple/5 to-transparent animate-spin" style={{ animationDuration: '10s' }} />
                  
                  {/* Digital Neural Wireframe Representation */}
                  <svg className="w-24 h-24 text-neon-blue/40 absolute" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 4" className="animate-spin" style={{ animationDuration: '30s' }} />
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" fill="none" />
                    <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    {/* Neural network mock nodes */}
                    <circle cx="50" cy="10" r="3" fill="#a855f7" className="animate-pulse" />
                    <circle cx="20" cy="35" r="3" fill="#06b6d4" />
                    <circle cx="80" cy="35" r="3" fill="#ec4899" />
                    <circle cx="35" cy="75" r="3" fill="#06b6d4" />
                    <circle cx="65" cy="75" r="3" fill="#a855f7" />
                    <line x1="50" y1="10" x2="20" y2="35" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                    <line x1="50" y1="10" x2="80" y2="35" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                    <line x1="20" y1="35" x2="35" y2="75" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                    <line x1="80" y1="35" x2="65" y2="75" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                    <line x1="35" y1="75" x2="65" y2="75" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                    <line x1="50" y1="50" x2="50" y2="10" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                  </svg>
                  
                  <Brain className="w-12 h-12 text-white/95 relative z-10 drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]" />
                </div>

                {/* Simulated Telemetry Data */}
                <div className="w-full font-mono text-[10px] text-slate-400 space-y-1.5 border-t border-white/5 pt-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500">IDENTIFIER:</span>
                    <span className="text-white font-medium">THANUJA.D</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">FOCUS:</span>
                    <span className="text-neon-blue">NEURAL NETWORKS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">LOCATION:</span>
                    <span className="text-white flex items-center gap-1"><MapPin className="w-3 h-3 text-neon-pink" /> INDIA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">ACADEMICS:</span>
                    <span className="text-white flex items-center gap-1"><GraduationCap className="w-3 h-3 text-neon-purple" /> MITS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">CORE LEVEL:</span>
                    <span className="text-emerald-400 font-bold">ACTIVE STUDENT</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative Biography */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-2xl font-display font-semibold text-white tracking-wide"
            >
              Hi, I am <span className="text-neon-blue">Duddikunta Thanuja</span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-slate-300 leading-relaxed text-sm md:text-base font-sans"
            >
              {PERSONAL_INFO.about}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-slate-400 text-sm font-sans"
            >
              I believe that future software should do more than just receive inputs—it should understand them. By training tailored deep neural networks and integrating them with lightweight, glassmorphic interfaces, I build solutions that provide seamless automation, elegant feedback loops, and intelligent utilities.
            </motion.p>

            {/* Core Values / Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="p-4 rounded-xl bg-slate-950/40 border border-white/5 hover:border-neon-blue/30 transition-all flex gap-3.5 items-start"
              >
                <div className="p-2 rounded-lg bg-neon-blue/10 text-neon-blue">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-1">AI Integration</h4>
                  <p className="text-xs text-slate-400">Designing predictive recommendation engines and convolutional pipelines.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="p-4 rounded-xl bg-slate-950/40 border border-white/5 hover:border-neon-purple/30 transition-all flex gap-3.5 items-start"
              >
                <div className="p-2 rounded-lg bg-neon-purple/10 text-neon-purple">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-1">Modern Layouts</h4>
                  <p className="text-xs text-slate-400">Structuring client-first glass interfaces using React and animated motions.</p>
                </div>
              </motion.div>
            </div>

            {/* Quick Stats list */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-white/5 text-slate-400 text-xs font-mono"
            >
              <div className="flex items-center gap-1.5">
                <Target className="w-4 h-4 text-neon-pink" />
                <span>Specialization: <b>Artificial Intelligence</b></span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-neon-purple" />
                <span>Education: <b>B.Tech Student (MITS)</b></span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
