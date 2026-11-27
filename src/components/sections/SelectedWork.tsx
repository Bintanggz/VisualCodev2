'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from 'motion/react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  Code2,
  Smartphone,
  Globe,
  Server,
} from 'lucide-react';

interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  typeLabel: string;
  problemSpace: string;
  architectureSolution: string;
  technologies: string[];
  metricsTarget: string;
  telemetrySpec: string[];
  layers: { id: string; plane: string; title: string; detail: string }[];
  icon: React.ComponentType<{ className?: string }>;
}

const projects: Project[] = [
  {
    id: 'aetheria',
    index: '01',
    title: 'Aetheria',
    tagline: 'Distributed Headless Commerce Engine',
    category: 'Web Development',
    typeLabel: 'Concept Architecture',
    problemSpace:
      'Monolithic e-commerce platforms often struggle with sluggish response times during high-traffic surges and complex multi-region catalog synchronization.',
    architectureSolution:
      'Engineered a composable frontend architecture using Next.js App Router and Edge ISR. Features sub-100ms cached catalog delivery, localized currency routing, and optimistic client-side cart states.',
    technologies: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Edge CDN', 'PostgreSQL'],
    metricsTarget: 'Sub-100ms Catalog TTFB Target',
    telemetrySpec: [
      '// Edge Revalidation Strategy',
      'export const revalidate = 60;',
      'export async function getCatalog(region: string) {',
      '  return edgeKV.get(`catalog:${region}`, { cache: "force-cache" });',
      '}',
    ],
    layers: [
      { id: '01', plane: 'EDGE // CLIENT', title: 'Streaming App Router Shell', detail: 'Sub-100ms localized currency & optimistic cart hydration.' },
      { id: '02', plane: 'CORE // SYNC', title: 'Regional Edge KV Cache', detail: '60s ISR revalidation across distributed POPs.' },
      { id: '03', plane: 'DATA // LEDGER', title: 'PostgreSQL Inventory Lock', detail: 'ACID-safe stock reservation preventing oversell under spikes.' },
    ],
    icon: Globe,
  },
  {
    id: 'khora',
    index: '02',
    title: 'Khora',
    tagline: 'Offline-First Field Telemetry System',
    category: 'Mobile App Development',
    typeLabel: 'Concept Architecture',
    problemSpace:
      'Field inspection workers frequently operate in remote regions with zero or intermittent cellular coverage, leading to data loss and synchronization collisions.',
    architectureSolution:
      'Architected a native mobile application using React Native with local encrypted SQLite storage. Mutations are queued in an append-only transaction ledger and reconciled via background sync upon reconnection.',
    technologies: ['React Native', 'TypeScript', 'SQLite', 'Biometric Enclave', 'Worklets'],
    metricsTarget: 'Zero-Data-Loss Offline Queue',
    telemetrySpec: [
      '// Offline-First Mutation Queue',
      'async function recordInspection(entry: InspectionData) {',
      '  await localDb.execute("INSERT INTO telemetry_queue ...", entry);',
      '  backgroundSync.scheduleNext();',
      '}',
    ],
    layers: [
      { id: '01', plane: 'NATIVE // UI', title: '60–120 FPS Gesture Worklets', detail: 'Zero-jank field capture with biometric enclave lock.' },
      { id: '02', plane: 'QUEUE // SYNC', title: 'Append-Only Mutation Ledger', detail: 'Deterministic conflict resolution on reconnect.' },
      { id: '03', plane: 'DATA // LOCAL', title: 'Encrypted SQLite Store', detail: 'Full offline persistence in zero-signal zones.' },
    ],
    icon: Smartphone,
  },
  {
    id: 'nexus',
    index: '03',
    title: 'Nexus Ledger',
    tagline: 'Event-Driven Operational Integration Bus',
    category: 'Custom Software Solutions',
    typeLabel: 'Concept Architecture',
    problemSpace:
      'Growing mid-market enterprises often battle fragmented internal databases where legacy software and modern tools fail to sync operational data cleanly.',
    architectureSolution:
      'Designed a decoupled event-driven message bus using Node.js and Redis Pub/Sub with PostgreSQL. Provides an immutable audit trail, automated event replay, and role-based access control.',
    technologies: ['Node.js LTS', 'TypeScript', 'PostgreSQL', 'Redis Pub/Sub', 'Docker'],
    metricsTarget: 'ACID Audit Trail & Event Replay',
    telemetrySpec: [
      '// Event-Sourced Broker Handler',
      'pubSub.subscribe("order.created", async (event) => {',
      '  await ledgerDb.appendEvent(event);',
      '  await notifyIntegrations(event);',
      '});',
    ],
    layers: [
      { id: '01', plane: 'GATEWAY // RBAC', title: 'Typed Policy API Boundary', detail: 'Schema-enforced ingress with granular role permissions.' },
      { id: '02', plane: 'BUS // BROKER', title: 'Redis Pub/Sub Event Stream', detail: 'Decoupled worker dispatch with automated event replay.' },
      { id: '03', plane: 'LEDGER // ACID', title: 'Immutable Audit Datastore', detail: 'PostgreSQL append-only operational source of truth.' },
    ],
    icon: Server,
  },
];

export const SelectedWork: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<string>('aetheria');
  const [activeLayerIdx, setActiveLayerIdx] = useState<number>(0);
  const scrubRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const currentProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const { scrollYProgress } = useScroll({
    target: scrubRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion) return;
    const nextIdx = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveLayerIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  return (
    <section
      id="work"
      className="relative w-full border-b border-white/10 bg-graphite-900 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <SectionHeader
          index="03"
          tag="SELECTED ARCHITECTURES"
          title="Engineered solutions &"
          highlightWord="concept prototypes."
          description="A transparent look at our architectural blueprints and technical problem-solving. Each project represents an engineering solution tailored for specific business and technical challenges."
          meta={{
            label: '// PORTFOLIO CLASSIFICATION',
            value: 'CONCEPT & PROTOTYPE SPECS',
            status: 'STATUS: ACCURATELY LABELED',
            highlightValue: true,
          }}
        />

        {/* Project Selector Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/10 pb-8">
          {projects.map((proj) => {
            const isSelected = proj.id === activeProjectId;
            const IconComp = proj.icon;

            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  setActiveProjectId(proj.id);
                  setActiveLayerIdx(0);
                }}
                className={`text-left p-5 border transition-all duration-150 rounded-[2px] cursor-pointer group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-graphite-850 border-lime-500 shadow-[2px_2px_0px_0px_#C5F467]'
                    : 'bg-graphite-950/60 border-white/10 hover:border-white/20 hover:bg-graphite-850/50'
                }`}
                aria-pressed={isSelected}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? 'text-lime-400' : 'text-muted-500'
                      }`}
                    >
                      {proj.index} //
                    </span>
                    <span className="font-mono text-[11px] text-muted-500 uppercase border border-white/10 px-2 py-0.5 rounded-[2px]">
                      {proj.typeLabel}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`font-display font-semibold text-lg sm:text-xl transition-colors ${
                        isSelected ? 'text-offwhite-100' : 'text-offwhite-200 group-hover:text-offwhite-100'
                      }`}
                    >
                      {proj.title}
                    </h3>
                    <p className="font-mono text-xs text-muted-400 mt-1">
                      {proj.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-muted-500">{proj.category}</span>
                  <IconComp
                    className={`w-4 h-4 ${
                      isSelected ? 'text-lime-400' : 'text-muted-500'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Architectural Deep-Dive (THE PEAK: Scroll-Scrubbed Sticky Stage on Desktop) */}
        <div ref={scrubRef} className="lg:min-h-[165vh] relative">
          <div className="lg:sticky lg:top-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="border border-white/15 bg-graphite-950 rounded-[2px] p-5 sm:p-6 lg:p-7 space-y-5 relative overflow-hidden"
              >
                {/* Scrubbed Scroll Progress Hairline */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ scaleX: scrollYProgress }}
                    className="hidden lg:block absolute top-0 left-0 right-0 h-[2px] bg-lime-500 origin-left"
                  />
                )}
            {/* Project Overview Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-lime-500" />
                  <span className="font-mono text-xs uppercase tracking-wider text-lime-400">
                    {currentProject.typeLabel.toUpperCase()} // {currentProject.index}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-offwhite-100">
                  {currentProject.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-muted-400">
                  {currentProject.tagline} — {currentProject.category}
                </p>
              </div>

              {/* Standard Target Tag */}
              <div className="px-3 py-1.5 border border-lime-500/30 bg-lime-900/30 text-lime-400 font-mono text-xs rounded-[2px] self-start">
                TARGET: {currentProject.metricsTarget}
              </div>
            </div>

            {/* Architecture Ledger: Challenge vs Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Problem Space */}
              <div className="p-5 border border-white/10 bg-graphite-900 rounded-[2px] space-y-3">
                <div className="flex items-center gap-2 text-muted-400 font-mono text-xs uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-500" />
                  <span>The Engineering Challenge</span>
                </div>
                <p className="font-body text-sm text-muted-400 leading-relaxed font-light">
                  {currentProject.problemSpace}
                </p>
              </div>

              {/* Architectural Solution */}
              <div className="p-5 border border-lime-500/30 bg-graphite-900 rounded-[2px] space-y-3">
                <div className="flex items-center gap-2 text-lime-400 font-mono text-xs uppercase tracking-wider">
                  <Code2 className="w-4 h-4" />
                  <span>The Architectural Solution</span>
                </div>
                <p className="font-body text-sm text-offwhite-100 leading-relaxed font-normal">
                  {currentProject.architectureSolution}
                </p>
              </div>

            </div>

            {/* Signature Move: 3-Layer Exploded Blueprint Inspector (Scrubbed by Scroll or Click) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-500">
                <span>// SYSTEM LAYER DECONSTRUCTION (SCROLL OR SELECT)</span>
                <span className="text-lime-400">
                  ACTIVE PLANE: 0{activeLayerIdx + 1} / 03
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {currentProject.layers.map((layer, idx) => {
                  const isLayerActive = idx === activeLayerIdx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerIdx(idx)}
                      aria-pressed={isLayerActive}
                      className={`text-left p-3.5 border rounded-[2px] transition-colors cursor-pointer ${
                        isLayerActive
                          ? 'bg-graphite-850 border-lime-500 shadow-[2px_2px_0px_0px_#C5F467]'
                          : 'bg-graphite-900 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                        <span className={isLayerActive ? 'text-lime-400 font-semibold' : 'text-muted-500'}>
                          LAYER {layer.id} // {layer.plane}
                        </span>
                      </div>
                      <div className="font-display font-semibold text-sm text-offwhite-100">
                        {layer.title}
                      </div>
                      <p className="font-body text-xs text-muted-400 mt-1 leading-relaxed">
                        {layer.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Code / Architecture Telemetry Snippet */}
            <div className="p-3.5 bg-graphite-900 border border-white/10 rounded-[2px] font-mono text-xs text-muted-400 space-y-1 max-h-36 overflow-auto">
              <span className="text-[11px] text-muted-500 uppercase block mb-1">
                // ARCHITECTURAL IMPLEMENTATION SPEC
              </span>
              {currentProject.telemetrySpec.map((line, idx) => (
                <div key={idx} className="flex gap-3 min-w-max">
                  <span className="text-muted-500 select-none w-4 text-right">{idx + 1}</span>
                  <span
                    className={
                      line.startsWith('//')
                        ? 'text-muted-500 italic'
                        : line.includes('export') || line.includes('async') || line.includes('function')
                        ? 'text-lime-400'
                        : 'text-offwhite-200'
                    }
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            {/* Technology Stack Footer */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 mr-2">
                  TECHNOLOGY STACK:
                </span>
                {currentProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-mono text-offwhite-200 border border-white/10 bg-graphite-850 rounded-[2px]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <span className="font-mono text-[11px] text-muted-500 uppercase">
                ZERO FABRICATED METRICS
              </span>
            </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};
