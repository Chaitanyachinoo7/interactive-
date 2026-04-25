/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Layers, 
  Code, 
  Search, 
  Settings, 
  Database,
  GitBranch,
  Bot,
  Brain,
  History,
  Info,
  Maximize2
} from 'lucide-react';

interface Concept {
  id: string;
  year: number;
  title: string;
  shortDesc: string;
  insight: string;
  equation?: string;
  icon: any;
  color: string;
  category: 'foundation' | 'architecture' | 'optimization' | 'system';
}

const CONCEPTS: Concept[] = [
  {
    id: 'tokens',
    year: 2013,
    title: 'NLP Basics: Tokens & Vectors',
    shortDesc: 'Turning text into numeric geometry.',
    insight: 'Tokenization defines the model\'s discrete interface; embeddings define the continuous geometry where meaning is manipulated.',
    equation: 'e_i = E[TokenID_i]',
    icon: Database,
    color: '#34d399',
    category: 'foundation'
  },
  {
    id: 'neural-nets',
    year: 2015,
    title: 'Normalization & Stability',
    shortDesc: 'Getting stable gradients at scale.',
    insight: 'The "deep learning trick" isn\'t just backprop; it\'s careful initialization, residuals, and normalization layers that allow depth.',
    equation: 'y = σ(Wx + b)',
    icon: Layers,
    color: '#3b82f6',
    category: 'architecture'
  },
  {
    id: 'attention',
    year: 2016,
    title: 'Attention Mechanism',
    shortDesc: 'Differentiable memory access.',
    insight: 'Attention resolves fixed-size bottlenecks by allowing models to dynamically route information based on content-based matching.',
    equation: 'Att(Q,K,V) = soft(QK^T / √d)V',
    icon: Zap,
    color: '#f59e0b',
    category: 'architecture'
  },
  {
    id: 'transformer',
    year: 2017,
    title: 'The Transformer',
    shortDesc: 'Foundation of modern LLMs.',
    insight: 'Transformers replaced recurrence with parallelizable self-attention, enabling scaling laws and efficient hardware mapping.',
    equation: 'MultiHead(Q,K,V) = Concat(h_1...h_n)W^O',
    icon: Cpu,
    color: '#ef4444',
    category: 'architecture'
  },
  {
    id: 'kv-cache',
    year: 2021,
    title: 'KV Caching',
    shortDesc: 'Optimizing autoregressive decoding.',
    insight: 'Storing previous keys/values changes the per-token cost profile, making throughput a memory-bandwidth optimization problem.',
    equation: 'K_t = [K_{t-1}, k_t]',
    icon: GitBranch,
    color: '#8b5cf6',
    category: 'optimization'
  },
  {
    id: 'lora',
    year: 2021,
    title: 'LoRA (PEFT)',
    shortDesc: 'Low-rank adaptation mechanics.',
    insight: 'Injecting low-rank updates (ΔW = BA) into frozen models allows for rapid behavioral adaptation at minimal compute cost.',
    equation: 'W = W_0 + B A',
    icon: Settings,
    color: '#ec4899',
    category: 'optimization'
  },
  {
    id: 'rag',
    year: 2023,
    title: 'RAG & Grounding',
    shortDesc: 'Retrieval as a system pattern.',
    insight: 'Reducing hallucination by coupling generation with external truth. Security (prompt injection) becomes a first-class engineering concern.',
    equation: 'P(y|x) = Σ P(z|x) P(y|z,x)',
    icon: Search,
    color: '#06b6d4',
    category: 'system'
  },
  {
    id: 'agents',
    year: 2025,
    title: 'Agentic Loops',
    shortDesc: 'Reasoning as action loops.',
    insight: 'Agents aren\'t just prompts; they are control systems where planners alternate between thinking, acting, and observing.',
    equation: 'A_t = π(S_t, Tools)',
    icon: Bot,
    color: '#a855f7',
    category: 'system'
  }
];

interface ConceptCardProps {
  concept: Concept;
  index: number;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}

export default function App() {
  const [activeConcept, setActiveConcept] = useState<string | null>(null);
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);

  const selectedConcept = CONCEPTS.find(c => c.id === selectedConceptId);

  return (
    <div className="min-h-screen bg-[#050506] p-4 md:p-8 relative overflow-hidden flex flex-col gap-8">
      {/* Decorative Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header - Mission Control Style */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-end justify-between border-b border-white/10 pb-6 relative z-10"
      >
        <div>
          <p className="text-brand-primary font-mono text-[10px] tracking-[0.2em] uppercase mb-1">
            Intelligence Matrix v4.26 // Analysis Mode
          </p>
          <h1 className="text-4xl font-light tracking-tight text-white">
            AI Evolution <span className="text-white/20">// Handbook</span>
          </h1>
        </div>
        <div className="hidden md:flex gap-8 mt-4 md:mt-0 items-center">
          <div className="text-right">
            <p className="bento-label">Current Era</p>
            <p className="text-sm text-brand-primary font-mono">Agentic Orchestration</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-right">
            <p className="bento-label">System State</p>
            <p className="text-sm text-white font-mono flex items-center gap-2 justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
              STABLE_OS_26
            </p>
          </div>
        </div>
      </motion.header>

      {/* Main Bento Grid Interface */}
      <main className="max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10">
        {CONCEPTS.map((concept, index) => {
          const spans = [
            'md:col-span-8 md:row-span-2', // Tokens
            'md:col-span-4 md:row-span-1', // Neural
            'md:col-span-4 md:row-span-1', // Attention
            'md:col-span-4 md:row-span-2', // Transformer
            'md:col-span-4 md:row-span-1', // KV
            'md:col-span-4 md:row-span-1', // LoRA
            'md:col-span-6 md:row-span-1', // RAG
            'md:col-span-6 md:row-span-1', // Agents
          ];
          
          return (
            <div key={concept.id} className={spans[index] || 'md:col-span-4'} onClick={() => setSelectedConceptId(concept.id)}>
              <ConceptCard 
                concept={concept}
                index={index}
                isActive={activeConcept === concept.id}
                onHover={() => setActiveConcept(concept.id)}
                onLeave={() => setActiveConcept(null)}
              />
            </div>
          );
        })}
      </main>

      {/* Simulation Overlay */}
      <AnimatePresence>
        {selectedConcept && (
          <SimulationOverlay 
            concept={selectedConcept} 
            onClose={() => setSelectedConceptId(null)} 
          />
        )}
      </AnimatePresence>

      {/* Footer - Telemetry Style */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="max-w-7xl mx-auto w-full mt-auto flex items-center justify-between text-[10px] font-mono text-white/20 tracking-[0.3em] uppercase relative z-10"
      >
        <div className="flex gap-8">
          <span className="hover:text-white/40 transition-colors cursor-default">ENCRYPTION: NEURAL-AES</span>
          <span className="hover:text-white/40 transition-colors cursor-default">STREAM: LIVE_TELEMETRY_SYNC</span>
        </div>
        <div className="flex gap-3 items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/50" />
          <span>QUANTUM_LAYER_ACTIVE</span>
        </div>
      </motion.footer>
    </div>
  );
}

function SimulationOverlay({ concept, onClose }: { concept: Concept; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const maxSteps = 4;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#050506]/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
    >
      <div className="max-w-6xl w-full h-full flex flex-col gap-6">
        {/* Overlay Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <Info className="w-5 h-5 opacity-40 hover:opacity-100 rotate-180" />
            </button>
            <div>
              <p className="bento-label">Current Module</p>
              <h2 className="text-2xl font-light">{concept.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <p className="bento-label">Evolution Data</p>
              <p className="text-brand-primary font-mono text-sm leading-none mt-1">
                PRIMITIVE_KEY::{concept.id.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Animation Stage */}
        <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-3xl relative overflow-hidden flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent pointer-events-none" />
          
          {/* Core Simulation Content */}
          <SimulationStage conceptId={concept.id} step={step} />

          {/* Hover Insight Tooltip */}
          <div className="absolute bottom-8 left-8 right-8 p-6 glass-card opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
             <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-brand-primary/10">
                  <Zap size={20} className="text-brand-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-brand-primary uppercase tracking-[0.2em] mb-2">Technical Insight</h4>
                  <p className="text-slate-300 italic text-sm leading-relaxed max-w-2xl">
                    "{concept.insight}"
                  </p>
                </div>
             </div>
          </div>
        </div>

        {/* Simulation Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <p className="bento-label mb-1">Primitive Op</p>
              <code className="equation-font text-lg leading-none">{concept.equation}</code>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
            <button 
              onClick={() => setStep(s => Math.max(0, s - 1))}
              className="p-3 rounded-xl hover:bg-white/10 transition-colors text-white/40 hover:text-white"
            >
              <History size={18} />
            </button>
            <button 
              onClick={() => setIsPaused(!isPaused)}
              className="p-4 rounded-xl bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 transition-all scale-110 shadow-glimmer"
            >
              {isPaused ? <Zap size={20} fill="currentColor" /> : <Info size={20} className="animate-pulse" />}
            </button>
            <button 
              onClick={() => setStep(s => (s + 1) % maxSteps)}
              className="p-3 rounded-xl hover:bg-white/10 transition-colors text-white/40 hover:text-white"
            >
              <Code size={18} />
            </button>
          </div>

          <div className="flex flex-col items-end w-32">
            <p className="bento-label mb-2">Step Tracking</p>
            <div className="flex gap-1 w-full h-1 bg-white/5 rounded-full overflow-hidden">
               {Array.from({ length: maxSteps }).map((_, i) => (
                 <div 
                   key={i} 
                   className={`h-full flex-1 transition-all duration-500 ${i <= step ? 'bg-brand-primary' : 'bg-transparent'}`}
                 />
               ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SimulationStage({ conceptId, step }: { conceptId: string; step: number }) {
  // Placeholder logic for visual logic based on concept
  return (
    <div className="relative w-full h-full flex items-center justify-center font-mono text-[10px]">
      <AnimatePresence mode="wait">
        <motion.div 
          key={`${conceptId}-${step}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="relative flex flex-col items-center gap-12"
        >
          {conceptId === 'attention' && (
            <div className="flex flex-col items-center gap-12">
               <div className="flex gap-4">
                  <div className={`p-8 border rounded-2xl transition-all duration-500 ${step >= 1 ? 'border-brand-primary text-brand-primary' : 'border-white/10 text-white/20'}`}>QUERY (Q)</div>
                  <div className={`p-8 border rounded-2xl transition-all duration-500 ${step >= 2 ? 'border-brand-secondary text-brand-secondary' : 'border-white/10 text-white/20'}`}>KEY (K)</div>
               </div>
               <div className={`w-32 h-[1px] bg-white/10 relative ${step >= 3 ? 'bg-brand-primary shadow-glimmer' : ''}`}>
                  {step >= 3 && <motion.div layoutId="dot" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-brand-primary shadow-[0_0_20px_#00f2ff]" />}
               </div>
               <div className={`p-8 border rounded-2xl transition-all duration-500 ${step >= 4 ? 'border-white text-white' : 'border-white/10 text-white/20'}`}>AGGREGATE VALUE (V)</div>
            </div>
          )}
          
          {conceptId !== 'attention' && (
             <div className="flex flex-col items-center">
                <Brain size={64} className="text-white/10 mb-8" />
                <div className="p-12 border border-white/5 rounded-full relative group">
                   <div className="absolute inset-0 rounded-full border border-brand-primary/20 animate-spin-slow" />
                   <div className="text-xl font-light text-white/20 flex flex-col items-center gap-2">
                      <span>PROCESS_STEP_{step}</span>
                      <span className="text-[10px] text-brand-primary animate-pulse tracking-[0.5em]">EXECUTING...</span>
                   </div>
                </div>
             </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ConceptCard({ concept, index, isActive, onHover, onLeave }: ConceptCardProps) {
  const Icon = concept.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`glass-card h-full p-6 cursor-pointer relative group flex flex-col justify-between ${
        isActive ? 'ring-1 ring-brand-primary/30' : ''
      }`}
    >
      <div className="absolute top-0 right-0 p-4">
        <div className={`w-1.5 h-1.5 rounded-full transition-shadow duration-500 ${
          isActive ? 'bg-brand-primary shadow-[0_0_12px_#00f2ff]' : 'bg-white/10'
        }`} />
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <span className="bento-label">Era_{concept.year}</span>
          <div className="p-1.5 rounded bg-white/5 opacity-40 group-hover:opacity-100 transition-opacity" 
               style={{ color: concept.color }}>
            <Icon size={14} />
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-lg font-medium tracking-tight mb-1 group-hover:text-brand-primary transition-colors">
            {concept.title}
          </h3>
          <p className="text-[11px] text-white/30 uppercase font-mono tracking-wider">
            {concept.shortDesc}
          </p>
        </div>
        
        {/* Insight Reveal */}
        <div className="mt-4 flex-1">
          <p className={`text-sm leading-relaxed transition-all duration-500 ${
            isActive ? 'text-slate-200' : 'text-slate-500 line-clamp-3'
          }`}>
            {concept.insight}
          </p>
        </div>

        {/* Action Indicator */}
        <AnimatePresence>
          {isActive ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 pt-6 border-t border-white/5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-1 rounded-full bg-brand-primary" />
                <span className="text-[9px] font-mono text-brand-primary uppercase tracking-[0.2em]">Matrix Primitive</span>
              </div>
              <div className="bg-black/60 p-3 rounded-xl border border-white/5 relative group/code overflow-hidden">
                <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover/code:opacity-100 transition-opacity" />
                <code className="equation-font relative z-10 block text-center">
                  {concept.equation}
                </code>
              </div>
            </motion.div>
          ) : (
            <div className="mt-6 flex justify-end opacity-0 group-hover:opacity-40 transition-opacity">
              <Maximize2 size={12} className="text-white" />
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

