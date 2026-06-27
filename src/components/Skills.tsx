import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Brain, Layers, Code, Github, Sparkles, Terminal, FileCode, CheckCircle } from 'lucide-react';
import { SKILLS } from '../data';

// Helper to resolve icon components dynamically
const iconMap: Record<string, any> = {
  Code: Code,
  Brain: Brain,
  Cpu: Cpu,
  Layers: Layers,
  FileCode: FileCode,
  Sparkles: Sparkles,
  Github: Github,
  Code2: Code
};

export default function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Group skills by category
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section className="relative py-24 px-4 bg-cyber-black text-white overflow-hidden" id="skills">
      {/* Background radial effects */}
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-neon-purple/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-12 left-1/4 w-[350px] h-[350px] bg-neon-blue/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-purple uppercase tracking-widest bg-neon-purple/10 px-3 py-1 rounded-full mb-3 border border-neon-purple/20"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>02 . COGNITIVE MATRIX</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Technical <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue neon-text-purple">Skill Grid</span>
          </motion.h2>
          <p className="text-xs font-mono text-slate-400 mt-3 max-w-md mx-auto">
            Hover over cards to see proficiency parameters and neural weight metrics.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code;
            
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative p-6 rounded-2xl glass-card border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-1 overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
              >
                {/* Custom inner glows for skill cards on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${skill.color} opacity-10 blur-xl group-hover:opacity-20 transition-opacity pointer-events-none`} />

                {/* Header of skill */}
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className={`p-3 rounded-xl bg-slate-950/80 border border-white/5 text-slate-400 group-hover:text-white transition-colors duration-500`}>
                    <IconComponent className="w-5 h-5 text-neon-blue group-hover:text-neon-purple transition-colors" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded">
                    {skill.category}
                  </span>
                </div>

                {/* Skill Name */}
                <h3 className="text-lg font-display font-bold text-white tracking-wide mb-1 relative z-10 group-hover:text-neon-blue transition-colors">
                  {skill.name}
                </h3>
                
                {/* Skill description metrics */}
                <p className="text-[11px] font-mono text-slate-400 mb-6 relative z-10 h-8 line-clamp-2">
                  {skill.category === 'AI & ML' 
                    ? `Neural models, optimization, modeling pipelines, training weights.`
                    : skill.category === 'Web Development' 
                    ? `Component frameworks, responsive layout styling, interactive layers.`
                    : `Version control, collaborative sync, repository structures.`
                  }
                </p>

                {/* Rating / Skill Level Indicator */}
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">Weight</span>
                    <span className="text-white font-semibold">{skill.level}%</span>
                  </div>
                  
                  {/* Outer progress track */}
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.05, duration: 1.2, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>

                {/* Bottom glowing scan border */}
                <div className={`absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r ${skill.color} group-hover:w-full transition-all duration-700`} />
              </motion.div>
            );
          })}
        </div>

        {/* Decorative dynamic shell prompt card below skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-4 rounded-xl bg-slate-950/80 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-400"
        >
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-neon-blue" />
            <span>duddikunta_thanuja@mits:~$ <span className="text-neon-purple">python -c "import ai_ml; ai_ml.load_portfolio_skills()"</span></span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-semibold bg-emerald-950/30 px-3 py-1 rounded border border-emerald-900/30">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Success: 8 core skills loaded into high-efficiency buffer.</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
