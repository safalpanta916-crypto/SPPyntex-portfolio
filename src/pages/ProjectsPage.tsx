import { ExternalLink } from 'lucide-react';
import { PLANNED_PROJECTS, PROJECTS } from '../data/sppyntex';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { ProjectVisual } from '../components/ProjectVisual';

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Header */}
      <Reveal className="border-b border-white/[0.08] pb-14">
        <p className="text-xs font-medium text-[#E47AA7]">Projects &amp; Digital Ecosystem</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
          Independent projects and educational security environments.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
          Every project below is an independent initiative or controlled learning experiment built
          under SPPyntex. All external links open live deployed environments directly.
        </p>
      </Reveal>

      {/* Live Independent Projects */}
      <section className="space-y-10 border-b border-white/[0.08] py-16">
        {PROJECTS.map((project) => (
          <Reveal
            key={project.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#121217] transition-colors duration-200 hover:border-white/20"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="overflow-hidden border-b border-white/[0.08] bg-[#0E0E13] lg:col-span-5 lg:border-r lg:border-b-0">
                <ProjectVisual
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                />
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono tabular-nums text-[#E47AA7]">
                      Project {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.classification}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-zinc-300">
                    {project.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-sm text-zinc-400">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D45B8E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-xs text-zinc-500">{project.url}</span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#7A1440] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#931B4F] whitespace-nowrap"
                  >
                    <span>Open Live Project</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Planned Future Work */}
      <section className="pt-16">
        <Reveal>
          <p className="text-xs font-medium text-[#E47AA7]">Roadmap · Planned Work</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
            Upcoming initiatives in exploration.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            The items below represent planned work currently under development and are not yet
            released.
          </p>
        </Reveal>

        <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2">
          {PLANNED_PROJECTS.map((item) => (
            <StaggerItem key={item.index}>
              <div className="h-full rounded-xl border border-white/10 bg-[#121217] p-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono tabular-nums text-[#E47AA7]">{item.index}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.status}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">{item.scope}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}
