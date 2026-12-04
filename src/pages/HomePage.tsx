import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  BRAND,
  PROJECTS,
  SERVICE_DIVISIONS,
  type PageRoute,
} from '../data/sppyntex';
import { EASE_OUT_EXPO, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { ProjectVisual } from '../components/ProjectVisual';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        {/* Subtle ambient architectural motion */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.22, 0.34, 0.22], scale: [1, 1.04, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#6E0E39]/25 blur-[130px]"
        />

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Brand & Positioning */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="text-xs font-medium tracking-wide text-zinc-400"
                >
                  Independent Technology Initiative · Founded by {BRAND.founder} · Est.{' '}
                  {BRAND.established}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className="mt-5"
                >
                  <p className="font-display text-sm font-semibold tracking-wide text-[#E47AA7]">
                    {BRAND.name} — {BRAND.tagline}
                  </p>
                  <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.07] tracking-tight text-white">
                    {BRAND.headline}
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
                  className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300"
                >
                  {BRAND.intro}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7A1440] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#931B4F] active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/projects')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>Discover Our Projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              </div>
            </div>

            {/* Right Column: Official SPPyntex Crest Plate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-white/10 bg-[#121217] p-8 text-center">
                <div className="w-full text-left">
                  <p className="text-xs font-medium text-zinc-400">Official Brand Crest</p>
                </div>

                <div className="my-6 flex items-center justify-center">
                  <div className="w-56 sm:w-64 overflow-hidden rounded-[22%] border border-white/15 bg-white shadow-2xl">
                    <img
                      src={BRAND.assets.logo}
                      alt="Official SPPyntex Logo"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>

                <div className="w-full border-t border-white/[0.08] pt-5 text-left">
                  <p className="font-mono text-xs text-zinc-300">{BRAND.philosophy}</p>
                  <p className="mt-1 text-xs text-zinc-500">{BRAND.supportingStatement}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3-Column Discipline Strip Below Split */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT_EXPO }}
            className="mt-14 grid gap-4 border-t border-white/[0.08] pt-8 md:grid-cols-3"
          >
            {SERVICE_DIVISIONS.map((division) => (
              <button
                key={division.id}
                type="button"
                onClick={() => onNavigate('/services')}
                className="group flex flex-col items-start rounded-xl border border-white/[0.08] bg-[#111116] p-5 text-left transition-colors duration-200 hover:border-white/20 hover:bg-[#15151C]"
              >
                <span className="font-mono text-xs tabular-nums text-[#E47AA7]">
                  {division.index}.
                </span>
                <span className="mt-2 font-display text-base font-semibold text-white">
                  {division.name}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {division.subtitle}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Brief Brand Introduction */}
      <section className="border-b border-white/[0.08] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#E47AA7]">About the Initiative</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Built on practical curiosity and honest engineering.
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <p className="text-base leading-relaxed text-zinc-300">
                {BRAND.positioning} Established in {BRAND.established} by {BRAND.founder},
                SPPyntex operates as an independent technology initiative and digital solutions
                studio serving clients in Nepal and international markets.
              </p>
              <p className="text-base leading-relaxed text-zinc-400">
                Rather than making inflated agency claims, SPPyntex focuses on tangible craft:
                dependable websites, bounded AI automation tailored to real workflows, and
                defensive cybersecurity education built through hands-on experimentation.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#E47AA7]"
                >
                  <span>Read our vision, mission, and core values</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Service Categories */}
      <section className="border-b border-white/[0.08] bg-[#0D0D11] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#E47AA7]">Service Divisions</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                Focused capabilities across web, AI, and security awareness.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Explore full service scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-12">
            {SERVICE_DIVISIONS.map((division, idx) => (
              <StaggerItem
                key={division.id}
                className={idx === 0 ? 'lg:col-span-6' : 'lg:col-span-3'}
              >
                <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#121217] p-7 transition-colors duration-200 hover:border-white/20">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="font-mono tabular-nums text-[#E47AA7]">
                        {division.index}.
                      </span>
                      <span>{division.subtitle}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">
                      {division.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {division.summary}
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-xs text-zinc-300">
                      {division.offerings.slice(0, 5).map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#D45B8E]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#E47AA7]"
                  >
                    <span>View division details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-b border-white/[0.08] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#E47AA7]">Digital Ecosystem</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                Independent projects and security experiments.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <span>View all projects &amp; planned work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-8 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <StaggerItem key={project.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121217] transition-colors duration-200 hover:border-white/20">
                  <div className="overflow-hidden border-b border-white/[0.08] bg-[#0E0E13]">
                    <ProjectVisual
                      src={project.image}
                      alt={project.imageAlt}
                      title={project.title}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="font-mono tabular-nums text-[#E47AA7]">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.classification}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">{project.category}</p>
                      <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/[0.08] pt-4">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#E47AA7]"
                      >
                        <span>Visit Live Project</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="border-b border-white/[0.08] bg-[#0D0D11] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-[#121217]">
                <img
                  src={BRAND.assets.founderPhoto}
                  alt="Safal Panta, Founder of SPPyntex"
                  className="aspect-[3/4] h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121217] p-8 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#E47AA7]">Founder</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                  {BRAND.founder}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Founder — {BRAND.name} · Technology Enthusiast &amp; Cybersecurity Student
                </p>

                <blockquote className="mt-8 text-lg leading-relaxed text-zinc-200 sm:text-xl">
                  “{BRAND.founderMessage}”
                </blockquote>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/founder')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0B0E] transition-colors hover:bg-zinc-200 whitespace-nowrap"
                >
                  <span>Meet the Founder</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <a
                  href={BRAND.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.05] whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.05] whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final Contact CTA */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="rounded-2xl border border-white/10 bg-[#121217] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#E47AA7]">Collaboration &amp; Client Work</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                Have an Idea? Let&apos;s Build Something.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                Whether you&apos;re looking to establish your digital presence, explore AI
                automation, or collaborate on technology-driven ideas, SPPyntex is open to
                meaningful conversations.
              </p>
            </div>

            <div className="mt-8 shrink-0 lg:mt-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#7A1440] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#931B4F] active:scale-[0.98] whitespace-nowrap"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
