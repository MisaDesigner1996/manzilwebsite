export type ModalMode =
  | { type: 'closed' }
  | { type: 'demo'; context?: string }
  | { type: 'contact' }
  | { type: 'association' }
  | { type: 'login' }
  | { type: 'info'; title: string; body: string };

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatMetricItem {
  value: string;
  label: string;
  accent?: boolean;
}

export interface ProblemSolutionCardItem {
  status: string;
  text: string;
  actor: string;
  actorInitials: string;
  pillBgClass: string;
  offsetClass: string;
  iconKey:
    | 'spreadsheet'
    | 'warning'
    | 'notebook'
    | 'bell'
    | 'credit-card'
    | 'wrench'
    | 'building'
    | 'check';
}

export interface HubRoleItem {
  id: 'landlords' | 'tenants' | 'facility' | 'hoa';
  role: string;
  detail: string;
  coreHeadline: string;
  coreSummary: string;
  metrics: Array<{ label: string; value: string }>;
  spokeX: number;
}

export interface RoleShowcaseTab {
  label: string;
  statusLabel: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  iconKey:
    | 'currency'
    | 'mobile'
    | 'wrench'
    | 'pdf'
    | 'whatsapp'
    | 'sync'
    | 'card'
    | 'building'
    | 'chart';
}

export interface DifferentiatorItem {
  aspect: string;
  others: string;
  manzil: string;
}

export interface VaultDocumentItem {
  doc: string;
  cat: string;
  meta: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
  logoId: ClientPartnerId;
}

export type ClientPartnerId =
  | 'al-noor'
  | 'dar-al-salam'
  | 'bayt-al-manama'
  | 'qasr-holdings'
  | 'al-reem'
  | 'seri-murni'
  | 'kuala-heights'
  | 'nusantara'
  | 'lagoon-estates'
  | 'harbor-view';

export interface ClientPartnerItem {
  id: ClientPartnerId;
  name: string;
}

export type AccountingPartnerId =
  | 'zoho'
  | 'tally'
  | 'xero'
  | 'dynamics'
  | 'odoo'
  | 'oracle';

export interface AccountingPartnerItem {
  id: AccountingPartnerId;
  name: string;
}

export interface AccountingMarqueeColumn {
  id: string;
  direction: 'up' | 'down';
  offsetClass?: string;
  items: AccountingPartnerItem[];
}

export type FooterNavItem =
  | { label: string; kind: 'link'; href: string }
  | { label: string; kind: 'contact' }
  | { label: string; kind: 'info'; title: string; body: string };

export interface FooterLinkGroup {
  heading: string;
  items: FooterNavItem[];
}

export interface HoaFeatureItem {
  title: string;
  description: string;
  iconKey: 'card' | 'bell' | 'chart' | 'check' | 'building';
}

export interface OnboardingStepItem {
  num: string;
  title: string;
  description: string;
}

export type PaymentMethodId =
  | 'visa'
  | 'mastercard'
  | 'benefit'
  | 'benefitpay'
  | 'knet'
  | 'mada'
  | 'jcb'
  | 'amex'
  | 'samsung-pay'
  | 'apple-pay';

export interface PaymentMethodItem {
  id: PaymentMethodId;
  name: string;
  src: string;
}

export interface BankPartnerItem {
  id: string;
  name: string;
  src: string;
}

export interface PricingPlanItem {
  name: string;
  units: string;
  price: string;
  period: string;
  popular: boolean;
  custom: boolean;
  ctaLabel: string;
}

export interface TrustBadgeItem {
  label: string;
  tag: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export type PeriodKey = 'month' | 'quarter' | 'year';

export interface DashboardBarItem {
  month: string;
  heightClass: string;
  bhd: string;
}

export interface PeriodDataset {
  dateRange: string;
  kpis: {
    rentOverdue: string;
    serviceUnpaid: string;
    paymentsReview: string;
    leasesEnding: string;
    docsExpiring: string;
    pendingTickets: string;
  };
  serviceCharge: {
    collected: string;
    total: string;
    pct: number;
    barWidthClass: string;
  };
  rent: {
    collected: string;
    total: string;
    pct: number;
    barWidthClass: string;
  };
  rentBreakdown: {
    paid: number;
    notDue: number;
    partly: number;
    overdue: number;
    paidWidthClass: string;
    notDueWidthClass: string;
    partlyWidthClass: string;
    overdueWidthClass: string;
  };
  highlightRow: {
    name: string;
    since: string;
    amount: string;
  };
  yLabels: string[];
  bars: DashboardBarItem[];
}
