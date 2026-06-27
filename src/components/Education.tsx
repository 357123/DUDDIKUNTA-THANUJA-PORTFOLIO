import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle, Flame, Star } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data';

export default function Education() {
  return (
    <section className="relative py-24 px-4 bg-cyber-black text-white overflow-hidden" id="education">
      {/* Background radial overlays */}
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-neon-blue/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-neon-purple/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-blue uppercase tracking-widest bg-neon-blue/10 px-3 py-1 rounded-full mb-3 border border-neon-blue/20"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>04 . INTELLECTUAL LEDGER</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Education & <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink neon-text-blue">Certifications</span>
          </motion.h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Academic Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-xl font-display font-semibold text-white mb-2 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-neon-blue" /> University Milestones
            </h3>

            {EDUCATION.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative p-6 md:p-8 rounded-2xl glass-card border border-white/5 shadow-xl relative overflow-hidden group"
              >
                {/* Visual Accent Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* CGPA Badge */}
                {edu.grade && (
                  <div className="absolute top-6 right-6 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{edu.grade}</span>
                  </div>
                )}

                <div className="flex flex-col gap-1 mb-4">
                  <h4 className="text-xl font-display font-bold text-white pr-20">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-semibold text-neon-blue font-mono mt-1">
                    {edu.institution}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mb-6">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> {edu.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" /> Madanapalle, India
                  </span>
                </div>

                <div className="border-t border-white/5 pt-5 space-y-3">
                  {edu.details.map((detail, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs md:text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-neon-blue shrink-0 mt-0.5" />
                      <span className="font-sans leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Certification Stack */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl font-display font-semibold text-white mb-2 flex items-center gap-2">
              <Award className="w-5 h-5 text-neon-purple" /> Credentials Vault
            </h3>

            <div className="flex flex-col gap-4">
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="p-4 rounded-xl glass-card border border-white/5 hover:border-neon-purple/30 transition-all flex items-center gap-4 group relative overflow-hidden"
                >
                  {/* Subtle hover accent glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Award Icon decoration */}
                  <div className="p-2.5 rounded-lg bg-neon-purple/10 border border-neon-purple/20 text-neon-purple group-hover:bg-neon-purple group-hover:text-white transition-all duration-300">
                    <Flame className="w-4 h-4" />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-xs font-mono font-bold text-white group-hover:text-neon-purple transition-colors">
                      {cert.split(" - ")[0]}
                    </h4>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                      {cert.split(" - ")[1] || "Professional Credential"}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
