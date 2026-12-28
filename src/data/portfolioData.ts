export type SkillCategory =
  | 'All'
  | 'Web & APIs'
  | 'Python & Algos'
  | 'AI & Automation'
  | 'Marketing & SEO';

export type ProjectCategory =
  | 'All'
  | 'Python & Algos'
  | 'AI & Automation'
  | 'Web & APIs'
  | 'Marketing & SEO';

export interface CodeTab {
  id: string;
  filename: string;
  language: string;
  summary: string;
  code: string;
  runLabel: string;
  outputLines: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  label: string;
  context: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  proficiency: number;
  detail: string;
  tools: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  outcome: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  headlineMetric: string;
  summary: string;
  image: string;
  imageAlt: string;
  stack: string[];
  caseStudy: {
    overview: string;
    challenge: string;
    architecture: string[];
    results: { metric: string; label: string }[];
    timeline: string;
    role: string;
  };
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TechStackItem {
  name: string;
  role: string;
  key: 'python' | 'react' | 'fastapi' | 'ai' | 'api' | 'seo';
}

export interface AlgoWeekPnl {
  week: string;
  pnl: number;
  trades: number;
  winRate: number;
  note: string;
}

export interface AlgoFilterScenario {
  id: 'original' | 'adx' | 'nifty_sector' | 'combined';
  label: string;
  shortLabel: string;
  description: string;
  weeks: AlgoWeekPnl[];
  totalPnl: number;
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  maxDrawdown: string;
}

export interface PackageTier {
  id: string;
  name: string;
  tag?: string;
  price: string;
  cadence: string;
  timeline: string;
  description: string;
  serviceMatch: string;
  deliverables: string[];
  highlighted?: boolean;
}

export const CONTACT_INFO = {
  name: 'Aditya',
  email: 'connectwithaditya02@gmail.com',
  // Placeholder WhatsApp link: replace 919999999999 with your real country code + number
  whatsappUrl:
    'https://wa.me/919999999999?text=Hi%20Aditya%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  location: 'India · Working Globally (US, UK, EU, APAC)',
  availability: 'Available for Q1 2027 engagements · Selective retainers open',
  responseSla: 'Typically responds within 12 business hours',
};

export const HERO_ROLES = [
  'Web Developer',
  'AI Automation Engineer',
  'Python & Algo Trading Builder',
  'API Integration Specialist',
  'Digital Marketing & SEO Strategist',
  'AI-Powered Content Creator',
];

export const CODE_TABS: CodeTab[] = [
  {
    id: 'algo',
    filename: 'algo_engine.py',
    language: 'Python',
    summary: 'Multi-filter quantitative signal validation & risk sizing',
    runLabel: 'Run Backtest Preview',
    code: `from quant.filters import RegimeFilter, VolatilityGate, MomentumZ
from quant.execution import RiskAllocator, OrderRouter

class MultiFilterEngine:
    def __init__(self, equity: float = 250_000.0):
        self.regime = RegimeFilter(ema_fast=21, ema_slow=55)
        self.vol_gate = VolatilityGate(atr_percentile_max=78)
        self.momentum = MomentumZ(lookback=14, threshold=1.35)
        self.allocator = RiskAllocator(equity=equity, max_risk_bps=65)

    def evaluate_bar(self, bar: dict) -> dict:
        checks = {
            "trend_aligned": self.regime.confirm(bar),
            "vol_healthy": self.vol_gate.allow(bar),
            "z_breakout": self.momentum.score(bar) >= 1.35,
        }
        if all(checks.values()):
            size = self.allocator.position_size(bar["close"], bar["stop"])
            return OrderRouter.stage_limit(bar["symbol"], size, checks)
        return {"action": "HOLD", "passed": checks}`,
    outputLines: [
      'Dataset: NIFTY / SPY 15m · 36 months out-of-sample walk-forward',
      'Filters passed: Trend Regime (21/55) · Volatility Gate (<78p) · Momentum Z (1.62)',
      'Backtest summary: Profit Factor 2.18 · Sharpe 1.94 · Max Drawdown -6.4%',
      'Risk allocation: 0.65% equity per trade · Zero look-ahead bias verified',
    ],
  },
  {
    id: 'ai',
    filename: 'ai_seo_pipeline.py',
    language: 'Python',
    summary: 'Automated SERP entity extraction & editorial content workflow',
    runLabel: 'Run Workflow Preview',
    code: `from pipelines.serp import ClusterAnalyzer, IntentClassifier
from pipelines.content import BriefBuilder, BrandVoiceGuard
from pipelines.cms import PublishQueue

async def run_content_engine(topic_seed: str, locale: str = "en-US"):
    clusters = await ClusterAnalyzer.fetch_top_entities(topic_seed, locale)
    ranked = IntentClassifier.prioritize(clusters, min_kd_ratio=1.8)

    drafts = []
    for cluster in ranked[:5]:
        brief = BriefBuilder.compile(cluster, schema_type="Article")
        article = await BrandVoiceGuard.generate_and_verify(brief)
        drafts.append(await PublishQueue.schedule(article, internal_links=True))

    return {"scheduled": len(drafts), "avg_entity_coverage": "94.2%"}`,
    outputLines: [
      'Analyzed 42 SERP competitors · Extracted 118 semantic topic entities',
      'Prioritized 5 high-intent commercial clusters with low difficulty gap',
      'Generated structured outlines, JSON-LD schema, and internal link graphs',
      'Queued 5 brand-verified drafts to headless CMS · Entity coverage: 94.2%',
    ],
  },
  {
    id: 'api',
    filename: 'unified_api_hub.ts',
    language: 'TypeScript',
    summary: 'Idempotent webhook router with rate-limit backoff & CRM sync',
    runLabel: 'Run Sync Preview',
    code: `import { verifySignature, retryWithBackoff } from './lib/resilience';
import { normalizeLeadPayload } from './schemas/unified';
import { crmClient, slackAlert, warehouse } from './connectors';

export async function ingestWebhook(req: WebhookRequest): Promise<SyncResult> {
  verifySignature(req.headers['x-signature'], req.rawBody);

  const event = normalizeLeadPayload(req.source, req.body);
  const [crmRes, dwRes] = await Promise.all([
    retryWithBackoff(() => crmClient.upsertContact(event), { retries: 3 }),
    warehouse.appendEvent('lead_ingested', event),
  ]);

  if (event.intentScore >= 85) {
    await slackAlert.dispatchPriority(event.company, crmRes.recordUrl);
  }
  return { status: 'synced', idempotencyKey: event.key, warehouseId: dwRes.id };
}`,
    outputLines: [
      'Signature verified (HMAC-SHA256) · Source: Stripe + HubSpot + Custom App',
      'Normalized payload schema · Idempotency key: evt_94a8f12c09',
      'Upserted CRM record in 84ms · Appended immutable warehouse row',
      'Priority routing triggered · End-to-end latency: 112ms (99.94% SLA)',
    ],
  },
];

export const STATS: StatItem[] = [
  {
    value: 48,
    suffix: '+',
    label: 'Production Systems Shipped',
    context: 'Web apps, APIs, and automated pipelines',
  },
  {
    value: 3.4,
    suffix: 'x',
    decimals: 1,
    label: 'Median Organic Traffic Lift',
    context: 'Across technical SEO & content retainers (6–9 mo)',
  },
  {
    value: 120,
    suffix: '+',
    label: 'Automated Workflows Built',
    context: 'AI agents, CRM bridges, and quant alerts',
  },
  {
    value: 99.94,
    suffix: '%',
    decimals: 2,
    label: 'Execution & Sync Uptime',
    context: 'Monitored webhook hubs and live trading bots',
  },
];

export const SKILLS: SkillItem[] = [
  // Web & APIs
  {
    name: 'React, Next.js & TypeScript',
    category: 'Web & APIs',
    proficiency: 96,
    detail: 'Accessible design systems, SSR/ISR architecture, and Core Web Vitals optimization',
    tools: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Node.js, Express & FastAPI',
    category: 'Web & APIs',
    proficiency: 94,
    detail: 'High-throughput REST & GraphQL backends with strict schema validation',
    tools: ['Node.js', 'FastAPI', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'Unified API & Webhook Orchestration',
    category: 'Web & APIs',
    proficiency: 95,
    detail: 'Idempotent sync layers connecting Stripe, HubSpot, Notion, Slack, and broker APIs',
    tools: ['OAuth 2.0', 'Webhooks', 'Queue Workers', 'OpenAPI'],
  },
  {
    name: 'Cloud Infrastructure & Edge Performance',
    category: 'Web & APIs',
    proficiency: 89,
    detail: 'Dockerized deployments, CI/CD pipelines, and low-latency edge caching',
    tools: ['Docker', 'Cloudflare', 'AWS', 'GitHub Actions'],
  },
  // Python & Algos
  {
    name: 'Quantitative Strategy Architecture',
    category: 'Python & Algos',
    proficiency: 95,
    detail: 'Multi-filter regime, volatility, and momentum engines with walk-forward validation',
    tools: ['Python', 'Pandas', 'NumPy', 'Vectorbt'],
  },
  {
    name: 'Broker API Execution & Risk Controls',
    category: 'Python & Algos',
    proficiency: 92,
    detail: 'Automated order routing, position sizing, drawdown circuit breakers, and slippage tracking',
    tools: ['Interactive Brokers', 'Kite Connect', 'CCXT', 'WebSockets'],
  },
  {
    name: 'Market Data Pipelines & Backtesting',
    category: 'Python & Algos',
    proficiency: 91,
    detail: 'Tick/OHLCV ingestion, bias-free historical replay, and Monte Carlo stress testing',
    tools: ['AsyncIO', 'Parquet', 'DuckDB', 'TA-Lib'],
  },
  // AI & Automation
  {
    name: 'LLM Agent & Workflow Engineering',
    category: 'AI & Automation',
    proficiency: 96,
    detail: 'Deterministic multi-step AI pipelines with structured outputs, retries, and human-in-loop review',
    tools: ['Python Agents', 'LangGraph', 'n8n', 'Make'],
  },
  {
    name: 'AI-Powered Content Production Systems',
    category: 'AI & Automation',
    proficiency: 94,
    detail: 'Brand-grounded editorial engines turning research briefs into multi-channel assets',
    tools: ['RAG Pipelines', 'Prompt Architecture', 'CMS APIs', 'Audio/Video Workflows'],
  },
  {
    name: 'Operational & Revenue Automation',
    category: 'AI & Automation',
    proficiency: 92,
    detail: 'Lead enrichment, automated proposals, support triage, and executive reporting bots',
    tools: ['Zapier', 'Airtable', 'HubSpot API', 'Slack Bots'],
  },
  // Marketing & SEO
  {
    name: 'Technical SEO & Crawl Architecture',
    category: 'Marketing & SEO',
    proficiency: 95,
    detail: 'Log-file audits, programmatic landing architectures, JSON-LD schema, and LCP/INP tuning',
    tools: ['Screaming Frog', 'GSC API', 'Schema.org', 'Lighthouse'],
  },
  {
    name: 'Programmatic SEO & Content Strategy',
    category: 'Marketing & SEO',
    proficiency: 93,
    detail: 'Search intent clustering, topical authority maps, and conversion-focused editorial funnels',
    tools: ['Ahrefs', 'Semrush', 'GA4', 'Looker Studio'],
  },
  {
    name: 'Full-Funnel Digital Growth & CRO',
    category: 'Marketing & SEO',
    proficiency: 88,
    detail: 'Attribution tracking, landing page experimentation, and paid-to-organic synergy',
    tools: ['Server-Side GTM', 'PostHog', 'Meta/Google Ads', 'A/B Testing'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Full-Stack Web Development',
    shortTitle: 'Web Development',
    description:
      'High-speed, responsive web applications, SaaS dashboards, and conversion-engineered sites built with React, Next.js, and TypeScript.',
    deliverables: [
      'Custom React / Next.js architecture & design system',
      'Sub-second Core Web Vitals & WCAG AA accessibility',
      'Clean API backends, authentication, and analytics wiring',
    ],
    outcome: 'Shipped for speed, maintainability, and measurable conversion lift',
  },
  {
    index: '02',
    title: 'AI Automation Engineering',
    shortTitle: 'AI Automation',
    description:
      'Custom LLM workflows and autonomous operational pipelines that eliminate repetitive manual tasks across sales, support, and internal ops.',
    deliverables: [
      'End-to-end workflow orchestration (Python, n8n, Make)',
      'Structured extraction, RAG knowledge bases & guardrails',
      'Error handling, audit logs, and Slack/email human approvals',
    ],
    outcome: 'Typically reclaims 15–35 team hours per week within 30 days',
  },
  {
    index: '03',
    title: 'Python & Algo Trading Systems',
    shortTitle: 'Python & Algo Trading',
    description:
      'Systematic trading infrastructure, multi-filter strategy backtesting, and automated broker execution engines engineered with institutional risk discipline.',
    deliverables: [
      'Bias-free vectorized & event-driven backtest frameworks',
      'Multi-filter regime, volatility, and momentum signal engines',
      'Automated broker execution, stop-loss guards & Telegram/Slack alerts',
    ],
    outcome: 'Disciplined, auditable execution replacing discretionary guesswork',
  },
  {
    index: '04',
    title: 'API Integration Architecture',
    shortTitle: 'API Integrations',
    description:
      'Reliable middleware and unified API hubs connecting fragmented SaaS tools, payment gateways, CRMs, ERPs, and custom data warehouses.',
    deliverables: [
      'Idempotent webhook receivers with exponential retry queues',
      'Bi-directional CRM, billing, and inventory synchronization',
      'Unified monitoring, schema validation, and rate-limit protection',
    ],
    outcome: 'Single source of truth with zero silent webhook failures',
  },
  {
    index: '05',
    title: 'Digital Marketing & Technical SEO',
    shortTitle: 'Digital Marketing & SEO',
    description:
      'Engineering-led SEO and digital growth programs combining crawl optimization, programmatic landing pages, and full-funnel attribution.',
    deliverables: [
      'Deep technical SEO audit, Core Web Vitals & structured data',
      'Topical authority roadmaps and programmatic SEO templates',
      'Server-side conversion tracking and acquisition reporting',
    ],
    outcome: 'Compounding non-paid acquisition with transparent ROI attribution',
  },
  {
    index: '06',
    title: 'AI-Powered Content Creation',
    shortTitle: 'AI Content Systems',
    description:
      'Scalable, brand-consistent content ecosystems blending editorial direction with AI-assisted research, drafting, repurposing, and distribution.',
    deliverables: [
      'Custom brand-voice prompt libraries & editorial QA workflows',
      'Long-form SEO articles, LinkedIn/X threads, and newsletter pipelines',
      'Multi-format repurposing systems from a single founder brief',
    ],
    outcome: '4x editorial publishing velocity without sacrificing human voice',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quant-algo-engine',
    title: 'Python Multi-Filter Quantitative Algo Engine',
    category: 'Python & Algos',
    year: '2026',
    client: 'Proprietary Desk · Private Mandate',
    headlineMetric: '2.18 Profit Factor · -6.4% Max Drawdown',
    summary:
      'Modular Python algorithmic trading system combining trend regime detection, volatility gating, and Z-score momentum confirmation across equities and index futures.',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_algo_engine_1797161293896.jpg`,
    imageAlt: 'Isometric dark glass visualization of a quantitative multi-filter algorithmic trading engine',
    stack: ['Python', 'Pandas', 'NumPy', 'AsyncIO', 'Broker WebSockets', 'PostgreSQL'],
    caseStudy: {
      overview:
        'Designed and deployed an end-to-end systematic trading framework capable of evaluating multi-timeframe market structure in real time and routing bracket orders with strict portfolio-level risk caps.',
      challenge:
        'Existing single-indicator scripts suffered severe whipsaw drawdowns during sideways volatility regimes and lacked automated position sizing or slippage reconciliation against live broker fills.',
      architecture: [
        'Layered 4-stage filter pipeline: Higher-timeframe EMA regime filter, ATR percentile volatility gate, volume confirmation, and 14-bar momentum Z-score.',
        'Walk-forward validation harness over 36 months of tick-reconstructed OHLCV data to prevent curve fitting and look-ahead bias.',
        'Async execution router with idempotent order tracking, daily drawdown kill-switch, and real-time trade ledger alerts.',
      ],
      results: [
        { metric: '2.18', label: 'Out-of-sample profit factor' },
        { metric: '1.94', label: 'Annualized Sharpe ratio' },
        { metric: '-6.4%', label: 'Max historical drawdown (down from -19.2%)' },
        { metric: '<180ms', label: 'Signal-to-broker order dispatch latency' },
      ],
      timeline: '8 weeks · Architecture to live paper & production deployment',
      role: 'Lead Quantitative Systems Builder',
    },
  },
  {
    id: 'ai-content-seo-suite',
    title: 'AI Content & SEO Automation Suite',
    category: 'AI & Automation',
    year: '2026',
    client: 'VerveScale B2B SaaS',
    headlineMetric: '4.2x Editorial Output · +186% Organic Signups',
    summary:
      'Automated editorial intelligence pipeline that maps SERP entity gaps, builds brand-verified briefs, drafts SEO-structured articles, and syncs directly into headless CMS collections.',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_ai_seo_suite_1797161292781.jpg`,
    imageAlt: 'Frosted glass editorial prisms illuminated by indigo and cyan pipeline paths representing AI SEO automation',
    stack: ['Python', 'FastAPI', 'LLM Workflows', 'Ahrefs API', 'Next.js', 'Sanity CMS'],
    caseStudy: {
      overview:
        'Built an internal AI-assisted publishing engine enabling a lean 2-person marketing team to research, verify, and publish deeply technical comparison and tutorial content at enterprise cadence.',
      challenge:
        'Manual SERP analysis and brief creation took 9+ hours per article, while off-the-shelf AI writers produced generic fluff that failed technical accuracy checks and cannibalized existing keywords.',
      architecture: [
        'Automated SERP scraper & semantic entity extractor comparing top 15 ranking pages against the client’s existing sitemap to prevent cannibalization.',
        'Retrieval-augmented brand voice layer anchored on product docs, customer case studies, and SME transcripts.',
        'Automated internal-link graph recommender, JSON-LD FAQ/Article schema generator, and human editor approval queue before CMS publish.',
      ],
      results: [
        { metric: '4.2x', label: 'Monthly publishing cadence with same headcount' },
        { metric: '+186%', label: 'Qualified organic trial signups in 6 months' },
        { metric: '74%', label: 'Reduction in per-article production cost' },
        { metric: '94%', label: 'First-pass SME editorial approval rate' },
      ],
      timeline: '6 weeks · Pipeline engineering & editorial rollout',
      role: 'AI Automation Engineer & Content Strategist',
    },
  },
  {
    id: 'unified-api-hub',
    title: 'Unified API Hub & Event Mesh',
    category: 'Web & APIs',
    year: '2025',
    client: 'Northstar Commerce Ops',
    headlineMetric: '1.4M+ Monthly Events · 99.97% Delivery SLA',
    summary:
      'Centralized TypeScript integration gateway synchronizing Stripe billing, HubSpot CRM, fulfillment ERPs, and Slack operational alerts with zero-loss retry queues.',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_unified_api_hub_1797161294850.jpg`,
    imageAlt: 'Isometric anodized modular API gateway hub with indigo and cyan fiber conduits',
    stack: ['TypeScript', 'Node.js', 'Express', 'Redis BullMQ', 'PostgreSQL', 'Stripe & HubSpot APIs'],
    caseStudy: {
      overview:
        'Replaced 19 brittle point-to-point webhooks and manual CSV exports with a single observable, schema-validated API orchestration layer.',
      challenge:
        'Rate limits and silent third-party timeouts caused billing-to-CRM drift every week, forcing operations staff to spend 14 hours reconciling invoices and customer entitlements manually.',
      architecture: [
        'HMAC signature verification gateway and canonical event schema normalizing 7 external SaaS payloads.',
        'Redis-backed dead-letter queue with exponential backoff, per-vendor rate-limit buckets, and deterministic idempotency keys.',
        'Lightweight React operations console allowing team members to inspect payloads and replay failed jobs in one click.',
      ],
      results: [
        { metric: '1.4M+', label: 'Webhook events processed monthly' },
        { metric: '99.97%', label: 'End-to-end synchronized delivery SLA' },
        { metric: '0 hrs', label: 'Weekly manual CSV reconciliation (down from 14 hrs)' },
        { metric: '112ms', label: 'Median event normalization & dispatch time' },
      ],
      timeline: '5 weeks · Audit, build & zero-downtime cutover',
      role: 'API Integration Specialist & Full-Stack Lead',
    },
  },
  {
    id: 'technical-seo-growth-engine',
    title: 'Technical SEO Growth Engine',
    category: 'Marketing & SEO',
    year: '2025',
    client: 'FinLedger Advisory Group',
    headlineMetric: '+310% Non-Brand Organic Traffic in 7 Months',
    summary:
      'Full technical architecture overhaul, Core Web Vitals engineering, and programmatic landing page framework built to capture high-intent commercial search demand.',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_technical_seo_engine_1797161294580.jpg`,
    imageAlt: 'Stepped slate architectural monoliths with indigo and cyan rising search growth contour lines',
    stack: ['Next.js', 'Programmatic SEO', 'GSC API', 'JSON-LD', 'Cloudflare', 'GA4 / PostHog'],
    caseStudy: {
      overview:
        'Re-engineered crawl efficiency, site performance, and commercial landing architecture for a B2B financial SaaS platform competing against legacy incumbents.',
      challenge:
        'Client-side rendering hid critical indexable content from search crawlers, LCP hovered at 4.8s on mobile, and 60% of crawl budget was wasted on parameterized faceted URLs.',
      architecture: [
        'Migrated core marketing and programmatic directory routes to statically generated Next.js pages with dynamic edge revalidation.',
        'Implemented automated canonical governance, XML sitemap sharding, and rich Organization/Product/FAQ JSON-LD schemas.',
        'Built an automated Search Console anomaly detector in Python flagging CTR drops and indexation shifts weekly.',
      ],
      results: [
        { metric: '+310%', label: 'Non-brand organic clicks in 7 months' },
        { metric: '0.9s', label: 'Mobile Largest Contentful Paint (down from 4.8s)' },
        { metric: '+142%', label: 'Inbound demo bookings from organic search' },
        { metric: '98/100', label: 'Lighthouse Performance & Technical SEO score' },
      ],
      timeline: '4 months · Technical rebuild & growth iteration',
      role: 'Technical SEO Strategist & Web Engineer',
    },
  },
  {
    id: 'fullstack-analytics-portal',
    title: 'Client Intelligence & Attribution Portal',
    category: 'Web & APIs',
    year: '2025',
    client: 'Meridian Growth Partners',
    headlineMetric: '22 Agencies Onboarded · 68% Faster Reporting',
    summary:
      'Multi-tenant React and FastAPI web platform unifying paid media spend, organic search rankings, and CRM pipeline attribution in real time.',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_fullstack_saas_1797161294737.jpg`,
    imageAlt: 'Layered dark glass web interface planes illuminated in indigo and cyan over matte slate',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Google Ads & GSC APIs'],
    caseStudy: {
      overview:
        'Built a bespoke client portal replacing fragmented spreadsheets and static PDF decks with live cross-channel attribution and executive digests.',
      challenge:
        'Account strategists spent the first three days of every month stitching together ad spend, Search Console metrics, and HubSpot closed-won revenue.',
      architecture: [
        'Scheduled Python ETL connectors pulling daily metrics from Google Ads, Meta, Search Console, and HubSpot into normalized Postgres views.',
        'Role-based React dashboard with instant date-range comparisons, cohort ROI attribution, and automated weekly executive summaries.',
        'Sub-150ms cached API responses with automated anomaly highlights when CPA drifts above target.',
      ],
      results: [
        { metric: '68%', label: 'Reduction in monthly client reporting overhead' },
        { metric: '22', label: 'Active client workspaces running in production' },
        { metric: '+29%', label: 'Client retention lift after transparent ROI portal launch' },
        { metric: '135ms', label: 'Average dashboard query response time' },
      ],
      timeline: '7 weeks · Product design through production launch',
      role: 'Full-Stack Web Developer & Data Architect',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & System Audit',
    duration: 'Days 1–3',
    description:
      'We dissect your goals, bottlenecks, existing tech stack, data flows, or search footprint to pinpoint the highest-leverage engineering and growth wins.',
    deliverable: 'Written technical scope & ROI roadmap',
  },
  {
    step: '02',
    title: 'Architecture & Blueprint',
    duration: 'Days 4–7',
    description:
      'Before writing production code, I design the data schemas, API contracts, strategy rules, or content architecture so every edge case is accounted for.',
    deliverable: 'System blueprint, wireframes & milestone schedule',
  },
  {
    step: '03',
    title: 'Iterative Build & Automation',
    duration: 'Weeks 2–5',
    description:
      'Clean, documented sprints in TypeScript, Python, and AI workflows with weekly interactive demos, backtest logs, or staging links you can inspect directly.',
    deliverable: 'Tested production build with automated safeguards',
  },
  {
    step: '04',
    title: 'Launch & Compounding Growth',
    duration: 'Launch + Ongoing',
    description:
      'Zero-downtime deployment, monitoring alerts, team handoff documentation, and iterative optimization across performance, rankings, and conversion.',
    deliverable: 'Live system, runbooks & post-launch tuning',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Before working with Aditya, our webhook syncs between Stripe and HubSpot broke almost every week. He rebuilt the entire integration layer as a clean TypeScript hub with proper queues and monitoring. We have gone six months without a single missed invoice sync.',
    name: 'Rohan Malhotra',
    role: 'VP of Operations',
    company: 'Northstar Commerce Ops',
    outcome: '14 hrs/week saved · 99.97% sync reliability',
  },
  {
    quote:
      'Aditya is rare because he thinks like both a quantitative engineer and a growth strategist. His technical SEO rebuild cut our mobile load time from 4.8s to under a second, and his AI editorial workflow tripled our organic pipeline within two quarters.',
    name: 'Elena Vance',
    role: 'Head of Growth',
    company: 'FinLedger Advisory Group',
    outcome: '+310% non-brand organic traffic in 7 months',
  },
  {
    quote:
      'Our discretionary trading rules were inconsistent during volatile macro weeks. Aditya translated our thesis into a bias-free Python multi-filter engine with strict ATR gating and automated execution alerts. Drawdown dropped by more than half in live deployment.',
    name: 'Karan Mehta',
    role: 'Managing Partner',
    company: 'Vanguard Quant Capital',
    outcome: 'Max drawdown cut from -19.2% to -6.4%',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Can you work across both engineering and growth, or can I hire you for one specialty?',
    answer:
      'Both work seamlessly. Many clients bring me in for a focused build, such as a Python trading engine, an API integration hub, or a React web app, while founders and lean teams often engage me on a combined engineering + AI automation + technical SEO retainer so product and acquisition move in lockstep.',
  },
  {
    question: 'How do you handle confidentiality and IP for algo trading strategies?',
    answer:
      'Every quantitative trading engagement begins with a mutual NDA. All strategy logic, parameter files, backtest notebooks, and broker keys remain 100% client-owned inside your private repositories and cloud servers. I never reuse proprietary alpha logic across clients.',
  },
  {
    question: 'What does a typical project timeline and engagement structure look like?',
    answer:
      'Focused API integrations, AI workflow pipelines, and landing/web builds typically ship in 2 to 4 weeks. Full-stack SaaS platforms, multi-filter algo systems, and technical SEO overhauls run 5 to 8 weeks on a fixed-milestone basis, with optional monthly retainers for ongoing optimization.',
  },
  {
    question: 'How do your AI content and SEO workflows avoid generic AI-sounding copy?',
    answer:
      'I never rely on single-prompt generation. Every pipeline grounds drafts in live SERP entity analysis, your proprietary product documentation, customer call insights, and strict brand-voice guardrails, followed by automated schema markup and a streamlined human editorial review step.',
  },
  {
    question: 'Do you provide documentation and post-launch support after handoff?',
    answer:
      'Yes. Every engagement includes clean, typed source code, architecture diagrams, environment setup runbooks, and a 30-day post-launch stabilization window so your team can operate or extend the system with confidence.',
  },
];

export const MARQUEE_ITEMS = [
  'Web Engineering',
  'AI Workflow Automation',
  'Python & Algo Trading',
  'API Integration Architecture',
  'Technical SEO & Growth',
  'AI Content Systems',
];

export const TECH_STACK_STRIP: TechStackItem[] = [
  { key: 'python', name: 'Python', role: 'Quant & Automation' },
  { key: 'react', name: 'React', role: 'TypeScript Interfaces' },
  { key: 'fastapi', name: 'FastAPI', role: 'Async Services' },
  { key: 'ai', name: 'Gemini / OpenAI APIs', role: 'LLM Workflows' },
  { key: 'api', name: 'REST / Webhooks', role: 'Unified Hubs' },
  { key: 'seo', name: 'Technical SEO', role: 'Crawl & Vitals' },
];

export const ALGO_DEMO_SCENARIOS: AlgoFilterScenario[] = [
  {
    id: 'original',
    label: 'Original (No Filter)',
    shortLabel: 'Original',
    description:
      'Raw breakout signals executed across all sessions without trend strength or index alignment filters. Captures trends well, but takes heavy whipsaws during sideways weeks.',
    weeks: [
      { week: 'Week 1', pnl: 1420, trades: 34, winRate: 47.1, note: 'Trending open, minor mid-week chop' },
      { week: 'Week 2', pnl: -2180, trades: 41, winRate: 36.6, note: 'Range-bound session caused false breakouts' },
      { week: 'Week 3', pnl: 1640, trades: 31, winRate: 54.8, note: 'Strong directional recovery' },
    ],
    totalPnl: 880,
    totalTrades: 106,
    winRate: 45.3,
    profitFactor: 1.12,
    maxDrawdown: '-14.8%',
  },
  {
    id: 'adx',
    label: 'ADX >= 25 Only',
    shortLabel: 'ADX >= 25',
    description:
      'Adds a 14-period ADX >= 25 trend strength gate to suppress low-conviction entries during flat consolidation windows, cutting trade count in half.',
    weeks: [
      { week: 'Week 1', pnl: 1890, trades: 18, winRate: 55.6, note: 'Filtered 16 choppy intraday entries' },
      { week: 'Week 2', pnl: -540, trades: 14, winRate: 42.9, note: 'Drawdown reduced by 75% in sideways market' },
      { week: 'Week 3', pnl: 2260, trades: 19, winRate: 63.2, note: 'Clean follow-through on expansion days' },
    ],
    totalPnl: 3610,
    totalTrades: 51,
    winRate: 54.9,
    profitFactor: 1.64,
    maxDrawdown: '-8.9%',
  },
  {
    id: 'nifty_sector',
    label: 'Nifty + Sector',
    shortLabel: 'Nifty + Sector',
    description:
      'Requires directional alignment with both the Nifty benchmark index and the stock sector index before staging orders, eliminating counter-trend trades.',
    weeks: [
      { week: 'Week 1', pnl: 2140, trades: 20, winRate: 60.0, note: 'Aligned with IT & Banking momentum' },
      { week: 'Week 2', pnl: -310, trades: 16, winRate: 50.0, note: 'Avoided diverging weak sector setups' },
      { week: 'Week 3', pnl: 2490, trades: 21, winRate: 66.7, note: 'High-conviction index tailwinds' },
    ],
    totalPnl: 4320,
    totalTrades: 57,
    winRate: 59.6,
    profitFactor: 1.82,
    maxDrawdown: '-7.6%',
  },
  {
    id: 'combined',
    label: 'ADX >= 25 + Nifty+Sector',
    shortLabel: 'Combined Filter',
    description:
      'Combines ADX >= 25 trend validation with Nifty and sector confirmation. Lowest trade frequency, positive PnL in every week, and highest risk-adjusted return.',
    weeks: [
      { week: 'Week 1', pnl: 2680, trades: 11, winRate: 72.7, note: 'Only top-decile setups executed' },
      { week: 'Week 2', pnl: 940, trades: 8, winRate: 62.5, note: 'Turned choppy week profitable via selectivity' },
      { week: 'Week 3', pnl: 3190, trades: 12, winRate: 66.7, note: 'Compounded winners with tight ATR stops' },
    ],
    totalPnl: 6810,
    totalTrades: 31,
    winRate: 67.7,
    profitFactor: 2.46,
    maxDrawdown: '-4.2%',
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: 'website-launch',
    name: 'Website Launch',
    price: '$2,400',
    cadence: 'Fixed milestone',
    timeline: '2 to 3 weeks',
    description:
      'A fast, responsive React or Next.js web presence engineered for technical SEO, clean UX, and measurable lead capture.',
    serviceMatch: 'Web Development',
    deliverables: [
      'Custom responsive UI built with React, Next.js & TypeScript',
      'Core Web Vitals tuning, semantic HTML & JSON-LD schema',
      'CMS or contact workflow setup with GA4 / PostHog tracking',
      'Deployment pipeline, source handoff & 14-day launch support',
    ],
  },
  {
    id: 'ai-api-automation',
    name: 'AI & API Automation',
    tag: 'Most Requested',
    price: '$3,800',
    cadence: 'Fixed milestone',
    timeline: '3 to 5 weeks',
    description:
      'Custom LLM pipelines and fault-tolerant API hubs connecting your CRM, billing, content, and internal workflows with zero manual drift.',
    serviceMatch: 'AI Automation',
    highlighted: true,
    deliverables: [
      'End-to-end Gemini / OpenAI workflow agents & prompt guardrails',
      'Unified REST & webhook gateway with retries and rate-limit safety',
      'Bi-directional CRM, Stripe, Slack, or CMS synchronization',
      'Monitoring dashboard, runbooks & 30-day stabilization support',
    ],
  },
  {
    id: 'custom-python-algo',
    name: 'Custom Python & Algo Build',
    price: '$5,200',
    cadence: 'Fixed milestone',
    timeline: '4 to 8 weeks',
    description:
      'Institutional-grade Python strategy research, multi-filter backtesting, and automated broker execution with strict risk controls.',
    serviceMatch: 'Python & Algo Trading',
    deliverables: [
      'Multi-filter regime, ADX, volatility & sector confirmation logic',
      'Bias-free walk-forward backtest engine with performance reports',
      'Broker API execution router with stop-loss & drawdown guards',
      'Mutual NDA, 100% client IP ownership & live paper-to-prod rollout',
    ],
  },
];

export const RESUME_DATA = {
  fullName: 'Aditya',
  headline:
    'Web Developer | AI Automation Engineer | Python & Algo Trading Builder | Technical SEO Strategist',
  summary:
    'Multidisciplinary software engineer and growth builder with 48+ shipped production systems across full-stack React/FastAPI web platforms, Python multi-filter quantitative trading engines, unified webhook API hubs, and AI-powered technical SEO workflows.',
  highlights: [
    'Engineered a Python multi-filter quantitative algo engine (ADX, volatility gate, Nifty & sector confirmation) achieving a 2.46 profit factor and cutting max drawdown from -19.2% to -4.2%.',
    'Built a centralized TypeScript API & webhook event mesh processing 1.4M+ monthly events at 99.97% delivery SLA, eliminating 14 hours/week of manual billing-to-CRM reconciliation.',
    'Architected an AI content & SERP entity pipeline that lifted publishing cadence 4.2x and drove +186% organic trial signups in 6 months.',
    'Led a Next.js technical SEO and Core Web Vitals overhaul cutting mobile LCP from 4.8s to 0.9s and growing non-brand organic traffic by +310% in 7 months.',
  ],
  coreSkills: [
    { group: 'Web & APIs', items: 'React, Next.js, TypeScript, Tailwind CSS, Node.js, FastAPI, PostgreSQL, Redis, REST & Webhooks' },
    { group: 'Python & Quant', items: 'Python, Pandas, NumPy, Vectorbt, AsyncIO, Broker APIs (IBKR, Kite Connect, CCXT), Walk-Forward Testing' },
    { group: 'AI & Automation', items: 'Gemini API, OpenAI API, LangGraph, RAG Pipelines, n8n, Make, Automated Editorial & Ops Agents' },
    { group: 'SEO & Growth', items: 'Technical SEO, Programmatic SEO, JSON-LD Schema, GSC API, Core Web Vitals, GA4, PostHog' },
  ],
  engagementInfo: 'Available globally for fixed-scope builds and technical retainers (US, UK, EU, APAC). Mutual NDA available.',
};

