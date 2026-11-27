'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SectionHeader } from '@/components/ui/SectionHeader';

interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'infra' | 'exploratory';
  role: string;
  status: 'Active Core' | 'Architectural Platform' | 'Specialized & Evaluated';
  engineeringRationale: string;
}

const techStack: TechItem[] = [
  // Frontend
  {
    name: 'Next.js 15',
    category: 'frontend',
    role: 'React Framework & Edge SSR',
    status: 'Active Core',
    engineeringRationale: 'Server Components, streaming SSR, and edge route handlers for sub-second page loads.',
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    role: 'Type-Safe Programming Language',
    status: 'Active Core',
    engineeringRationale: 'Strict compile-time verification preventing runtime null pointer and schema mismatch errors.',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    role: 'Utility-First Styling Engine',
    status: 'Active Core',
    engineeringRationale: 'Zero-runtime CSS overhead with standardized, tokenized design systems.',
  },
  {
    name: 'Motion for React',
    category: 'frontend',
    role: 'Hardware-Accelerated Animation',
    status: 'Active Core',
    engineeringRationale: 'Spring-physics transitions with native reduced-motion accessibility support.',
  },

  // Backend & Data
  {
    name: 'Node.js LTS',
    category: 'backend',
    role: 'Server Runtime Environment',
    status: 'Active Core',
    engineeringRationale: 'High-throughput asynchronous I/O loop for APIs and service orchestration.',
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    role: 'Relational Database Management',
    status: 'Active Core',
    engineeringRationale: 'ACID-compliant relational persistence with rich indexing and robust JSON support.',
  },
  {
    name: 'Redis',
    category: 'backend',
    role: 'In-Memory Cache & Message Broker',
    status: 'Architectural Platform',
    engineeringRationale: 'Low-latency session storage, transient caching, and pub-sub message dispatch.',
  },
  {
    name: 'GraphQL & REST',
    category: 'backend',
    role: 'API Architecture & Contracts',
    status: 'Active Core',
    engineeringRationale: 'Strict schema definitions decoupling client presentation from database queries.',
  },

  // Mobile
  {
    name: 'React Native',
    category: 'mobile',
    role: 'Cross-Platform Mobile Framework',
    status: 'Active Core',
    engineeringRationale: 'Shared TypeScript codebase while rendering genuine 60–120 FPS native platform views.',
  },
  {
    name: 'SQLite (Mobile)',
    category: 'mobile',
    role: 'Embedded Local Database',
    status: 'Active Core',
    engineeringRationale: 'Encrypted local persistence ensuring offline reliability on iOS and Android.',
  },
  {
    name: 'Swift / Kotlin',
    category: 'mobile',
    role: 'Native Platform Extensions',
    status: 'Architectural Platform',
    engineeringRationale: 'Bridging specialized hardware features, biometric security, and custom native worklets.',
  },

  // Infrastructure
  {
    name: 'Git & GitHub Actions',
    category: 'infra',
    role: 'Version Control & CI/CD Pipelines',
    status: 'Active Core',
    engineeringRationale: 'Automated testing, linting, preview builds, and secure branch protection.',
  },
  {
    name: 'Docker',
    category: 'infra',
    role: 'Application Containerization',
    status: 'Architectural Platform',
    engineeringRationale: 'Reproducible development environments and portable microservice deployments.',
  },
  {
    name: 'Vercel / Edge Network',
    category: 'infra',
    role: 'Distributed Edge Hosting',
    status: 'Active Core',
    engineeringRationale: 'Global CDN distribution, automatic SSL, and instant preview rollouts.',
  },

  // Exploratory
  {
    name: 'Vector Embeddings / RAG',
    category: 'exploratory',
    role: 'Similarity Retrieval Engines',
    status: 'Specialized & Evaluated',
    engineeringRationale: 'Exploratory implementations for domain-specific AI knowledge lookup.',
  },
  {
    name: 'WebGL & Canvas Shaders',
    category: 'exploratory',
    role: 'Hardware-Accelerated Visuals',
    status: 'Specialized & Evaluated',
    engineeringRationale: 'Specialized use cases for interactive 3D product visualizations and data canvases.',
  },
];

const categoryTabs = [
  { id: 'all', label: 'All Technologies' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'infra', label: 'Infrastructure' },
  { id: 'exploratory', label: 'Specialized / Labs' },
];

export const StackIndex: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredStack =
    activeCategory === 'all'
      ? techStack
      : techStack.filter((item) => item.category === activeCategory);

  return (
    <section
      id="stack"
      className="relative w-full border-b border-white/10 bg-graphite-900 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <SectionHeader
          index="05"
          tag="TECHNOLOGY INDEX"
          title="The architectural"
          highlightWord="stack & tooling."
          description="A clear breakdown of the technologies we build with every day, the architectural platforms we deploy, and the specialized tools we evaluate for specific project needs."
          meta={{
            label: '// STACK AUDIT',
            value: `${filteredStack.length} TECHNOLOGIES INDEXED`,
            status: 'STATUS: ACCURATELY CATEGORIZED',
            highlightValue: true,
          }}
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {categoryTabs.map((tab) => {
            const isCurrent = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                aria-pressed={isCurrent}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border rounded-[2px] transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-lime-500 text-graphite-900 border-lime-500 font-semibold'
                    : 'bg-graphite-950/60 border-white/10 text-muted-400 hover:text-offwhite-100 hover:border-white/25'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Monospaced Technology Spec Sheet Ledger */}
        <div className="border border-white/15 bg-graphite-950 rounded-[2px] divide-y divide-white/10 overflow-hidden">
          
          {/* Table Header Bar (Desktop) */}
          <div className="hidden md:grid grid-cols-12 px-6 py-3 bg-graphite-850 font-mono text-[11px] uppercase tracking-wider text-muted-500">
            <div className="col-span-3">Technology & Role</div>
            <div className="col-span-3">Status Classification</div>
            <div className="col-span-6">Engineering Rationale & Benefit</div>
          </div>

          {/* Technology Rows */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="divide-y divide-white/10"
            >
              {filteredStack.map((tech, idx) => (
                <div
                  key={tech.name}
                  className="grid grid-cols-1 md:grid-cols-12 px-5 sm:px-6 py-4 sm:py-4.5 gap-2 md:gap-4 items-center hover:bg-graphite-850/50 transition-colors"
                >
                  {/* Name & Role */}
                  <div className="md:col-span-3 space-y-0.5">
                    <div className="font-display font-semibold text-base text-offwhite-100 flex items-center gap-2">
                      <span>{tech.name}</span>
                    </div>
                    <div className="font-mono text-xs text-muted-400">
                      {tech.role}
                    </div>
                  </div>

                  {/* Status Tag */}
                  <div className="md:col-span-3">
                    <span
                      className={`inline-block font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border rounded-[2px] ${
                        tech.status === 'Active Core'
                          ? 'border-lime-500/40 text-lime-400 bg-lime-900/30'
                          : tech.status === 'Architectural Platform'
                          ? 'border-white/20 text-offwhite-200 bg-graphite-900'
                          : 'border-yellow-500/40 text-yellow-400 bg-yellow-950/10'
                      }`}
                    >
                      {tech.status}
                    </span>
                  </div>

                  {/* Engineering Rationale */}
                  <div className="md:col-span-6 font-mono text-xs text-muted-400 leading-relaxed">
                    {tech.engineeringRationale}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Legend Explaining Status Badges */}
        <div className="p-4 bg-graphite-950 border border-white/10 rounded-[2px] flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-muted-500">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-offwhite-200 uppercase font-medium">INDEX LEGEND:</span>
            <span className="flex items-center gap-1.5 text-lime-400">
              <span className="w-2 h-2 rounded-full bg-lime-500" />
              Active Core: In daily production use
            </span>
            <span className="flex items-center gap-1.5 text-offwhite-200">
              <span className="w-2 h-2 rounded-full bg-muted-400" />
              Architectural Platform: Infrastructure & persistence
            </span>
            <span className="flex items-center gap-1.5 text-yellow-400">
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              Specialized: Evaluated for tailored use cases
            </span>
          </div>

          <span className="uppercase">NO EXAGGERATED CLAIMS</span>
        </div>

      </div>
    </section>
  );
};
