export const usd = (n: number, decimals = 0): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);

export const pct = (n: number, decimals = 1): string =>
  `${(n * 100).toFixed(decimals)}%`;

/** Parse a formatted currency string back to a number. */
export const parseAmount = (s: string): number => {
  const cleaned = s.replace(/[^0-9.]/g, '');
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
};

/** Format a raw digit string with thousands separators as the user types. */
export const formatWhileTyping = (s: string): string => {
  const digits = s.replace(/[^0-9]/g, '');
  if (!digits) return '';
  return parseInt(digits, 10).toLocaleString('en-US');
};
