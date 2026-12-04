import { ExternalLink } from 'lucide-react';
import { BRAND, TARGET_CLIENTS } from '../data/sppyntex';
import { Reveal } from '../components/MotionPrimitives';
import { EnquiryBuilder } from '../components/EnquiryBuilder';

export function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <Reveal className="border-b border-white/[0.08] pb-14">
        <p className="text-xs font-medium text-[#E47AA7]">Contact &amp; Collaboration</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
          Have an Idea? Let&apos;s Build Something.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
          Whether you&apos;re looking to establish your digital presence, explore AI automation, or
          collaborate on technology-driven ideas, SPPyntex is open to meaningful conversations.
        </p>
      </Reveal>

      <div className="grid gap-12 pt-14 lg:grid-cols-12">
        {/* Left Info Column */}
        <Reveal className="space-y-8 lg:col-span-4">
          <div className="rounded-xl border border-white/10 bg-[#121217] p-6">
            <h2 className="font-display text-lg font-semibold text-white">Who We Work With</h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Serving Nepal and international collaborations across:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              {TARGET_CLIENTS.map((client) => (
                <li key={client} className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D45B8E]"
                    aria-hidden="true"
                  />
                  <span>{client}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#121217] p-6">
            <h2 className="font-display text-lg font-semibold text-white">Direct Channels</h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Connect directly with founder Safal Panta or explore our deployed platforms:
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={BRAND.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0B0B0E] px-4 py-3 text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>Founder LinkedIn</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={BRAND.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0B0B0E] px-4 py-3 text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>Founder GitHub</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={BRAND.links.sppyAi}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0B0B0E] px-4 py-3 text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>SPPY AI</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={BRAND.links.cyberSimulator}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0B0B0E] px-4 py-3 text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>Cyber Attack Simulator</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={BRAND.links.securityLab}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0B0B0E] px-4 py-3 text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>Security Laboratory</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right Form Column */}
        <Reveal className="lg:col-span-8">
          <EnquiryBuilder />
        </Reveal>
      </div>
    </div>
  );
}
