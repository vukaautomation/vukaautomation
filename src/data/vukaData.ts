export interface ProblemItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  badge: string;
  fix: string;
  detail: string;
  iconType: 'clock' | 'database' | 'layers';
}

export interface HubEngineItem {
  id: string;
  pos: 'tl' | 'tr' | 'ml' | 'mr' | 'bl' | 'br';
  iconSrc: string;
  name: string;
  blurb: string;
  tag: string;
  detail: string;
  features: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export const PROBLEMS: ProblemItem[] = [
  {
    id: 'repetitive-work',
    num: '01',
    title: '01. Repetitive Manual Work',
    desc: "Stop wasting hours on repetitive admin, data entry, and manual processes that drain your team's productivity.",
    badge: 'Busywork',
    fix: 'We automate repetitive workflows.',
    detail: 'We automate repetitive workflows so your team stops copying data and chasing admin — and spends time on growth instead.',
    iconType: 'clock',
  },
  {
    id: 'lost-leads',
    num: '02',
    title: '02. Lost Leads & Missed Opportunities',
    desc: 'Stop losing sales because enquiries go unanswered, follow-ups get forgotten, and leads slip through the cracks.',
    badge: 'Leads slip away',
    fix: 'We capture, track and follow up with leads.',
    detail: 'We capture, track and follow up with leads automatically so enquiries never sit unanswered.',
    iconType: 'database',
  },
  {
    id: 'disorganised-data',
    num: '03',
    title: '03. Disorganised Business Data',
    desc: 'Scattered spreadsheets, duplicate records and inaccurate information make decisions harder.',
    badge: 'Messy data',
    fix: 'We clean, organise and turn data into insights.',
    detail: 'We clean, organise and turn data into insights — fewer duplicates, clearer numbers, better decisions.',
    iconType: 'layers',
  },
  {
    id: 'inefficient-ops',
    num: '04',
    title: '04. Inefficient Operations',
    desc: 'Disconnected systems, slow approvals and unclear workflows create unnecessary bottlenecks.',
    badge: 'Bottlenecks',
    fix: 'We connect systems and streamline operations.',
    detail: 'We connect systems and streamline operations so approvals and workflows stop blocking the business.',
    iconType: 'clock',
  },
  {
    id: 'poor-financial',
    num: '05',
    title: '05. Poor Financial Visibility',
    desc: "Manual financial administration and delayed reporting make it difficult to see what's happening.",
    badge: 'Blind spots',
    fix: 'We automate financial workflows and reporting.',
    detail: 'We automate financial workflows and reporting so you see cash, invoices and expenses without the delay.',
    iconType: 'database',
  },
  {
    id: 'slow-support',
    num: '06',
    title: '06. Slow Customer Support',
    desc: 'Repeated questions, delayed responses and overloaded support teams affect customer experience.',
    badge: 'Slow support',
    fix: 'We build intelligent customer support systems.',
    detail: 'We build intelligent customer support systems that answer common questions fast and escalate when a human is needed.',
    iconType: 'layers',
  },
];

export const ENTERPRISE_CORE_PILLARS = [
  { title: 'Security', desc: 'Access control, encryption, audit trails' },
  { title: 'Client management', desc: 'Accounts, roles and permissions' },
  { title: 'Integration Hub', desc: 'APIs, webhooks, external apps' },
  { title: 'Monitoring', desc: 'Errors, performance, health' },
  { title: 'Analytics', desc: 'Business performance reporting' },
  { title: 'AI Intelligence', desc: 'Assistance across every engine' },
];

export const HUB_ENGINES: HubEngineItem[] = [
  {
    id: 'leadflow',
    pos: 'tl',
    iconSrc: '/images/engine-leadflow.png',
    name: 'LeadFlow',
    blurb: 'Capture & Nurture Leads',
    tag: 'Funnel Trigger',
    detail: 'Multi-channel lead capture from website, email and WhatsApp — qualify, score, assign and follow up automatically.',
    features: [
      'Multi-channel lead capture (website, email, WhatsApp)',
      'Automatic lead qualification',
      'Duplicate lead detection',
      'Interest-based lead scoring',
      'Automatic assignment to salespeople',
      'Follow-up scheduling & reminders',
      'Lead source tracking',
      'Conversion & performance analytics',
      'Enterprise: Intelligent Lead Scoring',
    ],
  },
  {
    id: 'opsboard',
    pos: 'tr',
    iconSrc: '/images/engine-opsboard.png',
    name: 'OpsBoard',
    blurb: 'Monitor & Optimise Operations',
    tag: 'Metrics Sync',
    detail: 'One operational command center for tasks, approvals, KPIs and bottlenecks.',
    features: [
      'Task assignment and tracking',
      'Automated approval processes',
      'Employee performance dashboards',
      'Workflow monitoring',
      'Automatic notifications',
      'Deadline management & escalations',
      'Operational efficiency reports',
      'Process bottleneck detection',
      'Enterprise: Operations Command Center',
    ],
  },
  {
    id: 'dataclean',
    pos: 'ml',
    iconSrc: '/images/engine-dataclean.png',
    name: 'DataClean',
    blurb: 'Clean & Process Data',
    tag: 'Data Scrub',
    detail: 'Turn messy spreadsheets and exports into trusted, BI-ready data.',
    features: [
      'Automatic duplicate removal',
      'Incorrect data detection',
      'Email & phone validation',
      'Excel and CSV processing',
      'Data standardisation',
      'Automatic report generation',
      'Anomaly detection',
      'Data quality scoring',
      'Enterprise: Data Quality Monitor',
    ],
  },
  {
    id: 'financeflow',
    pos: 'mr',
    iconSrc: '/images/engine-financeflow.png',
    name: 'FinanceFlow',
    blurb: 'Automate Finance & Reporting',
    tag: 'Ledger Export',
    detail: 'Invoices, expenses, cash-flow and approvals — with human controls where it matters.',
    features: [
      'Invoice processing',
      'Expense tracking',
      'Payment reminders',
      'Cash-flow reporting',
      'Budget monitoring',
      'Financial document extraction',
      'Supplier payment tracking',
      'Approval workflows for payments',
      'Enterprise: Financial Intelligence',
    ],
  },
  {
    id: 'salesflow',
    pos: 'bl',
    iconSrc: '/images/engine-salesflow.png',
    name: 'SalesFlow',
    blurb: 'Manage Sales Pipeline',
    tag: 'Deal Log',
    detail: 'Pipeline, CRM activity, forecasting and automated sales follow-through.',
    features: [
      'Visual sales pipeline',
      'Automatic sales reminders',
      'CRM & activity history',
      'Quote and proposal support',
      'Sales performance tracking',
      'Deal probability scoring',
      'Lost-sales analysis',
      'Sales forecasting & reports',
      'Enterprise: AI Sales Intelligence',
    ],
  },
  {
    id: 'supportai',
    pos: 'br',
    iconSrc: '/images/engine-supportai.png',
    name: 'SupportAI',
    blurb: 'AI Customer Support',
    tag: 'Ticket Handler',
    detail: 'First-line AI support across web, WhatsApp and email — with clean human handover.',
    features: [
      'AI website chatbot',
      'WhatsApp customer support',
      'Email enquiry automation',
      'Automatic ticket creation',
      'Enquiry classification & routing',
      'Knowledge-base integration',
      'Human-agent handover',
      'Customer satisfaction reporting',
      'Enterprise: AI Customer Service Agent',
    ],
  },
];

export const HOW_WE_WORK_STEPS = [
  { num: '01', title: 'Free 10-Min Discovery Call', desc: 'A focused 10-minute audit of your workflows, bottlenecks, and tools.' },
  { num: '02', title: 'Proposal & Agreement', desc: 'Fixed-price ZAR scope, mutual NDA, and clear delivery timeline.' },
  { num: '03', title: '7-Day Pilot Build', desc: 'We build in your own accounts using n8n, Python, and FastAPI while you see live progress.' },
  { num: '04', title: 'Testing & Training', desc: 'Your team tests the working system, we refine edge cases, and train staff.' },
  { num: '05', title: 'Full IP Handover', desc: 'Go live with documentation, zero vendor lock-in, and 30 days of included support.' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Who owns the system and the data?',
    a: 'You do, 100%. Everything is built inside your accounts (Airtable, Supabase, n8n). If we part ways, you retain all the code, workflows, and IP.',
  },
  {
    q: 'What are the ongoing software costs?',
    a: 'You pay the software tools directly (roughly R500 - R1,500/month for hosting and APIs). We never mark up your server or AI costs.',
  },
  {
    q: 'What happens if an API breaks after 30 days?',
    a: 'We offer monthly maintenance retainers. If an API changes or a workflow breaks, we fix it. You are never left with a broken system.',
  },
  {
    q: 'Are you POPIA compliant?',
    a: 'Yes. We operate under strict Mutual NDAs, and by hosting the systems in your own accounts, your sensitive data never leaves your control.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'We start with a Free 10-Minute Discovery Call, deliver a working pilot inside your accounts within 7 days, and complete multi-branch enterprise stacks in 2–3 weeks.',
  },
  {
    q: "What if I don't have technical staff?",
    a: 'Custom Smart IT and AI Automation without hiring an in-house dev team. We handle setup, hosting, training, and 30 days of included support with clean dashboards and WhatsApp interfaces your team already knows.',
  },
  {
    q: 'How does payment work?',
    a: '50% to kick off after discovery, 50% on handover after testing. For retainers, monthly billing. Transparent ZAR pricing, no hidden hourly billing.',
  },
  {
    q: 'What tools do you use?',
    a: 'Our core stack: Python, FastAPI, n8n, Playwright, OpenAI, WhatsApp Business API, and Supabase/PostgreSQL. Proven engineering tools with zero vendor lock-in.',
  },
  {
    q: 'Do you work with small and large businesses?',
    a: 'Yes. We optimize for ROI, not company size. SME teams save 15+ hours/week immediately. Enterprise gets governance, audit trails, and multi-branch rollout.',
  },
  {
    q: 'Do you replace Zapier/Make?',
    a: 'No. We orchestrate them. If Zapier is enough, we use it. If you need custom Python, retries, and real tests, we add that layer. You keep ownership.',
  },
  {
    q: 'How fast is pilot delivery?',
    a: 'Free 10-Minute Discovery Call on day 1, blueprint on day 2, and a working pilot live in your accounts within 7 days—with Loom documentation included.',
  },
  {
    q: 'What if we already have developers?',
    a: "Perfect. We build the glue they don't have time for — inbox parsers, WhatsApp, sheet sync — and hand over clean code.",
  },
];
