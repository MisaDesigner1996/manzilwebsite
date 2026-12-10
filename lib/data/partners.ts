import type {
  AccountingMarqueeColumn,
  AccountingPartnerId,
  AccountingPartnerItem,
  BankPartnerItem,
  ClientPartnerId,
  ClientPartnerItem,
  PaymentMethodItem,
} from '@/types';

export const CLIENT_PARTNERS: ClientPartnerItem[] = [
  { id: 'al-noor', name: 'Al Noor Properties' },
  { id: 'dar-al-salam', name: 'Dar Al Salam' },
  { id: 'bayt-al-manama', name: 'Bayt Al Manama' },
  { id: 'qasr-holdings', name: 'Qasr Holdings' },
  { id: 'al-reem', name: 'Al Reem Estates' },
  { id: 'seri-murni', name: 'Seri Murni Realty' },
  { id: 'kuala-heights', name: 'Kuala Heights' },
  { id: 'nusantara', name: 'Nusantara Living' },
  { id: 'lagoon-estates', name: 'Lagoon Estates' },
  { id: 'harbor-view', name: 'Harbor View Group' },
];

export const SOCIAL_PARTNER_IDS: ClientPartnerId[] = [
  'al-noor',
  'dar-al-salam',
  'bayt-al-manama',
  'qasr-holdings',
  'seri-murni',
  'kuala-heights',
  'nusantara',
  'lagoon-estates',
];

export const ACCOUNTING_PARTNERS: Record<AccountingPartnerId, AccountingPartnerItem> = {
  zoho: { id: 'zoho', name: 'Zoho Books' },
  tally: { id: 'tally', name: 'Tally' },
  xero: { id: 'xero', name: 'Xero' },
  dynamics: { id: 'dynamics', name: 'Microsoft Dynamics' },
  odoo: { id: 'odoo', name: 'Odoo' },
  oracle: { id: 'oracle', name: 'Oracle' },
};

export const ACCOUNTING_PARTNERS_LIST: AccountingPartnerItem[] = [
  ACCOUNTING_PARTNERS.zoho,
  ACCOUNTING_PARTNERS.tally,
  ACCOUNTING_PARTNERS.xero,
  ACCOUNTING_PARTNERS.dynamics,
  ACCOUNTING_PARTNERS.odoo,
  ACCOUNTING_PARTNERS.oracle,
];

export const ACCOUNTING_MARQUEE_COLUMNS: AccountingMarqueeColumn[] = [
  {
    id: 'c1',
    direction: 'up',
    items: [ACCOUNTING_PARTNERS.zoho, ACCOUNTING_PARTNERS.xero, ACCOUNTING_PARTNERS.oracle],
  },
  {
    id: 'c2',
    direction: 'down',
    offsetClass: 'pt-8',
    items: [ACCOUNTING_PARTNERS.tally, ACCOUNTING_PARTNERS.dynamics, ACCOUNTING_PARTNERS.zoho],
  },
  {
    id: 'c3',
    direction: 'up',
    offsetClass: '-mt-10',
    items: [ACCOUNTING_PARTNERS.odoo, ACCOUNTING_PARTNERS.oracle, ACCOUNTING_PARTNERS.tally],
  },
];

export const PAYMENT_CARDS: PaymentMethodItem[] = [
  { id: 'visa', name: 'Visa', src: '/assets/payments/visa.png' },
  { id: 'mastercard', name: 'MasterCard', src: '/assets/payments/mastercard.png' },
  { id: 'benefit', name: 'BENEFIT', src: '/assets/payments/benefit.png' },
  { id: 'benefitpay', name: 'BenefitPay', src: '/assets/payments/benefitpay.png' },
  { id: 'knet', name: 'KNET', src: '/assets/payments/knet.png' },
  { id: 'mada', name: 'mada', src: '/assets/payments/mada.png' },
  { id: 'jcb', name: 'JCB', src: '/assets/payments/jcb.png' },
  { id: 'amex', name: 'American Express', src: '/assets/payments/amex.png' },
  { id: 'samsung-pay', name: 'Samsung Pay', src: '/assets/payments/samsung-pay.png' },
  { id: 'apple-pay', name: 'Apple Pay', src: '/assets/payments/apple-pay.png' },
];

export const ROW_1_BANKS: BankPartnerItem[] = [
  { id: 'ahli-united-bank', name: 'Ahli United Bank', src: '/assets/banks/ahli-united-bank.png' },
  { id: 'bmi-bank', name: 'BMI Bank', src: '/assets/banks/bmi-bank.png' },
  { id: 'bbk', name: 'BBK — Bank of Bahrain and Kuwait', src: '/assets/banks/bbk.png' },
  { id: 'citibank', name: 'Citibank', src: '/assets/banks/citibank.png' },
  { id: 'icici-bank', name: 'ICICI Bank', src: '/assets/banks/icici-bank.png' },
  { id: 'mashreq', name: 'Mashreq', src: '/assets/banks/mashreq.png' },
  { id: 'nbad', name: 'National Bank of Abu Dhabi', src: '/assets/banks/nbad.png' },
  { id: 'nbb', name: 'NBB — National Bank of Bahrain', src: '/assets/banks/nbb.png' },
];

export const ROW_2_BANKS: BankPartnerItem[] = [
  { id: 'credit-libanais', name: 'Credit Libanais', src: '/assets/banks/credit-libanais.png' },
  { id: 'eskan-bank', name: 'Eskan Bank', src: '/assets/banks/eskan-bank.png' },
  { id: 'future-bank', name: 'Future Bank', src: '/assets/banks/future-bank.png' },
  { id: 'bisb', name: 'BisB — Bahrain Islamic Bank', src: '/assets/banks/bisb.png' },
  { id: 'nbk', name: 'NBK — National Bank of Kuwait', src: '/assets/banks/nbk.png' },
  { id: 'standard-chartered', name: 'Standard Chartered', src: '/assets/banks/standard-chartered.png' },
  { id: 'ithmaar-bank', name: 'Ithmaar Bank', src: '/assets/banks/ithmaar-bank.png' },
  { id: 'ubl', name: 'UBL — United Bank Limited', src: '/assets/banks/ubl.png' },
];
