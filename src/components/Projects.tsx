import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Play, Github, Cpu, Code2, Headphones, Layers, X, 
  CheckCircle2, ArrowRight, Terminal, Workflow, Info, Lightbulb, Zap, HelpCircle
} from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface ProjectDetailContent {
  longDescription: string;
  keyFeatures: string[];
  architecture: string[];
  impact: string[];
  futurePlans: string[];
}

const PROJECT_DETAILS_MAP: Record<string, ProjectDetailContent> = {
  "smart-parking": {
    longDescription: "An end-to-end Internet of Things (IoT) solution designed to solve the growing crisis of urban parking space allocation. This system integrates micro-controllers with localized sensors to track occupancy dynamically. Drivers can connect via a real-time responsive web interface to locate free spots instantly, cutting down traffic congestion, search times, and local carbon emissions.",
    keyFeatures: [
      "Automated magnetic/ultrasonic sensor calibration for high-accuracy slot occupancy detection",
      "Dynamic cloud-synchronized state storage holding real-time vacancy metrics",
      "Interactive digital parking layout map with color-coded live state indicators",
      "Low-power ESP32 controller deep sleep cycles to maximize sensor battery lifespan"
    ],
    architecture: [
      "Micro-sensors / ESP32 Controller nodes deployed at individual parking stalls",
      "MQTT lightweight telemetry broker transmitting sensor payload state changes",
      "Node.js database backend handling high-concurrency state updates seamlessly",
      "React client interface rendering the live dashboard and responsive map layouts"
    ],
    impact: [
      "Reduced time spent seeking open parking spaces in test sites by over 40%",
      "Substantially mitigated localized gas emission hotspots around garages",
      "Enhanced spatial management efficiency for university facility managers"
    ],
    futurePlans: [
      "Integrating automated license plate recognition (ALPR) camera feeds",
      "Developing machine learning models to forecast occupancy by hour or weekday",
      "Designing seamless payment gateway integrations for automatic booking confirmation"
    ]
  },
  "lightweight-iot-auth": {
    longDescription: "A highly secure, computationally efficient cryptographic framework tailored specifically for low-resource, constrained IoT edge environments. Traditional asymmetric encryption schemes degrade performance on tiny microcontrollers; this custom lightweight protocol implements optimized symmetric-key handshakes to establish trust with minimal overhead.",
    keyFeatures: [
      "Advanced lightweight cryptographic symmetric primitives designed for tiny chips",
      "Zero-knowledge key exchange protocols ensuring secure node-to-node registration",
      "Extremely small RAM and power footprint suited for low-cost 8-bit controllers",
      "Robust hardware protection against packet sniffing, replay attacks, and spoofing"
    ],
    architecture: [
      "IoT edge sensors generating localized unique challenge parameters",
      "Symmetric-key token exchange gateway validating credentials in real-time",
      "Verification broker managing temporary cryptographic session tokens securely",
      "MQTT packet encapsulation with custom lightweight encryption signatures"
    ],
    impact: [
      "Slashed cryptographic computational overhead on resource-constrained microcontrollers by over 65%",
      "Guaranteed absolute packet tamper detection and source privacy over unsecure networks",
      "Successfully scaled secure micro-controller node handshakes to less than 12 milliseconds"
    ],
    futurePlans: [
      "Extending protocol bindings to support secure Bluetooth Low Energy (BLE) channels",
      "Standardizing with decentralized distributed ledger technology for public device registries",
      "Optimizing next-gen hashes to achieve post-quantum cryptographic security levels"
    ]
  },
  "language-translation": {
    longDescription: "A state-of-the-art Natural Language Processing (NLP) multilingual translation engine. Built using modern Transformer layers and customized tokenization weights, this application delivers high-fidelity semantic translations. It moves beyond simple word-by-word dictionary substitutions to capture deep cultural context, phrase-level idioms, and complex syntax structures.",
    keyFeatures: [
      "Seamless real-time translations across dozens of global language pairs and dialects",
      "Integrated audio Speech-to-Text and Text-to-Speech vocal synthesizers",
      "Context-aware neural token matching for highly fluid, natural-sounding sentences",
      "Client-side caching of frequent translations to support offline lookup"
    ],
    architecture: [
      "Hugging Face Transformer model layers orchestrating deep translation logic",
      "FastAPI backend microservice handling low-latency high-throughput translation requests",
      "Sub-word tokenizer layer translating user text to discrete feature representations",
      "React user interface facilitating continuous voice-to-voice communication"
    ],
    impact: [
      "Substantially improved BLEU (Bilingual Evaluation Understudy) accuracy metrics",
      "Eliminated structural conversion errors for complex multi-clause sentences",
      "Enabled instant cross-border student and professional communication"
    ],
    futurePlans: [
      "Deploying localized offline on-device translation weights",
      "Adding real-time multi-speaker group chat translations with voice matching",
      "Expanding vocabulary lists to support rare, localized dialect systems"
    ]
  },
  "ai-music-generator": {
    longDescription: "An interactive deep learning platform capable of synthesizing procedural audio and unique melodies based on dynamic user parameters. The system blends generative music modeling with custom browser oscillators, allowing creators to sculpt moods, speed, instrumentals, and genres on-the-fly through intuitive controls.",
    keyFeatures: [
      "Generative musical melody generation using machine learning patterns",
      "Comprehensive interactive workspace for tempo, octave, and waveform controls",
      "Custom procedural synth architecture designed with browser Web Audio API nodes",
      "Visual real-time wave and frequency spectrum oscilloscopes"
    ],
    architecture: [
      "Generative deep learning model mapping music notation sequences",
      "React Audio Context orchestrating sound synthesizers dynamically",
      "Canvas/SVG render modules illustrating frequency audio spectra",
      "Web Audio oscillator, filter, and master gain connection nodes"
    ],
    impact: [
      "Democratized quick-turn procedural music creation for video/game developers",
      "Successfully generated zero-royalty unique melodies in seconds",
      "Delivered a gorgeous visual, sensory-rich interactive audio suite"
    ],
    futurePlans: [
      "Support for MIDI keyboard capture and real-time notation exports",
      "Adding multiplayer jam rooms using collaborative audio stream syncs",
      "Deeper generative models trained on full orchestral compositions"
    ]
  }
};

export default function Projects() {
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | 'AI & ML' | 'Web Development'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  const selectedDetails = selectedProject ? PROJECT_DETAILS_MAP[selectedProject.id] : null;

  return (
    <section className="relative py-24 px-4 bg-cyber-black text-white overflow-hidden" id="projects">
      {/* Background neon glows */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-pink uppercase tracking-widest bg-neon-pink/10 px-3 py-1 rounded-full mb-3 border border-neon-pink/20"
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>03 . DIRECT ARCHITECTURE</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Cinematic <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue neon-text-purple">Project Gallery</span>
          </motion.h2>
          <p className="text-xs font-mono text-slate-400 mt-3 max-w-lg mx-auto">
            Hover to stream live cinematic feeds. <span className="text-neon-pink font-semibold">Click on any project</span> to unlock rich technical breakdowns, blueprints, and performance analytics.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex justify-center items-center gap-2 mt-10">
            {(['All', 'AI & ML', 'Web Development'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-mono tracking-wider rounded-lg border transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-neon-purple/20 border-neon-purple text-white shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                    : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, index) => {
              const isHovered = hoveredProjectId === project.id;
              
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => setHoveredProjectId(null)}
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex flex-col rounded-2xl glass-card border border-white/5 hover:border-neon-purple/40 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-500 hover:shadow-neon-purple/10 cursor-pointer"
                >
                  {/* Glowing top line selector */}
                  <div className={`absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon-pink to-neon-purple group-hover:w-full transition-all duration-700 z-30`} />

                  {/* Cinematic Video/Cover Screen */}
                  <div className="relative w-full aspect-video overflow-hidden bg-slate-950">
                    {/* Dark gradient shadow inside player */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-20 pointer-events-none" />
                    
                    {/* Live playing state indicators */}
                    <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      <span className={`w-1.5 h-1.5 rounded-full ${isHovered ? 'bg-neon-pink animate-ping' : 'bg-slate-400'}`} />
                      <span className="text-[9px] font-mono tracking-widest text-slate-300 uppercase">
                        {isHovered ? 'VIDEO LOOP STREAMING' : 'CINEMATIC PREVIEW'}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-20 flex items-center gap-1 bg-neon-purple/20 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-mono border border-neon-purple/30 text-neon-purple">
                      <span>Click to view blueprints</span>
                    </div>

                    {/* Show video on hover, otherwise static cover image */}
                    {isHovered ? (
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover scale-[1.03] transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      >
                        <source src={project.videoUrl} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* Hover Play/Synthesize Overlay Icon */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <div className="p-3.5 rounded-full bg-neon-purple/20 backdrop-blur-md border border-neon-purple/40 text-white shadow-lg animate-pulse flex items-center gap-2">
                        <Play className="w-5 h-5 fill-current" />
                        <span className="text-xs font-mono font-bold tracking-wider">OPEN BLUEPRINT</span>
                      </div>
                    </div>
                  </div>

                  {/* Meta / Details body */}
                  <div className="p-6 flex flex-col flex-1 bg-slate-950/40 relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-mono tracking-widest text-neon-pink uppercase bg-neon-pink/10 px-2 py-0.5 rounded border border-neon-pink/15">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-white mb-1.5 tracking-wide group-hover:text-neon-purple transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-xs text-slate-300 font-medium mb-3">
                      {project.subtitle}
                    </p>

                    <p className="text-xs text-slate-400 leading-relaxed font-sans mb-6 flex-1 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech stack pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.slice(0, 4).map((techItem) => (
                        <span
                          key={techItem}
                          className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md"
                        >
                          {techItem}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="text-[10px] font-mono text-neon-purple bg-neon-purple/10 border border-neon-purple/20 px-2.5 py-0.5 rounded-md font-semibold">
                          +{project.tech.length - 4} More
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4 pt-4 border-t border-white/5 text-xs font-mono font-semibold">
                      {project.hasInteractiveSandbox ? (
                        <span
                          className="flex items-center gap-1.5 text-neon-purple group-hover:text-neon-pink transition-colors"
                        >
                          <Sparkles className="w-4 h-4 animate-bounce" />
                          <span>Interactive Module Loaded</span>
                        </span>
                      ) : (
                        <span className="text-slate-500 italic text-[11px] font-normal flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5 animate-pulse text-neon-blue" /> Production pipeline active
                        </span>
                      )}

                      <div className="ml-auto flex items-center gap-2 text-neon-blue hover:text-white transition-all text-[11px] group-hover:translate-x-1 duration-300">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* Cinematic Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            {/* Backdrop with dynamic blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] text-left"
            >
              {/* Left Column: Visuals & Tech Specs */}
              <div className="w-full md:w-[40%] bg-slate-950/50 border-b md:border-b-0 md:border-r border-white/10 flex flex-col shrink-0">
                <div className="relative w-full aspect-video md:aspect-square overflow-hidden bg-black shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
                  
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  >
                    <source src={selectedProject.videoUrl} type="video/mp4" />
                  </video>

                  <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-pink animate-ping" />
                    <span className="text-[9px] font-mono tracking-widest text-slate-300">SYSTEM STREAM ACTIVE</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 overflow-y-auto justify-between gap-6">
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-neon-blue" /> Full Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3.5">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold text-white transition-all cursor-pointer"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Repository Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: In-depth details and achievements inside the project */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
                <div>
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer z-30"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="mb-6">
                    <span className="text-[10px] font-mono tracking-widest text-neon-pink uppercase bg-neon-pink/10 px-2 py-0.5 rounded border border-neon-pink/15">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-white mt-2 tracking-wide">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs text-neon-blue font-mono mt-1 font-semibold">
                      {selectedProject.subtitle}
                    </p>
                  </div>

                  {/* Comprehensive narrative */}
                  <div className="mb-6">
                    <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                      {selectedDetails?.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Core structural details */}
                  <div className="grid grid-cols-1 gap-6 pt-6 border-t border-white/5">
                    
                    {/* Key features */}
                    <div>
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-neon-pink mb-2.5 flex items-center gap-1.5 font-bold">
                        <Lightbulb className="w-3.5 h-3.5" /> Project Milestones & Implementation
                      </h4>
                      <ul className="space-y-1.5">
                        {(selectedDetails?.keyFeatures || [selectedProject.description]).map((feature, i) => (
                          <li key={i} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-neon-pink shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Architecture diagram/flow text */}
                    {selectedDetails && (
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-neon-purple mb-2.5 flex items-center gap-1.5 font-bold">
                          <Workflow className="w-3.5 h-3.5" /> System Architecture Pipeline
                        </h4>
                        <div className="bg-slate-950/40 p-3.5 rounded-xl border border-white/5 font-mono text-[11px] text-slate-300">
                          <div className="flex flex-col gap-2">
                            {selectedDetails.architecture.map((step, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <span className="text-neon-purple text-[10px] font-semibold bg-neon-purple/10 px-1.5 py-0.5 rounded shrink-0">0{i+1}</span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Performance metrics & impact */}
                    {selectedDetails && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-neon-blue mb-2 flex items-center gap-1.5 font-bold">
                            <Zap className="w-3.5 h-3.5" /> Core Impact Metrics
                          </h4>
                          <ul className="space-y-1">
                            {selectedDetails.impact.map((imp, i) => (
                              <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                                <span className="text-neon-blue shrink-0">▪</span>
                                <span>{imp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 mb-2 flex items-center gap-1.5 font-bold">
                            <ArrowRight className="w-3.5 h-3.5" /> Future Roadmap
                          </h4>
                          <ul className="space-y-1">
                            {selectedDetails.futurePlans.map((plan, i) => (
                              <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                                <span className="text-emerald-400 shrink-0">▪</span>
                                <span>{plan}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-500">
                    ID: {selectedProject.id.toUpperCase()}
                  </span>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-1.5 rounded-lg bg-neon-purple hover:bg-neon-purple/80 text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                  >
                    Close Blueprints
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

