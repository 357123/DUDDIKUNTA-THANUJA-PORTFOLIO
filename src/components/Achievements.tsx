import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, FileText, Check, Trophy, Sparkles, AlertCircle, Quote, Star, ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS } from '../data';

export default function Achievements() {
  const [showRecommendationModal, setShowRecommendationModal] = useState(false);

  return (
    <section className="relative py-24 px-4 bg-cyber-black text-white overflow-hidden" id="achievements">
      {/* Background ambient halos */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-neon-pink/5 rounded-full blur-[95px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-neon-purple/5 rounded-full blur-[95px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-pink uppercase tracking-widest bg-neon-pink/10 px-3 py-1 rounded-full mb-3 border border-neon-pink/20"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>05 . RECOGNITION REGISTRY</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Honors & <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue neon-text-purple">Academic Merits</span>
          </motion.h2>
          <p className="text-xs font-mono text-slate-400 mt-3 max-w-md mx-auto">
            Honorable mentions, research endorsements, and top hackathon placements.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Recommendation Letter Featured Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-between p-6 md:p-8 rounded-2xl glass-card border border-white/5 relative overflow-hidden shadow-2xl group"
          >
            {/* Visual background logo */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-neon-purple/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Document aesthetic overlay */}
            <div className="absolute top-6 right-6 p-2 rounded-lg bg-neon-purple/10 border border-neon-purple/20 text-neon-purple">
              <FileText className="w-5 h-5 animate-pulse" />
            </div>

            <div className="relative z-10">
              <span className="text-[10px] font-mono tracking-widest text-neon-purple uppercase bg-neon-purple/10 px-2.5 py-0.5 rounded border border-neon-purple/15">
                FACULTY ENDORSEMENT
              </span>
              
              <h3 className="text-2xl font-display font-bold text-white mt-4 mb-2 tracking-wide group-hover:text-neon-purple transition-colors">
                Recommendation Letter
              </h3>
              
              <p className="text-xs text-slate-400 font-mono mb-6">
                Issued by senior faculty ·Madnapalle Institute of Tech. & Science
              </p>

              {/* Quote teaser */}
              <div className="p-5 rounded-xl bg-slate-950/40 border-l-2 border-neon-purple relative mb-8 italic text-slate-300 text-xs md:text-sm leading-relaxed font-sans">
                <Quote className="w-8 h-8 text-white/5 absolute -top-3 -left-1 pointer-events-none" />
                "Thanuja stands out as an exceptionally dedicated student with an innate curiosity for machine learning systems and intelligent algorithms. Her analytical problem-solving skills and project development speed are highly commendable..."
              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified academic credential</span>
              </div>
              
              <button
                onClick={() => setShowRecommendationModal(true)}
                className="w-full sm:w-auto text-xs font-mono font-bold bg-white/5 border border-white/10 hover:bg-neon-purple hover:border-neon-purple hover:text-white text-slate-200 px-5 py-2.5 rounded-lg transition-all cursor-pointer"
              >
                Read Endorsement Highlights
              </button>
            </div>
          </motion.div>

          {/* Right Side: Bento grid of other achievements */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-between">
            {ACHIEVEMENTS.filter(a => a.type !== 'Recommendation').map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col justify-between flex-1 relative overflow-hidden group shadow-lg"
              >
                {/* Accent glows */}
                <div className={`absolute inset-0 bg-gradient-to-r ${idx === 0 ? 'from-neon-pink/5' : 'from-neon-blue/5'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className={`text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border ${
                      idx === 0 
                        ? 'text-neon-pink bg-neon-pink/10 border-neon-pink/15' 
                        : 'text-neon-blue bg-neon-blue/10 border-neon-blue/15'
                    }`}>
                      {ach.type}
                    </span>
                    <h4 className="text-lg font-display font-bold text-white mt-3 group-hover:text-neon-pink transition-colors">
                      {ach.title}
                    </h4>
                  </div>
                  <div className={`p-2 rounded-lg ${
                    idx === 0 
                      ? 'bg-neon-pink/10 border border-neon-pink/20 text-neon-pink' 
                      : 'bg-neon-blue/10 border border-neon-blue/20 text-neon-blue'
                  }`}>
                    <Trophy className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans mb-4 relative z-10">
                  {ach.description}
                </p>

                <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 pt-3 border-t border-white/5 relative z-10">
                  <span>ISSUER: <b className="text-slate-300">{ach.issuer}</b></span>
                  <span>{ach.date}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* Interactive Recommendation Modal */}
      <AnimatePresence>
        {showRecommendationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRecommendationModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-2xl bg-cyber-dark/95 border border-white/10 rounded-2xl overflow-hidden p-6 md:p-8 shadow-2xl z-10"
            >
              {/* Decorative top strip */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue" />

              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Recommendation highlights
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    Issued by Senior CSE Department Faculty · Academic Evaluation Letter
                  </p>
                </div>
                <button
                  onClick={() => setShowRecommendationModal(false)}
                  className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <span className="text-sm font-semibold">✕</span>
                </button>
              </div>

              {/* Recommendation highlights content */}
              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 text-slate-300 text-xs md:text-sm font-sans leading-relaxed">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-neon-purple font-mono text-xs font-bold uppercase tracking-wider">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Technical Excellence Rating</span>
                  </div>
                  <p>
                    "Duddikunta Thanuja demonstrated exceptional aptitude in developing high-accuracy Machine Learning recommendation algorithms and convolutional classifiers. She easily navigates deep learning environments and models complex datasets efficiently."
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-neon-blue font-mono text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Frontend Creativity & Web Speed</span>
                  </div>
                  <p>
                    "What makes Thanuja distinct is her strong full-stack capability. Instead of focusing only on Jupyter notebooks, she successfully builds React client engines, creating beautiful glassmorphic dashboards that deliver clean predictions smoothly."
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Collaboration & Team Leadership</span>
                  </div>
                  <p>
                    "She is a reliable and proactive teammate, often leading hackathon cohorts and facilitating brainstorming phases with high clarity and dedication. I recommend her strongly for any fast-paced technology team."
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex justify-end gap-3">
                <button
                  onClick={() => setShowRecommendationModal(false)}
                  className="px-5 py-2.5 rounded-lg bg-neon-purple text-white font-semibold text-xs transition-all hover:bg-neon-purple/90 cursor-pointer"
                >
                  Close Highlight
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
