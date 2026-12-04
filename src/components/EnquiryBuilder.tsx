import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, ExternalLink, Info } from 'lucide-react';
import { BRAND } from '../data/sppyntex';

interface EnquiryBuilderProps {
  defaultService?: string;
}

const SERVICE_OPTIONS = [
  'SPPyntex Digital Studio (Website / Web App)',
  'SPPyntex AI Solutions (Assistant / Workflow Automation)',
  'SPPyntex Cyber Education (Awareness / Workshop / Demo)',
  'General Collaboration / Custom Technology Idea',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss after scope review (Quote-based)',
  'Indicative Starter Scope (Under $500 / NPR equivalent)',
  'Indicative Standard Scope ($500 – $1,500 / NPR equivalent)',
  'Indicative Extended Scope ($1,500+ / NPR equivalent)',
];

export function EnquiryBuilder({ defaultService }: EnquiryBuilderProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [service, setService] = useState(defaultService || SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address so we can note your preferred reply contact.');
      return;
    }

    if (trimmedDesc.length < 15) {
      setErrorMsg('Please provide a short project description (at least 15 characters).');
      return;
    }

    if (!consent) {
      setErrorMsg('Please acknowledge the privacy & handling notice before preparing your brief.');
      return;
    }

    const briefLines = [
      'SPPYNTEX — PROJECT ENQUIRY BRIEF',
      '==================================================',
      `Name: ${trimmedName}`,
      `Reply Email: ${trimmedEmail}`,
      `Business / Organization: ${organization.trim() || 'Not specified'}`,
      `Interested Service: ${service}`,
      `Approximate Budget (Indicative): ${budget}`,
      '',
      'Project Description:',
      trimmedDesc,
      '',
      '==================================================',
      'Prepared via SPPyntex Official Website (Client-Side Brief Builder)',
    ].join('\n');

    setPreparedBrief(briefLines);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg('Clipboard access was unavailable. Please select and copy the brief text manually.');
    }
  };

  const handleDownload = () => {
    if (!preparedBrief) return;
    const blob = new Blob([preparedBrief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sppyntex-project-brief-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'enquiry'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#121217] p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#181820] p-4 text-xs leading-relaxed text-zinc-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E47AA7]" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-white">Direct Enquiry Process:</strong> This static
          website does not run an automated mail server. Completing this form validates your
          requirements and formats a structured brief that you can copy or download and send
          directly to founder Safal Panta via LinkedIn or GitHub.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-name" className="mb-2 block text-xs font-medium text-zinc-300">
              Full Name <span className="text-[#E47AA7]">*</span>
            </label>
            <input
              id="enquiry-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D45B8E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="enquiry-email" className="mb-2 block text-xs font-medium text-zinc-300">
              Email Address <span className="text-[#E47AA7]">*</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D45B8E] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-org" className="mb-2 block text-xs font-medium text-zinc-300">
              Business or Organization <span className="text-zinc-500">(Optional)</span>
            </label>
            <input
              id="enquiry-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Company, school, or independent"
              className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D45B8E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="enquiry-service" className="mb-2 block text-xs font-medium text-zinc-300">
              Interested Service <span className="text-[#E47AA7]">*</span>
            </label>
            <select
              id="enquiry-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-2.5 text-sm text-white focus:border-[#D45B8E] focus:outline-none"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-budget" className="mb-2 block text-xs font-medium text-zinc-300">
            Approximate Budget <span className="text-zinc-500">(Optional · Indicative &amp; quote-based)</span>
          </label>
          <select
            id="enquiry-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-2.5 text-sm text-white focus:border-[#D45B8E] focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-desc" className="mb-2 block text-xs font-medium text-zinc-300">
            Project Description <span className="text-[#E47AA7]">*</span>
          </label>
          <textarea
            id="enquiry-desc"
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your goals, target audience, timeline, or educational workshop focus..."
            className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#D45B8E] focus:outline-none"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-zinc-400">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#0B0B0E] accent-[#931B4F]"
          />
          <span>
            <strong className="font-medium text-zinc-200">Privacy &amp; Consent Notice:</strong>{' '}
            Your inputs are processed locally in your browser solely to assemble this brief. Nothing
            is stored on a remote database or transmitted until you choose to send it directly to
            Safal Panta.
          </span>
        </label>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/30 bg-rose-950/30 px-4 py-3 text-xs font-medium text-rose-200"
          >
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7A1440] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#931B4F] active:scale-[0.98] whitespace-nowrap"
          >
            Prepare Project Brief
          </button>
          <span className="text-xs text-zinc-500">
            No automated submission — generates ready-to-send brief locally
          </span>
        </div>
      </form>

      {preparedBrief && (
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Structured Project Brief Ready
              </h3>
              <p className="text-xs text-zinc-400">
                Copy or download your brief below, then send it directly via LinkedIn.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied Brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download .txt</span>
              </button>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-white/10 bg-[#0B0B0E] p-4 font-mono text-xs leading-relaxed text-zinc-300">
            {preparedBrief}
          </pre>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={BRAND.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0B0B0E] transition-colors hover:bg-zinc-200 whitespace-nowrap"
            >
              <span>Message Safal Panta on LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BRAND.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.05] whitespace-nowrap"
            >
              <span>View Founder GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
