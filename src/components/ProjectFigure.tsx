import type { WorkItem } from '@/data/profile';
import { assetUrl } from '@/lib/utils';

interface Props {
  item: WorkItem;
  compact?: boolean;
}

/**
 * Renders either a real screenshot/scientific plot pulled from Yashvardhan's
 * GitHub repositories (ice-user) or a clean publication-grade SVG schematic
 * for local/private lab research items.
 */
export function ProjectFigure({ item, compact = false }: Props) {
  const lead = item.media?.[0];

  if (lead) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/10] rounded-xl border'
        }`}
      >
        <img
          src={assetUrl(compact && lead.thumb ? lead.thumb : lead.src)}
          alt={lead.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] tracking-wide text-white/95 bg-black/55 backdrop-blur-xs px-2 py-0.5 rounded truncate">
            {lead.caption}
          </span>
          {item.media && item.media.length > 1 && (
            <span className="font-mono-tech text-[10px] text-white/90 bg-black/55 backdrop-blur-xs px-2 py-0.5 rounded shrink-0">
              +{item.media.length - 1} views
            </span>
          )}
        </div>
      </div>
    );
  }

  // Publication-style schematics for private/lab research items without public screenshots
  return (
    <div
      className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] bg-lab-grid ${
        compact ? 'aspect-[16/9]' : 'aspect-[16/10] rounded-xl border'
      }`}
    >
      {item.id === 'mech-grasp' && <MechGraspSchematic />}
      {item.id === 'g-jepa' && <GJepaSchematic />}
      {item.id === 'margin-rag' && <MarginSchematic />}
    </div>
  );
}

function MechGraspSchematic() {
  const layers = [
    { l: 'L1', h: 28, peak: false },
    { l: 'L2', h: 38, peak: false },
    { l: 'L3', h: 52, peak: false },
    { l: 'L4', h: 78, peak: true },
    { l: 'L5', h: 88, peak: true },
    { l: 'L6', h: 96, peak: true },
    { l: 'L7', h: 90, peak: true },
    { l: 'L8', h: 80, peak: true },
    { l: 'L9', h: 50, peak: false },
    { l: 'L10', h: 34, peak: false },
    { l: 'L11', h: 24, peak: false },
    { l: 'L12', h: 18, peak: false },
  ];
  return (
    <svg viewBox="0 0 560 315" className="w-full h-full" role="img" aria-label="Mech-GRASP layer-wise SAE feature recovery schematic">
      <text x="26" y="34" fill="var(--ink-faint)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        FIG 01 · LAYER-WISE ATOM FEATURE RECOVERY (4,096 SAE LATENTS)
      </text>
      {/* Peak recovery highlight band L4-L8 */}
      <rect x="148" y="54" width="212" height="196" rx="8" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeDasharray="4 4" strokeWidth="1" />
      <text x="254" y="74" textAnchor="middle" fill="var(--accent-teal)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        PEAK ATOM RECOVERY (L4–L8)
      </text>
      <text x="458" y="96" textAnchor="middle" fill="var(--accent-amber)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LATE-LAYER
      </text>
      <text x="458" y="110" textAnchor="middle" fill="var(--accent-amber)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        COLLAPSE
      </text>

      {/* Baseline */}
      <line x1="26" y1="242" x2="534" y2="242" stroke="var(--border-strong)" strokeWidth="1" />

      {layers.map((item, idx) => {
        const x = 36 + idx * 41;
        const barH = item.h * 1.48;
        const y = 242 - barH;
        return (
          <g key={item.l}>
            <rect
              x={x}
              y={y}
              width="24"
              height={barH}
              rx="4"
              fill={item.peak ? 'var(--accent-teal)' : 'var(--ink-faint)'}
              opacity={item.peak ? 0.9 : 0.35}
            />
            <text
              x={x + 12}
              y="260"
              textAnchor="middle"
              fill={item.peak ? 'var(--ink)' : 'var(--ink-faint)'}
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {item.l}
            </text>
          </g>
        );
      })}

      {/* Bottom readout strip */}
      <rect x="26" y="274" width="508" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="38" y="291" fill="var(--ink)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        PHENOL LATENT AUROC: 0.99999   ·   CAUSAL ABLATION: −4 to −37%   ·   RANDOM: ≤2%
      </text>
    </svg>
  );
}

function GJepaSchematic() {
  return (
    <svg viewBox="0 0 560 315" className="w-full h-full" role="img" aria-label="G-JEPA masked molecular subgraph EMA architecture schematic">
      <text x="26" y="34" fill="var(--ink-faint)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        FIG 02 · G-JEPA MASKED SUBGRAPH PREDICTION (SCAFFOLD-GROUPED CV)
      </text>

      {/* Context encoder box */}
      <rect x="30" y="72" width="142" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-teal)" strokeWidth="1.5" />
      <text x="101" y="98" textAnchor="middle" fill="var(--accent-teal)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        CONTEXT ENCODER
      </text>
      <text x="101" y="118" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600">
        GRASP Backbone
      </text>
      <text x="101" y="138" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Unmasked Atoms
      </text>
      <text x="101" y="153" textAnchor="middle" fill="var(--ink-faint)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        + Anchor L2 Reg
      </text>

      {/* Predictor box */}
      <rect x="210" y="84" width="132" height="68" rx="10" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="1.5" />
      <text x="276" y="112" textAnchor="middle" fill="var(--accent-teal)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        JEPA PREDICTOR
      </text>
      <text x="276" y="132" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Masked Subgraph ẑ
      </text>

      {/* EMA target box */}
      <rect x="380" y="72" width="150" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="455" y="98" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        EMA TARGET
      </text>
      <text x="455" y="118" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600">
        Stop-Grad Target
      </text>
      <text x="455" y="138" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Latent Subgraph z
      </text>
      <text x="455" y="153" textAnchor="middle" fill="var(--ink-faint)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        CLS + Atom-Mean
      </text>

      {/* Arrows */}
      <line x1="172" y1="118" x2="206" y2="118" stroke="var(--accent-teal)" strokeWidth="1.8" />
      <polygon points="208,118 201,114 201,122" fill="var(--accent-teal)" />
      <line x1="342" y1="118" x2="376" y2="118" stroke="var(--accent-amber)" strokeWidth="1.8" strokeDasharray="3 3" />
      <text x="359" y="108" textAnchor="middle" fill="var(--accent-amber)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        L2
      </text>

      {/* TYK2 Outcome Cards */}
      <rect x="30" y="192" width="158" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="44" y="214" fill="var(--ink-faint)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">TYK2 AFFINITY RMSE</text>
      <text x="44" y="244" fill="var(--ink)" fontSize="22" fontWeight="600" fontFamily="JetBrains Mono, monospace">0.975</text>
      <text x="44" y="266" fill="var(--accent-teal)" fontSize="10" fontFamily="JetBrains Mono, monospace">1.033 → 0.975 (−5.6%)</text>

      <rect x="201" y="192" width="158" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="215" y="214" fill="var(--ink-faint)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">TOP-2% ACTIVE RECALL</text>
      <text x="215" y="244" fill="var(--ink)" fontSize="22" fontWeight="600" fontFamily="JetBrains Mono, monospace">35.5%</text>
      <text x="215" y="266" fill="var(--accent-teal)" fontSize="10" fontFamily="JetBrains Mono, monospace">28.5% → 35.5% (+7.0 pts)</text>

      <rect x="372" y="192" width="158" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="386" y="214" fill="var(--ink-faint)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ACTIVE AUROC</text>
      <text x="386" y="244" fill="var(--ink)" fontSize="22" fontWeight="600" fontFamily="JetBrains Mono, monospace">0.925</text>
      <text x="386" y="266" fill="var(--accent-teal)" fontSize="10" fontFamily="JetBrains Mono, monospace">0.904 → 0.925 (+2.1 pts)</text>
    </svg>
  );
}

function MarginSchematic() {
  const steps = [
    { x: 26, title: 'CORPUS', main: '770,622', sub: 'passages · 1K books', accent: false },
    { x: 158, title: 'HYBRID FUSION', main: 'BM25 + MiniLM', sub: 'top-40 recall pool', accent: false },
    { x: 290, title: 'RERANKER', main: 'BGE Cross-Enc', sub: '10/12 top-3 hit', accent: true },
    { x: 422, title: 'GUARDRAIL', main: 'Span Verify', sub: '≤6 cited passages', accent: true },
  ];
  return (
    <svg viewBox="0 0 560 315" className="w-full h-full" role="img" aria-label="Margin book discovery RAG pipeline schematic">
      <text x="26" y="34" fill="var(--ink-faint)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        FIG 03 · MARGIN HYBRID RETRIEVAL & CITATION VERIFICATION PIPELINE
      </text>

      {steps.map((s, idx) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="84"
            width="114"
            height="122"
            rx="10"
            fill={s.accent ? 'var(--accent-amber-soft)' : 'var(--bg-elevated)'}
            stroke={s.accent ? 'var(--accent-amber)' : 'var(--border-strong)'}
            strokeWidth="1.4"
          />
          <text
            x={s.x + 57}
            y="112"
            textAnchor="middle"
            fill={s.accent ? 'var(--accent-amber)' : 'var(--ink-faint)'}
            fontSize="9"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {s.title}
          </text>
          <text
            x={s.x + 57}
            y="148"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {s.main}
          </text>
          <text
            x={s.x + 57}
            y="178"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="9.5"
          >
            {s.sub}
          </text>
          {idx < steps.length - 1 && (
            <>
              <line x1={s.x + 114} y1="145" x2={s.x + 129} y2="145" stroke="var(--ink-faint)" strokeWidth="1.5" />
              <polygon points={`${s.x + 131},145 ${s.x + 125},141 ${s.x + 125},149`} fill="var(--ink-faint)" />
            </>
          )}
        </g>
      ))}

      <rect x="26" y="238" width="508" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="280" y="264" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        EPISTEMIC CONTRACT: Every claim verified against source span · Unsupported answers rejected
      </text>
    </svg>
  );
}
