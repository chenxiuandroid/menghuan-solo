import { EquipSlot } from '@shared/types';

// Crisp code-native Guofeng SVG icons for equipment slots, currency & UI badges
export function getEquipSlotSvg(slot: EquipSlot, size = 28): string {
  const common = `width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"`;
  switch (slot) {
    case 'weapon':
      return `<svg ${common}><path d="M25 5L12 18M12 18L8 14L6 16L10 20L6 24L8 26L12 22L16 26L18 24L14 20" stroke="#f5d078" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 5L27 7L15 19L13 17L25 5Z" fill="#7dd3fc" stroke="#f5d078" stroke-width="1.4"/></svg>`;
    case 'helmet':
      return `<svg ${common}><path d="M7 18C7 12 11 8 16 8C21 8 25 12 25 18V22H7V18Z" fill="#475569" stroke="#f5d078" stroke-width="2"/><path d="M16 4V9M11 22V25H21V22" stroke="#f5d078" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="14" r="2.2" fill="#f87171"/></svg>`;
    case 'armor':
      return `<svg ${common}><path d="M10 7L6 11L9 15V25H23V15L26 11L22 7L18.5 9.5H13.5L10 7Z" fill="#334155" stroke="#f5d078" stroke-width="2" stroke-linejoin="round"/><path d="M16 10V24M11 16H21" stroke="#fbbf24" stroke-width="1.5" stroke-opacity="0.75"/></svg>`;
    case 'belt':
      return `<svg ${common}><rect x="4" y="12" width="24" height="8" rx="3" fill="#7c2d12" stroke="#f5d078" stroke-width="2"/><rect x="12" y="10" width="8" height="12" rx="2" fill="#fbbf24" stroke="#78350f" stroke-width="1.6"/><circle cx="16" cy="16" r="2" fill="#38bdf8"/></svg>`;
    case 'boots':
      return `<svg ${common}><path d="M10 6H18V17L25 20V25H8V18L10 15V6Z" fill="#1e3a5f" stroke="#f5d078" stroke-width="2" stroke-linejoin="round"/><path d="M10 11H18" stroke="#fbbf24" stroke-width="1.6"/></svg>`;
    case 'necklace':
      return `<svg ${common}><path d="M8 8C8 16 11.5 21 16 21C20.5 21 24 16 24 8" stroke="#f5d078" stroke-width="2.2" stroke-linecap="round"/><polygon points="16,18 20,23 16,28 12,23" fill="#a855f7" stroke="#fde68a" stroke-width="1.6"/></svg>`;
  }
}

export function formatSilver(amount: number): string {
  if (amount >= 100000000) return `${(amount / 100000000).toFixed(2)}亿`;
  if (amount >= 10000) return `${(amount / 10000).toFixed(1)}万`;
  return String(Math.round(amount));
}
