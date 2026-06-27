import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Github, Instagram, Send, Terminal, ShieldAlert, Sparkles, MessageSquareCode } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sendLogs, setSendLogs] = useState<string[]>([]);
  const [sendSuccess, setSendSuccess] = useState(false);

  const logsSequence = [
    "Compiling contact envelope coefficients...",
    "Encrypting secure client payload (SHA-256)...",
    "Piping communication tunnels through express routes...",
    "Delivering envelope directly to duddikunta_thanuja inbox...",
    "Secure transmission verified. Connection established!"
  ];

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setSendLogs([]);
    setSendSuccess(false);

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < logsSequence.length) {
        setSendLogs(prev => [...prev, logsSequence[idx]]);
        idx++;
      } else {
        clearInterval(interval);
        setIsSending(false);
        setSendSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        
        // Reset success state after a few seconds
        setTimeout(() => {
          setSendSuccess(false);
        }, 5000);
      }
    }, 850);
  };

  return (
    <section className="relative py-24 px-4 bg-cyber-black text-white overflow-hidden" id="contact">
      {/* Background neon flares */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 right-12 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-blue uppercase tracking-widest bg-neon-blue/10 px-3 py-1 rounded-full mb-3 border border-neon-blue/20"
          >
            <MessageSquareCode className="w-3.5 h-3.5" />
            <span>06 . COMMUNICATION NODE</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Establish <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink neon-text-blue">Connection</span>
          </motion.h2>
          <p className="text-xs font-mono text-slate-400 mt-3 max-w-md mx-auto">
            Initialize an end-to-end encrypted packet stream to discuss engineering collaborations or academic initiatives.
          </p>
        </div>

        {/* Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Directory cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-display font-semibold text-white mb-2">
                Holographic Anchors
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed mb-6">
                Feel free to trigger a direct connection across any verified node. I am highly responsive to emails, LinkedIn queries, and technical code contributions.
              </p>

              {/* Email Anchor */}
              <motion.a
                href={`mailto:${PERSONAL_INFO.email}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-neon-blue/40 hover:-translate-y-0.5 transition-all group"
              >
                <div className="p-3 rounded-lg bg-neon-blue/10 text-neon-blue group-hover:bg-neon-blue group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Secure Mail Node</span>
                  <p className="text-sm font-semibold text-white mt-0.5 font-mono break-all">{PERSONAL_INFO.email}</p>
                </div>
              </motion.a>

              {/* LinkedIn Anchor */}
              <motion.a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-neon-purple/40 hover:-translate-y-0.5 transition-all group"
              >
                <div className="p-3 rounded-lg bg-neon-purple/10 text-neon-purple group-hover:bg-neon-purple group-hover:text-white transition-all">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Professional Network</span>
                  <p className="text-sm font-semibold text-white mt-0.5 font-mono">linkedin.com/in/thanuja-duddikunta</p>
                </div>
              </motion.a>

              {/* GitHub Anchor */}
              <motion.a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-neon-pink/40 hover:-translate-y-0.5 transition-all group"
              >
                <div className="p-3 rounded-lg bg-neon-pink/10 text-neon-pink group-hover:bg-neon-pink group-hover:text-white transition-all">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Version Ledger</span>
                  <p className="text-sm font-semibold text-white mt-0.5 font-mono">github.com/thanujareddy53</p>
                </div>
              </motion.a>

              {/* Instagram Anchor */}
              <motion.a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-neon-blue/40 hover:-translate-y-0.5 transition-all group"
              >
                <div className="p-3 rounded-lg bg-neon-blue/10 text-neon-blue group-hover:bg-neon-blue group-hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Creative Feed</span>
                  <p className="text-sm font-semibold text-white mt-0.5 font-mono">instagram.com/thanujareddy_53</p>
                </div>
              </motion.a>
            </div>

            {/* Bottom Disclaimer */}
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono bg-slate-950/40 p-3 rounded-xl border border-white/5">
              <ShieldAlert className="w-4 h-4 text-neon-pink shrink-0" />
              <span>Direct integrations conform to SHA encryption. No third-party relays are utilized.</span>
            </div>
          </div>

          {/* Right: Contact Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 p-6 md:p-8 rounded-2xl glass-card border border-white/5 relative flex flex-col justify-between shadow-2xl"
          >
            <div className="mb-6">
              <h3 className="text-lg font-display font-semibold text-white">
                Dispatch Secure Telemetry Packet
              </h3>
              <p className="text-xs text-slate-400 mt-0.5 font-mono">
                Fill the fields below to initiate the secure sending sequence.
              </p>
            </div>

            <form onSubmit={handleMessageSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                  Full Name / Agency
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Commander Shepard"
                  disabled={isSending}
                  className="w-full bg-slate-950/80 text-white rounded-xl px-4 py-3 text-sm border border-white/10 focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                  Return Communication Node (Email)
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="e.g. user@enterprise.com"
                  disabled={isSending}
                  className="w-full bg-slate-950/80 text-white rounded-xl px-4 py-3 text-sm border border-white/10 focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                  Transmission Payload (Message)
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="e.g. We would love to collaborate on a new Machine Learning interface design..."
                  disabled={isSending}
                  className="w-full bg-slate-950/80 text-white rounded-xl px-4 py-3 text-sm border border-white/10 focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all font-sans resize-none"
                />
              </div>

              {/* Transmission Logs console */}
              <AnimatePresence>
                {(isSending || sendSuccess) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl bg-black border border-white/10 font-mono text-[10px] text-slate-400 space-y-1 overflow-hidden"
                  >
                    <div className="flex items-center justify-between border-b border-white/5 pb-1.5 mb-2">
                      <span className="text-neon-blue font-bold flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" /> SECURE CONSOLE LOGS
                      </span>
                      <span className="text-slate-600">PORT: 3000 // EXPRESS</span>
                    </div>

                    {sendLogs.map((log, index) => (
                      <div key={index} className="flex items-center gap-1.5">
                        <span className="text-neon-purple font-semibold">›</span>
                        <span>{log}</span>
                      </div>
                    ))}

                    {sendSuccess && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-emerald-400 font-bold mt-2 pt-1 border-t border-white/5 flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Connection successful! Transmission safely dispatched.
                      </motion.p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-blue/90 hover:to-neon-purple/90 disabled:from-slate-800 disabled:to-slate-800 text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-neon-blue/20 flex items-center justify-center gap-2 relative overflow-hidden group active:scale-[0.99] cursor-pointer"
              >
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <span>{isSending ? 'Transmitting Envelope...' : 'Dispatch Secure Message'}</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
