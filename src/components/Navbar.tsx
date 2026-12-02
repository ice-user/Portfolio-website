import { Command, Moon, Sun } from 'lucide-react';
import { PROFILE } from '@/data/profile';

interface Props {
  dark: boolean;
  onToggleDark: () => void;
  onOpenPalette: () => void;
}

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ dark, onToggleDark, onOpenPalette }: Props) {
  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="pointer-events-auto max-w-2xl mx-auto h-13 px-2.5 sm:px-3.5 rounded-full surface-card flex items-center justify-between gap-3">
        <a
          href="#top"
          className="flex items-center gap-2.5 pl-0.5 group focus:outline-none"
        >
          <span className="w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono-tech text-[11px] font-semibold flex items-center justify-center tracking-tight group-hover:scale-105 transition-transform">
            {PROFILE.monogram}
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-tight text-[var(--ink)] hidden sm:inline">
            Yashvardhan
          </span>
        </a>

        <nav className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[11px] font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            title="Open command palette (Ctrl+K)"
          >
            <Command className="w-3 h-3" />
            <kbd className="text-[10px]">K</kbd>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-8 h-8 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
