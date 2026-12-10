import type { FooterLinkGroup, NavLinkItem } from '@/types';

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'For Associations', href: '#for-associations' },
  { label: 'For Landlords', href: '#for-landlords' },
  { label: 'For Tenants', href: '#for-tenants' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    heading: 'Product',
    items: [
      { label: 'Features', kind: 'link', href: '#features' },
      { label: 'Pricing', kind: 'link', href: '#pricing' },
      { label: 'For Associations', kind: 'link', href: '#for-associations' },
    ],
  },
  {
    heading: 'Company',
    items: [
      {
        label: 'About',
        kind: 'info',
        title: 'About',
        body: 'Manzil brings landlords, tenants, facility teams, and homeowner associations onto one portal.',
      },
      { label: 'Contact', kind: 'contact' },
      { label: 'FAQ', kind: 'link', href: '#faq' },
    ],
  },
  {
    heading: 'Legal',
    items: [
      {
        label: 'Privacy Policy',
        kind: 'info',
        title: 'Privacy Policy',
        body: 'Manzil uses role-based access and encrypted storage so each user accesses only what they need.',
      },
      {
        label: 'Terms of Service',
        kind: 'info',
        title: 'Terms of Service',
        body: 'Terms of Service details will be published prior to launch.',
      },
    ],
  },
];
