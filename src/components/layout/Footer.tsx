import React from 'react';
import { ArrowUp, Terminal, ShieldCheck, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-graphite-950 text-offwhite-100 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Tier: Monumental Brand Title & Coordinates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-12 border-b border-white/10">
          
          {/* Brand Mark and Mission (Col 1-7) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 bg-lime-500 text-graphite-900 flex items-center justify-center font-mono font-bold text-xs rounded-[2px]">
                <Terminal className="w-3.5 h-3.5 stroke-[2]" />
              </div>
              <span className="font-display font-bold text-xl uppercase tracking-tight text-offwhite-100">
                VISUALCODE
              </span>
              <span className="font-mono text-[11px] text-muted-500 uppercase tracking-wider pl-2 border-l border-white/10">
                CREATIVE TECHNOLOGY ATELIER
              </span>
            </div>

            <p className="font-body text-sm text-muted-400 max-w-lg leading-relaxed font-light">
              A creative technology studio engineering high-performance web platforms,
              native mobile experiences, custom software solutions, and digital innovation.
            </p>
          </div>

          {/* Quick Studio Coordinates (Col 8-12) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 font-mono text-xs">
            <div className="space-y-1.5">
              <span className="text-muted-500 block text-[10px] uppercase">
                STUDIO INQUIRIES
              </span>
              <a
                href="mailto:hello@visualcode.studio"
                className="text-offwhite-100 hover:text-lime-400 transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-3 h-3 text-lime-400" />
                hello@visualcode.studio
              </a>
              <span className="text-[11px] text-muted-500 block">
                Direct engineering response
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-muted-500 block text-[10px] uppercase">
                OPERATING MODEL
              </span>
              <span className="text-offwhite-200 block">
                Distributed Remote Atelier
              </span>
              <span className="text-[11px] text-muted-500 block">
                Global timezone coverage
              </span>
            </div>
          </div>

        </div>

        {/* Middle Tier: Structured Navigation Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 font-mono text-xs">
          {[
            { index: '01', label: 'Capabilities', href: '#capabilities' },
            { index: '02', label: 'Philosophy', href: '#philosophy' },
            { index: '03', label: 'Selected Work', href: '#work' },
            { index: '04', label: 'Methodology', href: '#methodology' },
            { index: '05', label: 'Stack Index', href: '#stack' },
            { index: '06', label: 'Inquiry Terminal', href: '#inquiry' },
          ].map((item) => (
            <a
              key={item.index}
              href={item.href}
              className="group p-3 border border-white/5 bg-graphite-900/60 rounded-[2px] hover:border-lime-500/50 hover:bg-graphite-900 transition-all flex flex-col justify-between"
            >
              <span className="text-lime-500/70 group-hover:text-lime-400 text-[10px] block mb-2">
                {item.index} //
              </span>
              <span className="text-offwhite-200 group-hover:text-offwhite-100 transition-colors">
                {item.label}
              </span>
            </a>
          ))}
        </div>

        {/* Bottom Tier: Colophon, Privacy & Back to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-mono text-muted-500">
          
          {/* Colophon */}
          <div className="text-center md:text-left space-y-1">
            <div>
              Typeset in <span className="text-offwhite-200">Space Grotesk</span>,{' '}
              <span className="text-offwhite-200">Inter</span>, and{' '}
              <span className="text-offwhite-200">IBM Plex Mono</span>.
            </div>
            <div className="text-muted-500">
              © 2026 VisualCode Creative Technology Studio. All rights reserved. Zero tracking cookies.
            </div>
          </div>

          {/* Privacy & Back to top link */}
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-muted-400">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
              Privacy First Architecture
            </span>

            <a
              href="#"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 bg-graphite-900 rounded-[2px] text-offwhite-200 hover:text-lime-400 hover:border-lime-500 transition-colors"
              aria-label="Scroll to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
