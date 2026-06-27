import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Music, Sliders, Disc, Volume2, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MusicSandbox() {
  const [prompt, setPrompt] = useState('Nebula Echoes - Slow Ambient Synthwave');
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(110);
  const [synthType, setSynthType] = useState<'sine' | 'square' | 'sawtooth' | 'triangle'>('triangle');
  const [echo, setEcho] = useState(0.4);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<any>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // Simulated AI logs for cinematic effect
  const logSteps = [
    "Initializing generative music transformer...",
    "Embedding text prompt: tokenizing input structures...",
    "Sampling latent space: temperature set to 0.85...",
    "Predicting Markovian melodic pitch transitions (Key: G Minor)...",
    "Generating chord progression: i - VI - III - VII...",
    "Synthesizing high-fidelity 44.1kHz audio buffers...",
    "Neural compilation complete! Ready to stream."
  ];

  // Draw animated canvas visualizer fallback/active
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localFrame: number;
    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      if (isPlaying && analyserRef.current) {
        // Real visualizer from web audio
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(dataArray);

        ctx.lineWidth = 3;
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, '#06b6d4'); // neon-blue
        gradient.addColorStop(0.5, '#a855f7'); // neon-purple
        gradient.addColorStop(1, '#ec4899'); // neon-pink
        ctx.strokeStyle = gradient;

        ctx.beginPath();
        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();
      } else {
        // Beautiful simulated audio waves when not active or generating
        ctx.lineWidth = 2;
        const wavesCount = 4;
        phase += isPlaying ? 0.15 : 0.02;

        for (let w = 0; w < wavesCount; w++) {
          const gradient = ctx.createLinearGradient(0, 0, width, 0);
          gradient.addColorStop(0, `rgba(6, 182, 212, ${0.15 * (w + 1)})`);
          gradient.addColorStop(0.5, `rgba(168, 85, 247, ${0.18 * (w + 1)})`);
          gradient.addColorStop(1, `rgba(236, 72, 153, ${0.15 * (w + 1)})`);
          ctx.strokeStyle = gradient;

          ctx.beginPath();
          const amplitude = isGenerating ? 20 + w * 10 : (isPlaying ? 35 - w * 6 : 8 - w * 1.5);
          const frequency = 0.005 + w * 0.003;

          for (let x = 0; x < width; x++) {
            const y = height / 2 + Math.sin(x * frequency + phase + w) * amplitude;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      localFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(localFrame);
    };
  }, [isPlaying, isGenerating]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopMelody();
    };
  }, []);

  const triggerGeneration = () => {
    if (isPlaying) stopMelody();
    setIsGenerating(true);
    setGenerationLogs([]);
    setCurrentStep(0);

    // Play visual feedback loop for logs
    let index = 0;
    const interval = setInterval(() => {
      if (index < logSteps.length) {
        setGenerationLogs(prev => [...prev, logSteps[index]]);
        setCurrentStep(index);
        index++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        startMelody();
      }
    }, 600);
  };

  const startMelody = () => {
    try {
      // Initialize Audio Context on user gesture
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Analyser setup
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      // Master output route
      analyser.connect(ctx.destination);

      setIsPlaying(true);

      // Simple cinematic chord progression / arpeggio generator
      // Pentatonic Scale in G Minor: G3, Bb3, C4, D4, F4, G4, Bb4, C5, D5, F5
      const scale = [196.00, 233.08, 261.63, 293.66, 349.23, 392.00, 466.16, 523.25, 587.33, 698.46];
      let step = 0;

      const scheduleNextNote = () => {
        if (!isPlaying && !audioCtxRef.current) return;

        const time = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const delayNode = ctx.createDelay();
        const feedbackNode = ctx.createGain();

        osc.type = synthType;

        // Choose notes matching standard progressions
        // Base arpeggio
        const noteIndex = Math.floor(Math.sin(step * 0.5) * 4 + 5) % scale.length;
        const freq = scale[noteIndex];
        
        osc.frequency.setValueAtTime(freq, time);

        // Echo/Delay Line
        delayNode.delayTime.setValueAtTime(echo * 0.6, time);
        feedbackNode.gain.setValueAtTime(0.35, time);

        // Routing
        osc.connect(gainNode);
        
        // Echo loop
        gainNode.connect(delayNode);
        delayNode.connect(feedbackNode);
        feedbackNode.connect(delayNode);
        
        // Output connection
        gainNode.connect(analyser);
        delayNode.connect(analyser);

        // ADSR Envelope
        const secondsPerBeat = 60.0 / bpm;
        const noteDuration = secondsPerBeat * 0.5; // Eighth note

        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.18, time + 0.04);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + noteDuration - 0.02);

        osc.start(time);
        osc.stop(time + noteDuration);

        step++;

        timerRef.current = setTimeout(scheduleNextNote, noteDuration * 1000);
      };

      scheduleNextNote();
    } catch (err) {
      console.error("Failed to start audio synthesizer: ", err);
    }
  };

  const stopMelody = () => {
    setIsPlaying(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().then(() => {
        audioCtxRef.current = null;
        analyserRef.current = null;
      }).catch(() => {
        audioCtxRef.current = null;
        analyserRef.current = null;
      });
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopMelody();
    } else {
      startMelody();
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 relative border border-white/10 shadow-2xl overflow-hidden" id="ai-music-sandbox">
      {/* Decorative ambient spots */}
      <div className="absolute -top-16 -right-16 w-32 h-32 bg-neon-purple/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-neon-blue/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-neon-purple/10 text-neon-purple border border-neon-purple/20 mb-2">
            <Sparkles className="w-3 h-3 animate-pulse" /> Interactive Sandbox
          </span>
          <h3 className="text-xl font-display font-semibold text-white tracking-wide">
            Procedural Neural Synthesizer
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Input custom tags to let the local neural sequencer compile custom audio streams.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-900/80 p-1 rounded-lg border border-white/5">
            {(['triangle', 'sine', 'sawtooth', 'square'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setSynthType(type)}
                className={`px-3 py-1 text-xs capitalize rounded-md transition-all ${
                  synthType === type
                    ? 'bg-neon-purple text-white font-medium shadow-md shadow-neon-purple/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input & Controllers (Left) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Enter Music Style Prompt
            </label>
            <div className="relative">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Cyberpunk Industrial Beat with heavy resonance"
                className="w-full bg-slate-950/80 text-white rounded-xl px-4 py-3 pl-11 text-sm border border-white/10 focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple transition-all"
                disabled={isGenerating}
              />
              <Music className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5 text-neon-blue" /> Tempo (BPM)
                </span>
                <span className="text-sm font-mono text-neon-blue font-bold">{bpm}</span>
              </div>
              <input
                type="range"
                min="60"
                max="180"
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-blue"
              />
            </div>

            <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Disc className="w-3.5 h-3.5 text-neon-pink" /> Spatial Delay
                </span>
                <span className="text-sm font-mono text-neon-pink font-bold">{Math.round(echo * 100)}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={echo * 100}
                onChange={(e) => setEcho(Number(e.target.value) / 100)}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-pink"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={triggerGeneration}
              disabled={isGenerating}
              className="flex-1 bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/90 hover:to-neon-blue/90 disabled:from-slate-800 disabled:to-slate-800 text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-neon-purple/20 flex items-center justify-center gap-2 relative overflow-hidden group active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              {isGenerating ? 'Synthesizing...' : 'Generate AI Melody'}
            </button>

            <button
              onClick={togglePlayback}
              disabled={isGenerating}
              className={`px-5 rounded-xl border flex items-center justify-center transition-all ${
                isPlaying
                  ? 'bg-neon-pink/10 border-neon-pink text-neon-pink shadow-lg shadow-neon-pink/10 hover:bg-neon-pink/20'
                  : 'bg-slate-900 border-white/10 text-slate-300 hover:text-white hover:border-white/20'
              }`}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
            <AlertCircle className="w-3 h-3 text-neon-blue" />
            <span>Procedural logic synthesizes pure harmonics safely inside your local sandbox.</span>
          </div>
        </div>

        {/* Visualizer & Logs (Right) */}
        <div className="lg:col-span-7 flex flex-col gap-4 bg-slate-950/80 p-5 rounded-xl border border-white/5 relative h-[250px] lg:h-auto justify-between">
          
          {/* Wave visualizer space */}
          <div className="flex-1 relative flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={500}
              height={140}
              className="w-full h-[120px] rounded-lg bg-black/40 border border-white/5"
            />
            
            {/* Status overlay */}
            <div className="absolute top-3 left-4 flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-emerald-500 animate-ping' : 'bg-slate-600'}`} />
              <span className="text-[10px] font-mono tracking-wider uppercase text-slate-400">
                {isGenerating ? 'SYNTH ENGINE ACTIVE' : isPlaying ? 'STREAMING MELODY' : 'MONITOR IDLE'}
              </span>
            </div>
          </div>

          {/* Prompt Neural Generation Logs Container */}
          <div className="h-[90px] border-t border-white/5 pt-3 font-mono text-[10px] text-slate-400 overflow-y-auto flex flex-col gap-1 select-none">
            <AnimatePresence mode="popLayout">
              {isGenerating ? (
                generationLogs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-center gap-2 ${index === currentStep ? 'text-neon-purple font-semibold' : 'text-slate-500'}`}
                  >
                    <span className="text-neon-blue">›</span>
                    <span>{log}</span>
                  </motion.div>
                ))
              ) : isPlaying ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-emerald-400 font-semibold flex flex-col gap-1"
                >
                  <p>› AudioContext running at 48000Hz (BPM: {bpm})</p>
                  <p>› Playback stream active: Synthesizing notes of {prompt.slice(0, 32)}...</p>
                </motion.div>
              ) : (
                <div className="text-slate-600 italic">
                  Enter prompt above & click "Generate" to kick off the custom algorithmic synthesizer pipeline.
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
