'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll } from 'motion/react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  Search,
  PenTool,
  Code2,
  Rocket,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

interface MethodPhase {
  id: string;
  phaseNum: string;
  name: string;
  subtitle: string;
  objective: string;
  keyDeliverables: { title: string; desc: string }[];
  milestoneGate: string;
  timeframeGuideline: string;
  icon: React.ComponentType<{ className?: string }>;
}

const phases: MethodPhase[] = [
  {
    id: 'discovery',
    phaseNum: '01',
    name: 'Discovery & Strategy',
    subtitle: 'Deconstruction & Architectural Scoping',
    objective:
      'We deconstruct your core business objectives, identify technical constraints, audit existing systems, and establish a clear engineering roadmap.',
    keyDeliverables: [
      {
        title: 'Technical Scope & Requirements Specification',
        desc: 'Detailed documentation of functional capabilities, domain boundaries, and user journeys.',
      },
      {
        title: 'System Architecture Blueprint',
        desc: 'Initial topology diagram defining frontend, API boundaries, and database choices.',
      },
      {
        title: 'Project Roadmap & Milestone Definition',
        desc: 'Sprint breakdown with concrete deliverables, timelines, and measurable goals.',
      },
    ],
    milestoneGate: 'Architecture Blueprint & Technical Scope Sign-off',
    timeframeGuideline: 'Milestone 01 Baseline',
    icon: Search,
  },
  {
    id: 'planning',
    phaseNum: '02',
    name: 'Planning & Design',
    subtitle: 'Ergonomic Systems & Interactive Blueprints',
    objective:
      'We design high-fidelity user flows, construct a cohesive design token system, and validate component UX before writing production code.',
    keyDeliverables: [
      {
        title: 'Design Token System & Typography Scale',
        desc: 'Standardized color palette, typographic rhythm, and responsive spacing tokens.',
      },
      {
        title: 'Interactive Component Wireframes',
        desc: 'Prototyped user interfaces verifying accessibility (WCAG AA/AAA) and device responsiveness.',
      },
      {
        title: 'API Schema & Data Contracts',
        desc: 'Type-safe interfaces and data contract definitions ensuring seamless frontend-backend sync.',
      },
    ],
    milestoneGate: 'Design System & Data Contract Approval',
    timeframeGuideline: 'Milestone 02 Baseline',
    icon: PenTool,
  },
  {
    id: 'development',
    phaseNum: '03',
    name: 'Development & Engineering',
    subtitle: 'Type-Safe Implementation & Staging Previews',
    objective:
      'We write clean, modular Next.js and TypeScript code in structured sprint cycles with continuous deployment preview environments.',
    keyDeliverables: [
      {
        title: 'Modular Component Architecture',
        desc: 'Server Components and isolated Client interactive micro-components.',
      },
      {
        title: 'Type-Safe Backend & API Integration',
        desc: 'Resilient data fetching, database mutations, and state management.',
      },
      {
        title: 'Continuous Staging Deployment',
        desc: 'Regular preview builds allowing stakeholders to test progress in real time.',
      },
    ],
    milestoneGate: 'Feature-Complete Staging Environment Validation',
    timeframeGuideline: 'Milestone 03 Baseline',
    icon: Code2,
  },
  {
    id: 'launch',
    phaseNum: '04',
    name: 'Testing, Launch & Improvement',
    subtitle: 'Production Hardening & Knowledge Handoff',
    objective:
      'We conduct rigorous cross-browser testing, verify zero layout shift, configure monitoring, and ensure a seamless production deployment.',
    keyDeliverables: [
      {
        title: 'Cross-Device & Accessibility Audit',
        desc: 'Verification across mobile, tablet, and desktop viewports with screen-reader checks.',
      },
      {
        title: 'Production Multi-Region Deployment',
        desc: 'Zero-downtime deployment, DNS configuration, and automated build pipelines.',
      },
      {
        title: 'Full Repository & Documentation Handoff',
        desc: 'Complete source code transfer, architectural runbooks, and team walkthrough.',
      },
    ],
    milestoneGate: 'Production Go-Live & Clean Repository Handoff',
    timeframeGuideline: 'Final Milestone Baseline',
    icon: Rocket,
  },
];

export const Methodology: React.FC = () => {
  const [activePhaseId, setActivePhaseId] = useState<string>('discovery');
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const currentPhase = phases.find((p) => p.id === activePhaseId) || phases[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.45'],
  });

  return (
    <section
      ref={sectionRef}
      id="methodology"
      className="relative w-full border-b border-white/10 bg-graphite-900 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <SectionHeader
          index="04"
          tag="ENGINEERING METHODOLOGY"
          title="The four-stage"
          highlightWord="execution lifecycle."
          description="Our structured engineering lifecycle ensures absolute transparency from day one. Every phase has clear milestone criteria, verifiable deliverables, and continuous collaboration."
          meta={{
            label: '// LIFECYCLE MODEL',
            value: 'MILESTONE-DRIVEN EXECUTION',
            status: 'STATUS: CONTINUOUS REFINEMENT',
          }}
        />

        {/* Scroll-Driven Horizontal Execution Rail */}
        <div className="space-y-3">
          <div className="relative h-[2px] w-full bg-white/10 overflow-hidden">
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? { scaleX: 1 } : { scaleX: scrollYProgress }}
              className="h-full w-full bg-lime-500 origin-left"
            />
          </div>

          {/* The Interactive Process Pipeline Tracker */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {phases.map((p, idx) => {
            const isActive = p.id === activePhaseId;
            const IconComponent = p.icon;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePhaseId(p.id)}
                className={`text-left p-4 sm:p-5 border transition-all duration-150 rounded-[2px] cursor-pointer flex flex-col justify-between group ${
                  isActive
                    ? 'bg-graphite-850 border-lime-500 shadow-[2px_2px_0px_0px_#C5F467]'
                    : 'bg-graphite-950/60 border-white/10 hover:border-white/20 hover:bg-graphite-850/50'
                }`}
                aria-pressed={isActive}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? 'text-lime-400' : 'text-muted-500'
                      }`}
                    >
                      PHASE {p.phaseNum}
                    </span>
                    <IconComponent
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-lime-400' : 'text-muted-500 group-hover:text-offwhite-100'
                      }`}
                    />
                  </div>
                  <div>
                    <h3
                      className={`font-display font-semibold text-base sm:text-lg transition-colors ${
                        isActive ? 'text-offwhite-100' : 'text-offwhite-200 group-hover:text-offwhite-100'
                      }`}
                    >
                      {p.name}
                    </h3>
                    <p className="font-mono text-[11px] text-muted-400 mt-0.5 line-clamp-1">
                      {p.subtitle}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-muted-500 uppercase">{p.timeframeGuideline}</span>
                  <span
                    className={`font-semibold ${
                      isActive ? 'text-lime-400' : 'text-muted-500'
                    }`}
                  >
                    STEP 0{idx + 1}/04
                  </span>
                </div>
              </button>
            );
          })}
          </div>
        </div>

        {/* Detailed Phase Telemetry & Deliverables Manifest */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPhase.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="border border-white/15 bg-graphite-950 rounded-[2px] p-6 sm:p-8 lg:p-10 space-y-8 relative overflow-hidden"
          >
            {/* Phase Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/10">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-lime-500 rounded-[1px]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-lime-400">
                    STAGE {currentPhase.phaseNum} // {currentPhase.name.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-offwhite-100">
                  {currentPhase.subtitle}
                </h3>
                <p className="font-body text-sm sm:text-base text-muted-400 max-w-3xl leading-relaxed">
                  {currentPhase.objective}
                </p>
              </div>

              {/* Milestone Criteria Tag */}
              <div className="p-3 border border-white/10 bg-graphite-900 rounded-[2px] space-y-1 self-start shrink-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 block">
                  STAGE COMPLETION CRITERIA
                </span>
                <span className="font-mono text-xs text-lime-400 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {currentPhase.milestoneGate}
                </span>
              </div>
            </div>

            {/* Key Deliverables Matrix */}
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-500 block">
                // CONCRETE DELIVERABLES MANIFEST
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentPhase.keyDeliverables.map((del, idx) => (
                  <div
                    key={idx}
                    className="p-5 border border-white/10 bg-graphite-900 rounded-[2px] space-y-2"
                  >
                    <div className="font-mono text-xs text-lime-400 font-semibold flex items-center gap-2">
                      <span className="text-muted-500">0{idx + 1}.</span>
                      <span className="text-offwhite-100">{del.title}</span>
                    </div>
                    <p className="font-body text-xs text-muted-400 leading-relaxed font-light">
                      {del.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Methodology Assurance */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] font-mono text-muted-500 gap-3">
              <div className="flex items-center gap-2 text-offwhite-200">
                <ShieldCheck className="w-4 h-4 text-lime-400" />
                <span>Zero Black-Box Outsourcing — Full Technical Transparency</span>
              </div>
              <span>CONTINUOUS SPRINT INSPECTION</span>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
