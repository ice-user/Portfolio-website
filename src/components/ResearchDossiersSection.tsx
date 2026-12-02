import { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FolderOpen, Github } from 'lucide-react';
import GlassFolder, { type FolderFile } from '@/components/ui/glass-folder-cards';
import { ProjectFigure } from '@/components/ProjectFigure';
import { AmbientAurora, SpotlightBentoCard } from '@/components/ui/motion-primitives';
import { PROFILE, WORK_ITEMS, type Lens, type WorkItem } from '@/data/profile';
import { assetUrl } from '@/lib/utils';

interface Props {
  dark: boolean;
  lens: Lens;
  onSelectLens: (lens: Lens) => void;
  onSelectWork: (item: WorkItem) => void;
  onCopyEmail: () => void;
}

const byId = (id: string) => WORK_ITEMS.find((w) => w.id === id);

const ACCENT_MAP = {
  teal: { text: 'var(--accent-teal)', soft: 'var(--accent-teal-soft)' },
  amber: { text: 'var(--accent-amber)', soft: 'var(--accent-amber-soft)' },
  cobalt: { text: 'var(--accent-cobalt)', soft: 'var(--accent-cobalt-soft)' },
};

const RESEARCH_FILES: (FolderFile & { workId?: string })[] = [
  { name: 'G-JEPA Subgraphs', meta: '0.975 RMSE', art: 'glacier', workId: 'g-jepa' },
  { name: 'Mech-GRASP SAEs', meta: '0.99999 AUROC', art: 'verdant', workId: 'mech-grasp' },
  {
    name: 'INSAT WV Winds',
    meta: '5.2 m/s · ERA5',
    image: assetUrl('/images/projects/imd-wv-refined-thumb.webp'),
    workId: 'imd-windflow',
  },
  {
    name: 'INSAT TIR1 Cyclone',
    meta: '4.9 m/s · 27 Oct',
    image: assetUrl('/images/projects/imd-tir1-refined-thumb.webp'),
    workId: 'imd-windflow',
  },
];

const SYSTEMS_FILES: (FolderFile & { workId?: string })[] = [
  { name: 'Margin Book RAG', meta: '770K passages', art: 'dusk', workId: 'margin-rag' },
  {
    name: 'Triage Desk Inbox',
    meta: '20 ms · 80.5%',
    image: assetUrl('/images/projects/triage-inbox-thumb.webp'),
    workId: 'triage-desk',
  },
  {
    name: 'Sahayak Rule Trace',
    meta: '3.8 s · 977 tests',
    image: assetUrl('/images/projects/sahayak-trace-thumb.webp'),
    workId: 'sahayak',
  },
  {
    name: 'Sahayak Hindi Chat',
    meta: '76.9% F1 · 1.7B',
    image: assetUrl('/images/projects/sahayak-hindi-chat-thumb.webp'),
    workId: 'sahayak',
  },
];

const ARCHIVE_FILES: (FolderFile & { workId?: string; scrollTo?: string })[] = [
  {
    name: 'Toyota TLE9893 GUI',
    meta: 'PySide6 · UART',
    href: 'https://github.com/ice-user/GUI-tle-9893',
  },
  {
    name: 'Intugle PR #155',
    meta: 'SQLite adapter',
    href: 'https://github.com/Intugle/data-tools/pull/155',
  },
  { name: 'Negative Results.md', meta: '3 lab audits', scrollTo: '#about' },
  {
    name: 'Triage Eval Audit',
    meta: '−13 pt leakage',
    image: assetUrl('/images/projects/triage-about-thumb.webp'),
    workId: 'triage-desk',
  },
];

export function ResearchDossiersSection({
  dark,
  lens,
  onSelectLens,
  onSelectWork,
  onCopyEmail,
}: Props) {
  const tone = dark ? 'dark' : 'light';

  const visibleWork = useMemo(() => {
    if (lens === 'all') return WORK_ITEMS;
    return WORK_ITEMS.filter((w) => w.category === lens || w.category === 'both');
  }, [lens]);

  const researchCount = WORK_ITEMS.filter(
    (w) => w.category === 'research' || w.category === 'both'
  ).length;
  const systemsCount = WORK_ITEMS.filter(
    (w) => w.category === 'systems' || w.category === 'both'
  ).length;

  const openWorkById = (id?: string) => {
    if (!id) return;
    const found = byId(id);
    if (found) onSelectWork(found);
  };

  const openExternal = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="work"
      className="scroll-mt-24 relative border-b border-[var(--border)] overflow-x-clip"
    >
      <AmbientAurora variant="dossiers" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        {/* Dossiers Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-teal)]">
            <FolderOpen className="w-3.5 h-3.5" />
            01 / Artifact Dossiers
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[56px] text-[var(--ink)] leading-[1.06]">
            Open a folder to explore the work
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            Hover to tilt the glass, click to fan out real satellite plots and live builds, then
            pick any sheet to read the technical brief.
          </p>
        </motion.div>

        {/* Three Frosted-Glass Dossiers */}
        <div
          id="dossiers"
          className="pt-8 pb-16 sm:pb-24 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-end justify-items-center gap-x-10 gap-y-16"
        >
          <div className="flex flex-col items-center gap-3.5">
            <GlassFolder
              label="Scientific ML"
              meta="4 research artifacts"
              tone={tone}
              art="ember"
              seed={7}
              width={310}
              action="more"
              appearDelay={0}
              files={RESEARCH_FILES}
              onFileSelect={(_, index) => openWorkById(RESEARCH_FILES[index]?.workId)}
              menu={[
                {
                  label: 'Filter to Research',
                  onSelect: () => {
                    onSelectLens('research');
                    document.querySelector('#work-grid')?.scrollIntoView({ behavior: 'smooth' });
                  },
                },
                {
                  label: 'Open amv-gen Repo',
                  onSelect: () => openExternal('https://github.com/ice-user/amv-gen'),
                },
                {
                  label: 'GitHub (@ice-user)',
                  onSelect: () => openExternal(PROFILE.github),
                },
              ]}
            />
            <span className="font-mono-tech text-[11px] text-[var(--ink-faint)]">
              SNU Biomedical Lab · IMD Cyclone Flow
            </span>
          </div>

          <div className="flex flex-col items-center gap-3.5">
            <GlassFolder
              label="AI Systems"
              meta="4 shipped builds"
              tone={tone}
              art="aurora"
              seed={3}
              width={310}
              action="more"
              appearDelay={120}
              files={SYSTEMS_FILES}
              onFileSelect={(_, index) => openWorkById(SYSTEMS_FILES[index]?.workId)}
              menu={[
                {
                  label: 'Filter to AI Systems',
                  onSelect: () => {
                    onSelectLens('systems');
                    document.querySelector('#work-grid')?.scrollIntoView({ behavior: 'smooth' });
                  },
                },
                {
                  label: 'Open sahayak Repo',
                  onSelect: () => openExternal('https://github.com/ice-user/sahayak'),
                },
                {
                  label: 'Open triage-desk Repo',
                  onSelect: () => openExternal('https://github.com/ice-user/triage-desk'),
                },
              ]}
            />
            <span className="font-mono-tech text-[11px] text-[var(--ink-faint)]">
              Sahayak · Triage Desk · Margin RAG
            </span>
          </div>

          <div className="flex flex-col items-center gap-3.5 md:col-span-2 xl:col-span-1">
            <GlassFolder
              label="Audits & OSS"
              meta="4 lab & code records"
              tone={tone}
              art="verdant"
              seed={11}
              width={310}
              action="more"
              appearDelay={240}
              files={ARCHIVE_FILES}
              onFileSelect={(_, index) => {
                const f = ARCHIVE_FILES[index];
                if (f?.workId) openWorkById(f.workId);
                else if (f?.scrollTo) {
                  document.querySelector(f.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              menu={[
                {
                  label: 'quinn-rs PR #2423',
                  onSelect: () => openExternal('https://github.com/quinn-rs/quinn/pull/2423'),
                },
                {
                  label: 'CodeGraphContext #449',
                  onSelect: () =>
                    openExternal('https://github.com/CodeGraphContext/CodeGraphContext/pull/449'),
                },
                {
                  label: 'arnio PR #1033',
                  onSelect: () => openExternal('https://github.com/im-anishraj/arnio/pull/1033'),
                },
                {
                  label: 'Copy Email Address',
                  onSelect: onCopyEmail,
                },
              ]}
            />
            <span className="font-mono-tech text-[11px] text-[var(--ink-faint)]">
              Leakage Audits · Intugle · Toyota R&D
            </span>
          </div>
        </div>

        {/* Compact 3-Column Visual Project Tiles */}
        <div id="work-grid" className="scroll-mt-24 pt-12 border-t border-[var(--border)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-base font-semibold text-[var(--ink)]">Selected Index</h3>
              <p className="text-xs text-[var(--ink-faint)] mt-0.5">
                Click any tile for full benchmarks, architecture, and gallery views.
              </p>
            </div>

            {/* Animated Sliding Filter Pill */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full surface-card self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: `All (${WORK_ITEMS.length})` },
                  { id: 'research', label: `Research (${researchCount})` },
                  { id: 'systems', label: `Systems (${systemsCount})` },
                ] as { id: Lens; label: string }[]
              ).map((tab) => {
                const active = lens === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectLens(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono-tech transition-colors cursor-pointer ${
                      active
                        ? 'text-[var(--ink)] font-medium'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-lens-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-strong)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleWork.map((item, idx) => {
                const accent = ACCENT_MAP[item.accent];
                const heroMetric = item.metrics[0];
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      type: 'spring',
                      stiffness: 240,
                      damping: 26,
                      delay: idx * 0.03,
                    }}
                  >
                    <SpotlightBentoCard
                      glow={item.accent}
                      onClick={() => onSelectWork(item)}
                      className="h-full cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                    >
                      <div className="flex flex-col h-full">
                        <ProjectFigure item={item} compact />

                        <div className="p-5 flex flex-col flex-1 gap-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded-full"
                              style={{ color: accent.text, backgroundColor: accent.soft }}
                            >
                              {heroMetric.value} · {heroMetric.label}
                            </span>

                            {item.repoUrl && (
                              <a
                                href={item.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`${item.title} on GitHub`}
                                className="p-1.5 rounded-full text-[var(--ink-faint)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)] transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-serif-display text-2xl text-[var(--ink)] leading-tight group-hover:text-[var(--accent-teal)] transition-colors">
                                {item.title}
                              </h4>
                              <ArrowUpRight className="w-4 h-4 text-[var(--ink-faint)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                            </div>
                            <p className="text-xs text-[var(--ink-muted)] leading-relaxed line-clamp-2">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>
                    </SpotlightBentoCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
