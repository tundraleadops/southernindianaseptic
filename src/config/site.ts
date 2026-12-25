export const siteConfig = {
  brandName: 'Southern Indiana Septic',
  domain: 'southernindianaseptic.com',
  siteUrl: 'https://southernindianaseptic.com',
  trackingPhone: '',
  contractorName: '',
  contractorVerified: false,
  analyticsId: '',
  lastReviewed: '2026-12',
} as const;

export const DISCLOSURE_TEXT =
  'Regional Contractor Matching Disclosure: Southern Indiana Septic connects homeowners with independent Southern Indiana septic service and installation contractors.';

export const FORM_REASSURANCE_TEXT =
  'Free to send. No obligation to hire. Your details go only to the contractor handling your request.';

export function hasTrackingPhone(): boolean {
  return siteConfig.trackingPhone.trim().length > 0;
}

export function getTelHref(): string {
  const digits = siteConfig.trackingPhone.replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : '';
}

export function isContractorVerified(): boolean {
  return Boolean(siteConfig.contractorVerified);
}

export function getWeb3FormsKey(): string {
  const raw = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY;
  return typeof raw === 'string' ? raw.trim() : '';
}

export function isWeb3FormsActive(): boolean {
  const key = getWeb3FormsKey();
  return key.length > 0 && key !== 'YOUR_WEB3FORMS_ACCESS_KEY_HERE';
}

export function getCanonicalUrl(pathname: string): string {
  const cleaned = pathname.replace(/\.html$/, '');
  if (cleaned === '' || cleaned === '/') {
    return `${siteConfig.siteUrl}/`;
  }
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const withoutTrailing = normalized.endsWith('/') ? normalized.slice(0, -1) : normalized;
  return `${siteConfig.siteUrl}${withoutTrailing}`;
}
