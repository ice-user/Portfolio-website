export type Lens = 'all' | 'research' | 'systems';

export interface MetricPill {
  label: string;
  value: string;
  sub?: string;
}

export interface BenchmarkBar {
  label: string;
  beforeLabel?: string;
  beforeValue?: number;
  afterLabel: string;
  afterValue: number;
  unit: string;
  max: number;
  lowerIsBetter?: boolean;
  highlight?: 'teal' | 'amber' | 'cobalt';
}

export interface ProjectMedia {
  label: string;
  src: string;
  thumb?: string;
  alt: string;
  caption: string;
}

export interface WorkItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  category: 'research' | 'systems' | 'both';
  accent: 'teal' | 'amber' | 'cobalt';
  statusBadge?: string;
  repoUrl?: string;
  repoLabel?: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  media?: ProjectMedia[];
  summary: string;
  metrics: MetricPill[];
  highlights: string[];
  methodology: string;
  benchmarks: BenchmarkBar[];
  takeaway: string;
  tags: string[];
}

export interface NegativeResult {
  id: string;
  index: string;
  project: string;
  title: string;
  finding: string;
  metric: string;
  decision: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  track: 'research' | 'systems';
  repoUrl?: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  name: 'Yashvardhan Singh Chauhan',
  shortName: 'Yashvardhan S. Chauhan',
  monogram: 'YSC',
  roleLine: 'ML Researcher & AI Systems Engineer',
  location: 'Delhi-NCR, India',
  email: 'yashvardhanchauhansingh@gmail.com',
  github: 'https://github.com/ice-user',
  githubHandle: 'github.com/ice-user',
  linkedin: 'https://linkedin.com/in/yashvardhan-singh-chauhan-83a444285',
  linkedinHandle: 'linkedin.com/in/yashvardhan-singh-chauhan',
  tagline:
    'I take models apart to see what they actually learned, and build small, guarded systems that hold up under honest evaluation.',
  bio: 'B.Tech Computer Science student at Shiv Nadar University and student researcher at the Biomedical Lab. My work spans mechanistic interpretability of molecular transformers, physics-informed satellite optical flow, and distilling 120B-class reasoning into fast, verifiable edge models.',
  education: {
    institution: 'Shiv Nadar University',
    degree: 'B.Tech. in Computer Science and Engineering',
    period: 'Aug 2024 – Aug 2028',
    location: 'Delhi-NCR, India',
    cgpa: '7.49 / 10',
    affiliation: 'Student Researcher, Biomedical Lab',
    coursework: [
      'Machine Learning',
      'Probability & Statistics',
      'Linear Algebra',
      'Data Structures',
      'Algorithms',
      'DBMS',
    ],
  },
  researchPillars: [
    {
      index: '01',
      title: 'Mechanistic Interpretability',
      description:
        'Sparse autoencoders and controlled causal ablations on scientific and language transformers to separate real concepts from token shortcuts.',
    },
    {
      index: '02',
      title: 'Self-Supervised & Physics-Informed ML',
      description:
        'Joint-embedding predictive architectures (JEPA) for molecules and divergence–curl advection priors for label-free satellite wind fields.',
    },
    {
      index: '03',
      title: 'Honest Evaluation',
      description:
        'Exposing paraphrase leakage, enforcing scaffold and grouped cross-validation, and keeping negative results on the record.',
    },
    {
      index: '04',
      title: 'Distillation & Guarded Systems',
      description:
        'Compressing 120B teachers into quantized 1.7B models paired with deterministic rule engines, hybrid retrieval, and runtime guards.',
    },
  ],
};

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'mech-grasp',
    code: 'RES-01',
    title: 'Mech-GRASP',
    subtitle: 'Mechanistic Interpretability of Molecular Transformers',
    organization: 'Biomedical Lab · Shiv Nadar University',
    period: 'Sep 2026 – Present',
    category: 'research',
    accent: 'teal',
    statusBadge: 'Active Research',
    summary:
      'Trained 4,096-latent sparse autoencoders on 1.16M atom representations to isolate causal functional-group features inside molecular transformers—uncovering late-layer collapse and peak concept recovery in layers 4–8.',
    metrics: [
      { label: 'Phenol Feature AUROC', value: '0.99999', sub: 'vs. same-token C controls' },
      { label: 'Causal Ablation Drop', value: '4–37%', sub: 'vs. ≤2% random edits' },
      { label: 'SAE Latents', value: '4,096', sub: '1.16M atom reps' },
    ],
    highlights: [
      'Compared learned chemical representations across GRASP and three successor checkpoints; found the original 93.5M-parameter checkpoint achieved the lowest mean error on the 23-task OpenADMET benchmark.',
      'Trained sparse autoencoders (4,096 latents) on 1.16M atom activations to isolate functional-group features independent of input-token identity—discovering a phenol-selective feature with 0.99999 AUROC against same-token carbon controls.',
      'Verified causality via controlled feature ablations: removing single GRASP-A3 features dropped downstream chemical-concept signals by 4–37% compared to ≤2% for random edits.',
      'Mapped layer-wise representation geometry, revealing late-layer representation collapse and strongest atom-level feature recovery across layers 4–8.',
    ],
    methodology:
      'Extracted residual atom activations across layers of 93.5M-parameter GRASP checkpoints, trained overcomplete sparse autoencoders with L1 sparsity penalties, and evaluated feature monosemanticity against matched-token negative controls before running targeted causal knockouts.',
    benchmarks: [
      {
        label: 'Phenol feature selectivity (AUROC)',
        afterLabel: 'SAE latent',
        afterValue: 99.999,
        unit: '%',
        max: 100,
        highlight: 'teal',
      },
      {
        label: 'Downstream signal drop on single-feature ablation',
        beforeLabel: 'Random edit (max)',
        beforeValue: 2,
        afterLabel: 'Targeted GRASP-A3 ablation (max)',
        afterValue: 37,
        unit: '%',
        max: 45,
        highlight: 'teal',
      },
    ],
    takeaway:
      'Mid-network layers (4–8) carry the cleanest causal chemical abstractions; later layers collapse toward task-specific readouts, explaining why intermediate probes outperform final-layer features.',
    tags: ['PyTorch', 'Sparse Autoencoders', 'Causal Ablations', 'OpenADMET', 'Molecular ML'],
  },
  {
    id: 'imd-windflow',
    code: 'RES-02',
    title: 'INSAT Cloud-Motion Optical Flow',
    subtitle: 'Physics-Informed Satellite Wind Fields for Cyclone Tracking',
    organization: 'India Meteorological Department (IMD)',
    period: 'Jun 2026 – Jul 2026',
    category: 'research',
    accent: 'amber',
    statusBadge: 'Manuscript in Prep · Mausam',
    repoUrl: 'https://github.com/ice-user/amv-gen',
    repoLabel: 'ice-user/amv-gen',
    media: [
      {
        label: 'Physics-Refined TIR1',
        src: '/images/projects/imd-tir1-refined.webp',
        thumb: '/images/projects/imd-tir1-refined-thumb.webp',
        alt: 'INSAT-3DS TIR1 physics-refined wind barbs over Bay of Bengal cyclone on 27 Oct 2025',
        caption: 'INSAT-3DS TIR1 Physics-Refined AMVs · 27 Oct 2025 Bay of Bengal Cyclone',
      },
      {
        label: 'IMD Baseline AMVs',
        src: '/images/projects/imd-tir1-baseline.webp',
        alt: 'IMD operational TIR1 AMV wind vectors baseline on 27 Oct 2025',
        caption: 'IMD Operational AMV Baseline · 27 Oct 2025 (Comparison Reference)',
      },
      {
        label: 'Water-Vapour (WV)',
        src: '/images/projects/imd-wv-refined.webp',
        thumb: '/images/projects/imd-wv-refined-thumb.webp',
        alt: 'INSAT-3DS water-vapour physics-refined wind barbs on 27 Oct 2025',
        caption: 'INSAT-3DS Water-Vapour (WV) Physics-Refined Wind Field · 5.2 m/s RMSVD',
      },
    ],
    summary:
      'Cut satellite cloud-motion inputs from 8 frames to 2 with transfer-learned RAFT optical flow and label-free test-time physics refinement—validated against IMD AMVs and ERA5 reanalysis on the Oct 2025 Bay of Bengal cyclone.',
    metrics: [
      { label: 'Unseen IR RMSVD', value: '4.9 m/s', sub: 'down from 6.2 (−21%)' },
      { label: 'Vector Density', value: '3.5–11×', sub: 'vs. operational IMD AMV' },
      { label: 'Preprocessing', value: '30 ms', sub: 'down from 4 s (133×)' },
    ],
    highlights: [
      'Achieved 6 m/s root-mean-square vector difference (RMSVD) against IMD operational winds from 2,600+ INSAT-3D/3DS frames using transfer learning (NASA WindFlow, RAFT), reducing required inputs from eight images to two.',
      'Reduced unseen-day RMSVD by 21–28% (6.2 → 4.9 m/s infrared; 7.2 → 5.2 m/s water vapour) using label-free test-time physics refinement and self-supervised divergence–curl & advection priors; height-based quality filtering reached 4.8 m/s on 73% retained vectors.',
      'Produced dense wind fields in IMD’s operational AMV format with 3.5–11× more vectors than IMD’s product, validated against IMD AMVs and ERA5 reanalysis across the 26–29 Oct 2025 Bay of Bengal cyclone.',
      'Built a temporal alignment, normalization, gap-detection, and sequence-assembly pipeline that accelerated per-image preprocessing from 4 s to 30 ms (133× faster).',
    ],
    methodology:
      'Transferred RAFT / NASA WindFlow optical-flow weights to INSAT-3D/3DS infrared and water-vapour geostationary imagery, adding self-supervised advection consistency and divergence–curl smoothness regularization at test time with zero labelled target winds.',
    benchmarks: [
      {
        label: 'Infrared unseen-day RMSVD (lower is better)',
        beforeLabel: 'Baseline',
        beforeValue: 6.2,
        afterLabel: '+ Physics Refinement',
        afterValue: 4.9,
        unit: ' m/s',
        max: 8,
        lowerIsBetter: true,
        highlight: 'amber',
      },
      {
        label: 'Water-vapour unseen-day RMSVD (lower is better)',
        beforeLabel: 'Baseline',
        beforeValue: 7.2,
        afterLabel: '+ Physics Refinement',
        afterValue: 5.2,
        unit: ' m/s',
        max: 8,
        lowerIsBetter: true,
        highlight: 'amber',
      },
      {
        label: 'Quality-flagged subset RMSVD (73% retained)',
        beforeLabel: 'Unfiltered baseline',
        beforeValue: 6.2,
        afterLabel: 'Height-flagged output',
        afterValue: 4.8,
        unit: ' m/s',
        max: 8,
        lowerIsBetter: true,
        highlight: 'amber',
      },
    ],
    takeaway:
      'Physical conservation priors beat generic vision backbones on atmospheric motion: swapping in a DINOv2 matching encoder degraded error by 10–17%, confirming domain-aligned inductive biases matter.',
    tags: ['PyTorch', 'RAFT Optical Flow', 'NASA WindFlow', 'Physics Priors', 'INSAT-3D', 'ERA5'],
  },
  {
    id: 'sahayak',
    code: 'SYS-01',
    title: 'Sahayak',
    subtitle: 'Distillation & Deterministic Guardrails for a Multilingual LLM Agent',
    organization: 'Independent AI Systems Project',
    period: '2026',
    category: 'both',
    accent: 'cobalt',
    statusBadge: '1/70th Model Size · 977 Tests',
    repoUrl: 'https://github.com/ice-user/sahayak',
    repoLabel: 'ice-user/sahayak',
    media: [
      {
        label: 'Hindi Chat',
        src: '/images/projects/sahayak-hindi-chat.webp',
        thumb: '/images/projects/sahayak-hindi-chat-thumb.webp',
        alt: 'Sahayak multilingual Hindi welfare scheme eligibility chat interface',
        caption: 'Sahayak Hindi Chat · Deterministic Eligibility Verdicts (Zero Hallucinations)',
      },
      {
        label: 'Home UI',
        src: '/images/projects/sahayak-home.webp',
        alt: 'Sahayak landing page supporting English, Hindi, Hinglish, and Tamil',
        caption: 'Multilingual Interface · English, हिन्दी, Hinglish & தமிழ்',
      },
      {
        label: 'Rule Trace',
        src: '/images/projects/sahayak-trace.webp',
        thumb: '/images/projects/sahayak-trace-thumb.webp',
        alt: 'Sahayak deterministic rule-engine audit trace showing facts used and scheme checks',
        caption: 'Inspectable Rule Trace · Fixed Code Rules + 3.6 s Response Time',
      },
    ],
    summary:
      'Distilled 5,163 Indian welfare eligibility clauses from a 120B teacher into a locally served 8-bit Qwen3-1.7B model matching teacher F1, wrapped in a deterministic rule engine and hybrid multilingual retriever.',
    metrics: [
      { label: 'Rule Extraction F1', value: '76.9%', sub: 'vs. 74.1% 120B teacher' },
      { label: 'Multilingual hit@1', value: '0.90', sub: 'up from 0.12 BM25' },
      { label: 'p50 Latency', value: '3.8 s', sub: 'down from 53 s (14×)' },
    ],
    highlights: [
      'Distilled 5,163 eligibility clauses from 5,137 scraped schemes—labelled by a 120B teacher and filtered by code checks plus a LangGraph auditor agent—into Qwen3-1.7B via LoRA, matching teacher quality (76.9% vs. 74.1% rule F1, zero wrong age/income limits) at 1/70th the parameters.',
      '8-bit quantization via Ollama delivered 3× faster inference with zero measured accuracy loss and zero API cost (4-bit dropped ~10 F1 and was rejected).',
      'Solved Hindi/Tamil/Hinglish retrieval failure: BM25 alone scored 0.12 hit@1 vs. 0.88 with multilingual embeddings and 0.90 with reciprocal-rank fusion (RRF); reduced LLM round trips to cut p50 latency 14× (53 s → 3.8 s).',
      'Restricted the LLM strictly to structured fact collection while delegating eligibility decisions to a deterministic rule engine and runtime guard blocking unconfirmed schemes; validated with 977 automated tests and LLM-as-judge evals.',
    ],
    methodology:
      'Decoupled language understanding from high-stakes policy arithmetic: automated teacher-student LoRA distillation with programmatic schema verification, followed by a strict boundary where the LLM extracts citizen attributes and deterministic code computes eligibility.',
    benchmarks: [
      {
        label: 'Eligibility rule F1 (60 reviewed test clauses)',
        beforeLabel: '120B Teacher',
        beforeValue: 74.1,
        afterLabel: 'Distilled Qwen3-1.7B (LoRA)',
        afterValue: 76.9,
        unit: '%',
        max: 100,
        highlight: 'cobalt',
      },
      {
        label: 'Hindi / Tamil / Hinglish retrieval hit@1',
        beforeLabel: 'BM25 only',
        beforeValue: 12,
        afterLabel: 'Hybrid + RRF Fusion',
        afterValue: 90,
        unit: '%',
        max: 100,
        highlight: 'cobalt',
      },
      {
        label: 'End-to-end p50 latency (lower is better)',
        beforeLabel: 'Multi-hop baseline',
        beforeValue: 53,
        afterLabel: 'Optimized + 8-bit Ollama',
        afterValue: 3.8,
        unit: ' s',
        max: 60,
        lowerIsBetter: true,
        highlight: 'cobalt',
      },
    ],
    takeaway:
      'Never let a probabilistic model decide legal or financial eligibility. Use small distilled models for extraction, and let deterministic code own the verdict.',
    tags: ['Qwen3-1.7B', 'LoRA Distillation', 'LangGraph', 'Ollama 8-bit', 'FastAPI', 'Next.js', 'RRF'],
  },
  {
    id: 'g-jepa',
    code: 'RES-03',
    title: 'G-JEPA',
    subtitle: 'Self-Supervised Molecular Subgraph Representation Learning',
    organization: 'Biomedical Lab · Shiv Nadar University',
    period: 'Sep 2026 – Present',
    category: 'research',
    accent: 'teal',
    statusBadge: 'Scaffold-Grouped CV',
    summary:
      'Adapted a pretrained molecular transformer to predict masked subgraph representations via an EMA target encoder and anchor regularization, improving drug-target binding affinity prediction and active retrieval under strict scaffold splits.',
    metrics: [
      { label: 'TYK2 RMSE', value: '0.975', sub: 'down from 1.033 (−5.6%)' },
      { label: 'Top-2% Recall', value: '35.5%', sub: 'up from 28.5%' },
      { label: 'Active AUROC', value: '0.925', sub: 'up from 0.904' },
    ],
    highlights: [
      'Adapted the pretrained GRASP encoder to predict masked molecular-subgraph latent representations using an exponential moving average (EMA) target encoder and weight regularization anchored to the original checkpoint.',
      'Evaluated strictly under scaffold-grouped cross-validation to prevent congeneric-series leakage between train and validation folds.',
      'Reduced TYK2 affinity RMSE from 1.033 to 0.975 (−5.6% over frozen GRASP) with a CLS + atom-mean readout.',
      'Boosted early-enrichment top-2% active-retrieval recall from 28.5% to 35.5% and AUROC from 0.904 to 0.925.',
    ],
    methodology:
      'Applied Joint-Embedding Predictive Architecture (JEPA) masking over chemical subgraphs in latent space rather than raw token reconstruction, stabilizing fine-tuning with an EMA teacher and L2 anchor penalty to preserve pretrained chemical priors.',
    benchmarks: [
      {
        label: 'TYK2 binding affinity RMSE (lower is better)',
        beforeLabel: 'Frozen GRASP',
        beforeValue: 1.033,
        afterLabel: 'G-JEPA (CLS + atom-mean)',
        afterValue: 0.975,
        unit: '',
        max: 1.2,
        lowerIsBetter: true,
        highlight: 'teal',
      },
      {
        label: 'Top-2% active-retrieval recall',
        beforeLabel: 'Frozen GRASP',
        beforeValue: 28.5,
        afterLabel: 'G-JEPA',
        afterValue: 35.5,
        unit: '%',
        max: 50,
        highlight: 'teal',
      },
      {
        label: 'Active-retrieval AUROC',
        beforeLabel: 'Frozen GRASP',
        beforeValue: 90.4,
        afterLabel: 'G-JEPA',
        afterValue: 92.5,
        unit: '%',
        max: 100,
        highlight: 'teal',
      },
    ],
    takeaway:
      'Latent subgraph prediction with anchor regularization sharpens scaffold-level generalization without destroying pretrained atomic features.',
    tags: ['PyTorch', 'JEPA', 'EMA Target Encoder', 'Scaffold CV', 'Drug Discovery'],
  },
  {
    id: 'triage-desk',
    code: 'SYS-02',
    title: 'Triage Desk',
    subtitle: 'Leakage-Audited IT Ticket Routing & Multi-Agent Escalation',
    organization: 'HCLTech · AI & LLM Intern',
    period: 'May 2026 – Jul 2026',
    category: 'systems',
    accent: 'cobalt',
    statusBadge: '20 ms CPU · 115 Tests',
    repoUrl: 'https://github.com/ice-user/triage-desk',
    repoLabel: 'ice-user/triage-desk',
    media: [
      {
        label: 'Ticket Inbox',
        src: '/images/projects/triage-inbox.webp',
        thumb: '/images/projects/triage-inbox-thumb.webp',
        alt: 'Triage Desk IT ticket inbox with auto-routing labels, AI draft reply, and activity audit log',
        caption: 'Triage Desk Inbox · 20 ms CPU Auto-Routing + Multi-Agent Escalation',
      },
      {
        label: 'System & Eval',
        src: '/images/projects/triage-about.webp',
        thumb: '/images/projects/triage-about-thumb.webp',
        alt: 'Triage Desk architecture and grouped cross-validation accuracy overview',
        caption: '4-Stage Routing Cascade & Grouped-CV Evaluation Benchmarks',
      },
    ],
    summary:
      'Built a production hybrid ticket router combining 20 ms CPU TF-IDF classification, 99.5% repeat-issue matching, and a streaming LangGraph multi-agent escalation pipeline—after exposing 13-point duplicate leakage in baseline benchmarks.',
    metrics: [
      { label: 'Held-out Routing', value: '80.5%', sub: '43% of 2,384 tickets · 20 ms' },
      { label: 'Repeat Matching', value: '99.5%', sub: 'over 9,536 past tickets' },
      { label: 'Leakage Exposed', value: '−13 pts', sub: '37% paraphrased duplicates' },
    ],
    highlights: [
      'Audited enterprise ticket data and discovered 37% were paraphrased duplicates, artificially inflating naive accuracy from 41% to 54%; enforced grouped cross-validation where TF-IDF beat keyword rules 40.9% vs. 31.0% on genuinely unseen issues.',
      'Built Triage Desk (FastAPI, scikit-learn, PostgreSQL) with PII masking: auto-routed 43% of 2,384 held-out tickets across 10 teams at 80.5% accuracy in ~20 ms on CPU, and matched repeat issues at 99.5% accuracy over 9,536 historical tickets.',
      'Engineered a LangGraph multi-agent escalation workflow (supervisor, dispatcher, reply-writer, reviewer on GPT-OSS-120B) with tool calling, structured outputs, reviewer feedback loops, and live SSE streaming.',
      'Shipped session auth, RBAC, audit trails, and a GitHub Actions CI/CD accuracy gate (≥75% accuracy, ruff, mypy) backed by 115 pytest tests at 87% coverage.',
    ],
    methodology:
      'Cascaded confidence routing: fast deterministic similarity lookup + calibrated linear classifier on CPU handles clear tickets in milliseconds, escalating only uncertain cases to a reviewed multi-agent graph with full CI quality gating.',
    benchmarks: [
      {
        label: 'Unseen-issue accuracy (grouped CV)',
        beforeLabel: 'Keyword rules',
        beforeValue: 31.0,
        afterLabel: 'TF-IDF classifier',
        afterValue: 40.9,
        unit: '%',
        max: 60,
        highlight: 'cobalt',
      },
      {
        label: 'High-confidence auto-routing accuracy (43% coverage)',
        afterLabel: 'Triage Desk (20 ms CPU)',
        afterValue: 80.5,
        unit: '%',
        max: 100,
        highlight: 'cobalt',
      },
      {
        label: 'Repeat-issue similarity match accuracy',
        afterLabel: '9,536-ticket index',
        afterValue: 99.5,
        unit: '%',
        max: 100,
        highlight: 'cobalt',
      },
    ],
    takeaway:
      'Before deploying an LLM, audit the data split and route the easy half in 20 ms on CPU. Reserve multi-agent compute strictly for the uncertain tail.',
    tags: ['FastAPI', 'scikit-learn', 'LangGraph', 'PostgreSQL', 'SSE Streaming', 'GitHub Actions', 'pytest'],
  },
  {
    id: 'margin-rag',
    code: 'SYS-03',
    title: 'Margin',
    subtitle: 'Citation-Verified Book Discovery RAG over 770K Passages',
    organization: 'Independent IR / RAG Project',
    period: '2026',
    category: 'systems',
    accent: 'amber',
    statusBadge: '770,622 Passages',
    summary:
      'Hybrid dense + lexical retrieval and BGE cross-encoder reranking across 1,000 books (770,622 passages) with strict citation verification against source text to reject unsupported answers.',
    metrics: [
      { label: 'Top-3 Book Hit', value: '10 / 12', sub: 'labelled discovery queries' },
      { label: 'Indexed Corpus', value: '770.6K', sub: 'passages · 1,000 books' },
      { label: 'Rerank Pool', value: 'Top 40', sub: 'BGE cross-encoder' },
    ],
    highlights: [
      'Indexed 770,622 passages across 1,000 full books, fusing MiniLM dense retrieval with BM25 lexical matching to capture both thematic intent and rare phrasing.',
      'Reranked top-40 fused candidates with a BGE cross-encoder, placing the target book in the top 3 for 10 of 12 labelled evaluation queries.',
      'Built a strict grounding and citation-validation layer: responses are constrained to at most six retrieved passages and every citation is programmatically checked against source text, refusing unsupported claims.',
    ],
    methodology:
      'Two-stage retrieval architecture pairing sparse BM25 + MiniLM bi-encoder fusion with cross-encoder reranking and post-generation textual entailment / exact-span citation validation.',
    benchmarks: [
      {
        label: 'Top-3 discovery accuracy (labelled benchmark)',
        afterLabel: 'Hybrid + BGE Reranker',
        afterValue: 83.3,
        unit: '%',
        max: 100,
        highlight: 'amber',
      },
    ],
    takeaway:
      'RAG fails silently when answers drift past retrieved spans—enforcing programmatic citation verification turns fluent guesses into explicit abstentions.',
    tags: ['Node.js', 'Python', 'MiniLM', 'BM25', 'BGE Cross-Encoder', 'RAG Evaluation'],
  },
];

export const NEGATIVE_RESULTS: NegativeResult[] = [
  {
    id: 'neg-dinov2',
    index: 'NOTE 01',
    project: 'IMD Optical Flow',
    title: 'DINOv2 inside RAFT under-measured cyclone motion',
    finding:
      'Replacing RAFT’s standard correlation encoder with DINOv2 degraded accuracy by 10–17% across 33 full-resolution INSAT satellite pairs and systematically underestimated displacement.',
    metric: '−10 to −17% worse',
    decision: 'Retained the standard encoder and invested in test-time physics refinement instead.',
  },
  {
    id: 'neg-4bit',
    index: 'NOTE 02',
    project: 'Sahayak Distillation',
    title: '4-bit quantization broke fine-grained eligibility rules',
    finding:
      'Aggressive 4-bit quantization on the distilled Qwen3-1.7B model dropped rule extraction quality by ~10 F1 points on numeric age and income constraints.',
    metric: '−10 F1 drop (rejected)',
    decision: 'Standardized on 8-bit Ollama serving: 3× speedup with zero measured accuracy loss.',
  },
  {
    id: 'neg-leakage',
    index: 'NOTE 03',
    project: 'HCLTech Triage Desk',
    title: '37% paraphrased duplicates inflated naive accuracy by +13 pts',
    finding:
      'Standard random train/test splits leaked reworded repeat tickets across folds, making baseline accuracy appear 54% when real unseen-issue accuracy was 41%.',
    metric: '54% → 41% true baseline',
    decision: 'Enforced grouped cross-validation and CI accuracy gates on deduplicated clusters.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-snu',
    role: 'Student Researcher',
    organization: 'Biomedical Lab, Shiv Nadar University',
    location: 'Delhi-NCR, India',
    period: 'Sep 2026 – Present',
    track: 'research',
    summary:
      'Investigating mechanistic interpretability (Mech-GRASP) and self-supervised subgraph representation learning (G-JEPA) for molecular transformers.',
    bullets: [
      'Trained 4,096-latent sparse autoencoders on 1.16M atom representations; isolated phenol-selective feature at 0.99999 AUROC and validated 4–37% causal ablation effects.',
      'Adapted GRASP with EMA-target JEPA subgraph prediction, reducing scaffold-grouped TYK2 RMSE by 5.6% (1.033 → 0.975) and lifting top-2% active recall from 28.5% to 35.5%.',
    ],
    stack: ['PyTorch', 'Sparse Autoencoders', 'JEPA', 'OpenADMET', 'Scaffold CV'],
  },
  {
    id: 'exp-imd',
    role: 'Machine Learning Research Intern',
    organization: 'India Meteorological Department (IMD)',
    location: 'New Delhi, India',
    period: 'Jun 2026 – Jul 2026',
    track: 'research',
    summary:
      'Worked under a Senior Scientist on deep optical flow and physics-informed satellite wind-field estimation from INSAT-3D/3DS imagery. Manuscript in preparation for Mausam.',
    bullets: [
      'Built transfer-learned RAFT / NASA WindFlow pipeline achieving 6 m/s baseline RMSVD from 2 frames (down from 8), then cut unseen-day error 21–28% via label-free divergence–curl and advection priors.',
      'Produced 3.5–11× denser AMV wind fields validated against IMD AMVs and ERA5 reanalysis for the Oct 2025 Bay of Bengal cyclone; cut preprocessing 133× (4 s → 30 ms).',
    ],
    stack: ['PyTorch', 'RAFT', 'NASA WindFlow', 'ERA5', 'INSAT-3D/3DS'],
  },
  {
    id: 'exp-hcl',
    role: 'AI & LLM Developer Intern',
    organization: 'HCLTech',
    location: 'India',
    period: 'May 2026 – Jul 2026',
    track: 'systems',
    summary:
      'Built Triage Desk—a production hybrid ML + LangGraph multi-agent IT ticket routing system with strict leakage auditing and CI/CD quality gates.',
    bullets: [
      'Auto-routed 43% of 2,384 held-out tickets at 80.5% accuracy in ~20 ms on CPU and matched repeat issues at 99.5% over 9,536 tickets with PII masking.',
      'Built 4-agent LangGraph escalation pipeline on GPT-OSS-120B with SSE streaming, RBAC, audit logging, and 115 pytest tests (87% coverage) gated in GitHub Actions.',
    ],
    stack: ['FastAPI', 'scikit-learn', 'LangGraph', 'PostgreSQL', 'GitHub Actions', 'pytest'],
  },
  {
    id: 'exp-toyota',
    role: 'Engineering Intern',
    organization: 'Toyota Tsusho Nexty Electronics Corporation',
    location: 'Noida, India',
    period: 'Jun 2025 – Jul 2025',
    track: 'systems',
    repoUrl: 'https://github.com/ice-user/GUI-tle-9893',
    summary:
      'Delivered an embedded-controller hardware validation desktop application adopted internally by Toyota R&D engineering teams.',
    bullets: [
      'Engineered a Python / PySide6 validation suite featuring four live diagnostic dashboards, an interactive UART frame editor, 1 Mbps UART communication, and Modbus protocol support.',
    ],
    stack: ['Python', 'PySide6', 'UART (1 Mbps)', 'Modbus', 'Embedded Systems'],
  },
];

export interface OssContribution {
  repo: string;
  pr: string;
  url: string;
  date: string;
  badge: string;
  detail: string;
}

export const OSS_CONTRIBUTIONS: OssContribution[] = [
  {
    repo: 'Intugle/data-tools',
    pr: 'PR #155',
    url: 'https://github.com/Intugle/data-tools/pull/155',
    date: 'Nov 2025',
    badge: '#2 Sprint',
    detail: 'Merged full SQLite adapter (SQL execution, DataFrame conversion, profiling, table creation) with tests.',
  },
  {
    repo: 'quinn-rs/quinn',
    pr: 'PR #2423',
    url: 'https://github.com/quinn-rs/quinn/pull/2423',
    date: 'Oct 2025',
    badge: 'Rust · QUIC',
    detail: 'Fixed 32-bit (i386) Debian CI floating-point rounding failure in connection pacing tests (±1 ns tolerance).',
  },
  {
    repo: 'CodeGraphContext',
    pr: 'PR #449',
    url: 'https://github.com/CodeGraphContext/CodeGraphContext/pull/449',
    date: 'Jan 2026',
    badge: 'MCP · Python',
    detail: 'Added Windows runtime guard for FalkorDB and fixed conditional dependency packaging.',
  },
  {
    repo: 'im-anishraj/arnio',
    pr: 'PR #1033 & #341',
    url: 'https://github.com/im-anishraj/arnio/pull/1033',
    date: 'May 2026',
    badge: '2 Merged PRs',
    detail: 'Added Apache Arrow API & dtype detection (#1033) and made the custom pipeline step registry thread-safe (#341).',
  },
];

export const HONORS = [
  {
    title: 'Amazon ML Challenge 2026',
    badge: 'Top 1000 Team',
  },
  {
    title: 'HackData 2025 (SNU)',
    badge: 'Top 5 Finalist',
  },
];

export const OPEN_SOURCE_AND_AWARDS = [
  {
    kind: 'Open Source',
    title: 'Intugle/data-tools — PR #155',
    date: 'Nov 2025',
    detail:
      'Merged a full SQLite adapter (SQL execution, DataFrame conversion, profiling, table creation) with automated tests; ranked 2nd contributor of the sprint.',
    badge: '#2 Sprint Contributor',
  },
  {
    kind: 'Competition',
    title: 'Amazon ML Challenge 2026',
    date: '2026',
    detail: 'Finished among the Top 1,000 teams nationwide in Amazon’s annual applied machine learning challenge.',
    badge: 'Top 1000 Team',
  },
  {
    kind: 'Hackathon',
    title: 'HackData 2025',
    date: '2025',
    detail: 'Placed Top 5 overall at Shiv Nadar University’s flagship hackathon.',
    badge: 'Top 5 Finalist',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: '01',
    title: 'Research Methods',
    items: [
      'Sparse Autoencoders',
      'Causal Feature Ablation',
      'Self-Supervised Learning (JEPA, EMA)',
      'Optical Flow (RAFT)',
      'LoRA / PEFT Distillation',
      'Quantization',
      'Scaffold & Grouped CV',
      'Retrieval Eval (hit@k, MRR)',
    ],
  },
  {
    code: '02',
    title: 'LLMs & Agent Systems',
    items: [
      'Multi-Agent Systems',
      'LangGraph & LangChain',
      'Tool Calling & Structured Outputs',
      'Hybrid RAG & RRF Fusion',
      'Cross-Encoder Reranking',
      'Deterministic Guardrails',
      'LLM-as-Judge Evaluation',
      'Ollama Local Serving',
    ],
  },
  {
    code: '03',
    title: 'Machine Learning Stack',
    items: [
      'PyTorch',
      'Hugging Face Transformers',
      'scikit-learn',
      'FAISS',
      'Computer Vision',
      'NumPy',
      'pandas',
    ],
  },
  {
    code: '04',
    title: 'Systems & Engineering',
    items: [
      'Python',
      'TypeScript',
      'SQL',
      'C++',
      'FastAPI',
      'PostgreSQL',
      'Next.js & Node.js',
      'Docker & Linux',
      'pytest & GitHub Actions',
    ],
  },
];
