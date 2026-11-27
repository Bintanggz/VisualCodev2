'use client';

import React, { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import {
  ArrowUpRight,
  Terminal,
  CheckCircle2,
  AlertCircle,
  Copy,
  Mail,
  ShieldCheck,
} from 'lucide-react';

export const Inquiry: React.FC = () => {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    discipline: 'Web Development',
    timeline: 'Standard (1-3 Months)',
    projectScope: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [validatedPayload, setValidatedPayload] = useState<string | null>(null);
  const [copiedSpec, setCopiedSpec] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.clientName.trim()) {
      errs.clientName = 'Please provide your name or organization.';
    }

    if (!formData.clientEmail.trim()) {
      errs.clientEmail = 'Please provide a valid contact email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.clientEmail.trim())) {
      errs.clientEmail = 'Please enter a valid email address format.';
    }

    if (!formData.projectScope.trim()) {
      errs.projectScope = 'Please provide a brief summary of your project scope or technical goals.';
    } else if (formData.projectScope.trim().length < 15) {
      errs.projectScope = 'Please include a bit more detail (minimum 15 characters).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const payload = `VISUALCODE PROJECT INTAKE SPECIFICATION\n` +
        `----------------------------------------\n` +
        `CLIENT NAME: ${formData.clientName}\n` +
        `EMAIL: ${formData.clientEmail}\n` +
        `DISCIPLINE: ${formData.discipline}\n` +
        `TIMELINE: ${formData.timeline}\n` +
        `SCOPE OBJECTIVES:\n${formData.projectScope}\n` +
        `----------------------------------------\n` +
        `TIMESTAMP: ${new Date().toISOString()}`;

      setValidatedPayload(payload);
    }
  };

  const copyPayload = async () => {
    if (!validatedPayload) return;
    try {
      await navigator.clipboard.writeText(validatedPayload);
      setCopiedSpec(true);
      setTimeout(() => setCopiedSpec(false), 2500);
    } catch {
      setCopiedSpec(false);
    }
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${formData.discipline} — ${formData.clientName}`
    );
    const body = encodeURIComponent(validatedPayload || '');
    return `mailto:hello@visualcode.studio?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="inquiry"
      className="relative w-full border-b border-white/10 bg-graphite-900 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <SectionHeader
          index="06"
          tag="PROJECT INITIATION"
          title="Let us engineer your"
          highlightWord="digital product."
          description="Whether you are planning a distributed web platform, native mobile system, or bespoke enterprise engine, we invite you to share your technical objectives with our studio."
          meta={{
            label: '// DIRECT INTAKE',
            value: 'INPUT VALIDATION ACTIVE',
            status: 'STATUS: DIRECT TRANSMISSION READY',
            highlightValue: true,
          }}
        />

        {/* The Intake Terminal & Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Communication Coordinates (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 border border-white/10 bg-graphite-950 rounded-[2px] space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-wider text-lime-400 block">
                  // ATELIER COMMUNICATION CHANNELS
                </span>
                <h3 className="font-display font-bold text-2xl text-offwhite-100">
                  Direct Studio Access
                </h3>
                <p className="font-body text-sm text-muted-400 leading-relaxed font-light">
                  We believe in zero-friction collaboration. Prospective clients communicate
                  directly with our core technical team from the very first interaction.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4 font-mono text-xs">
                <div>
                  <span className="text-muted-500 block text-[10px] uppercase">
                    PRIMARY INTAKE EMAIL
                  </span>
                  <a
                    href="mailto:hello@visualcode.studio"
                    className="text-offwhite-100 hover:text-lime-400 transition-colors font-medium flex items-center gap-1.5 mt-0.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-lime-400" />
                    hello@visualcode.studio
                  </a>
                </div>

                <div>
                  <span className="text-muted-500 block text-[11px] uppercase">
                    OPERATING MODEL
                  </span>
                  <span className="text-offwhite-200 block mt-0.5">
                    Distributed Digital Atelier // Remote
                  </span>
                </div>

                <div>
                  <span className="text-muted-500 block text-[10px] uppercase">
                    AVAILABILITY
                  </span>
                  <span className="text-lime-400 block mt-0.5">
                    Select Engagements Currently Under Review
                  </span>
                </div>
              </div>

              <div className="p-3 bg-graphite-900 border border-white/10 rounded-[2px] flex items-center gap-2.5 text-[11px] font-mono text-muted-400">
                <ShieldCheck className="w-4 h-4 text-lime-400 shrink-0" />
                <span>Zero spam, zero data reselling, 100% privacy</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Intake Form Terminal (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-graphite-950 rounded-[2px] p-6 sm:p-8 space-y-6">
              
              {/* Form Title Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 font-mono text-xs">
                <div className="flex items-center gap-2 text-offwhite-100">
                  <Terminal className="w-4 h-4 text-lime-400" />
                  <span className="uppercase tracking-wider">PROJECT_INTAKE_SPECIFICATION</span>
                </div>
                <span className="text-[11px] text-muted-500 uppercase">CLIENT-SIDE VALIDATED</span>
              </div>

              {/* Success / Pre-filled Mailer State */}
              {validatedPayload ? (
                <div
                  aria-live="polite"
                  className="p-6 border border-lime-500/40 bg-lime-900/30 rounded-[2px] space-y-5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-lime-400 font-mono text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>INTAKE SPECIFICATION COMPILED & VALIDATED</span>
                    </div>
                    <p className="font-mono text-xs text-muted-400 leading-relaxed">
                      Your project specification has been validated. Because this interface operates
                      without unnecessary backend tracking databases, you can transmit this exact scope
                      directly to our engineering team below:
                    </p>
                  </div>

                  {/* Code formatted payload readout */}
                  <div className="p-4 bg-graphite-900 border border-white/10 rounded-[2px] font-mono text-[11px] text-offwhite-200 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                    {validatedPayload}
                  </div>

                  {/* Transmission Triggers */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={getMailtoUrl()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-lime-500 text-graphite-900 font-display font-semibold text-xs uppercase tracking-wider rounded-[2px] hover:bg-lime-400 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Transmit Via Email Client</span>
                    </a>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copyPayload}
                      icon={copiedSpec ? <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" /> : <Copy className="w-3.5 h-3.5" />}
                    >
                      {copiedSpec ? 'SPECIFICATION COPIED' : 'COPY SPECIFICATION'}
                    </Button>

                    <button
                      type="button"
                      onClick={() => setValidatedPayload(null)}
                      className="text-muted-500 hover:text-offwhite-100 font-mono text-xs underline ml-auto cursor-pointer"
                    >
                      Edit Specification
                    </button>
                  </div>
                </div>
              ) : (
                /* The Interactive Form */
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  
                  {/* Name & Email Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="clientName"
                        className="font-mono text-[11px] uppercase tracking-wider text-muted-400 block"
                      >
                        Your Name / Organization <span className="text-lime-500">*</span>
                      </label>
                      <input
                        id="clientName"
                        type="text"
                        value={formData.clientName}
                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                        placeholder="e.g. Alex Mercer, Acme Labs"
                        aria-invalid={Boolean(errors.clientName)}
                        aria-describedby={errors.clientName ? 'clientName-error' : undefined}
                        className={`w-full px-3.5 py-2.5 bg-graphite-900 border rounded-[2px] text-offwhite-100 font-body text-sm placeholder:text-muted-500 focus:outline-none focus:ring-1 focus:ring-lime-500 ${
                          errors.clientName ? 'border-danger/80' : 'border-white/15'
                        }`}
                      />
                      {errors.clientName && (
                        <span
                          id="clientName-error"
                          className="font-mono text-[11px] text-danger flex items-center gap-1 mt-1"
                        >
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.clientName}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="clientEmail"
                        className="font-mono text-[11px] uppercase tracking-wider text-muted-400 block"
                      >
                        Work Email Address <span className="text-lime-500">*</span>
                      </label>
                      <input
                        id="clientEmail"
                        type="email"
                        value={formData.clientEmail}
                        onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                        placeholder="alex@acmelabs.com"
                        aria-invalid={Boolean(errors.clientEmail)}
                        aria-describedby={errors.clientEmail ? 'clientEmail-error' : undefined}
                        className={`w-full px-3.5 py-2.5 bg-graphite-900 border rounded-[2px] text-offwhite-100 font-body text-sm placeholder:text-muted-500 focus:outline-none focus:ring-1 focus:ring-lime-500 ${
                          errors.clientEmail ? 'border-danger/80' : 'border-white/15'
                        }`}
                      />
                      {errors.clientEmail && (
                        <span
                          id="clientEmail-error"
                          className="font-mono text-[11px] text-danger flex items-center gap-1 mt-1"
                        >
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.clientEmail}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Discipline Selector */}
                  <fieldset className="space-y-2">
                    <legend className="font-mono text-[11px] uppercase tracking-wider text-muted-400 block">
                      Primary Discipline of Interest
                    </legend>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        'Web Development',
                        'Mobile App',
                        'Custom Software',
                        'Digital Innovation',
                      ].map((disc) => {
                        const isChosen = formData.discipline === disc;
                        return (
                          <button
                            key={disc}
                            type="button"
                            onClick={() => setFormData({ ...formData, discipline: disc })}
                            aria-pressed={isChosen}
                            className={`px-3 py-2 text-xs font-mono rounded-[2px] border transition-colors text-left cursor-pointer ${
                              isChosen
                                ? 'bg-graphite-850 border-lime-500 text-lime-400 font-medium'
                                : 'bg-graphite-900 border-white/10 text-muted-400 hover:text-offwhite-100 hover:border-white/20'
                            }`}
                          >
                            {disc}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Timeline Selection */}
                  <fieldset className="space-y-2">
                    <legend className="font-mono text-[11px] uppercase tracking-wider text-muted-400 block">
                      Estimated Project Timeline
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        'Rapid Sprint (4-6 Weeks)',
                        'Standard (1-3 Months)',
                        'Long-Term Partnership',
                      ].map((time) => {
                        const isChosen = formData.timeline === time;
                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeline: time })}
                            aria-pressed={isChosen}
                            className={`px-3 py-2 text-xs font-mono rounded-[2px] border transition-colors text-left cursor-pointer ${
                              isChosen
                                ? 'bg-graphite-850 border-lime-500 text-lime-400 font-medium'
                                : 'bg-graphite-900 border-white/10 text-muted-400 hover:text-offwhite-100 hover:border-white/20'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Project Scope Description */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="projectScope"
                      className="font-mono text-[11px] uppercase tracking-wider text-muted-400 block"
                    >
                      Project Scope & Technical Objectives <span className="text-lime-500">*</span>
                    </label>
                    <textarea
                      id="projectScope"
                      rows={4}
                      value={formData.projectScope}
                      onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                      placeholder="Describe your product requirements, existing challenges, target timeline, or technical preferences..."
                      aria-invalid={Boolean(errors.projectScope)}
                      aria-describedby={errors.projectScope ? 'projectScope-error' : undefined}
                      className={`w-full px-3.5 py-2.5 bg-graphite-900 border rounded-[2px] text-offwhite-100 font-body text-sm placeholder:text-muted-500 focus:outline-none focus:ring-1 focus:ring-lime-500 resize-none ${
                        errors.projectScope ? 'border-danger/80' : 'border-white/15'
                      }`}
                    />
                    {errors.projectScope && (
                      <span
                        id="projectScope-error"
                        className="font-mono text-[11px] text-danger flex items-center gap-1 mt-1"
                      >
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.projectScope}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex items-center justify-between gap-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      icon={<ArrowUpRight className="w-4 h-4 stroke-[2]" />}
                    >
                      Compile & Verify Intake
                    </Button>

                    <span className="font-mono text-[11px] text-muted-500 uppercase">
                      CLIENT-SIDE VALIDATION ONLY
                    </span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
