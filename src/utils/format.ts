export function toBengaliNumber(value: number | string): string {
  const num = typeof value === 'string' ? Number(value) : value;
  if (!Number.isFinite(num)) return '০';
  return num.toLocaleString('bn-BD', { useGrouping: false });
}

export function formatBengaliAmount(value: number | string): string {
  const num = typeof value === 'string' ? Number(value) : value;
  if (!Number.isFinite(num) || num <= 0) return '৳০';
  return `৳${Math.round(num).toLocaleString('bn-BD')}`;
}

export function formatBengaliDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function isValidTrxId(trx: string): boolean {
  return /^[A-Z0-9]{8,20}$/.test(trx.trim().toUpperCase());
}

export function isConfiguredWhatsApp(whatsapp: string): boolean {
  const cleaned = whatsapp.replace(/[^\d]/g, '');
  return cleaned.length >= 11 && !whatsapp.includes('X');
}
