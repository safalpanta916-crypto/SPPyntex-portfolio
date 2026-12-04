import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import {
  DEVELOPMENT_PROCESS,
  SERVICE_DIVISIONS,
  type ServiceDivision,
} from '../data/sppyntex';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { EnquiryBuilder } from '../components/EnquiryBuilder';

export function ServicesPage() {
  const [selectedId, setSelectedId] = useState<ServiceDivision['id'] | 'all'>('all');

  const visibleDivisions =
    selectedId === 'all'
      ? SERVICE_DIVISIONS
      : SERVICE_DIVISIONS.filter((d) => d.id === selectedId);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Header */}
      <Reveal className="border-b border-white/[0.08] pb-14">
        <p className="text-xs font-medium text-[#E47AA7]">Services &amp; Solutions</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
          Practical digital engineering, workflow automation, and defensive education.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
          SPPyntex works directly with clients in Nepal and internationally. Every project is
          scoped around real requirements and honest delivery—with clear, quote-based discussions
          rather than rigid prefabricated packages.
        </p>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter service divisions"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#121217] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              selectedId === 'all'
                ? 'bg-[#7A1440] text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            All Divisions
          </button>
          {SERVICE_DIVISIONS.map((div) => (
            <button
              key={div.id}
              type="button"
              role="tab"
              aria-selected={selectedId === div.id}
              onClick={() => setSelectedId(div.id)}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                selectedId === div.id
                  ? 'bg-[#7A1440] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {div.name}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Three Service Divisions */}
      <section className="space-y-8 border-b border-white/[0.08] py-16">
        {visibleDivisions.map((division) => (
          <Reveal
            key={division.id}
            className="rounded-2xl border border-white/10 bg-[#121217] p-8 sm:p-10"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono tabular-nums text-[#E47AA7]">
                    {division.index}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{division.subtitle}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {division.name}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {division.summary}
                </p>

                <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-white/[0.08] bg-[#0B0B0E] p-4 text-xs leading-relaxed text-zinc-400">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E47AA7]"
                    aria-hidden="true"
                  />
                  <span>{division.guardrailNote}</span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Scope &amp; Capabilities
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {division.offerings.map((offering) => (
                    <div
                      key={offering}
                      className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#0E0E13] px-4 py-3 text-sm text-zinc-200"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D45B8E]"
                        aria-hidden="true"
                      />
                      <span>{offering}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Website Development Process */}
      <section className="border-b border-white/[0.08] py-16">
        <Reveal>
          <p className="text-xs font-medium text-[#E47AA7]">Workflow &amp; Delivery</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
            Five-step website development process.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Projects are discussed and scoped according to each client&apos;s objectives, timeline,
            and technical requirements.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {DEVELOPMENT_PROCESS.map((item) => (
            <StaggerItem key={item.step}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#121217] p-6">
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#E47AA7]">
                    {item.step}.
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Service Enquiry */}
      <section className="pt-16">
        <Reveal className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#E47AA7]">Service Enquiry</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              Prepare a project scope brief.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Share what you are building, which division fits your needs, and any indicative budget
              considerations. Pricing is quote-based and agreed directly after reviewing scope.
            </p>
          </div>

          <div className="lg:col-span-8">
            <EnquiryBuilder />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
