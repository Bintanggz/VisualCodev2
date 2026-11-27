'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  ArrowDown,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ArchitecturePreset {
  id: string;
  tag: string;
  title: string;
  discipline: string;
  codeSnippet: string[];
  metrics: { label: string; value: string; note: string }[];
}

const architecturePresets: ArchitecturePreset[] = [
  {
    id: 'web',
    tag: 'SYS.01 // WEB_ENGINE',
    title: 'Distributed Web Platforms',
    discipline: 'Next.js App Router / Edge SSR',
    codeSnippet: [
      '// Edge SSR & Streaming Hydration Pipeline',
      'export const runtime = "edge";',
      'export async function GET(req: Request) {',
      '  const telemetry = recordRequestMetrics(req);',
      '  const stream = await renderToReadableStream(<App />);',
      '  return new Response(stream, {',
      '    headers: { "x-render-target": "sub-100ms-edge" }',
      '  });',
      '}',
    ],
    metrics: [
      { label: 'TARGET TTFB', value: '< 100ms', note: 'Edge render objective' },
      { label: 'A11Y TARGET', value: 'WCAG AAA', note: 'Design system goal' },
      { label: 'TYPE SAFETY', value: 'STRICT', note: 'Compile-time guarantee' },
    ],
  },
  {
    id: 'mobile',
    tag: 'SYS.02 // MOBILE_CORE',
    title: 'Native & Multi-Platform',
    discipline: 'React Native / Swift / Kotlin',
    codeSnippet: [
      '// High-Frame-Rate UI Thread Synchronization',
      'const panGesture = Gesture.Pan()',
      '  .onUpdate((event) => {',
      '    "worklet";',
      '    translationX.value = event.translationX;',
      '  })',
      '  .runOnJS(false);',
    ],
    metrics: [
      { label: 'FRAME TARGET', value: '120 FPS', note: 'Native thread lock' },
      { label: 'PERSISTENCE', value: 'SQLITE', note: 'Encrypted local cache' },
      { label: 'HARDWARE AUTH', value: 'ENCLAVE', note: 'Biometric security' },
    ],
  },
  {
    id: 'software',
    tag: 'SYS.03 // ENTERPRISE_SYS',
    title: 'Custom Software & APIs',
    discipline: 'Event-Driven Microservices',
    codeSnippet: [
      '// Non-Blocking Transaction Broker',
      'pub async fn process_transaction(payload: Event) -> Result<()> {',
      '  let verified = crypto::verify_envelope(&payload)?;',
      '  db::commit_ledger(verified).await?;',
      '  telemetry::emit("transaction_settled").await',
      '}',
    ],
    metrics: [
      { label: 'I/O MODEL', value: 'ASYNC', note: 'Non-blocking worker loop' },
      { label: 'TRANSACTIONS', value: 'ACID', note: 'Zero state drift' },
      { label: 'AUTH POLICY', value: 'RBAC', note: 'Granular policy matrix' },
    ],
  },
  {
    id: 'innovation',
    tag: 'SYS.04 // INNOVATION_LAB',
    title: 'Digital Tech & AI Pipelines',
    discipline: 'Vector Retrieval & Real-Time Canvas',
    codeSnippet: [
      '// Vector Retrieval & Context Injection Pipeline',
      'const embeddings = await vectorEngine.query({',
      '  vector: inputEmbedding,',
      '  similarityMetric: "cosine",',
      '  topK: 8,',
      '});',
    ],
    metrics: [
      { label: 'STREAMING', value: 'SSE', note: 'Token-by-token stream' },
      { label: 'PRECISION', value: 'FP16', note: 'Accelerated tensors' },
      { label: 'INTERFACE', value: 'CANVAS', note: 'Hardware-rendered visuals' },
    ],
  },
];

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('web');
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const activePreset =
    architecturePresets.find((p) => p.id === activeTab) || architecturePresets[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // 4 independent depth planes (composited transforms only, disabled when reduced-motion)
  const rearGridY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const inspectorY = useTransform(scrollYProgress, [0, 1], [0, -16]);
  const foreMarkerY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full border-b border-white/10 bg-graphite-900 overflow-x-clip"
    >
      {/* Plane 0 (Rear): Architectural Grid & Blueprint Wireframe */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: rearGridY }}
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-90"
      >
        <svg
          className="hidden md:block absolute right-0 top-12 w-[520px] h-[520px] text-white/[0.04]"
          viewBox="0 0 520 520"
          fill="none"
        >
          <rect x="40" y="40" width="440" height="440" stroke="currentColor" strokeWidth="1" />
          <rect x="110" y="110" width="300" height="300" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="260" x2="520" y2="260" stroke="currentColor" strokeWidth="1" />
          <line x1="260" y1="0" x2="260" y2="520" stroke="currentColor" strokeWidth="1" />
          <circle cx="260" cy="260" r="140" stroke="#C5F467" strokeOpacity="0.12" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Structural Top Coordinate Bar */}
      <div className="relative z-10 w-full border-b border-white/10 py-2.5 px-4 sm:px-6 lg:px-8 bg-graphite-900/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-muted-400">
          <div className="flex items-center gap-4">
            <span className="text-lime-500 font-semibold">[INDEX // 001]</span>
            <span className="hidden sm:inline">CREATIVE TECHNOLOGY ATELIER</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-muted-500">
              STATUS: INDEPENDENT DIGITAL ATELIER
            </span>
            <span className="text-offwhite-200">GLOBAL REMOTE // CLIENT-FOCUSED</span>
          </div>
        </div>
      </div>

      {/* Main Hero Grid: Asymmetric Broadsheet Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* Plane 1 (Mid-Back): Monumental Headline & Narrative (Col 1-7) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: headlineY }}
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            {/* Category Stamp */}
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-lime-500 rounded-[1px]" />
              <span className="font-mono text-xs uppercase tracking-widest text-lime-400">
                The Technical Atelier
              </span>
            </div>

            {/* Monumental Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.02] lg:leading-[0.96] tracking-[-0.035em] text-offwhite-100 uppercase break-words">
              We engineer <br />
              <span className="text-offwhite-200">digital power</span> <br />
              out of complex <br />
              <span className="text-lime-500 underline decoration-1 underline-offset-8">
                business ideas.
              </span>
            </h1>

            {/* Editorial Positioning Statement */}
            <p className="font-body text-base sm:text-lg text-muted-400 leading-relaxed max-w-2xl font-light">
              VisualCode is an experimental creative technology studio. We engineer
              high-performance web platforms, native mobile applications, resilient
              custom software, and digital innovation systems for forward-thinking
              enterprises and ambitious startups.
            </p>

            {/* Dual Action Hub */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                asLink
                href="#inquiry"
                icon={<ArrowUpRight className="w-4 h-4 stroke-[2]" />}
              >
                Initiate Project Intake
              </Button>
              <Button
                variant="outline"
                size="lg"
                asLink
                href="#capabilities"
                icon={<ArrowDown className="w-3.5 h-3.5 stroke-[2]" />}
              >
                Explore Disciplines
              </Button>
            </div>

            {/* Architectural Discipline Pills */}
            <div className="pt-6 border-t border-white/10">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 block mb-3">
                // CORE PRACTICES
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  '01 // Web Platforms',
                  '02 // Mobile Systems',
                  '03 // Custom Software',
                  '04 // Digital Innovation',
                ].map((pillar) => (
                  <span
                    key={pillar}
                    className="px-2.5 py-1 text-xs font-mono text-offwhite-200 border border-white/10 bg-graphite-850 rounded-[2px]"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Plane 2 (Mid-Front): Interactive Architectural Engine (Col 8-12) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: inspectorY }}
            className="lg:col-span-5 w-full relative"
          >
            {/* Plane 3 (Fore): Floating Depth Registration Marker (Desktop only) */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { y: foreMarkerY }}
              className="hidden lg:flex items-center justify-between px-2.5 py-1 mb-2 border border-lime-500/30 bg-graphite-950 font-mono text-[10px] text-lime-400 uppercase tracking-widest"
            >
              <span>PLANE_02 // LIVE_INSPECTOR</span>
              <span>DEPTH: +1.0Z</span>
            </motion.div>
            <div className="border border-white/15 bg-graphite-950 rounded-[2px] shadow-2xl relative overflow-hidden">
              
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-graphite-850">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-lime-500/80" />
                  <span className="font-mono text-[11px] text-muted-400 uppercase tracking-wider ml-2">
                    ARCH_INSPECTOR // V2.0
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-lime-400 font-mono text-[11px]">
                  <Activity className="w-3.5 h-3.5" />
                  <span>ACTIVE</span>
                </div>
              </div>

              {/* Discipline Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Architecture disciplines"
                className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/10 bg-graphite-900"
              >
                {architecturePresets.map((preset) => {
                  const isCurrent = preset.id === activeTab;
                  return (
                    <button
                      key={preset.id}
                      id={`hero-tab-${preset.id}`}
                      type="button"
                      onClick={() => setActiveTab(preset.id)}
                      className={`py-2 px-1 text-center font-mono text-[11px] uppercase tracking-wider border-r border-b sm:border-b-0 even:border-r-0 sm:even:border-r sm:last:border-r-0 border-white/10 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-graphite-850 text-lime-400 border-b-2 sm:border-b-2 border-b-lime-500 font-medium'
                          : 'text-muted-400 hover:text-offwhite-100 hover:bg-graphite-800'
                      }`}
                      aria-selected={isCurrent}
                      aria-controls={`hero-panel-${preset.id}`}
                      role="tab"
                    >
                      {preset.id}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Content Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreset.id}
                  id={`hero-panel-${activePreset.id}`}
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${activePreset.id}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  className="p-4 sm:p-5 space-y-4 sm:space-y-5"
                >
                  {/* Preset Header */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-lime-500 tracking-wider">
                        {activePreset.tag}
                      </span>
                      <span className="font-mono text-[11px] text-muted-500 uppercase">
                        SPEC PROTOCOL
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg sm:text-xl text-offwhite-100 mt-1">
                      {activePreset.title}
                    </h3>
                    <p className="font-mono text-xs text-muted-400 mt-0.5">
                      {activePreset.discipline}
                    </p>
                  </div>

                  {/* Code Snippet Box with Horizontal Scroll Guard */}
                  <div className="p-3 bg-graphite-900 border border-white/10 rounded-[2px] font-mono text-[11px] text-muted-400 leading-relaxed overflow-x-auto max-w-full">
                    {activePreset.codeSnippet.map((line, idx) => (
                      <div key={idx} className="flex gap-2 sm:gap-3 min-w-max">
                        <span className="text-muted-500 select-none w-4 text-right shrink-0">
                          {idx + 1}
                        </span>
                        <span
                          className={
                            line.startsWith('//')
                              ? 'text-muted-500 italic'
                              : line.includes('export') || line.includes('pub') || line.includes('const')
                              ? 'text-lime-400'
                              : 'text-offwhite-200'
                          }
                        >
                          {line}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Architecture Standards & Targets */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500">
                      // ENGINEERING TARGET STANDARDS
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {activePreset.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-2 border border-white/10 bg-graphite-900 rounded-[2px]"
                        >
                          <div className="font-mono text-[11px] text-muted-500 uppercase tracking-tight truncate">
                            {m.label}
                          </div>
                          <div className="font-display font-semibold text-xs sm:text-sm text-offwhite-100 mt-0.5">
                            {m.value}
                          </div>
                          <div className="font-mono text-[11px] text-muted-400 truncate mt-0.5">
                            {m.note}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Verification Note */}
                  <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-muted-500">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-lime-500" />
                      Zero-Lockin Cloud Native
                    </span>
                    <span>ENGINEERING TARGETS</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Monospace scanline accent */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-lime-500/40 to-transparent" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Hero Bottom Telemetry Strip */}
      <div className="w-full border-t border-white/10 bg-graphite-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-white/10 text-xs font-mono">
            
            <div className="pt-2 md:pt-0 md:px-3 first:pl-0">
              <span className="text-muted-500 block text-[11px] uppercase">
                PERFORMANCE TARGET
              </span>
              <span className="text-offwhite-100 font-medium">
                &lt; 100ms TTFB Benchmark
              </span>
            </div>

            <div className="pt-2 md:pt-0 md:px-3">
              <span className="text-muted-500 block text-[11px] uppercase">
                ACCESSIBILITY TARGET
              </span>
              <span className="text-offwhite-100 font-medium">
                WCAG 2.1 AAA Standard
              </span>
            </div>

            <div className="pt-2 md:pt-0 md:px-3">
              <span className="text-muted-500 block text-[11px] uppercase">
                CODE DISCIPLINE
              </span>
              <span className="text-offwhite-100 font-medium">
                100% Strict TypeScript
              </span>
            </div>

            <div className="pt-2 md:pt-0 md:px-3">
              <span className="text-muted-500 block text-[11px] uppercase">
                ENGAGEMENT MODEL
              </span>
              <span className="text-lime-400 font-medium">
                Senior Atelier Direct
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

