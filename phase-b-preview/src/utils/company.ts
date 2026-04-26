// Company founding: August 22, 1998
export const FOUNDING_DATE = new Date('1998-08-22T00:00:00Z');

/**
 * Completed years since founding (floor).
 * On April 19, 2026 this returns 27.
 * On August 22, 2026 this becomes 28.
 */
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

/** "27+" style string for content */
export function yearsPlus(today: Date = new Date()): string {
  return `${yearsInBusiness(today)}+`;
}

/** Current year for copyright */
export function currentYear(today: Date = new Date()): number {
  return today.getUTCFullYear();
}

/** Total days since founding (for precision ticker in hero badge) */
export function daysInBusiness(today: Date = new Date()): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((today.getTime() - FOUNDING_DATE.getTime()) / msPerDay);
}

/** Copyright string: "1998–{currentYear} SDF Clothing Ltd." */
export function copyrightString(today: Date = new Date()): string {
  return `1998–${currentYear(today)} SDF Clothing Ltd. All rights reserved.`;
}
