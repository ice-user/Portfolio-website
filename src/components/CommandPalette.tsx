import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, WORK_ITEMS, type Lens, type WorkItem } from '@/data/profile';

interface Props {
  open: boolean;
  onClose: () => void;
  dark: boolean;
  onToggleDark: () => void;
  onSelectLens: (lens: Lens) => void;
  onSelectWork: (item: WorkItem) => void;
  onCopyEmail: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  dark,
  onToggleDark,
  onSelectLens,
  onSelectWork,
  onCopyEmail,
}: Props) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const nav = [
      { id: 'nav-work', group: 'Navigate', label: 'Dossiers & Selected Work', hint: '#work', href: '#work' },
      { id: 'nav-about', group: 'Navigate', label: 'Experience, Lab Notes & Stack', hint: '#about', href: '#about' },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', hint: '#contact', href: '#contact' },
    ].map((n) => ({
      id: n.id,
      group: n.group,
      label: n.label,
      hint: n.hint,
      run: () => {
        onClose();
        document.querySelector(n.href)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projects: CommandAction[] = WORK_ITEMS.map((item) => ({
      id: `proj-${item.id}`,
      group: 'Technical Briefs',
      label: `${item.title} — ${item.subtitle}`,
      hint: item.code,
      run: () => {
        onClose();
        onSelectWork(item);
      },
    }));

    const quick: CommandAction[] = [
      {
        id: 'lens-research',
        group: 'Actions',
        label: 'Filter projects: Research',
        hint: 'Lens',
        run: () => {
          onSelectLens('research');
          onClose();
          document.querySelector('#work-grid')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'lens-systems',
        group: 'Actions',
        label: 'Filter projects: AI Systems',
        hint: 'Lens',
        run: () => {
          onSelectLens('systems');
          onClose();
          document.querySelector('#work-grid')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: dark ? 'Switch to Light Paper Theme' : 'Switch to Obsidian Dark Theme',
        hint: 'Theme',
        run: () => {
          onToggleDark();
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Links',
        label: 'Open GitHub (@ice-user)',
        hint: 'External',
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...quick, ...projects, ...nav];
  }, [dark, onClose, onCopyEmail, onSelectLens, onSelectWork, onToggleDark]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="w-full max-w-xl rounded-2xl bg-[var(--bg-solid)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[var(--ink-faint)] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, section, theme, or link..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-full text-[var(--ink-faint)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--ink-faint)]">
                  No matching commands.
                </div>
              ) : (
                filtered.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={a.run}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {a.id === 'toggle-theme' ? (
                        dark ? (
                          <Sun className="w-3.5 h-3.5 text-[var(--ink-faint)] shrink-0" />
                        ) : (
                          <Moon className="w-3.5 h-3.5 text-[var(--ink-faint)] shrink-0" />
                        )
                      ) : a.id === 'copy-email' ? (
                        <Copy className="w-3.5 h-3.5 text-[var(--ink-faint)] shrink-0" />
                      ) : a.group === 'Links' ? (
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-faint)] shrink-0" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-faint)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      )}
                      <span className="text-sm text-[var(--ink)] truncate">{a.label}</span>
                    </div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--ink-faint)] shrink-0">
                      {a.hint || a.group}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-between text-[11px] font-mono-tech text-[var(--ink-faint)]">
              <span>ESC TO CLOSE</span>
              <span>YASHVARDHAN · PORTFOLIO</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
