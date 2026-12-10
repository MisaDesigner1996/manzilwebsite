import type {
  DifferentiatorItem,
  FaqItem,
  FeatureItem,
  HoaFeatureItem,
  HubRoleItem,
  OnboardingStepItem,
  PricingPlanItem,
  ProblemSolutionCardItem,
  StatMetricItem,
  TestimonialItem,
  TrustBadgeItem,
  VaultDocumentItem,
} from '@/types';

export const HERO_STATS: StatMetricItem[] = [
  { value: '0 Paper Work', label: 'Digital leases & records', accent: true },
  { value: '6', label: 'Accounting Integrations' },
  { value: '1M BHD', label: 'Processed monthly' },
  { value: '3,000+', label: 'Units managed' },
];

export const PAIN_CARDS: ProblemSolutionCardItem[] = [
  {
    status: 'Rent Spreadsheet',
    text: 'Rent is late and no one knows who has paid',
    actor: 'Landlord',
    actorInitials: 'LM',
    pillBgClass: 'bg-brand-primary',
    offsetClass: 'justify-start sm:pl-4',
    iconKey: 'spreadsheet',
  },
  {
    status: 'Phone & WhatsApp',
    text: 'Maintenance requests disappear between the tenant and the technician',
    actor: 'Tariq · Tech',
    actorInitials: 'TM',
    pillBgClass: 'bg-brand-secondary',
    offsetClass: 'justify-center',
    iconKey: 'warning',
  },
  {
    status: 'Paper Notebooks',
    text: "Owners have no visibility into the association's finances",
    actor: 'HOA Board',
    actorInitials: 'HB',
    pillBgClass: 'bg-brand-night',
    offsetClass: 'justify-start sm:pl-6',
    iconKey: 'notebook',
  },
  {
    status: 'Scattered Notices',
    text: 'Notices and decisions reach residents too late or not at all',
    actor: 'Noora · Resident',
    actorInitials: 'NH',
    pillBgClass: 'bg-brand-primary-soft',
    offsetClass: 'justify-center',
    iconKey: 'bell',
  },
];

export const SOLUTION_CARDS: ProblemSolutionCardItem[] = [
  {
    status: 'Synced',
    text: 'Rent status updated — 24 / 28 units paid',
    actor: 'Manzil',
    actorInitials: 'M',
    pillBgClass: 'bg-brand-primary',
    offsetClass: 'justify-start sm:pl-4',
    iconKey: 'credit-card',
  },
  {
    status: 'Assigned',
    text: 'Ticket #108 routed to Tariq with 2 photos',
    actor: 'Tariq · Tech',
    actorInitials: 'TM',
    pillBgClass: 'bg-brand-secondary',
    offsetClass: 'justify-center',
    iconKey: 'wrench',
  },
  {
    status: 'Transparent',
    text: 'HOA fee ledger & reserve report live for owners',
    actor: 'Manzil',
    actorInitials: 'M',
    pillBgClass: 'bg-brand-primary',
    offsetClass: 'justify-start sm:pl-6',
    iconKey: 'building',
  },
  {
    status: 'Confirmed',
    text: 'Building notice delivered — 34 / 40 read',
    actor: 'Noora · Resident',
    actorInitials: 'NH',
    pillBgClass: 'bg-brand-primary-soft',
    offsetClass: 'justify-center',
    iconKey: 'check',
  },
];

export const HUB_ROLES: HubRoleItem[] = [
  {
    id: 'landlords',
    role: 'Landlords',
    detail: 'Units, rent & leases',
    coreHeadline: 'Portfolio & Rent Visibility',
    coreSummary:
      'Every unit, active lease, and rent reminder synced automatically without chasing spreadsheets.',
    metrics: [
      { label: 'Rent Collected', value: '24 / 28 Units' },
      { label: 'Active Leases', value: '27 Verified' },
      { label: 'Reminders', value: '4 Auto-sent' },
    ],
    spokeX: 140,
  },
  {
    id: 'tenants',
    role: 'Tenants',
    detail: 'Payments & photo tickets',
    coreHeadline: 'Self-Service Rent & Repairs',
    coreSummary:
      'Tenants check balances, submit maintenance requests with photos, and follow live repair progress.',
    metrics: [
      { label: 'Account Balance', value: 'Clear' },
      { label: 'Open Request', value: 'Ticket #108' },
      { label: 'Visit Status', value: 'Scheduled 10am' },
    ],
    spokeX: 380,
  },
  {
    id: 'facility',
    role: 'Facility Team',
    detail: 'Jobs & technician updates',
    coreHeadline: 'Assigned Jobs & Schedules',
    coreSummary:
      'Technicians receive clear job queues with unit photos while residents see every status update live.',
    metrics: [
      { label: 'Active Queue', value: '3 Jobs' },
      { label: 'Technician', value: 'Tariq Assigned' },
      { label: 'Preventive', value: 'On Schedule' },
    ],
    spokeX: 620,
  },
  {
    id: 'hoa',
    role: 'Homeowner Association',
    detail: 'Fees, notices & finances',
    coreHeadline: 'Transparent Community Governance',
    coreSummary:
      'Board members track unit fees, post building-wide notices, and share clear financial summaries.',
    metrics: [
      { label: 'HOA Fees', value: '36 / 40 Paid' },
      { label: 'Notice Read', value: '34 / 40 Owners' },
      { label: 'Shared Areas', value: 'Synced' },
    ],
    spokeX: 860,
  },
];

export const FEATURES_LIST: FeatureItem[] = [
  {
    title: 'Multi-currency',
    description:
      'Collect rent, association fees, and owner payouts in BHD and regional currencies with clear conversion records.',
    iconKey: 'currency',
  },
  {
    title: 'Tenant mobile app',
    description:
      'Tenants pay rent, view unit balances, download receipts, and submit maintenance photos directly from their phone.',
    iconKey: 'mobile',
  },
  {
    title: 'Remote technician visibility and tracking',
    description:
      'Track technician dispatch, arrival status, repair notes, and completion photos live without chasing calls.',
    iconKey: 'wrench',
  },
  {
    title: 'PDF e-signature',
    description:
      'Send tenancy contracts, renewals, and association resolutions for fast mobile PDF e-signature with audit trails.',
    iconKey: 'pdf',
  },
  {
    title: 'WhatsApp transactional communication channel',
    description:
      'Send automated rent reminders, repair status updates, and official receipts straight through WhatsApp.',
    iconKey: 'whatsapp',
  },
  {
    title: 'Accounting software integrations',
    description:
      'Integrates directly with Zoho Books, Tally, Xero, Microsoft Dynamics, Odoo, and Oracle.',
    iconKey: 'sync',
  },
  {
    title: 'Rent and payments',
    description:
      'Track collections in BHD, send reminders, and record payments automatically.',
    iconKey: 'card',
  },
  {
    title: 'Association fees and notices',
    description:
      'Charge community fees by unit and share building-wide notices with read confirmations.',
    iconKey: 'building',
  },
  {
    title: 'Reports and financial summaries',
    description:
      'Clear BHD financial summaries for owners, landlords, and the association board.',
    iconKey: 'chart',
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    aspect: 'Scope of tools',
    others: 'Rent & repairs only — HOA communities left on spreadsheets',
    manzil: 'Rentals, facility teams, and homeowner associations in one portal',
  },
  {
    aspect: 'Accounting & currency',
    others: 'Manual CSV exports or single-currency USD billing',
    manzil: 'Integrates with 6 accounting platforms with multi-currency BHD support',
  },
  {
    aspect: 'Resident & owner experience',
    others: 'WhatsApp chaos, lost paper forms, and chasing phone calls',
    manzil:
      'Tenant mobile app, WhatsApp updates, PDF e-signatures, and live technician tracking',
  },
  {
    aspect: 'Governance & records',
    others: 'Unorganized folders with no audit trail or AGM history',
    manzil: "Property Owner's Vault and full AGM scheduling, voting, and minutes",
  },
];

export const VAULT_DOCUMENTS: VaultDocumentItem[] = [
  {
    doc: 'Title Deed & Registration Certificate.pdf',
    cat: 'Ownership Record',
    meta: 'Verified · 2.4 MB',
  },
  {
    doc: 'Signed Tenancy Lease · Unit 3A (2026).pdf',
    cat: 'PDF E-Signed',
    meta: 'Signed by both parties',
  },
  {
    doc: 'Q4 BHD Rental & HOA Financial Report.pdf',
    cat: 'Reporting',
    meta: '4,850 BHD net summary',
  },
  {
    doc: 'AC & Handover Inspection Photos.zip',
    cat: 'Facility Vault',
    meta: '12 timestamped photos',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Managing 180 residential units and an owners association across two towers used to take three spreadsheets and endless WhatsApp threads. Manzil brought rent in BHD, technician tracking, and Zoho Books syncing into one place.',
    name: 'Tariq Al-Mansoor',
    role: 'Managing Director · Al Noor Properties',
    location: 'Manama, Bahrain',
    initials: 'TM',
    logoId: 'al-noor',
  },
  {
    quote:
      "Our annual AGM used to drag on for weeks over email. Now owners receive the agenda, cast their votes inside Manzil, and review the approved minutes and Property Owner's Vault reports the same afternoon.",
    name: 'Fatima Al-Zayani',
    role: 'Association Chairperson · Bayt Al Manama HOA',
    location: 'Seef District, Bahrain',
    initials: 'FZ',
    logoId: 'bayt-al-manama',
  },
  {
    quote:
      'Mobile PDF e-signatures and WhatsApp rent receipts cut our lease renewal turnaround from five days to under ten minutes. Tenants love following technician progress right on their phone.',
    name: 'Khalid Al-Dosari',
    role: 'Portfolio Manager · Qasr Holdings',
    location: 'Riffa & GCC Portfolios',
    initials: 'KD',
    logoId: 'qasr-holdings',
  },
];

export const HOA_FEATURES: HoaFeatureItem[] = [
  {
    title: 'Fee collection',
    description: 'Charge, track, and follow up on association fees.',
    iconKey: 'card',
  },
  {
    title: 'Community notices',
    description: 'Share announcements and meeting details with every owner.',
    iconKey: 'bell',
  },
  {
    title: 'Transparent finances',
    description: 'Owners can see how association money is spent.',
    iconKey: 'chart',
  },
  {
    title: 'Decisions and voting',
    description: 'Proposals, meeting records, and owner approvals in one place.',
    iconKey: 'check',
  },
  {
    title: 'Shared areas and rules',
    description: 'Keep common-area bookings, rules, and reports in one place.',
    iconKey: 'building',
  },
];

export const ONBOARDING_STEPS: OnboardingStepItem[] = [
  {
    num: '1',
    title: 'Add your properties or community.',
    description: 'Register buildings, units, and owners.',
  },
  {
    num: '2',
    title: 'Invite your people.',
    description: 'Tenants, owners, and staff receive their own access.',
  },
  {
    num: '3',
    title: 'Manage everything in one place.',
    description: 'Payments, requests, and notices run from one portal.',
  },
];

export const SECURITY_POINTS: string[] = [
  'Role-based access for each user type',
  'Encrypted storage for sensitive personal data',
  'Clear consent and data-access records',
  'PDPL-aligned data protection and retention controls',
];

export const PRICING_PLANS: PricingPlanItem[] = [
  {
    name: 'Free forever',
    units: 'Essential rent tracking & resident portal for small landlords',
    price: '0 BHD',
    period: 'forever',
    popular: false,
    custom: false,
    ctaLabel: 'Book a Demo',
  },
  {
    name: 'Growth',
    units:
      'Tenant mobile app, PDF e-signatures, WhatsApp & accounting integrations',
    price: '5 BHD',
    period: '/ month',
    popular: true,
    custom: false,
    ctaLabel: 'Book a Demo',
  },
  {
    name: 'Enterprise',
    units: 'Custom pricing for large portfolios and multi-building associations',
    price: 'Custom pricing',
    period: '',
    popular: false,
    custom: true,
    ctaLabel: 'Contact us',
  },
];

export const TRUST_BADGES: TrustBadgeItem[] = [
  { label: 'Role-Based Access', tag: 'Verified' },
  { label: 'Encrypted Data', tag: 'Protected' },
  { label: 'Arabic & English', tag: 'Bilingual' },
  { label: 'PDPL Ready', tag: 'Compliant' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Who is Manzil for?',
    a: 'Landlords, tenants, facility teams, and homeowner associations.',
  },
  {
    q: 'Can associations collect fees through Manzil?',
    a: 'Yes — associations can issue unit fee invoices, track payments, and send automated reminders directly through Manzil.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. Manzil uses role-based access, encrypted storage, and PDPL-aligned consent records so each user sees only what they need.',
  },
  {
    q: 'Can I try it before I buy?',
    a: 'Yes — a 14-day guided trial is included when you book a demo with our onboarding team.',
  },
  {
    q: 'Does Manzil support Arabic?',
    a: 'Yes. Manzil supports both Arabic and English across landlord, tenant, and association portals.',
  },
  {
    q: 'How do I get started?',
    a: 'Book a demo, and our team will set up your properties or community.',
  },
];
