'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';

const navItems = [
  { index: '01', label: 'Capabilities', href: '#capabilities' },
  { index: '02', label: 'Philosophy', href: '#philosophy' },
  { index: '03', label: 'Work', href: '#work' },
  { index: '04', label: 'Methodology', href: '#methodology' },
  { index: '05', label: 'Stack', href: '#stack' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-graphite-900/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Mark & Studio Coordinate */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lime-500 rounded-sm"
              aria-label="VisualCode Home"
            >
              <div className="w-7 h-7 bg-lime-500 text-graphite-900 flex items-center justify-center font-mono font-bold text-xs rounded-[2px] group-hover:bg-lime-400 transition-colors">
                <Terminal className="w-4 h-4 stroke-[2]" />
              </div>
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-offwhite-100 uppercase">
                VISUALCODE
              </span>
            </a>
            <span className="hidden xl:inline-block font-mono text-[11px] uppercase tracking-wider text-muted-400 border-l border-white/10 pl-3 whitespace-nowrap">
              [STUDIO // 2026]
            </span>
          </div>

          {/* Center Telemetry: Atelier Status (Desktop) */}
          <div className="hidden xl:flex items-center">
            <StatusBadge
              label="INTAKE // OPEN"
              variant="live"
              pulse={false}
              className="whitespace-nowrap"
            />
          </div>

          {/* Right Action Wing & Nav Links */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <nav className="flex items-center gap-4 lg:gap-5" aria-label="Main Navigation">
              {navItems.map((item) => (
                <a
                  key={item.index}
                  href={item.href}
                  className="group text-xs font-mono text-muted-400 hover:text-offwhite-100 transition-colors py-1 flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:text-lime-500"
                >
                  <span className="text-lime-500/70 group-hover:text-lime-400 text-[10px]">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="h-5 w-[1px] bg-white/10" />

            <Button
              variant="primary"
              size="sm"
              asLink
              href="#inquiry"
              className="whitespace-nowrap"
              icon={<ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />}
            >
              Initiate Project
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href="#inquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center bg-lime-500 text-graphite-900 font-display font-semibold border border-lime-500 hover:bg-lime-400 text-xs py-1.5 px-3 rounded-[2px] transition-colors"
            >
              Inquire
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-offwhite-100 hover:text-lime-500 border border-white/15 rounded-[2px] bg-graphite-850 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lime-500"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-graphite-950 px-4 pt-4 pb-6 space-y-4">
          <div className="pb-2">
            <StatusBadge
              label="SYSTEM: ACTIVE / INTAKE OPEN"
              variant="live"
              pulse={true}
              className="w-full justify-center"
            />
          </div>
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.index}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 border border-white/10 rounded-[2px] bg-graphite-900 font-mono text-xs text-offwhite-100 hover:border-lime-500 hover:text-lime-500 transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-lime-500">{item.index} //</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
