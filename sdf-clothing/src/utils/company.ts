// Company founding: August 22, 1998
export const FOUNDING_DATE = new Date('1998-08-22T00:00:00Z');

export const LEGAL_NAME = 'SDF Clothing Ltd.';
export const SHORT_NAME = 'SDF Clothing';

export const ADDRESS = {
  street: 'House 125, Road 01',
  neighborhood: 'Baridhara DOHS',
  city: 'Dhaka',
  postalCode: '1212',
  country: 'Bangladesh',
  countryCode: 'BD'
} as const;

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/sdf-clothing',
  twitter: 'https://twitter.com/sdfclothing',
  reddit: 'https://www.reddit.com/user/sdfclothing',
  quora: 'https://www.quora.com/profile/SDF-Clothing'
} as const;

export const FEATURED_MARKETS = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'SE', name: 'Sweden' },
  { code: 'AU', name: 'Australia' },
  { code: 'CA', name: 'Canada' },
  { code: 'RU', name: 'Russia' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SG', name: 'Singapore' },
  { code: 'BR', name: 'Brazil' },
  { code: 'ZA', name: 'South Africa' }
] as const;

export function yearsInBusiness(today: Date = new Date()): number {
  const founding = FOUNDING_DATE;
  let years = today.getUTCFullYear() - founding.getUTCFullYear();
  const monthDiff = today.getUTCMonth() - founding.getUTCMonth();
  const dayDiff = today.getUTCDate() - founding.getUTCDate();
  
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    years -= 1;
  }
  
  return years;
}

export function yearsPlus(today: Date = new Date()): string {
  return `${yearsInBusiness(today)}+`;
}

export function currentYear(today: Date = new Date()): number {
  return today.getUTCFullYear();
}

export function daysInBusiness(today: Date = new Date()): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((today.getTime() - FOUNDING_DATE.getTime()) / msPerDay);
}

export function copyrightString(today: Date = new Date()): string {
  return `1998–${currentYear(today)} ${LEGAL_NAME}. All rights reserved.`;
}
