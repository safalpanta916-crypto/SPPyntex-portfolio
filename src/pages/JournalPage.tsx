import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Info, X } from 'lucide-react';
import {
  JOURNAL_TOPICS,
  SAMPLE_JOURNAL_ARTICLES,
  type JournalArticle,
} from '../data/sppyntex';
import { EASE_OUT_EXPO, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export function JournalPage() {
  const [activeTopic, setActiveTopic] = useState<string>('All Topics');
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredArticles =
    activeTopic === 'All Topics'
      ? SAMPLE_JOURNAL_ARTICLES
      : SAMPLE_JOURNAL_ARTICLES.filter((a) => a.topic === activeTopic);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Header */}
      <Reveal className="border-b border-white/[0.08] pb-14">
        <p className="text-xs font-medium text-[#E47AA7]">Insights &amp; Journal</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
          Notes on cybersecurity awareness, AI workflows, and web engineering.
        </h1>

        <div className="mt-6 flex max-w-3xl items-start gap-3 rounded-xl border border-white/10 bg-[#121217] p-4 text-xs leading-relaxed text-zinc-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E47AA7]" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-white">Editorial Notice:</strong> The articles
            below are labeled <strong className="text-zinc-100">Sample Concept Drafts</strong>{' '}
            prepared to preview the SPPyntex Journal format. They are not presented as previously
            published external articles.
          </p>
        </div>

        {/* Topic Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter editorial topics"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {JOURNAL_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              role="tab"
              aria-selected={activeTopic === topic}
              onClick={() => setActiveTopic(topic)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTopic === topic
                  ? 'border-[#931B4F] bg-[#7A1440] text-white'
                  : 'border-white/10 bg-[#121217] text-zinc-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Editorial Cards */}
      <section className="pt-14">
        <StaggerGroup className="grid gap-6 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <StaggerItem key={article.id}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#121217] p-7 transition-colors duration-200 hover:border-white/20">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="text-[#E47AA7]">{article.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-white">
                    {article.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#E47AA7]"
                  >
                    <span>Read Sample Draft</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="journal-modal-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#121217] p-7 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="text-[#E47AA7]">{selectedArticle.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedArticle.label}</span>
                  </div>
                  <h2
                    id="journal-modal-title"
                    className="mt-2 font-display text-2xl font-semibold leading-snug text-white"
                  >
                    {selectedArticle.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article reader"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300">
                {selectedArticle.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'rounded-lg border border-white/10 bg-[#0B0B0E] p-3 text-xs text-zinc-400'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
