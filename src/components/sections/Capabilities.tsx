'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  Globe,
  Smartphone,
  Server,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Shield,
} from 'lucide-react';

interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  disciplineTag: string;
  businessBenefit: string;
  scopeSummary: string;
  deliverables: { name: string; spec: string }[];
  stackTags: string[];
  telemetryMetric: { label: string; value: string };
  icon: React.ComponentType<{ className?: string }>;
}

const capabilities: CapabilityPillar[] = [
  {
    id: 'web',
    index: '01',
    title: 'Distributed Web Platforms',
    disciplineTag: 'NEXT.JS // EDGE SSR // COMPOSABLE',
    businessBenefit:
      'Transform slow web applications into responsive digital flagships engineered for fast initial load times, clean search engine discovery, and multi-region reliability.',
    scopeSummary:
      'High-performance web applications, customer portals, enterprise dashboards, and headless commerce engines.',
    deliverables: [
      { name: 'Edge-Rendered SSR Architecture', spec: 'Next.js App Router / Edge Deployment' },
      { name: 'Strict Type-Safe API Integration', spec: 'GraphQL & Typed REST Gateways' },
      { name: 'Modular Atomic Design System', spec: 'Tailwind CSS / Zero-Runtime Tokens' },
      { name: 'Performance Budget Verification', spec: 'Targeting sub-100ms TTFB & 95+ LCP' },
    ],
    stackTags: ['Next.js 15 (Core)', 'TypeScript (Core)', 'Tailwind CSS (Core)', 'Vercel / Node (Infra)'],
    telemetryMetric: { label: 'BENCHMARK TARGET', value: '< 100ms TTFB' },
    icon: Globe,
  },
  {
    id: 'mobile',
    index: '02',
    title: 'Native & Multi-Platform Mobile',
    disciplineTag: 'REACT NATIVE // SWIFT // OFFLINE-FIRST',
    businessBenefit:
      'Deliver fluid mobile applications that stay reliable offline and take advantage of native device capabilities for high daily engagement.',
    scopeSummary:
      'Consumer applications, field-service mobile tools, and cross-platform enterprise tools for iOS and Android.',
    deliverables: [
      { name: 'Smooth UI Thread Synchronization', spec: 'Native Gesture Handlers & Worklets' },
      { name: 'Encrypted Offline-First Persistence', spec: 'Local SQLite & WatermelonDB' },
      { name: 'Hardware Biometric Integration', spec: 'FaceID / Fingerprint Authentication' },
      { name: 'Real-Time Notification Workflows', spec: 'Push Notification Pipelines' },
    ],
    stackTags: ['React Native (Core)', 'TypeScript (Core)', 'Swift / Kotlin (Native)', 'SQLite (Data)'],
    telemetryMetric: { label: 'FRAME RATE TARGET', value: '60–120 FPS' },
    icon: Smartphone,
  },
  {
    id: 'software',
    index: '03',
    title: 'Custom Software & APIs',
    disciplineTag: 'EVENT-DRIVEN // MICROSERVICES // ACID',
    businessBenefit:
      'Replace disconnected legacy workflows and manual friction points with structured backend engines, automated pipelines, and dependable relational datastores.',
    scopeSummary:
      'Mission-critical internal operating systems, distributed microservices, transaction engines, and bespoke business integrations.',
    deliverables: [
      { name: 'Event-Driven Message Pipelines', spec: 'Queue & Pub-Sub Orchestration' },
      { name: 'Relational & Time-Series DBs', spec: 'PostgreSQL & Analytics Clustering' },
      { name: 'Granular Role-Based Access Control', spec: 'OAuth2 / JWT Policy Matrix' },
      { name: 'Automated CI/CD Deployment', spec: 'Docker Containerization & Pipelines' },
    ],
    stackTags: ['Node.js (Core)', 'TypeScript (Core)', 'PostgreSQL (Data)', 'Docker (Infra)'],
    telemetryMetric: { label: 'DATA INTEGRITY', value: 'ACID PRINCIPLES' },
    icon: Server,
  },
  {
    id: 'innovation',
    index: '04',
    title: 'Digital Technology & Innovation',
    disciplineTag: 'VECTOR ENGINES // WEBGL // AGENTIC AI',
    businessBenefit:
      'Explore emerging digital capabilities by integrating modern AI orchestration, vector retrieval, and interactive visualizations tailored to your domain.',
    scopeSummary:
      'AI assistant workflows, vector retrieval pipelines, interactive data visualization, and WebGL graphics.',
    deliverables: [
      { name: 'Domain Vector Retrieval Pipelines', spec: 'Similarity Search & RAG Architectures' },
      { name: 'Streaming Interface Responses', spec: 'SSE & Delta Token Event Flows' },
      { name: 'Interactive Hardware Canvas', spec: 'WebGL & Canvas Data Visualizations' },
      { name: 'Targeted Workflow Automations', spec: 'Event Triggers & Webhook Connectors' },
    ],
    stackTags: ['Vector Search (Exploratory)', 'LLM APIs (Tooling)', 'WebGL (Graphics)', 'WebSockets (Realtime)'],
    telemetryMetric: { label: 'PIPELINE MODE', value: 'STREAMING' },
    icon: Sparkles,
  },
];

export const Capabilities: React.FC = () => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('web');
  const shouldReduceMotion = useReducedMotion();
  const activePillar =
    capabilities.find((c) => c.id === selectedPillarId) || capabilities[0];

  return (
    <section
      id="capabilities"
      className="relative w-full border-b border-white/10 bg-graphite-900 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <SectionHeader
          index="01"
          tag="CORE CAPABILITIES"
          title="Four pillars of"
          highlightWord="high-craft engineering."
          description="We build digital products across four interconnected disciplines, applying the same architectural rigor from initial blueprint to distributed production."
          meta={{
            label: '// DOMAIN CLASSIFICATION',
            value: '4 PRIMARY DISCIPLINES',
            status: 'SPEC: MULTI-PLATFORM STACK',
            highlightValue: true,
          }}
        />

        {/* Sticky-Split Asymmetric Architectural Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Rail: Sticky Discipline Selector */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {capabilities.map((pillar) => {
              const isSelected = pillar.id === selectedPillarId;
              const IconComponent = pillar.icon;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`relative text-left p-5 border transition-colors duration-150 rounded-[2px] cursor-pointer flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-graphite-850 border-lime-500 shadow-[2px_2px_0px_0px_#C5F467]'
                      : 'bg-graphite-950/70 border-white/10 hover:border-white/25 hover:bg-graphite-850/50'
                  }`}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-start justify-between gap-3 w-full">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isSelected ? 'text-lime-400' : 'text-muted-500'
                          }`}
                        >
                          {pillar.index} //
                        </span>
                        <span className="font-mono text-[11px] text-muted-500 tracking-wider uppercase">
                          {pillar.telemetryMetric.value}
                        </span>
                      </div>
                      <h3
                        className={`font-display font-semibold text-lg leading-tight transition-colors ${
                          isSelected
                            ? 'text-offwhite-100'
                            : 'text-offwhite-200 group-hover:text-offwhite-100'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>
                    <IconComponent
                      className={`w-5 h-5 shrink-0 transition-colors ${
                        isSelected
                          ? 'text-lime-400'
                          : 'text-muted-500 group-hover:text-offwhite-100'
                      }`}
                    />
                  </div>

                  <p className="font-body text-xs text-muted-400 leading-relaxed font-light mt-2 line-clamp-2">
                    {pillar.businessBenefit}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Detailed Architectural Deliverables Ledger */}
          <div className="lg:col-span-7 border border-white/15 bg-graphite-950 rounded-[2px] p-6 sm:p-8 space-y-8 relative overflow-hidden">
          
          {/* Active Detail Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-lime-500 rounded-[1px]" />
                <span className="font-mono text-xs uppercase tracking-wider text-lime-400">
                  DISCIPLINE {activePillar.index} // SCOPE & DELIVERABLES
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-offwhite-100">
                {activePillar.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-muted-400 max-w-3xl leading-relaxed">
                {activePillar.scopeSummary}
              </p>
            </div>

            {/* Quick Inquiry Anchor */}
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 px-4 py-2 bg-graphite-900 border border-white/20 hover:border-lime-500 text-offwhite-100 hover:text-lime-400 font-mono text-xs uppercase tracking-wider rounded-[2px] transition-colors shrink-0"
            >
              <span>Scope This Discipline</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Deliverables Ledger (4 Distinct Architectural Specs) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
            >
              {activePillar.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 border border-white/10 bg-graphite-900 rounded-[2px] space-y-2 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-2 text-lime-400 font-mono text-xs">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="font-semibold text-offwhite-100">{item.name}</span>
                  </div>
                  <div className="font-mono text-[11px] text-muted-400 pl-6">
                    <span className="text-muted-500">SPECIFICATION:</span> {item.spec}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Verified Stack Tags */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 mr-2">
                VERIFIED TECHNOLOGY STACK:
              </span>
              {activePillar.stackTags.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono text-offwhite-200 border border-white/10 bg-graphite-900 rounded-[2px]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="font-mono text-[11px] text-muted-500 uppercase flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-lime-400" />
              <span>Full Source Code Ownership</span>
            </div>
          </div>

          </div>
        </div>

      </div>
    </section>
  );
};
