'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  ShieldCheck,
  Check,
  ArrowRight,
} from 'lucide-react';

interface Tenet {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  focusArea: string;
  atelierStandard: string;
  architecturalImpact: string;
}

const tenets: Tenet[] = [
  {
    id: 'collaboration',
    index: '01',
    title: 'Direct Technical Collaboration',
    category: 'WORKING MODEL',
    summary:
      'We prioritize direct communication between your product leaders and the engineers who actively architect and build your software.',
    focusArea: 'Traditional Challenge: Layered communication through intermediaries and account handlers.',
    atelierStandard:
      'Direct, continuous dialogue with the hands-on engineering team building your application.',
    architecturalImpact: 'Clear alignment between business goals and codebase implementation.',
  },
  {
    id: 'architecture',
    index: '02',
    title: 'Focused & Lean Architecture',
    category: 'CODE HYGIENE',
    summary:
      'We construct software with intentional simplicity, selecting lightweight, modern foundations over bloated, pre-packaged themes.',
    focusArea: 'Traditional Challenge: Heavy dependency trees and generic templates that accumulate technical debt.',
    atelierStandard:
      'Clean, purposeful Next.js and TypeScript architectures crafted specifically for your use case.',
    architecturalImpact: 'Streamlined maintenance, fast load times, and an auditable codebase.',
  },
  {
    id: 'design',
    index: '03',
    title: 'Design as an Engineering Discipline',
    category: 'DESIGN SYSTEM',
    summary:
      'We treat UI/UX design as an exact system of visual hierarchy, accessibility standards, and ergonomic user flows.',
    focusArea: 'Traditional Challenge: Visual designs disconnected from implementation constraints.',
    atelierStandard:
      'Tokenized design systems mapped directly to production code with strict responsive behavior.',
    architecturalImpact: 'Durable, accessible interfaces that maintain consistency across devices.',
  },
  {
    id: 'ownership',
    index: '04',
    title: 'Full Source Code Ownership',
    category: 'IP & TRANSPARENCY',
    summary:
      'You retain complete ownership of all code, assets, and configurations we develop for your business.',
    focusArea: 'Traditional Challenge: Proprietary platform lock-in and opaque development environments.',
    atelierStandard:
      'Clean Git version control, standard open-source tools, and structured project documentation.',
    architecturalImpact: 'Your internal team can inspect, run, or extend the platform at any time.',
  },
];

export const Philosophy: React.FC = () => {
  const [activeTenetId, setActiveTenetId] = useState<string>('collaboration');
  const shouldReduceMotion = useReducedMotion();
  const currentTenet = tenets.find((t) => t.id === activeTenetId) || tenets[0];

  return (
    <section
      id="philosophy"
      className="relative w-full border-b border-white/10 bg-graphite-900 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <SectionHeader
          index="02"
          tag="STUDIO PHILOSOPHY"
          title="The engineering standard for"
          highlightWord="ambitious teams."
          description="We operate as a high-precision creative technology studio. We reject the bloated agency model to build digital products that endure."
          meta={{
            label: '// OPERATIONAL ETHOS',
            value: 'CRAFT OVER COMPLACENCY',
            status: 'SPEC: ATELIER MANIFESTO V1.2',
          }}
        />

        {/* The Comparative Broadsheet Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Tenet Selection Navigation (Col 1-5) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 block mb-2">
              // FOUNDATIONAL PRINCIPLES
            </span>

            {tenets.map((tenet) => {
              const isActive = tenet.id === activeTenetId;
              return (
                <button
                  key={tenet.id}
                  type="button"
                  onClick={() => setActiveTenetId(tenet.id)}
                  aria-pressed={isActive}
                  className={`w-full text-left p-4 sm:p-5 border transition-all duration-150 rounded-[2px] cursor-pointer group flex items-start justify-between gap-4 ${
                    isActive
                      ? 'bg-graphite-850 border-lime-500/80 shadow-[2px_2px_0px_0px_#C5F467]'
                      : 'bg-graphite-950/60 border-white/10 hover:border-white/25 hover:bg-graphite-850/50'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive ? 'text-lime-400' : 'text-muted-500 group-hover:text-offwhite-200'
                        }`}
                      >
                        {tenet.index} //
                      </span>
                      <span className="font-mono text-[11px] text-muted-500 tracking-wider uppercase">
                        {tenet.category}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-semibold text-base sm:text-lg transition-colors ${
                        isActive ? 'text-offwhite-100' : 'text-muted-400 group-hover:text-offwhite-100'
                      }`}
                    >
                      {tenet.title}
                    </h3>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 mt-1 shrink-0 transition-transform ${
                      isActive
                        ? 'text-lime-400 translate-x-1'
                        : 'text-muted-500 group-hover:text-muted-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Comparative Inspection Detail (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-graphite-950 rounded-[2px] p-6 sm:p-8 space-y-8 relative overflow-hidden">
              
              {/* Active Tenet Header */}
              <div className="space-y-3 pb-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-lime-400 tracking-wider">
                    PRINCIPLE {currentTenet.index} // {currentTenet.category}
                  </span>
                  <span className="font-mono text-[11px] text-muted-500 uppercase border border-white/10 px-2 py-0.5 rounded-[2px]">
                    VERIFIED DISCIPLINE
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-offwhite-100">
                  {currentTenet.title}
                </h3>
                <p className="font-body text-muted-400 text-sm sm:text-base leading-relaxed">
                  {currentTenet.summary}
                </p>
              </div>

              {/* Side-by-Side Architectural Contrast (Hairline Wipe Reveal) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTenet.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
                  }
                  whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                  viewport={{ once: true, amount: 0.25 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {/* Traditional Context */}
                  <div className="p-5 border border-white/10 bg-graphite-900 rounded-[2px] space-y-3">
                    <div className="flex items-center gap-2 text-muted-400 font-mono text-xs uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-500" />
                      <span>Industry Challenge</span>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-muted-400 leading-relaxed">
                      {currentTenet.focusArea}
                    </p>
                  </div>

                  {/* The VisualCode Approach */}
                  <div className="p-5 border border-lime-500/30 bg-lime-900/20 rounded-[2px] space-y-3">
                    <div className="flex items-center gap-2 text-lime-400 font-mono text-xs uppercase tracking-wider">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>VisualCode Standard</span>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-offwhite-100 leading-relaxed font-normal">
                      {currentTenet.atelierStandard}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Architectural Impact Strip */}
              <div className="p-4 bg-graphite-900 border border-white/10 rounded-[2px] flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 block">
                    BUSINESS & ARCHITECTURAL IMPACT
                  </span>
                  <p className="font-mono text-xs text-offwhite-200">
                    {currentTenet.architecturalImpact}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
