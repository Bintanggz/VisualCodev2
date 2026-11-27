import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Capabilities } from '@/components/sections/Capabilities';
import { Philosophy } from '@/components/sections/Philosophy';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Methodology } from '@/components/sections/Methodology';
import { StackIndex } from '@/components/sections/StackIndex';
import { Inquiry } from '@/components/sections/Inquiry';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-lime-500 focus:text-graphite-900 focus:font-mono focus:text-xs focus:font-semibold focus:rounded-[2px]"
      >
        Skip to main content
      </a>

      {/* Global Header */}
      <Navbar />

      {/* Main Content Flow */}
      <main id="main-content" className="flex-1">
        {/* Section 00: Hero & Telemetry Broadside */}
        <Hero />

        {/* Section 01: Core Capabilities Matrix */}
        <Capabilities />

        {/* Section 02: Studio Philosophy & Working Model */}
        <Philosophy />

        {/* Section 03: Selected Work & Concept Prototypes */}
        <SelectedWork />

        {/* Section 04: Engineering Methodology Lifecycle */}
        <Methodology />

        {/* Section 05: Technology Stack Index */}
        <StackIndex />

        {/* Section 06: Project Intake & Inquiry Terminal */}
        <Inquiry />
      </main>

      {/* Global Studio Footer & Colophon */}
      <Footer />
    </div>
  );
}
