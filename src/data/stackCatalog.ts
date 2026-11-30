export interface StackLogoItem {
  slug: string;
  name: string;
  logoSrc: string;
  cloudSrc: string;
}

export interface StackCategory {
  num: string;
  id: string;
  title: string;
  items: StackLogoItem[];
}

const makeItem = (slug: string, name: string): StackLogoItem => ({
  slug,
  name,
  logoSrc: `/assets/stack-logos/${slug}.png`,
  cloudSrc: `/assets/stack-logos/cloud/${slug}.png`,
});

export const STACK_CATEGORIES: StackCategory[] = [
  {
    num: '01',
    id: 'ai-vector',
    title: 'AI & Vector Layer',
    items: [
      makeItem('openai', 'OpenAI'),
      makeItem('claude', 'Claude'),
      makeItem('gemini', 'Gemini'),
      makeItem('ollama', 'Ollama'),
      makeItem('vllm', 'vLLM'),
      makeItem('nvidia-nim', 'NVIDIA NIM'),
      makeItem('qdrant', 'Qdrant'),
      makeItem('pinecone', 'Pinecone'),
      makeItem('pgvector', 'pgvector'),
    ],
  },
  {
    num: '02',
    id: 'builder-dev',
    title: 'Builder — Development & Design',
    items: [
      makeItem('python', 'Python'),
      makeItem('fastapi', 'FastAPI'),
      makeItem('playwright', 'Playwright'),
      makeItem('docker', 'Docker'),
      makeItem('github', 'GitHub'),
      makeItem('vscode', 'VS Code'),
      makeItem('react', 'React'),
      makeItem('nextjs', 'Next.js'),
      makeItem('figma', 'Figma'),
      makeItem('tailwind', 'Tailwind'),
    ],
  },
  {
    num: '03',
    id: 'data-home',
    title: 'Data Home — Databases & Sheets',
    items: [
      makeItem('supabase', 'Supabase'),
      makeItem('postgresql', 'PostgreSQL'),
      makeItem('mysql', 'MySQL'),
      makeItem('mongodb', 'MongoDB'),
      makeItem('google-sheets', 'Google Sheets'),
      makeItem('notion', 'Notion'),
      makeItem('excel', 'Excel'),
    ],
  },
  {
    num: '04',
    id: 'connector-queues',
    title: 'Connector, Queues & Orchestration',
    items: [
      makeItem('n8n', 'n8n'),
      makeItem('zapier', 'Zapier'),
      makeItem('make', 'Make'),
      makeItem('power-automate', 'Power Automate'),
      makeItem('stripe', 'Stripe'),
      makeItem('yoco', 'Yoco'),
      makeItem('rabbitmq', 'RabbitMQ'),
      makeItem('celery', 'Celery'),
      makeItem('temporal', 'Temporal'),
      makeItem('kafka', 'Apache Kafka'),
    ],
  },
  {
    num: '05',
    id: 'comms-marketing',
    title: 'Talker, Comms & Email Marketing',
    items: [
      makeItem('whatsapp', 'WhatsApp'),
      makeItem('slack', 'Slack'),
      makeItem('outlook', 'Outlook'),
      makeItem('hubspot', 'HubSpot'),
      makeItem('salesforce', 'Salesforce'),
      makeItem('twilio', 'Twilio'),
      makeItem('resend', 'Resend'),
      makeItem('sendgrid', 'SendGrid'),
      makeItem('klaviyo', 'Klaviyo'),
      makeItem('mailchimp', 'Mailchimp'),
    ],
  },
  {
    num: '06',
    id: 'forms-capture',
    title: 'Forms & Data Capture',
    items: [
      makeItem('fillout', 'Fillout'),
      makeItem('typeform', 'Typeform'),
      makeItem('jotform', 'Jotform'),
      makeItem('tally', 'Tally'),
      makeItem('google-forms', 'Google Forms'),
    ],
  },
  {
    num: '07',
    id: 'shop-business',
    title: 'Shop & Business Systems',
    items: [
      makeItem('shopify', 'Shopify'),
      makeItem('woocommerce', 'WooCommerce'),
      makeItem('sage', 'Sage'),
      makeItem('sap', 'SAP'),
      makeItem('dynamics-365', 'Dynamics 365'),
      makeItem('xero', 'Xero'),
      makeItem('pilot-pos', 'Pilot POS'),
      makeItem('gaap', 'GAAP'),
    ],
  },
  {
    num: '08',
    id: 'devops-cloud',
    title: 'DevOps, Security & Cloud Giants',
    items: [
      makeItem('vercel', 'Vercel'),
      makeItem('github-actions', 'GitHub Actions'),
      makeItem('grafana', 'Grafana'),
      makeItem('sentry', 'Sentry'),
      makeItem('kubernetes', 'Kubernetes'),
      makeItem('cloudflare', 'Cloudflare'),
      makeItem('aws', 'AWS'),
      makeItem('azure', 'Azure'),
      makeItem('google-cloud', 'Google Cloud'),
    ],
  },
  {
    num: '09',
    id: 'auth-api',
    title: 'Authentication & API',
    items: [
      makeItem('clerk', 'Clerk'),
      makeItem('auth0', 'Auth0'),
      makeItem('okta', 'Okta'),
      makeItem('postman', 'Postman'),
      makeItem('swagger', 'Swagger'),
    ],
  },
  {
    num: '10',
    id: 'project-nocode',
    title: 'Project, No-Code & Platforms',
    items: [
      makeItem('trello', 'Trello'),
      makeItem('asana', 'Asana'),
      makeItem('monday', 'Monday.com'),
      makeItem('softr', 'Softr'),
      makeItem('retool', 'Retool'),
    ],
  },
];

export const ALL_STACK_ITEMS: StackLogoItem[] = STACK_CATEGORIES.flatMap((cat) => cat.items);
