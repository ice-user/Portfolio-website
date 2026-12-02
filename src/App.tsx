import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  FlaskConical,
  GitPullRequest,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  Waves,
} from 'lucide-react';
import {
  EXPERIENCES,
  HONORS,
  NEGATIVE_RESULTS,
  OSS_CONTRIBUTIONS,
  PROFILE,
  SKILL_GROUPS,
  type Lens,
  type WorkItem,
} from '@/data/profile';
import { Navbar } from '@/components/Navbar';
import { ResearchDossiersSection } from '@/components/ResearchDossiersSection';
import { TopographyBackground } from '@/components/ui/backgrounds-topography';
import {
  AmbientAurora,
  BlurRevealText,
  Magnetic,
  ScrollProgressBar,
  SpotlightBentoCard,
} from '@/components/ui/motion-primitives';

const WorkDetailModal = lazy(() =>
  import('@/components/WorkDetailModal').then((m) => ({ default: m.WorkDetailModal }))
);
const CommandPalette = lazy(() =>
  import('@/components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

const STACK_TAB_LABELS = ['Research', 'LLMs', 'ML', 'Systems'];

export function App() {
  // Light-first warm alabaster aesthetic with optional Dark toggle
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('ysc-theme-v3');
    if (saved) return saved === 'dark';
    return false;
  });

  const [lens, setLens] = useState<Lens>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [stackTab, setStackTab] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    window.localStorage.setItem('ysc-theme-v3', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  }, []);

  const topoColor = dark ? '#38707e' : '#8a8272';
  const activeSkillGroup = SKILL_GROUPS[stackTab] ?? SKILL_GROUPS[0];

  return (
    <div id="top" className="relative min-h-screen flex flex-col">
      {/* FULL-PAGE INTERACTIVE TOPOGRAPHIC BACKGROUND */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ transform: 'translateZ(0)', contain: 'strict' }}
      >
        <TopographyBackground
          lineColor={topoColor}
          levels={15}
          speed={0.55}
          scale={1.15}
          peak={1.35}
          interactive
          globalPointer
          className="size-full opacity-75 dark:opacity-65"
        />
      </div>

      <ScrollProgressBar />

      <Navbar
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 flex-1">
        {/* SECTION 1: CENTERED MONUMENTAL HERO */}
        <section className="relative min-h-[92svh] flex flex-col justify-center border-b border-[var(--border)] overflow-hidden">
          <AmbientAurora variant="hero" />

          {/* Light feather behind hero typography so contours remain vivid while text stays crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: dark
                ? 'radial-gradient(ellipse 52% 48% at 50% 48%, rgba(7,9,13,0.62) 0%, rgba(7,9,13,0.22) 65%, transparent 100%)'
                : 'radial-gradient(ellipse 52% 48% at 50% 48%, rgba(246,244,238,0.68) 0%, rgba(246,244,238,0.24) 65%, transparent 100%)',
            }}
          />

          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-28 pb-20 text-center flex flex-col items-center gap-7">
              {/* Luminous Affiliation Pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full surface-card text-xs"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-teal)] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-teal)]" />
                </span>
                <span className="font-mono-tech text-[var(--ink-muted)]">
                  ML Researcher &amp; AI Systems · SNU Biomedical Lab
                </span>
                <span className="text-[var(--border-strong)] hidden sm:inline">/</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[var(--ink-faint)] font-mono-tech">
                  <MapPin className="w-3 h-3" />
                  {PROFILE.location}
                </span>
              </motion.div>

              {/* Monumental Display Headline */}
              <h1 className="font-serif-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.98] tracking-tight text-[var(--ink)]">
                <BlurRevealText text={PROFILE.name} />
              </h1>

              {/* Crisp 1-Line Thesis */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-xl text-[var(--ink-muted)] leading-relaxed max-w-2xl"
              >
                {PROFILE.tagline}
              </motion.p>

              {/* Compact Magnetic Action Pill Bar */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center justify-center gap-3 pt-2"
              >
                <Magnetic>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-black/20"
                  >
                    Explore Dossiers
                    <ArrowDown className="w-4 h-4" />
                  </a>
                </Magnetic>

                <Magnetic>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full surface-card text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-[var(--accent-teal)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[var(--ink-muted)]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </Magnetic>

                <Magnetic>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full surface-card text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span className="font-mono-tech text-xs">@ice-user</span>
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Magnetic>
              </motion.div>

              {/* Quiet Interactive Cue */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.6 }}
                className="pt-8 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-faint)]"
              >
                <Waves className="w-3 h-3 text-[var(--accent-teal)]" />
                <span>Move cursor to warp terrain · Click anywhere to send a ripple</span>
              </motion.div>
            </div>
        </section>

        {/* SECTION 2: GLASS DOSSIERS CENTERPIECE + COMPACT 3-COL VISUAL TILES */}
        <ResearchDossiersSection
          dark={dark}
          lens={lens}
          onSelectLens={setLens}
          onSelectWork={setSelectedWork}
          onCopyEmail={copyEmail}
        />

        {/* SECTION 3: SLEEK ATMOSPHERIC BENTO GRID (EXPERIENCE, AUDITS, CREDENTIALS & STACK) */}
        <section id="about" className="scroll-mt-24 border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-2.5 mb-12"
            >
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-amber)]">
                02 / Background &amp; Rigor
              </div>
              <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] leading-tight">
                Experience, Audits &amp; Stack
              </h2>
            </motion.div>

            {/* 12-Column Asymmetric Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Tile A (7 cols): Experience Ledger */}
              <SpotlightBentoCard glow="teal" delay={0.04} className="lg:col-span-7 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-teal)]">
                    <Briefcase className="w-3.5 h-3.5" />
                    Labs &amp; Internships
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--ink-faint)]">
                    2025 – PRESENT
                  </span>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col gap-1.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm sm:text-[15px] font-semibold text-[var(--ink)]">
                            {exp.role}
                          </h3>
                          <span className="text-xs text-[var(--ink-muted)]">
                            @ {exp.organization}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[11px] text-[var(--ink-faint)]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] leading-relaxed">
                        {exp.summary}
                      </p>
                      {exp.repoUrl && (
                        <a
                          href={exp.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--accent-teal)] hover:underline w-fit mt-0.5"
                        >
                          <Github className="w-3 h-3" />
                          Repository
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </SpotlightBentoCard>

              {/* Tile B (5 cols): Lab Notebook / Negative Results */}
              <SpotlightBentoCard glow="amber" delay={0.1} className="lg:col-span-5 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-amber)]">
                    <FlaskConical className="w-3.5 h-3.5" />
                    Negative Results &amp; Audits
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--ink-faint)]">
                    ON THE RECORD
                  </span>
                </div>

                <div className="space-y-4">
                  {NEGATIVE_RESULTS.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-2xl p-4 bg-[var(--bg-subtle)] border border-[var(--border)] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                          {note.project}
                        </span>
                        <span className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]">
                          {note.metric}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-[13px] font-semibold text-[var(--ink)] leading-snug">
                        {note.title}
                      </h4>
                      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                        {note.decision}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightBentoCard>

              {/* Tile C (4 cols): Education */}
              <SpotlightBentoCard glow="teal" delay={0.14} className="lg:col-span-4 p-6">
                <div className="flex flex-col h-full gap-4">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-teal)]">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Education
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {PROFILE.education.institution}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                      {PROFILE.education.degree}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[var(--ink-faint)]">
                      {PROFILE.education.period} · CGPA {PROFILE.education.cgpa}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {PROFILE.education.coursework.map((c) => (
                      <span
                        key={c}
                        className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--ink-muted)]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightBentoCard>

              {/* Tile D (4 cols): Open Source & Honors */}
              <SpotlightBentoCard glow="amber" delay={0.18} className="lg:col-span-4 p-6">
                <div className="flex flex-col h-full gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-amber)]">
                      <GitPullRequest className="w-3.5 h-3.5" />
                      Open Source &amp; Honors
                    </div>
                    <span className="font-mono-tech text-[10px] text-[var(--ink-faint)]">
                      5 MERGED PRS
                    </span>
                  </div>

                  <div className="space-y-3">
                    {OSS_CONTRIBUTIONS.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group/pr block rounded-xl p-2.5 -mx-2.5 hover:bg-[var(--bg-subtle)] transition-colors space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] group-hover/pr:text-[var(--accent-teal)] transition-colors truncate">
                            {item.repo}
                            <span className="font-mono-tech text-[10px] font-normal text-[var(--ink-faint)]">
                              {item.pr}
                            </span>
                            <ArrowUpRight className="w-3 h-3 text-[var(--ink-faint)] group-hover/pr:text-[var(--accent-teal)] shrink-0" />
                          </span>
                          <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--ink-muted)] shrink-0">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                          {item.detail}
                        </p>
                      </a>
                    ))}
                  </div>

                  {/* Compact Honors Footer Strip */}
                  <div className="pt-3 mt-auto border-t border-[var(--border)] flex flex-wrap items-center gap-2">
                    {HONORS.map((h) => (
                      <span
                        key={h.title}
                        className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--ink)]"
                      >
                        <Award className="w-3 h-3 text-[var(--accent-amber)] shrink-0" />
                        <span>{h.title}</span>
                        <span className="text-[var(--ink-faint)]">· {h.badge}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightBentoCard>

              {/* Tile E (4 cols): Interactive Tabbed Technical Arsenal */}
              <SpotlightBentoCard glow="cobalt" delay={0.22} className="lg:col-span-4 p-6">
                <div className="flex flex-col h-full gap-4">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-cobalt)]">
                    <Terminal className="w-3.5 h-3.5" />
                    Technical Stack
                  </div>

                  {/* Compact Animated Tab Switcher */}
                  <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] w-full justify-between">
                    {STACK_TAB_LABELS.map((label, idx) => {
                      const active = stackTab === idx;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setStackTab(idx)}
                          className={`relative flex-1 py-1 rounded-full text-[11px] font-mono-tech transition-colors cursor-pointer ${
                            active
                              ? 'text-[var(--ink)] font-medium'
                              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="stack-tab-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-[var(--bg-solid)] border border-[var(--border-strong)]"
                            />
                          )}
                          <span className="relative z-10">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSkillGroup.title}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {activeSkillGroup.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--ink)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </SpotlightBentoCard>
            </div>
          </div>
        </section>

        {/* SECTION 4: MINIMAL CONTACT FOOTER */}
        <section id="contact" className="scroll-mt-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-14 sm:pt-24 sm:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              className="surface-card rounded-[28px] overflow-hidden relative px-7 py-12 sm:px-14 sm:py-16"
            >
              <AmbientAurora variant="contact" />

              <div className="relative z-10 text-center flex flex-col items-center gap-6">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-teal)]">
                    03 / Let’s Talk
                  </div>
                  <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-[var(--ink)] leading-[1.06] max-w-2xl">
                    Open to ML research, internships &amp; hard systems problems.
                  </h2>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Magnetic>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        <Mail className="w-4 h-4" />
                        {PROFILE.email}
                      </a>
                    </Magnetic>

                    <Magnetic>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full surface-card text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-4 h-4 text-[var(--accent-teal)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[var(--ink-muted)]" />
                            Copy
                          </>
                        )}
                      </button>
                    </Magnetic>

                    <Magnetic>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full surface-card text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-faint)]" />
                      </a>
                    </Magnetic>

                    <Magnetic>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full surface-card text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-faint)]" />
                      </a>
                    </Magnetic>
                  </div>
                </div>
            </motion.div>

            {/* Minimal Footer Bar */}
            <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--ink-faint)] font-mono-tech">
              <div>
                © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  Press ⌘K to search
                </button>
                <span>·</span>
                <a href="#top" className="hover:text-[var(--ink)] transition-colors">
                  Back to top ↑
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {/* LAZY-LOADED SPRING TECHNICAL BRIEF DRAWER */}
      <Suspense fallback={null}>
        <WorkDetailModal item={selectedWork} onClose={() => setSelectedWork(null)} />
      </Suspense>

      {/* LAZY-LOADED COMMAND PALETTE */}
      <Suspense fallback={null}>
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          dark={dark}
          onToggleDark={() => setDark((d) => !d)}
          onSelectLens={setLens}
          onSelectWork={setSelectedWork}
          onCopyEmail={copyEmail}
        />
      </Suspense>
    </div>
  );
}

export default App;
