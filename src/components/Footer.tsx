import { ExternalLink } from 'lucide-react';
import { BRAND, type PageRoute } from '../data/sppyntex';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const navLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: '/' },
    { label: 'About', route: '/about' },
    { label: 'Services', route: '/services' },
    { label: 'Projects', route: '/projects' },
    { label: 'Founder', route: '/founder' },
    { label: 'Journal', route: '/journal' },
    { label: 'Contact', route: '/contact' },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#08080B]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Crest & Positioning */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-16 w-14 shrink-0 overflow-hidden rounded-[22%] border border-white/15 bg-white">
                <img
                  src={BRAND.assets.logo}
                  alt="Official SPPyntex Brand Crest"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">{BRAND.name}</p>
                <p className="text-xs text-zinc-400">
                  Independent Technology Initiative · Est. {BRAND.established}
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              {BRAND.positioning}
            </p>
            <p className="font-mono text-xs tracking-wide text-zinc-300">
              {BRAND.philosophy}
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Links & Ecosystem */}
          <div className="lg:col-span-4">
            <h2 className="mb-4 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              Official Links &amp; Projects
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BRAND.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                >
                  <span>Founder LinkedIn (Safal Panta)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                >
                  <span>Founder GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.links.sppyAi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                >
                  <span>SPPY AI Platform</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.links.cyberSimulator}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                >
                  <span>SPPyntex Cyber Attack Simulator</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.links.securityLab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                >
                  <span>SPPyntex Security Laboratory</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal, Ownership & Credits */}
        <div className="mt-14 border-t border-white/[0.08] pt-8 text-xs leading-relaxed text-zinc-500">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-zinc-300">
              © 2026 SPPyntex. All rights reserved. Founded and developed by Safal Panta.
            </p>
            <p className="text-zinc-400">{BRAND.supportingStatement}</p>
          </div>
          <p className="mt-4 max-w-4xl text-zinc-500">
            Original SPPyntex brand identity, original website copy, and original project materials
            are the property of SPPyntex and Safal Panta. Third-party open-source frameworks,
            libraries, icons, and web fonts remain the property of their respective authors under
            their applicable licenses. Ownership and usage rights for commissioned client work are
            defined per individual project agreement.
          </p>
        </div>
      </div>
    </footer>
  );
}
