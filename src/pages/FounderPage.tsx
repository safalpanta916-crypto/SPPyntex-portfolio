import { ArrowRight, ExternalLink } from 'lucide-react';
import { BRAND, FOUNDER_INTERESTS, type PageRoute } from '../data/sppyntex';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

interface FounderPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function FounderPage({ onNavigate }: FounderPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Split Identity Header */}
      <Reveal className="grid items-stretch gap-10 border-b border-white/[0.08] pb-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-[#121217]">
            <img
              src={BRAND.assets.founderPhoto}
              alt="Original photograph of Safal Panta, Founder of SPPyntex"
              className="aspect-[3/4] h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#E47AA7]">Founder &amp; Creator</p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-tight tracking-tight text-white">
              {BRAND.founder}
            </h1>
            <p className="mt-2 text-base text-zinc-400">
              Founder — {BRAND.name} · Technology Enthusiast &amp; Cybersecurity Student
            </p>

            <blockquote className="mt-8 rounded-xl border border-white/10 bg-[#121217] p-7 text-lg leading-relaxed text-zinc-200">
              “{BRAND.founderMessage}”
            </blockquote>

            <p className="mt-6 text-base leading-relaxed text-zinc-300">
              SPPyntex represents a continuous effort to transform technical curiosity into
              practical projects, structured learning experiences, and dependable digital solutions
              for individuals and businesses—while continuing formal technology education.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
            <a
              href={BRAND.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7A1440] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#931B4F] whitespace-nowrap"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={BRAND.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.07] whitespace-nowrap"
            >
              <span>Explore GitHub</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Areas of Focus */}
      <section className="border-b border-white/[0.08] py-16">
        <Reveal>
          <p className="text-xs font-medium text-[#E47AA7]">Core Interests &amp; Disciplines</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
            Building across systems, interfaces, and defensive security.
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDER_INTERESTS.map((interest, idx) => (
            <StaggerItem key={interest}>
              <div className="rounded-xl border border-white/10 bg-[#121217] p-6">
                <span className="font-mono text-xs tabular-nums text-[#E47AA7]">
                  0{idx + 1}.
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {interest}
                </h3>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Direct Outreach CTA */}
      <section className="pt-16">
        <Reveal className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#121217] p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Interested in collaborating or commissioning a digital build?
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Use our project brief builder or reach out directly via LinkedIn.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0B0E] transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0"
          >
            <span>Go to Contact</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </Reveal>
      </section>
    </div>
  );
}
