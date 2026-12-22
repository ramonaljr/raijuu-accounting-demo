export const BRAND = {
  name: "Aldergate Advisory",
  shortName: "Aldergate",
  tagline: "Disciplined tax strategy and fractional CFO counsel.",
  subheadline:
    "Proactive entity structuring, audit-ready monthly closes, and executive financial clarity for growing companies, venture-backed founders, and family offices.",
  description:
    "Aldergate Advisory is a fictional CPA & Fractional CFO firm in New York & Austin. Concept Demo by Raijuu AI & Ramon Vallejera Jr.",
  disclosure: "Concept Demo by Raijuu AI & Ramon Vallejera Jr.",
  disclosureShort: "Concept Demo",
  creditLabel: "Raijuu AI",
  creditUrl: "https://raijuu.vercel.app/demos",
  bookingUrl: "https://raijuu.vercel.app/book",
  phone: "(212) 555-0186",
  email: "advisory@aldergate-demo.example",
  serviceArea: "New York & Austin",
  offices: [
    { city: "New York", address: "380 Madison Ave, Suite 2100, New York, NY" },
    { city: "Austin", address: "405 Colorado St, Floor 14, Austin, TX" },
  ],
  license: "CPA License #DEMO-NY-88412 · AICPA Member Firm (Fictional)",
  hours: "Mon–Fri · 8:30 AM – 6:00 PM ET",
  foundedYear: 2016,
  stats: [
    { label: "Client Tax Saved", value: "$18.4M", detail: "Cumulative modeled & filed savings" },
    { label: "Monthly Close", value: "5 days", detail: "Median reconciliation SLA" },
    { label: "Active Entities", value: "240+", detail: "SMBs, startups & holding groups" },
    { label: "Audit Adjustments", value: "0", detail: "Across 64 institutional reviews" },
  ],
} as const;

export const BASE_PATH = "/accounting-demo";

export const MEDIA = {
  HERO_VIDEO: `${BASE_PATH}/media/hero-tokyo.mp4`,
  HERO_POSTER: `${BASE_PATH}/media/hero-tokyo-poster.jpg`,
  PROCESS_VIDEO: `${BASE_PATH}/media/process-office.mp4`,
  PROCESS_POSTER: `${BASE_PATH}/media/process-office-poster.jpg`,
  PARTNER_TABLE: `${BASE_PATH}/media/partner-table.jpg`,
  HERO_ARCHITECTURE: `${BASE_PATH}/media/hero-architecture.jpg`,
  BOARDROOM_TEAM: `${BASE_PATH}/media/boardroom-team.jpg`,
  ADVISOR_MEETING: `${BASE_PATH}/media/advisor-meeting.jpg`,
  FOUNDERS_TABLE: `${BASE_PATH}/media/founders-table.jpg`,
  EXECUTIVE_OFFICE: `${BASE_PATH}/media/executive-office.jpg`,
  MONTHLY_DESK: `${BASE_PATH}/media/monthly-desk.jpg`,
  PROJECT_FILES: `${BASE_PATH}/media/project-files.jpg`,
  TRADE_PORT: `${BASE_PATH}/media/trade-port.jpg`,
  CPA_AT_DESK: `${BASE_PATH}/media/cpa-at-desk.jpg`,
  OWNER_WORKSHOP: `${BASE_PATH}/media/owner-workshop.jpg`,
  WRITTEN_MEMO: `${BASE_PATH}/media/written-memo.jpg`,
  LOCAL_WAREHOUSE: `${BASE_PATH}/media/local-warehouse.jpg`,
  SOLO_ARCHITECT: `${BASE_PATH}/media/solo-architect.jpg`,
  NEW_US_OFFICE: `${BASE_PATH}/media/new-us-office.jpg`,
  SHOP_OWNER: `${BASE_PATH}/media/shop-owner-invoices.jpg`,
  STATE_HIGHWAYS: `${BASE_PATH}/media/state-highways.jpg`,
  AVATAR_1: `${BASE_PATH}/media/avatar-1.jpg`,
  AVATAR_2: `${BASE_PATH}/media/avatar-2.jpg`,
  AVATAR_3: `${BASE_PATH}/media/avatar-3.jpg`,
} as const;

export type MediaAssetPath = (typeof MEDIA)[keyof typeof MEDIA];

export interface ServiceCategory {
  id: string;
  eyebrow: string;
  items: string[];
  ctaLabel: string;
  summary: string;
  cadence: string;
  deliverables: string[];
  image: MediaAssetPath;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "core-services",
    image: MEDIA.MONTHLY_DESK,
    eyebrow: "Every month",
    items: [
      "Business Tax Returns",
      "Bookkeeping & Monthly Close",
      "Payroll & Filings",
    ],
    ctaLabel: "What's included monthly",
    summary:
      "Partner-reviewed filings, clean Day-5 accrual ledgers, and disciplined payroll governance designed to eliminate year-end surprises.",
    cadence: "Monthly close + quarterly tax projections",
    deliverables: [
      "Federal, state & local corporate return preparation",
      "Accrual-basis ledger close by business day five",
      "Payroll journal tie-outs & multi-state withholding filings",
      "Quarterly estimated tax calibration & cash voucher schedule",
    ],
  },
  {
    id: "specialized-services",
    image: MEDIA.PROJECT_FILES,
    eyebrow: "When things change",
    items: [
      "Audit Preparation",
      "Entity Setup & Restructuring",
    ],
    ctaLabel: "What's included in a project",
    summary:
      "Proactive entity architecture, audit readiness workpapers, and regulatory defense for complex multi-entity operating groups.",
    cadence: "Project blueprint + ongoing partner oversight",
    deliverables: [
      "S-Corp / C-Corp elections & reasonable compensation studies",
      "Indexed digital workpapers & quality-of-earnings readiness",
      "R&D credit documentation, Section 179 & cost segregation",
      "IRS / state notice representation & compliance calendar",
    ],
  },
  {
    id: "international-advisory",
    image: MEDIA.TRADE_PORT,
    eyebrow: "When you grow",
    items: [
      "Cross-Border Tax",
      "Buying or Selling a Company",
    ],
    ctaLabel: "What's included in advisory",
    summary:
      "Cross-border structuring, treaty planning, and fractional CFO leadership guiding founders through expansion, raises, and exits.",
    cadence: "Embedded CFO rhythm + quarterly board reviews",
    deliverables: [
      "Forms 5471/5472 coordination & transfer pricing support",
      "Foreign subsidiary setup & intercompany eliminations",
      "18-month runway modeling, unit economics & board decks",
      "Buy-side & sell-side financial diligence data rooms",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Who We Help — 4 Bridgeway Horizontal Rows                                  */
/* -------------------------------------------------------------------------- */

export interface WhoWeHelpRow {
  id: string;
  title: string;
  description: string;
  image: MediaAssetPath;
  imageAlt: string;
}

export const WHO_WE_HELP_ROWS: WhoWeHelpRow[] = [
  {
    id: "smbs",
    title: "Established local companies",
    description:
      "You have payroll, inventory and a lender asking for statements. We keep the books current so you can answer in minutes.",
    image: MEDIA.LOCAL_WAREHOUSE,
    imageAlt: "Two owners talking in the aisle of their wholesale warehouse",
  },
  {
    id: "startups",
    title: "Founders in their first years",
    description:
      "Choose the right entity, claim the credits you are owed and walk into investor meetings with clean numbers.",
    image: MEDIA.FOUNDERS_TABLE,
    imageAlt: "Startup founders collaborating over financial models at an oak conference table",
  },
  {
    id: "independents",
    title: "Consultants and solo practices",
    description:
      "Quarterly estimates worked out for you, deductions tracked as you go and one person to call when a letter arrives.",
    image: MEDIA.SOLO_ARCHITECT,
    imageAlt: "Independent architect sketching at a table in her home studio",
  },
  {
    id: "international",
    title: "Overseas groups opening in the US",
    description:
      "We register the entity, set up payroll and coordinate with your home-country accountants from the first hire.",
    image: MEDIA.NEW_US_OFFICE,
    imageAlt: "Three colleagues talking among moving boxes in a new brick-walled office",
  },
];

/* -------------------------------------------------------------------------- */
/* Approach — 3 Bridgeway Vertical Sticky Split Steps                         */
/* -------------------------------------------------------------------------- */

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  mediaType: "video" | "image";
  mediaSrc: MediaAssetPath;
  posterSrc?: MediaAssetPath;
  mediaAlt: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "We read the last two years",
    description:
      "Past returns, ledgers, payroll and any open notices. You get a short list of what is costing you money, what is at risk and what is already working.",
    mediaType: "video",
    mediaSrc: MEDIA.PROCESS_VIDEO,
    posterSrc: MEDIA.PROCESS_POSTER,
    mediaAlt: "Aldergate advisory partners discussing entity structure in a sunlit boardroom",
  },
  {
    step: "02",
    title: "You get a written plan",
    description:
      "One document covers entity, owner pay, deadlines and expected tax for the year. Your partner walks you through it line by line before anything is filed.",
    mediaType: "image",
    mediaSrc: MEDIA.ADVISOR_MEETING,
    mediaAlt: "Senior accountants walking through a modeled annual tax strategy memo",
  },
  {
    step: "03",
    title: "We stay on it all year",
    description:
      "Books close by the fifth business day. Every quarter we check the plan against real results and adjust it while there is still time to act.",
    mediaType: "image",
    mediaSrc: MEDIA.EXECUTIVE_OFFICE,
    mediaAlt: "Architectural glass-walled partner office overlooking quiet trees",
  },
];

/* -------------------------------------------------------------------------- */
/* Client Emblems for Quote Carousel Framing                                  */
/* -------------------------------------------------------------------------- */

export interface ClientEmblem {
  id: string;
  name: string;
  position: "top" | "side";
}

export const CLIENT_EMBLEMS: ClientEmblem[] = [
  { id: "northfield", name: "Northfield Consulting Group", position: "top" },
  { id: "riverton", name: "Riverton Logistics Ltd.", position: "top" },
  { id: "kestrel", name: "Kestrel Data Systems", position: "top" },
  { id: "stonebridge", name: "Stonebridge Property Advisors", position: "top" },
  { id: "bluecrest", name: "Bluecrest Manufacturing", position: "side" },
  { id: "westmark", name: "Westmark Financial Services", position: "side" },
];

/* -------------------------------------------------------------------------- */
/* Bridgeway Circular Emerald Lens Pillars                                    */
/* -------------------------------------------------------------------------- */

export interface LensPillar {
  id: string;
  title: string;
  description: string;
  image: MediaAssetPath;
}

export const LENS_PILLARS: LensPillar[] = [
  {
    id: "licensed",
    title: "A licensed CPA on every file",
    description: "The person who signs your return is the person you talk to all year.",
    image: MEDIA.CPA_AT_DESK,
  },
  {
    id: "owner-led",
    title: "Made for owner-led firms",
    description: "Built around teams of five to two hundred, where every dollar has a job.",
    image: MEDIA.OWNER_WORKSHOP,
  },
  {
    id: "every-state",
    title: "One plan across every state",
    description: "Remote staff, new offices and overseas parents handled in a single calendar.",
    image: MEDIA.HERO_ARCHITECTURE,
  },
  {
    id: "plain-answers",
    title: "Answers you can use today",
    description: "Short memos with the number, the deadline and what to do next.",
    image: MEDIA.WRITTEN_MEMO,
  },
];

/* -------------------------------------------------------------------------- */
/* Client Segments ("Who We Serve")                                           */
/* -------------------------------------------------------------------------- */

export interface ClientSegment {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  image: MediaAssetPath;
  imageAlt: string;
  tags: string[];
  keyMetric: { value: string; label: string };
  bullets: string[];
}

export const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    id: "smbs",
    index: "01",
    title: "Small & Mid-Sized Businesses",
    eyebrow: "$1M – $25M Revenue",
    description:
      "Owner-operated agencies, medical practices, logistics firms, and B2B services ready to move beyond reactive tax prep into year-round cash-flow discipline.",
    image: MEDIA.ADVISOR_MEETING,
    imageAlt: "Aldergate advisors reviewing corporate tax filings and margin charts with executives",
    tags: ["S-Corp Optimization", "Multi-State Nexus", "Controller Close"],
    keyMetric: { value: "$42k/yr", label: "Median annual tax savings modeled" },
    bullets: [
      "Quarterly estimated tax calibration to eliminate surprise April liabilities",
      "Reasonable-compensation studies and owner distribution planning",
      "Clean accrual-basis P&L and balance sheet ready for bank covenants",
    ],
  },
  {
    id: "startups",
    index: "02",
    title: "Early-Stage Startups & Founders",
    eyebrow: "Seed – Series B",
    description:
      "Venture-backed software and deep-tech teams requiring GAAP financials, runway modeling, board decks, and seamless Series A/B diligence rooms.",
    image: MEDIA.FOUNDERS_TABLE,
    imageAlt: "Startup founders collaborating over financial models at a modern oak conference table",
    tags: ["Fractional CFO", "R&D Tax Credits", "ASC 606"],
    keyMetric: { value: "4 days", label: "Investor-ready close cadence" },
    bullets: [
      "Rolling 18-month cash runway, hiring scenario, and burn-multiple models",
      "Federal & state R&D payroll tax credit documentation and filing",
      "Cap table, 409A coordination, and QSBS Section 1202 tracking",
    ],
  },
  {
    id: "family-offices",
    index: "03",
    title: "Real Estate & Family Offices",
    eyebrow: "$10M+ Assets Under Advisement",
    description:
      "Multi-entity property sponsors, serial acquirers, and high-net-worth principals orchestrating K-1 consolidation, cost segregation, and legacy trusts.",
    image: MEDIA.EXECUTIVE_OFFICE,
    imageAlt: "Minimalist glass-and-concrete private wealth advisory boardroom overlooking trees",
    tags: ["Cost Segregation", "K-1 Consolidation", "Trust & Estate"],
    keyMetric: { value: "0", label: "Audit adjustments across 64 reviews" },
    bullets: [
      "Consolidated net-worth reporting across LLCs, LPs, and brokerage accounts",
      "1031 exchange coordination and passive-loss grouping elections",
      "Direct collaboration with estate counsel on dynasty & grantor trusts",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Core Advisory Services                                                     */
/* -------------------------------------------------------------------------- */

export interface AdvisoryService {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  cadence: string;
}

export const SERVICES_ADVISORY: AdvisoryService[] = [
  {
    id: "corporate-tax",
    index: "01",
    title: "Corporate Tax Strategy",
    tagline: "Proactive multi-year liability architecture",
    description:
      "We replace last-minute compliance with a documented annual tax blueprint covering entity elections, accelerated depreciation, retirement shelters, and credit capture.",
    deliverables: [
      "Federal, state & local corporate return preparation",
      "S-Corp / C-Corp election & compensation modeling",
      "R&D credit studies & Section 179 planning",
      "Mid-year & Q4 projection memo with cash schedule",
    ],
    cadence: "Quarterly projections + annual filing",
  },
  {
    id: "fractional-cfo",
    index: "02",
    title: "Fractional CFO & FP&A",
    tagline: "Board-grade forecasting without a full-time salary",
    description:
      "Senior financial leadership embedded inside your Slack and board rhythm, translating unit economics, hiring trade-offs, and capital raises into decisive operating plans.",
    deliverables: [
      "13-week cash flow & 24-month rolling forecast",
      "Unit economics, cohort margin & pricing diagnostics",
      "Board deck financials & investor Q&A support",
      "Debt facility & M&A sell-side readiness",
    ],
    cadence: "Monthly exec review + weekly Slack access",
  },
  {
    id: "audit-bookkeeping",
    index: "03",
    title: "Audit-Ready Bookkeeping",
    tagline: "Clean accrual ledgers closed on business day five",
    description:
      "Dedicated controller oversight keeps every account reconciled, revenue deferred accurately, and supporting receipts indexed for instant audit retrieval.",
    deliverables: [
      "Accrual-basis ledger close by the 5th business day",
      "AP/AR automation & payroll journal reconciliation",
      "Department, class & project-level margin tracking",
      "Annotated flux analysis comparing budget vs. actuals",
    ],
    cadence: "Weekly coding + 5-day monthly close",
  },
  {
    id: "cross-border",
    index: "04",
    title: "Cross-Border & Entity Compliance",
    tagline: "Unified control across states and jurisdictions",
    description:
      "Structured governance for distributed teams and holding companies managing remote-employee nexus, foreign subsidiaries, transfer pricing, and statutory deadlines.",
    deliverables: [
      "Multi-state economic & physical nexus monitoring",
      "Delaware franchise, BOI & state annual reports",
      "Forms 5471/5472 coordination & treaty analysis",
      "Intercompany management fee & consolidation entries",
    ],
    cadence: "Continuous calendar & statutory alerts",
  },
];

/* -------------------------------------------------------------------------- */
/* Four-Step Process                                                          */
/* -------------------------------------------------------------------------- */

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Diagnostic Audit",
    duration: "Week 1",
    description:
      "We inspect two years of prior returns, chart of accounts, payroll structure, and banking feeds to surface missed deductions, nexus gaps, and reporting friction.",
    deliverable: "14-point Tax & Ledger Risk Scorecard",
  },
  {
    step: "02",
    title: "Entity & Tax Blueprint",
    duration: "Weeks 2–3",
    description:
      "Your partner delivers a quantified roadmap covering entity optimization, owner compensation, retirement plans, and an automated close calendar.",
    deliverable: "Signed Annual Tax Savings & Close Plan",
  },
  {
    step: "03",
    title: "Automated Monthly Close",
    duration: "Ongoing · Day 5",
    description:
      "We standardize integrations across accounting, payroll, and banking so clean accrual financials and variance commentary land reliably by business day five.",
    deliverable: "Board-Ready Monthly Reporting Package",
  },
  {
    step: "04",
    title: "Quarterly CFO Review",
    duration: "Every 90 Days",
    description:
      "Partner-led working session reviewing live tax projections, cash-conversion trends, capital allocation, and upcoming strategic decisions.",
    deliverable: "Updated Rolling Forecast & Tax Schedule",
  },
];

/* -------------------------------------------------------------------------- */
/* Regulatory & Tax Briefing Posts (with Modal Body)                          */
/* -------------------------------------------------------------------------- */

export interface BriefingPost {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaway: string;
  author: string;
  authorRole: string;
  avatar: MediaAssetPath;
  coverImage: MediaAssetPath;
  coverAlt: string;
  body: string[];
}

export const BRIEFING_POSTS: BriefingPost[] = [
  {
    id: "scorp-threshold-2026",
    category: "Tax Strategy",
    date: "Q1 2026",
    readTime: "4 min read",
    title: "When an S-Corp Election Actually Pays Off (and When It Costs You)",
    excerpt:
      "Self-employment tax savings look obvious on a napkin, until reasonable compensation, state franchise fees, and QBI caps enter the formula.",
    keyTakeaway:
      "For single-member LLCs operating below $110k in net profit, extra payroll and state filing fees often erode the SE-tax savings. Above $160k, a properly calibrated S-Corp typically yields $9k–$28k in annual cash savings.",
    author: "Arthur Pendelton, CPA",
    authorRole: "Managing Partner, Tax",
    avatar: MEDIA.AVATAR_1,
    coverImage: MEDIA.SHOP_OWNER,
    coverAlt: "Shop owner going through paper invoices at the counter after closing",
    body: [
      "Too many business owners elect S-Corp status the moment net income crosses $60,000 based on generic social media rules of thumb. Once you layer in formal W-2 payroll software, unemployment taxes, separate Form 1120-S preparation, and state-level entity fees in places like California or New York City, the break-even point shifts meaningfully higher.",
      "The decisive variable is reasonable compensation: the salary the business must pay its working owner before taking tax-advantaged shareholder distributions. Aggressive underpayment invites IRS reclassification audits, while overpaying neutralizes the self-employment tax benefit and compresses the 20% Section 199A QBI deduction on some service businesses.",
      "At Aldergate, we model three simultaneous scenarios each spring, LLC baseline, S-Corp with defensible compensation benchmarking, and S-Corp paired with a Solo 401(k) or Cash Balance Plan, so clients see net cash kept after every administrative and state tax cost before filing Form 2553.",
    ],
  },
  {
    id: "series-a-diligence-close",
    category: "Fractional CFO",
    date: "Q1 2026",
    readTime: "5 min read",
    title: "Closing the Books in Five Days Before Institutional Diligence Starts",
    excerpt:
      "Clean accrual revenue recognition and airtight SaaS cohort schedules shave weeks off Series A term-sheet closing.",
    keyTakeaway:
      "Founders who shift from cash-basis bookkeeping to ASC 606-compliant monthly closes at least six months prior to fundraising preserve valuation leverage and avoid late-stage quality-of-earnings restatements.",
    author: "Elena Vance, CFA",
    authorRole: "Partner, Fractional CFO",
    avatar: MEDIA.AVATAR_2,
    coverImage: MEDIA.BOARDROOM_TEAM,
    coverAlt: "Two people working through figures on laptops in a glass-walled room",
    body: [
      "When institutional investors enter exclusivity, financial diligence moves from headline ARR growth to forensic verification of deferred revenue, gross margin definitions, and capitalized software costs. Cash-basis books almost always stall momentum during the exact week legal documents are supposed to finalize.",
      "A five-day monthly close establishes discipline well before a data room ever opens. By automating bank reconciliations, tagging departmental payroll accurately, and tying stripe/billing invoices directly to deferred revenue schedules each month, your historical statements become immediately defensible.",
      "Beyond fundraising speed, reliable accrual data sharpens day-to-day operating choices. Leaders spot creeping cloud infrastructure ratios, lagging enterprise collections, and sales-efficiency shifts within days of month-end instead of discovering them ninety days too late.",
    ],
  },
  {
    id: "pass-through-state-credits",
    category: "Compliance",
    date: "Q4 2025",
    readTime: "4 min read",
    title: "Coordinating Pass-Through Entity Tax Elections Across Multi-State Returns",
    excerpt:
      "Remote leadership teams and multi-state LLCs frequently leave thousands on the table by missing state PTET election deadlines.",
    keyTakeaway:
      "Pairing state Pass-Through Entity Tax (PTET) elections with disciplined resident credit tracking restores deductibility above the federal SALT cap, provided estimated vouchers are paid before December 31.",
    author: "Marcus Sterling, JD, CPA",
    authorRole: "Director, State & Local Tax",
    avatar: MEDIA.AVATAR_3,
    coverImage: MEDIA.STATE_HIGHWAYS,
    coverAlt: "Highway interchange curving through forest, seen from above",
    body: [
      "More than thirty-five states now offer elective Pass-Through Entity Tax regimes designed to let partnerships and S-Corporations pay state income taxes at the entity level, preserving a full federal business deduction. Yet many firms treat the election as an isolated state check-box rather than a coordinated multi-state calculation.",
      "Complications emerge quickly when partners live in different states or when an operating entity earns revenue across jurisdictions with inconsistent credit reciprocity. Paying entity-level tax in the wrong state, or missing the statutory cash-basis payment cutoff, can temporarily double-tax distributions across calendar years.",
      "Our compliance calendar locks PTET modeling into Q3 and Q4 cash-flow reviews. Each partner receives a unified summary showing federal savings, state credit offsets, and exact voucher dates so liquidity stays predictable into Q1.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Client Reviews                                                             */
/* -------------------------------------------------------------------------- */

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: MediaAssetPath;
  savingsDelta: string;
  segment: string;
}

export const REVIEWS: ClientReview[] = [
  {
    id: "rev-1",
    quote:
      "Within sixty days of onboarding, Aldergate restructured our holding LLC, corrected our owner comp ratio, and turned quarterly estimates into a calm, predictable line item.",
    author: "David Chen",
    role: "Managing Director",
    company: "Northbrook Precision Manufacturing",
    avatar: MEDIA.AVATAR_1,
    savingsDelta: "$42k/yr tax saved",
    segment: "Mid-Market SMB",
  },
  {
    id: "rev-2",
    quote:
      "Moving from a 24-day messy close to clean Day-4 accrual financials completely changed how our board meetings run. Series A diligence wrapped two weeks ahead of schedule.",
    author: "Claire Morales",
    role: "Co-Founder & CEO",
    company: "Kestrel Data Systems",
    avatar: MEDIA.AVATAR_2,
    savingsDelta: "4-day close",
    segment: "Series A SaaS",
  },
  {
    id: "rev-3",
    quote:
      "Their fractional CFO team rebuilt our ARR cohort deck, unlocked R&D payroll tax credits we had skipped for two years, and gave us crystal-clear runway scenarios.",
    author: "Hannah & Ben Okafor",
    role: "Founders",
    company: "Vellum Health Labs",
    avatar: MEDIA.AVATAR_3,
    savingsDelta: "$1.8M Series A ready",
    segment: "Venture Startup",
  },
  {
    id: "rev-4",
    quote:
      "Consolidating eleven property SPVs and coordinating cost-segregation studies used to consume half my Q1. Aldergate delivered a clean binder and zero audit adjustments.",
    author: "Jonathan Mercer",
    role: "Principal",
    company: "Mercer Ridge Holdings",
    avatar: MEDIA.AVATAR_1,
    savingsDelta: "0 audit adjustments",
    segment: "Family Office",
  },
];

/* -------------------------------------------------------------------------- */
/* FAQs                                                                       */
/* -------------------------------------------------------------------------- */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-demo",
    question: "Is Aldergate Advisory a real CPA firm?",
    answer:
      "No, Aldergate Advisory is a fictional brand created as a Concept Demo by Raijuu AI & Ramon Vallejera Jr. All names, license numbers (#DEMO-NY-88412), savings metrics, client reviews, and lead pipelines are illustrative examples designed to showcase a modern advisory website, interactive tax estimator, and qualification CRM.",
  },
  {
    id: "faq-scope",
    question: "How is Aldergate different from a traditional once-a-year tax preparer?",
    answer:
      "Traditional preparers document what already happened last year. Our engagements combine monthly Day-5 accrual bookkeeping, quarterly tax projections, entity optimization, and partner-led CFO sessions so tax elections and cash decisions happen proactively before year-end.",
  },
  {
    id: "faq-onboarding",
    question: "How long does it take to transition off our current accountant?",
    answer:
      "Most clients complete transition in 2–3 weeks. We handle prior-year document requests, read-only accounting migrations, payroll feed tie-outs, and direct courtesy coordination with your outgoing CPA so your team never gets stuck in the middle.",
  },
  {
    id: "faq-pricing",
    question: "Do you bill hourly or via fixed monthly advisory retainers?",
    answer:
      "All engagements run on transparent fixed monthly retainers scoped to entity count, transaction volume, and CFO cadence. You never receive surprise invoices for quick Slack questions, lender letters, or routine quarterly check-ins.",
  },
  {
    id: "faq-systems",
    question: "Which accounting, payroll, and banking platforms do you support?",
    answer:
      "We natively support QuickBooks Online, Xero, NetSuite (for Series B+), Gusto, Rippling, Stripe, Ramp, Brex, and Mercury, maintaining automated feed hygiene and documented journal controls.",
  },
  {
    id: "faq-states",
    question: "Can you advise companies operating across multiple states?",
    answer:
      "Yes. While our partner offices are modeled in New York and Austin, our advisory teams handle multi-state economic nexus, remote payroll registrations, PTET elections, and consolidated federal/state returns nationwide.",
  },
];

/* -------------------------------------------------------------------------- */
/* Business Tax Savings Estimator                                             */
/* -------------------------------------------------------------------------- */

export type EntityType = "llc" | "s-corp" | "c-corp" | "partnership";

export const TAX_CALCULATOR_CONFIG = {
  minProfitUsd: 120000,
  maxProfitUsd: 2500000,
  defaultProfitUsd: 480000,
  stepProfitUsd: 20000,
  disclaimer:
    "Illustrative concept estimate for modeling purposes only. Not legal or tax advice; actual liability depends on state nexus, entity facts, and IRS guidance.",
} as const;

export interface TaxSavingsInput {
  annualProfitUsd: number;
  currentEntity: EntityType;
  optimizeScorp?: boolean;
  includeRetirement?: boolean;
  includeCredits?: boolean;
}

export interface TaxSavingsResult {
  annualProfitUsd: number;
  currentEntity: EntityType;
  currentEffectiveRatePct: number;
  optimizedEffectiveRatePct: number;
  currentAnnualTaxUsd: number;
  optimizedAnnualTaxUsd: number;
  estimatedAnnualSavingsUsd: number;
  quarterlyCashPreservedUsd: number;
  fiveYearCompoundedImpactUsd: number;
  breakdown: {
    entityOptimizationUsd: number;
    retirementShelterUsd: number;
    creditsAndTimingUsd: number;
  };
  recommendedTier: "Core Tax & Close" | "Growth Advisory" | "Executive CFO Partner";
}

export function estimateBusinessTaxSavings({
  annualProfitUsd,
  currentEntity = "llc",
  optimizeScorp = true,
  includeRetirement = true,
  includeCredits = false,
}: TaxSavingsInput): TaxSavingsResult {
  const profit = Math.max(
    TAX_CALCULATOR_CONFIG.minProfitUsd,
    Math.min(TAX_CALCULATOR_CONFIG.maxProfitUsd * 2, annualProfitUsd)
  );

  // Illustrative blended federal + state + payroll baseline effective rates
  const baselineRateByEntity: Record<EntityType, number> = {
    llc: profit > 600000 ? 0.365 : profit > 300000 ? 0.342 : 0.315,
    partnership: profit > 600000 ? 0.355 : profit > 300000 ? 0.332 : 0.305,
    "s-corp": profit > 600000 ? 0.312 : profit > 300000 ? 0.292 : 0.272,
    "c-corp": profit > 600000 ? 0.295 : 0.278,
  };

  const currentRate = baselineRateByEntity[currentEntity];
  const currentAnnualTaxUsd = Math.round(profit * currentRate);

  // Component 1: Entity / Compensation Optimization
  let entitySavings = 0;
  if (optimizeScorp) {
    if (currentEntity === "llc" || currentEntity === "partnership") {
      // SE-tax delta on reasonable-comp distribution spread, capped realistically
      const spread = Math.max(0, profit - Math.min(profit * 0.42, 165000));
      entitySavings = Math.round(Math.min(spread * 0.072, 46000));
    } else if (currentEntity === "s-corp") {
      // PTET / compensation calibration
      entitySavings = Math.round(Math.min(profit * 0.018, 28000));
    } else {
      // C-Corp QSBS/state apportionment & fringe coordination
      entitySavings = Math.round(Math.min(profit * 0.014, 24000));
    }
  }

  // Component 2: Tax-advantaged retirement shelter (Solo 401k / Cash Balance)
  let retirementSavings = 0;
  if (includeRetirement) {
    const contributionCapacity = Math.min(
      profit * 0.22,
      profit > 750000 ? 185000 : profit > 350000 ? 110000 : 69000
    );
    retirementSavings = Math.round(contributionCapacity * 0.28);
  }

  // Component 3: R&D / Accelerated Depreciation / Timing Credits
  let creditsSavings = 0;
  if (includeCredits) {
    creditsSavings = Math.round(Math.min(profit * 0.032, 42000));
  }

  const maxRealisticSavings = Math.round(currentAnnualTaxUsd * 0.34);
  const rawTotalSavings = entitySavings + retirementSavings + creditsSavings;
  const estimatedAnnualSavingsUsd = Math.min(maxRealisticSavings, rawTotalSavings);

  const scale = rawTotalSavings > 0 ? estimatedAnnualSavingsUsd / rawTotalSavings : 1;
  const breakdown = {
    entityOptimizationUsd: Math.round(entitySavings * scale),
    retirementShelterUsd: Math.round(retirementSavings * scale),
    creditsAndTimingUsd: Math.round(creditsSavings * scale),
  };

  const optimizedAnnualTaxUsd = Math.max(0, currentAnnualTaxUsd - estimatedAnnualSavingsUsd);
  const currentEffectiveRatePct = Number((currentRate * 100).toFixed(1));
  const optimizedEffectiveRatePct = Number(
    ((optimizedAnnualTaxUsd / profit) * 100).toFixed(1)
  );
  const quarterlyCashPreservedUsd = Math.round(estimatedAnnualSavingsUsd / 4);

  // 5-year impact assuming 5.5% annual reinvestment yield on preserved cash
  let fiveYearCompounded = 0;
  for (let year = 1; year <= 5; year++) {
    fiveYearCompounded = (fiveYearCompounded + estimatedAnnualSavingsUsd) * 1.055;
  }
  const fiveYearCompoundedImpactUsd = Math.round(fiveYearCompounded);

  const recommendedTier: TaxSavingsResult["recommendedTier"] =
    profit >= 1000000
      ? "Executive CFO Partner"
      : profit >= 380000
      ? "Growth Advisory"
      : "Core Tax & Close";

  return {
    annualProfitUsd: Math.round(profit),
    currentEntity,
    currentEffectiveRatePct,
    optimizedEffectiveRatePct,
    currentAnnualTaxUsd,
    optimizedAnnualTaxUsd,
    estimatedAnnualSavingsUsd,
    quarterlyCashPreservedUsd,
    fiveYearCompoundedImpactUsd,
    breakdown,
    recommendedTier,
  };
}

/* -------------------------------------------------------------------------- */
/* 4-Step CPA Qualifier Funnel Options & Lead Scoring                         */
/* -------------------------------------------------------------------------- */

export interface FunnelOption<T extends string = string> {
  value: T;
  label: string;
  description: string;
  badge?: string;
}

export type FunnelEntityValue = "llc" | "s-corp" | "c-corp" | "multi-entity";
export type FunnelRevenueValue = "under-500k" | "500k-2m" | "2m-10m" | "10m-plus";
export type FunnelGoalValue =
  | "tax-reduction"
  | "fractional-cfo"
  | "monthly-close"
  | "fundraise-diligence";
export type FunnelTimelineValue = "immediate" | "this-quarter" | "year-end" | "exploring";

export const FUNNEL_ENTITY_OPTIONS: FunnelOption<FunnelEntityValue>[] = [
  {
    value: "llc",
    label: "Single / Multi-Member LLC",
    description: "Exploring S-Corp election, owner distributions & deductions",
  },
  {
    value: "s-corp",
    label: "S-Corporation",
    description: "Optimizing W-2 compensation, PTET credits & monthly close",
  },
  {
    value: "c-corp",
    label: "C-Corporation (Venture / SaaS)",
    description: "GAAP books, R&D credits, board decks & investor diligence",
    badge: "Startup Fit",
  },
  {
    value: "multi-entity",
    label: "Holding Group / Family Office",
    description: "Multiple SPVs, real estate LLCs & K-1 consolidation",
    badge: "High Value",
  },
];

export const FUNNEL_REVENUE_OPTIONS: FunnelOption<FunnelRevenueValue>[] = [
  {
    value: "under-500k",
    label: "Under $500K",
    description: "Early operating entity or solo consulting practice",
  },
  {
    value: "500k-2m",
    label: "$500K – $2M",
    description: "Growing team ready for proactive tax & close discipline",
  },
  {
    value: "2m-10m",
    label: "$2M – $10M",
    description: "Multi-state operations needing controller & CFO rhythm",
    badge: "Core Tier",
  },
  {
    value: "10m-plus",
    label: "$10M+",
    description: "Complex entities, board reporting & treasury advisory",
    badge: "Executive",
  },
];

export const FUNNEL_GOAL_OPTIONS: FunnelOption<FunnelGoalValue>[] = [
  {
    value: "tax-reduction",
    label: "Cut Annual Tax Liability",
    description: "Entity audit, retirement shelters & quarterly projections",
  },
  {
    value: "fractional-cfo",
    label: "Add Fractional CFO Leadership",
    description: "18-month forecasting, unit economics & margin strategy",
  },
  {
    value: "monthly-close",
    label: "Fix Slow / Messy Bookkeeping",
    description: "Standardize to a clean Day-5 accrual close every month",
  },
  {
    value: "fundraise-diligence",
    label: "Prepare for Raise or Exit",
    description: "Clean data room, ASC 606 revenue & QofE readiness",
  },
];

export const FUNNEL_TIMELINE_OPTIONS: FunnelOption<FunnelTimelineValue>[] = [
  {
    value: "immediate",
    label: "Immediate (Next 14 days)",
    description: "Upcoming deadline, raise, or urgent CPA transition",
    badge: "Priority",
  },
  {
    value: "this-quarter",
    label: "This Quarter",
    description: "Ready to onboard ahead of next quarterly estimate",
  },
  {
    value: "year-end",
    label: "Ahead of Year-End Close",
    description: "Planning entity & tax moves for the upcoming filing cycle",
  },
  {
    value: "exploring",
    label: "Just Benchmarking",
    description: "Comparing advisory partners for next fiscal year",
  },
];

export interface AccountingLeadInput {
  entity: FunnelEntityValue;
  revenue: FunnelRevenueValue;
  goal: FunnelGoalValue;
  timeline: FunnelTimelineValue;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
}

export interface AccountingLeadScoreResult {
  score: number;
  tier: "Hot" | "Warm" | "Nurture";
  tierLabel: string;
  estimatedRetainerArrUsd: number;
  estimatedTaxSavingsUsd: number;
  recommendedPackage: "Core Tax & Close" | "Growth Advisory" | "Executive CFO Partner";
  assignedPartner: string;
  responseSla: string;
  reasons: string[];
}

export function scoreAccountingLead(
  input: AccountingLeadInput
): AccountingLeadScoreResult {
  let score = 20;
  const reasons: string[] = [];

  const revenuePts: Record<FunnelRevenueValue, number> = {
    "under-500k": 8,
    "500k-2m": 20,
    "2m-10m": 32,
    "10m-plus": 38,
  };
  score += revenuePts[input.revenue];
  if (input.revenue === "10m-plus" || input.revenue === "2m-10m") {
    reasons.push("Revenue band matches partner-led advisory retainer economics");
  }

  const entityPts: Record<FunnelEntityValue, number> = {
    llc: 10,
    "s-corp": 14,
    "c-corp": 17,
    "multi-entity": 20,
  };
  score += entityPts[input.entity];
  if (input.entity === "multi-entity" || input.entity === "c-corp") {
    reasons.push("High-leverage entity structure unlocks significant advisory scope");
  }

  const goalPts: Record<FunnelGoalValue, number> = {
    "monthly-close": 8,
    "tax-reduction": 11,
    "fractional-cfo": 14,
    "fundraise-diligence": 15,
  };
  score += goalPts[input.goal];
  if (input.goal === "fundraise-diligence" || input.goal === "fractional-cfo") {
    reasons.push("Strategic finance mandate qualifies for Fractional CFO tier");
  }

  const timelinePts: Record<FunnelTimelineValue, number> = {
    exploring: 2,
    "year-end": 6,
    "this-quarter": 10,
    immediate: 12,
  };
  score += timelinePts[input.timeline];
  if (input.timeline === "immediate") {
    reasons.push("Immediate onboarding trigger — routed to same-day partner queue");
  }

  const clampedScore = Math.max(0, Math.min(100, score));
  const tier: AccountingLeadScoreResult["tier"] =
    clampedScore >= 75 ? "Hot" : clampedScore >= 50 ? "Warm" : "Nurture";

  const tierLabel =
    tier === "Hot"
      ? "Priority Partner Call"
      : tier === "Warm"
      ? "Qualified Diagnostic"
      : "Briefing Nurture Sequence";

  const arrByRevenue: Record<FunnelRevenueValue, number> = {
    "under-500k": 12000,
    "500k-2m": 21600,
    "2m-10m": 36000,
    "10m-plus": 54000,
  };
  const estimatedRetainerArrUsd = arrByRevenue[input.revenue];

  const savingsByRevenue: Record<FunnelRevenueValue, number> = {
    "under-500k": 9500,
    "500k-2m": 26400,
    "2m-10m": 58000,
    "10m-plus": 112000,
  };
  const estimatedTaxSavingsUsd = savingsByRevenue[input.revenue];

  const recommendedPackage: AccountingLeadScoreResult["recommendedPackage"] =
    input.revenue === "10m-plus" || input.entity === "multi-entity"
      ? "Executive CFO Partner"
      : input.revenue === "2m-10m" || input.goal === "fractional-cfo"
      ? "Growth Advisory"
      : "Core Tax & Close";

  const assignedPartner =
    input.entity === "c-corp" || input.goal === "fractional-cfo" || input.goal === "fundraise-diligence"
      ? "Elena Vance, CFA"
      : input.entity === "multi-entity"
      ? "Marcus Sterling, JD, CPA"
      : "Arthur Pendelton, CPA";

  const responseSla =
    tier === "Hot" ? "< 15 min partner SMS" : tier === "Warm" ? "Same business day" : "Automated briefing";

  return {
    score: clampedScore,
    tier,
    tierLabel,
    estimatedRetainerArrUsd,
    estimatedTaxSavingsUsd,
    recommendedPackage,
    assignedPartner,
    responseSla,
    reasons,
  };
}

export function buildWebhookPayload(
  input: AccountingLeadInput,
  scored: AccountingLeadScoreResult
) {
  return {
    event: "aldergate.lead.qualified",
    demoMode: true,
    timestamp: "2026-04-14T14:22:08.000Z",
    firm: BRAND.name,
    contact: {
      fullName: input.name?.trim() || "Morgan Halstead",
      company: input.company?.trim() || "Halstead Architectural Studio",
      email: input.email?.trim() || "morgan@halstead-demo.example",
      phone: input.phone?.trim() || "(212) 555-0149",
    },
    qualification: {
      entity: input.entity,
      revenueBand: input.revenue,
      primaryGoal: input.goal,
      timeline: input.timeline,
    },
    scoring: {
      score: scored.score,
      tier: scored.tier,
      recommendedPackage: scored.recommendedPackage,
      estimatedRetainerArrUsd: scored.estimatedRetainerArrUsd,
      estimatedTaxSavingsUsd: scored.estimatedTaxSavingsUsd,
      assignedPartner: scored.assignedPartner,
      responseSla: scored.responseSla,
    },
    automation: {
      crmStage: scored.tier === "Hot" ? "discovery-booked" : "audit-scored",
      smsQueued: true,
      calendarLink: "https://aldergate-demo.example/calendar/partner-audit",
      diagnosticTag: `${input.entity}-${input.revenue}`,
    },
  };
}

export function buildSmsPreview(
  input: AccountingLeadInput,
  scored: AccountingLeadScoreResult
): string {
  const firstName = (input.name?.trim() || "Morgan").split(" ")[0];
  const partnerFirst = scored.assignedPartner.split(" ")[0];
  const savingsK = Math.round(scored.estimatedTaxSavingsUsd / 1000);
  if (scored.tier === "Hot") {
    return `Hi ${firstName} — this is ${partnerFirst} at Aldergate Advisory. Based on your ${input.entity.toUpperCase()} profile, our model flags ~$${savingsK}k/yr in potential optimization. I held two priority slots tomorrow for your 20-min diagnostic: aldergate.demo/book`;
  }
  if (scored.tier === "Warm") {
    return `Hi ${firstName}, thanks for completing the Aldergate diagnostic. ${scored.assignedPartner}'s team prepared your ${scored.recommendedPackage} summary (~$${savingsK}k/yr est. tax upside). Reply YES to receive our calendar link.`;
  }
  return `Hi ${firstName} — thanks for connecting with Aldergate Advisory. We just sent our 2026 Entity & Tax Planning Briefing to your inbox. Reply anytime when you're ready to benchmark your current CPA setup.`;
}

/* -------------------------------------------------------------------------- */
/* CRM Pipeline Stages & Seed Data (~$155k+ ARR Total)                        */
/* -------------------------------------------------------------------------- */

export type CrmStageId =
  | "new-inquiry"
  | "audit-scored"
  | "discovery-booked"
  | "retainer-sent";

export interface CrmStage {
  id: CrmStageId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CRM_STAGES: CrmStage[] = [
  {
    id: "new-inquiry",
    label: "New Inquiry",
    shortLabel: "New",
    description: "Fresh diagnostic submissions awaiting intake review",
  },
  {
    id: "audit-scored",
    label: "Entity Audit Scored",
    shortLabel: "Scored",
    description: "Tax model completed and partner assigned",
  },
  {
    id: "discovery-booked",
    label: "Discovery Booked",
    shortLabel: "Booked",
    description: "20-minute partner roadmap session on calendar",
  },
  {
    id: "retainer-sent",
    label: "Retainer Sent",
    shortLabel: "Retainer",
    description: "Fixed-fee engagement letter out for signature",
  },
];

export interface CrmLead {
  id: string;
  company: string;
  contactName: string;
  email: string;
  entity: string;
  revenueBand: string;
  goal: string;
  score: number;
  tier: "Hot" | "Warm" | "Nurture";
  retainerArrUsd: number;
  estimatedTaxSavingsUsd: number;
  stage: CrmStageId;
  assignedPartner: string;
  source: string;
  ageLabel: string;
  notes: string;
}

export const CRM_INITIAL_LEADS: CrmLead[] = [
  {
    id: "lead-alder-01",
    company: "Northbrook Precision Mfg.",
    contactName: "David Chen",
    email: "d.chen@northbrook-demo.example",
    entity: "S-Corp",
    revenueBand: "$2M – $10M",
    goal: "Multi-state PTET & Day-5 close",
    score: 88,
    tier: "Hot",
    retainerArrUsd: 36000,
    estimatedTaxSavingsUsd: 54000,
    stage: "retainer-sent",
    assignedPartner: "Arthur Pendelton, CPA",
    source: "Tax Savings Model",
    ageLabel: "2h ago",
    notes: "Engagement letter sent for Growth Advisory tier; awaiting board sign-off.",
  },
  {
    id: "lead-alder-02",
    company: "Kestrel Data Systems",
    contactName: "Claire Morales",
    email: "claire@kestrel-demo.example",
    entity: "C-Corp",
    revenueBand: "$2M – $10M",
    goal: "Series A diligence & Fractional CFO",
    score: 94,
    tier: "Hot",
    retainerArrUsd: 42000,
    estimatedTaxSavingsUsd: 48000,
    stage: "discovery-booked",
    assignedPartner: "Elena Vance, CFA",
    source: "4-Step Qualifier",
    ageLabel: "5h ago",
    notes: "Needs ASC 606 cleanup before Q3 raise. Discovery booked Thursday 10:30 AM ET.",
  },
  {
    id: "lead-alder-03",
    company: "Mercer Ridge Holdings",
    contactName: "Jonathan Mercer",
    email: "jmercer@mercerridge-demo.example",
    entity: "Multi-Entity",
    revenueBand: "$10M+",
    goal: "11-SPV K-1 consolidation",
    score: 91,
    tier: "Hot",
    retainerArrUsd: 54000,
    estimatedTaxSavingsUsd: 118000,
    stage: "discovery-booked",
    assignedPartner: "Marcus Sterling, JD, CPA",
    source: "Partner Referral",
    ageLabel: "1d ago",
    notes: "Evaluating full family-office close + cost segregation coordination.",
  },
  {
    id: "lead-alder-04",
    company: "Redwood Dental Collective",
    contactName: "Dr. Priya Nair",
    email: "priya@redwooddental-demo.example",
    entity: "LLC",
    revenueBand: "$500K – $2M",
    goal: "S-Corp election & Cash Balance Plan",
    score: 76,
    tier: "Hot",
    retainerArrUsd: 21600,
    estimatedTaxSavingsUsd: 31500,
    stage: "audit-scored",
    assignedPartner: "Arthur Pendelton, CPA",
    source: "Tax Savings Model",
    ageLabel: "1d ago",
    notes: "Scored 76/100; SMS follow-up queued with Q2 election worksheet.",
  },
  {
    id: "lead-alder-05",
    company: "Harborline Freight Advisory",
    contactName: "Owen Gallagher",
    email: "owen@harborline-demo.example",
    entity: "S-Corp",
    revenueBand: "$500K – $2M",
    goal: "Standardize monthly reconciliation",
    score: 64,
    tier: "Warm",
    retainerArrUsd: 18000,
    estimatedTaxSavingsUsd: 19200,
    stage: "audit-scored",
    assignedPartner: "Arthur Pendelton, CPA",
    source: "Regulatory Briefing",
    ageLabel: "2d ago",
    notes: "Currently 3 months behind on QuickBooks Online bank feeds.",
  },
  {
    id: "lead-alder-06",
    company: "Linden Studio Architecture",
    contactName: "Sofia Lindholm",
    email: "sofia@lindenstudio-demo.example",
    entity: "LLC",
    revenueBand: "Under $500K",
    goal: "Quarterly tax estimates & structure",
    score: 52,
    tier: "Warm",
    retainerArrUsd: 12000,
    estimatedTaxSavingsUsd: 11400,
    stage: "new-inquiry",
    assignedPartner: "Elena Vance, CFA",
    source: "Organic Search",
    ageLabel: "3d ago",
    notes: "Requested diagnostic checklist ahead of Q3 studio expansion.",
  },
];

export const CRM_SIMULATED_LEADS: Omit<CrmLead, "id" | "stage" | "ageLabel">[] = [
  {
    company: "Veridian BioAnalytics",
    contactName: "Nadia Kowalski",
    email: "nadia@veridian-demo.example",
    entity: "C-Corp",
    revenueBand: "$2M – $10M",
    goal: "R&D tax credit + Day-5 SaaS close",
    score: 89,
    tier: "Hot",
    retainerArrUsd: 36000,
    estimatedTaxSavingsUsd: 62000,
    assignedPartner: "Elena Vance, CFA",
    source: "4-Step Qualifier",
    notes: "Inbound from interactive tax estimator; flagged immediate Q2 close need.",
  },
  {
    company: "Broadstone Capital Partners",
    contactName: "Trevor Whitman",
    email: "twhitman@broadstone-demo.example",
    entity: "Multi-Entity",
    revenueBand: "$10M+",
    goal: "Trust & K-1 entity restructuring",
    score: 93,
    tier: "Hot",
    retainerArrUsd: 48000,
    estimatedTaxSavingsUsd: 96000,
    assignedPartner: "Marcus Sterling, JD, CPA",
    source: "Executive Briefing",
    notes: "8 operating LLCs across TX, NY & DE seeking consolidated partner oversight.",
  },
  {
    company: "Cinder & Oak Hospitality",
    contactName: "Mateo Delgado",
    email: "mateo@cinderoak-demo.example",
    entity: "S-Corp",
    revenueBand: "$500K – $2M",
    goal: "Multi-unit margin & payroll review",
    score: 68,
    tier: "Warm",
    retainerArrUsd: 19200,
    estimatedTaxSavingsUsd: 24500,
    assignedPartner: "Arthur Pendelton, CPA",
    source: "Tax Savings Model",
    notes: "Expanding to third Austin location; needs clean unit-level P&L reporting.",
  },
];
