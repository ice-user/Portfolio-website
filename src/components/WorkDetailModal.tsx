import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  Github,
  ExternalLink,
} from 'lucide-react';
import { PROFILE, type WorkItem } from '@/data/profile';
import { ProjectFigure } from '@/components/ProjectFigure';
import { assetUrl } from '@/lib/utils';

interface Props {
  item: WorkItem | null;
  onClose: () => void;
}

const ACCENT_MAP = {
  teal: { text: 'var(--accent-teal)', soft: 'var(--accent-teal-soft)' },
  amber: { text: 'var(--accent-amber)', soft: 'var(--accent-amber-soft)' },
  cobalt: { text: 'var(--accent-cobalt)', soft: 'var(--accent-cobalt-soft)' },
};

export function WorkDetailModal({ item, onClose }: Props) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);

  useEffect(() => {
    setActiveMediaIdx(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  const accent = item ? ACCENT_MAP[item.accent] : ACCENT_MAP.teal;
  const mediaList = item?.media ?? [];
  const activeMedia = mediaList[activeMediaIdx];

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="work-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            key={item.id}
            initial={{ x: '100%', opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.7 }}
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            className="relative w-full max-w-2xl h-full overflow-y-auto bg-[var(--bg-solid)] border-l border-[var(--border-strong)] shadow-2xl p-6 sm:p-8 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded-md"
                    style={{ color: accent.text, backgroundColor: accent.soft }}
                  >
                    {item.code}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-faint)]">
                    {item.period}
                  </span>
                  {item.statusBadge && (
                    <span className="font-mono-tech text-xs px-2 py-0.5 rounded-md border border-[var(--border)] text-[var(--ink-muted)]">
                      {item.statusBadge}
                    </span>
                  )}
                </div>
                <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--ink)] leading-tight">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] font-medium">
                  {item.subtitle} ·{' '}
                  <span className="text-[var(--ink-faint)]">{item.organization}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close technical brief"
                className="p-2 rounded-full border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual Artifact / Multi-View Gallery */}
            {mediaList.length > 0 && activeMedia ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)]">
                    {mediaList.map((m, idx) => (
                      <button
                        key={m.src}
                        type="button"
                        onClick={() => setActiveMediaIdx(idx)}
                        className={`relative px-3 py-1 rounded-full text-xs font-mono-tech transition-colors cursor-pointer ${
                          idx === activeMediaIdx
                            ? 'text-[var(--ink)] font-medium'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {idx === activeMediaIdx && (
                          <motion.span
                            layoutId="modal-media-tab"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-[var(--bg-solid)] border border-[var(--border-strong)] shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{m.label}</span>
                      </button>
                    ))}
                  </div>
                  <a
                    href={assetUrl(activeMedia.src)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    Full size
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeMedia.src}
                      src={assetUrl(activeMedia.src)}
                      alt={activeMedia.alt}
                      decoding="async"
                      initial={{ opacity: 0.25, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.16 }}
                      className="w-full max-h-[380px] object-contain bg-black/5 dark:bg-black/35"
                    />
                  </AnimatePresence>
                  <div className="px-3.5 py-2 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {activeMedia.caption}
                  </div>
                </div>
              </div>
            ) : (
              <ProjectFigure item={item} />
            )}

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {item.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl p-3.5 bg-[var(--bg-subtle)] border border-[var(--border)]"
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                    {m.label}
                  </div>
                  <div className="font-mono-tech text-xl font-semibold text-[var(--ink)] mt-1">
                    {m.value}
                  </div>
                  {m.sub && <div className="text-xs text-[var(--ink-muted)] mt-0.5">{m.sub}</div>}
                </div>
              ))}
            </div>

            {/* Quantitative Benchmarks */}
            {item.benchmarks.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-faint)]">
                  Measured Benchmarks
                </h3>
                <div className="space-y-4 rounded-2xl p-4 bg-[var(--bg-subtle)] border border-[var(--border)]">
                  {item.benchmarks.map((b) => {
                    const barColor = b.highlight ? ACCENT_MAP[b.highlight].text : accent.text;
                    const beforePct =
                      b.beforeValue !== undefined
                        ? Math.min(100, (b.beforeValue / b.max) * 100)
                        : null;
                    const afterPct = Math.min(100, (b.afterValue / b.max) * 100);
                    return (
                      <div key={b.label} className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-[var(--ink)]">{b.label}</span>
                          {b.lowerIsBetter && (
                            <span className="font-mono-tech text-[10px] text-[var(--ink-faint)]">
                              LOWER IS BETTER
                            </span>
                          )}
                        </div>
                        {beforePct !== null && b.beforeLabel && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-mono-tech text-[var(--ink-muted)]">
                              <span>{b.beforeLabel}</span>
                              <span>
                                {b.beforeValue}
                                {b.unit}
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[var(--ink-faint)]/60"
                                style={{ width: `${beforePct}%` }}
                              />
                            </div>
                          </div>
                        )}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono-tech text-[var(--ink)] font-medium">
                            <span>{b.afterLabel}</span>
                            <span>
                              {b.afterValue}
                              {b.unit}
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-[var(--border)] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${afterPct}%` }}
                              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: barColor }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Methodology */}
            <div className="space-y-2">
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-faint)]">
                Approach & Architecture
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{item.methodology}</p>
            </div>

            {/* Detailed Results */}
            <div className="space-y-2.5">
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-faint)]">
                Key Results & Implementation Details
              </h3>
              <ul className="space-y-2.5">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: accent.text }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Takeaway Callout */}
            <div
              className="rounded-2xl p-4 border flex items-start gap-3"
              style={{ backgroundColor: accent.soft, borderColor: accent.text }}
            >
              <FlaskConical className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent.text }} />
              <div className="space-y-1">
                <div
                  className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: accent.text }}
                >
                  Core Takeaway
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink)]">{item.takeaway}</p>
              </div>
            </div>

            {/* Tags + Repo Links */}
            <div className="pt-3 mt-auto border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--ink-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.secondaryRepoUrl && (
                  <a
                    href={item.secondaryRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-xs font-mono-tech font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    {item.secondaryRepoLabel ?? 'Related Repo'}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={item.repoUrl ?? PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-xs font-mono-tech font-medium hover:opacity-90 transition-opacity"
                >
                  <Github className="w-3.5 h-3.5" />
                  {item.repoLabel ?? 'GitHub Profile'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
