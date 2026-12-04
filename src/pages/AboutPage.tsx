import { ArrowRight } from 'lucide-react';
import { BRAND, CORE_VALUES, type PageRoute } from '../data/sppyntex';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Header */}
      <Reveal className="grid gap-10 border-b border-white/[0.08] pb-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <p className="text-xs font-medium text-[#E47AA7]">About SPPyntex</p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
            An independent technology initiative turning curiosity into practical digital craft.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300">
            Established in {BRAND.established} by {BRAND.founder}, SPPyntex is an independent,
            founder-led technology initiative and digital solutions studio—not a large agency or
            corporate bureaucracy. It exists as a focused environment where web engineering,
            practical AI automation, and defensive cybersecurity education reinforce one another.
          </p>
        </div>

        <div className="flex justify-start lg:col-span-4 lg:justify-end">
          <div className="w-48 overflow-hidden rounded-[22%] border border-white/15 bg-white shadow-xl">
            <img
              src={BRAND.assets.logo}
              alt="Official SPPyntex Brand Crest"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </Reveal>

      {/* Why It Was Created & Approach */}
      <section className="border-b border-white/[0.08] py-16">
        <Reveal className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              Why SPPyntex was created
            </h2>
            <p className="mt-4 font-mono text-xs text-[#E47AA7]">{BRAND.philosophy}</p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-zinc-300 lg:col-span-7">
            <p>
              Technology education often stays confined to isolated coursework, while real digital
              needs—reliable websites for local and international clients, straightforward workflow
              automation, and everyday security awareness—demand practical hands-on creation.
            </p>
            <p className="text-zinc-400">
              SPPyntex was created to bridge that gap: building live digital tools and client
              solutions while continuously studying how software systems behave, where security
              weaknesses emerge, and how to design safer, clearer experiences from the start.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-white/[0.08] py-16">
        <StaggerGroup className="grid gap-6 md:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-xl border border-white/10 bg-[#121217] p-8">
              <p className="text-xs font-medium text-[#E47AA7]">Vision</p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-white">
                “{BRAND.vision}”
              </h2>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-xl border border-white/10 bg-[#121217] p-8">
              <p className="text-xs font-medium text-[#E47AA7]">Mission</p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-white">
                “{BRAND.mission}”
              </h2>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Core Values */}
      <section className="border-b border-white/[0.08] py-16">
        <Reveal>
          <p className="text-xs font-medium text-[#E47AA7]">Core Values</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
            Principles guiding every build and experiment.
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((value) => (
            <StaggerItem key={value.index}>
              <div className="h-full rounded-xl border border-white/10 bg-[#121217] p-6">
                <span className="font-mono text-xs tabular-nums text-[#E47AA7]">
                  {value.index}.
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {value.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Next Step */}
      <section className="pt-16">
        <Reveal className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#121217] p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              See how these principles translate into live work.
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Explore SPPyntex&apos;s service divisions or inspect our independent experiments.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#7A1440] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#931B4F] whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] whitespace-nowrap"
            >
              <span>View Projects</span>
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
