import { AntiqueId, ElixirId, EquipSlot, EquipmentItem, FabaoId, FormationId, LingShiItem, LingShiSlot, OreVeinTier, SchoolId } from '@shared/types';
import { PET_SKILLS } from '@shared/gameData';

// Rich, colorful, RPG-grade illustrated SVG icons (eliminates flat text boxes!)

export function getHeroSkillIconSvg(skillId: string, size = 40): string {
  const wrap = (bg1: string, bg2: string, border: string, inner: string) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g_${skillId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="9" fill="url(#g_${skillId})" stroke="${border}" stroke-width="2.4"/>
      <rect x="4.5" y="4.5" width="39" height="39" rx="7" fill="none" stroke="rgba(246,220,150,0.26)" stroke-width="1"/>
      <line x1="11" y1="3.4" x2="37" y2="3.4" stroke="rgba(255,244,210,0.48)" stroke-width="1.1"/>
      <circle cx="8" cy="8" r="1.2" fill="rgba(246,220,150,0.62)"/><circle cx="40" cy="8" r="1.2" fill="rgba(246,220,150,0.62)"/>
      ${inner}
    </svg>`;

  switch (skillId) {
    case 'hengsao':
      return wrap('#7c2d12', '#2b0d06', '#e8c370', `
        <path d="M10 34 Q24 8 38 14" stroke="#f6dc96" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M12 38 Q26 16 40 22" stroke="#e58648" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M16 40 Q30 22 40 30" stroke="#c93b2f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <polygon points="36,10 41,14 35,17" fill="#fffbeb"/>
      `);
    case 'pofu':
      return wrap('#7f1d1d', '#1f0808', '#e67363', `
        <path d="M12 36 L34 14 M22 36 L38 20 M10 26 L26 10" stroke="#f4b5aa" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="34" cy="14" r="4" fill="#f6dc96"/>
      `);
    case 'houfa':
      return wrap('#78350f', '#1c1205', '#e8c370', `
        <path d="M24 9 L36 16 V28 C36 35 24 40 24 40 C24 40 12 35 12 28 V16 Z" fill="rgba(232,195,112,0.28)" stroke="#f6dc96" stroke-width="2.4"/>
        <path d="M17 31 L31 17" stroke="#fff8e6" stroke-width="3.2" stroke-linecap="round"/>
      `);
    case 'longjuan':
      return wrap('#163a52', '#0b1c29', '#6cb4d8', `
        <path d="M14 14 C24 10 34 14 34 20 C34 26 14 24 14 30 C14 35 26 38 35 34" stroke="#8ecae6" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M18 19 C26 16 31 20 29 24 C26 28 19 28 19 33" stroke="#e0f2fe" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <circle cx="14" cy="20" r="2.3" fill="#cfe9f5"/><circle cx="35" cy="27" r="2.3" fill="#cfe9f5"/>
      `);
    case 'longteng':
      return wrap('#14425c', '#0b1a26', '#8ecae6', `
        <path d="M24 39 C17 31 18 22 24 11 C30 22 31 31 24 39 Z" fill="#5aa8cf" stroke="#e0f2fe" stroke-width="2"/>
        <path d="M24 34 C20 28 21 22 24 16 C27 22 28 28 24 34 Z" fill="#f0f9ff"/>
      `);
    case 'longyin':
      return wrap('#163a52', '#0d1c29', '#7ac2e8', `
        <circle cx="24" cy="24" r="14" fill="none" stroke="#7ac2e8" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="24" cy="24" r="8" fill="none" stroke="#d4effa" stroke-width="2.5"/>
        <circle cx="24" cy="24" r="3.5" fill="#fff8e6"/>
      `);
    case 'shixin':
      return wrap('#582246', '#210e1c', '#d489c5', `
        <rect x="16" y="8" width="16" height="32" rx="3" fill="#f6dc96" stroke="#c9852b" stroke-width="2"/>
        <path d="M24 13 V34 M19 18 H29 M20 25 H28 M21 30 L27 21" stroke="#b83228" stroke-width="2.4" stroke-linecap="round"/>
      `);
    case 'dingshen':
      return wrap('#4a1d3d', '#1c0c18', '#e8c370', `
        <circle cx="24" cy="24" r="14" fill="none" stroke="#f6dc96" stroke-width="2.4"/>
        <polygon points="24,11 35,31 13,31" fill="none" stroke="#f2d6ea" stroke-width="2"/>
        <circle cx="24" cy="24" r="4" fill="#f6dc96"/>
      `);
    case 'wulei':
      return wrap('#3d214a', '#180e1f', '#c792d6', `
        <polygon points="27,7 14,25 23,25 19,41 34,21 25,21" fill="#f6dc96" stroke="#fff8e6" stroke-width="1.6" stroke-linejoin="round"/>
      `);
    case 'tuiqi':
      return wrap('#134632', '#071f16', '#63cfa7', `
        <path d="M24 12 C28 19 32 23 24 35 C16 23 20 19 24 12 Z" fill="#8cdbc0" stroke="#dcf5ec" stroke-width="1.8"/>
        <path d="M12 29 C17 24 22 25 24 35 C17 36 13 33 12 29 Z" fill="#63cfa7"/>
        <path d="M36 29 C31 24 26 25 24 35 C31 36 35 33 36 29 Z" fill="#63cfa7"/>
      `);
    case 'jingang':
      return wrap('#6e3a12', '#261405', '#e8c370', `
        <circle cx="24" cy="24" r="13" fill="rgba(232,195,112,0.25)" stroke="#f6dc96" stroke-width="2.6"/>
        <path d="M24 13 V35 M13 24 H35" stroke="#fff3cf" stroke-width="3" stroke-linecap="round"/>
      `);
    case 'wofo':
      return wrap('#0c4f3b', '#051f18', '#f6dc96', `
        <circle cx="24" cy="18" r="7" fill="none" stroke="#f6dc96" stroke-width="2.4"/>
        <path d="M12 35 C15 27 33 27 36 35" stroke="#8cdbc0" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M24 11 V25 M19 18 H29" stroke="#fff3cf" stroke-width="2.2" stroke-linecap="round"/>
      `);
    case 'feisha':
      return wrap('#8e3214', '#2b0d04', '#e89c52', `
        <circle cx="17" cy="18" r="6" fill="#f6dc96" stroke="#dc6a2c" stroke-width="2.5"/>
        <circle cx="32" cy="29" r="7" fill="#dc6a2c" stroke="#f6dc96" stroke-width="2.2"/>
        <path d="M11 33 Q24 24 37 13" stroke="#f5d5b0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      `);
    case 'sanmei':
      return wrap('#8e1e18', '#260707', '#f6dc96', `
        <path d="M24 8 C31 18 36 23 34 32 C32 38 16 38 14 32 C12 23 17 18 24 8 Z" fill="#dc6a2c" stroke="#f6dc96" stroke-width="2"/>
        <path d="M24 18 C28 24 29 29 24 34 C19 29 20 24 24 18 Z" fill="#fff3cf"/>
      `);
    case 'niujin':
      return wrap('#7c2d12', '#1c0904', '#e67363', `
        <path d="M11 16 C11 26 17 31 24 31 C31 31 37 26 37 16 C34 22 29 24 24 24 C19 24 14 22 11 16 Z" fill="#e8c370" stroke="#fff3cf" stroke-width="1.8"/>
        <circle cx="24" cy="34" r="4" fill="#c93b2f"/>
      `);
    default:
      return wrap('#382b27', '#161012', '#e8c370', `
        <path d="M14 34 L34 14 M27 14 H34 V21" stroke="#f6dc96" stroke-width="3" fill="none" stroke-linecap="round"/>
      `);
  }
}

export function getStuntIconSvg(stuntId: string, size = 38): string {
  const isGold = ['luohan', 'jingqing', 'cihang', 'poxue'].includes(stuntId);
  const border = isGold ? '#f6dc96' : '#63cfa7';
  const inner =
    stuntId === 'luohan'
      ? `<path d="M14 33 C14 20 18 13 24 13 C30 13 34 20 34 33 Z" fill="rgba(232,195,112,0.34)" stroke="#f6dc96" stroke-width="2.4"/><line x1="11" y1="34" x2="37" y2="34" stroke="#f6dc96" stroke-width="2.6"/>`
      : stuntId === 'poxue' || stuntId === 'ruodian'
      ? `<path d="M12 34 L36 12 M16 14 L34 32" stroke="#e67363" stroke-width="3.6" stroke-linecap="round"/><circle cx="24" cy="24" r="5" fill="#f6dc96"/>`
      : `<circle cx="24" cy="24" r="12" fill="rgba(70,178,138,0.26)" stroke="#9be3c8" stroke-width="2.2"/><path d="M24 14 V34 M14 24 H34" stroke="#f6dc96" stroke-width="2.5" stroke-linecap="round"/>`;

  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="st_${stuntId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${isGold ? '#45211f' : '#1b302a'}"/>
        <stop offset="100%" stop-color="#190e10"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="9" fill="url(#st_${stuntId})" stroke="${border}" stroke-width="2.4"/>
    <rect x="4.5" y="4.5" width="39" height="39" rx="7" fill="none" stroke="rgba(246,220,150,0.28)" stroke-width="1"/>
    <line x1="11" y1="3.4" x2="37" y2="3.4" stroke="rgba(255,244,210,0.52)" stroke-width="1.1"/>
    ${isGold ? `<polygon points="39,9 40.4,12.2 43.6,13.6 40.4,15 39,18.2 37.6,15 34.4,13.6 37.6,12.2" fill="#fff6d6" opacity="0.9"/>` : ''}
    ${inner}
  </svg>`;
}

export function getPetSkillIconSvg(skillId: string, size = 44): string {
  const sk = PET_SKILLS[skillId];
  const tier = sk?.tier ?? 'low';
  const pal =
    tier === 'special'
      ? { bg1: '#5b2248', bg2: '#231020', border: '#f2c896', glow: '#d489c5' }
      : tier === 'high'
      ? { bg1: '#8c221d', bg2: '#320d10', border: '#e8c370', glow: '#e67363' }
      : { bg1: '#1d4d5a', bg2: '#13252c', border: '#8ecae0', glow: '#63cfa7' };

  let art = '';
  if (skillId === 'xumi') {
    art = `<circle cx="24" cy="24" r="13" fill="rgba(229,166,212,0.22)" stroke="#f6dc96" stroke-width="2"/><path d="M13 24 Q24 12 35 24 Q24 36 13 24 Z" fill="#e5a6d4" stroke="#fff6e0" stroke-width="1.6"/><circle cx="24" cy="24" r="4.5" fill="#f6dc96"/>`;
  } else if (skillId === 'shane') {
    art = `<path d="M24 10 A14 14 0 0 1 24 38 Z" fill="#c93b2f"/><path d="M24 10 A14 14 0 0 0 24 38 Z" fill="#f8eed6"/><circle cx="24" cy="17" r="3" fill="#f8eed6"/><circle cx="24" cy="31" r="3" fill="#8e1e18"/><circle cx="24" cy="24" r="14" fill="none" stroke="#f6dc96" stroke-width="2"/>`;
  } else if (skillId === 'lipi') {
    art = `<path d="M12 36 L22 14 L34 36 Z" fill="#6e3514" stroke="#e8c370" stroke-width="2"/><path d="M26 8 L20 38" stroke="#f6dc96" stroke-width="4" stroke-linecap="round"/>`;
  } else if (skillId === 'fashufangyu') {
    art = `<path d="M24 9 L37 15 V26 C37 34 24 40 24 40 C24 40 11 34 11 26 V15 Z" fill="#163a52" stroke="#8ecae6" stroke-width="2.4"/><circle cx="24" cy="24" r="6" fill="none" stroke="#f6dc96" stroke-width="2.2"/><circle cx="24" cy="24" r="2.5" fill="#cfe9f5"/>`;
  } else if (skillId === 'dangtou') {
    art = `<path d="M12 36 L36 12" stroke="#f6dc96" stroke-width="5.2" stroke-linecap="round"/><path d="M12 36 L17 31 M31 17 L36 12" stroke="#b83228" stroke-width="6" stroke-linecap="round"/><path d="M12 16 Q24 9 36 22" fill="none" stroke="#fff3cf" stroke-width="2.4" stroke-dasharray="3 2"/><circle cx="34" cy="14" r="4" fill="#fffbeb"/>`;
  } else if (skillId === 'chuqibuyi') {
    art = `<path d="M14 34 C12 20 22 10 35 12 C28 19 28 28 34 36 C25 36 18 35 14 34 Z" fill="#e08cb4" stroke="#fff6e0" stroke-width="1.8"/><polygon points="28,15 30,21 36,22 30,24 28,30 26,24 20,22 26,21" fill="#f6dc96"/>`;
  } else if (skillId === 'guanzhao') {
    art = `<circle cx="24" cy="24" r="14" fill="none" stroke="#f6dc96" stroke-width="2.2"/><path d="M10 24 Q24 12 38 24 Q24 36 10 24 Z" fill="rgba(246,220,150,0.28)" stroke="#fff6e0" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="#f6dc96"/><circle cx="14" cy="14" r="3" fill="#e67e3e"/><circle cx="34" cy="14" r="3" fill="#63cfa7"/><circle cx="14" cy="34" r="3" fill="#c78bd4"/><circle cx="34" cy="34" r="3" fill="#d99a36"/>`;
  } else if (skillId === 'lingtai') {
    art = `<circle cx="24" cy="24" r="13" fill="rgba(99,207,167,0.22)" stroke="#63cfa7" stroke-width="2.2"/><path d="M24 11 C29 17 31 23 24 35 C17 23 19 17 24 11 Z" fill="#d8f5e8" stroke="#f6dc96" stroke-width="1.6"/><circle cx="24" cy="22" r="3.5" fill="#f6dc96"/>`;
  } else if (skillId === 'longhun_xiao') {
    art = `<path d="M12 34 Q16 14 30 12 Q38 14 35 23 Q28 28 22 25 Q18 33 34 36" fill="none" stroke="#f6dc96" stroke-width="3.6" stroke-linecap="round"/><circle cx="32" cy="18" r="5" fill="#c93b32" stroke="#f6dc96" stroke-width="1.8"/><circle cx="32" cy="18" r="2" fill="#fff6e0"/>`;
  } else if (skillId === 'shuiman') {
    art = `<path d="M8 31 Q16 17 24 27 Q32 14 40 28 V37 H8 Z" fill="#2c8ab2" stroke="#cfe9f5" stroke-width="2"/><path d="M12 22 Q19 14 26 20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  } else if (skillId === 'benlei') {
    art = `<polygon points="27,7 13,25 23,25 19,41 35,21 25,21" fill="#d489c5" stroke="#f6dc96" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (skillId.includes('bisha')) {
    art = `<polygon points="24,8 28,19 40,19 30,26 34,38 24,31 14,38 18,26 8,19 20,19" fill="#f6dc96" stroke="#d97726" stroke-width="1.6"/>`;
  } else if (skillId.includes('lianji')) {
    art = `<path d="M11 32 L26 14 M22 34 L37 16" stroke="#f6dc96" stroke-width="4" stroke-linecap="round"/><path d="M16 35 L31 17" stroke="#e67363" stroke-width="2.5" stroke-linecap="round"/>`;
  } else if (skillId.includes('xixue')) {
    art = `<path d="M24 10 C31 20 34 26 32 32 C30 37 18 37 16 32 C14 26 17 20 24 10 Z" fill="#b83228" stroke="#f0a89b" stroke-width="2"/><path d="M20 24 L22 30 L24 24 L26 30 L28 24" stroke="#fff" stroke-width="1.8" fill="none"/>`;
  } else if (skillId.includes('touxi')) {
    art = `<path d="M12 34 L34 12" stroke="#f4ead6" stroke-width="3.5" stroke-linecap="round"/><path d="M26 12 L36 12 L36 22" fill="none" stroke="#f6dc96" stroke-width="2.6"/><circle cx="17" cy="18" r="4" fill="#c78bd4"/>`;
  } else if (skillId.includes('shenyou')) {
    art = `<path d="M24 10 C32 10 38 18 34 28 C30 35 24 38 24 38 C24 38 18 35 14 28 C10 18 16 10 24 10 Z" fill="rgba(246,220,150,0.3)" stroke="#f6dc96" stroke-width="2.4"/><path d="M24 15 V32 M17 23 H31" stroke="#fff6e0" stroke-width="3" stroke-linecap="round"/>`;
  } else if (skillId.includes('moxin')) {
    art = `<path d="M24 36 C12 28 11 16 18 13 C21 12 24 15 24 18 C24 15 27 12 30 13 C37 16 36 28 24 36 Z" fill="#9a4b8a" stroke="#f2d6ea" stroke-width="2"/>`;
  } else if (skillId.includes('fabao') || skillId.includes('falian')) {
    art = `<circle cx="24" cy="24" r="10" fill="#46b28a" stroke="#f6dc96" stroke-width="2.4"/><path d="M24 8 V14 M24 34 V40 M8 24 H14 M34 24 H40" stroke="#f6dc96" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (skillId === 'taishan' || skillId === 'l_fashu') {
    art = `<polygon points="10,36 20,14 29,22 38,36" fill="#c9852b" stroke="#f6dc96" stroke-width="2"/><polygon points="17,36 26,18 36,36" fill="#7d4a16" stroke="#e8c370" stroke-width="1.6"/>`;
  } else if (skillId === 'liehuo') {
    art = `<path d="M24 9 C33 19 36 26 33 34 C29 39 19 39 15 34 C12 26 15 19 24 9 Z" fill="#dc6a2c" stroke="#f6dc96" stroke-width="2"/>`;
  } else if (skillId.includes('minjie')) {
    art = `<path d="M11 30 Q20 12 37 14 Q28 24 34 32 Q22 27 11 30 Z" fill="#5aa8c4" stroke="#e6f5fa" stroke-width="1.8"/>`;
  } else if (skillId.includes('fangyu') || skillId.includes('fanzhen')) {
    art = `<path d="M24 10 L36 16 V27 C36 34 24 39 24 39 C24 39 12 34 12 27 V16 Z" fill="#5c4b44" stroke="#f6dc96" stroke-width="2.2"/>`;
  } else if (skillId.includes('yezhan')) {
    art = `<path d="M29 12 A12 12 0 1 0 36 31 A9 9 0 1 1 29 12 Z" fill="#f6dc96" stroke="#fff6e0" stroke-width="1.6"/>`;
  } else if (skillId.includes('guihun')) {
    art = `<circle cx="24" cy="22" r="10" fill="#dfd0b6" stroke="#5c4b44" stroke-width="2"/><circle cx="20" cy="21" r="2.2" fill="#161012"/><circle cx="28" cy="21" r="2.2" fill="#161012"/><path d="M18 33 L21 29 L24 33 L27 29 L30 33" stroke="#dfd0b6" stroke-width="2.2" fill="none"/>`;
  } else {
    art = `<circle cx="24" cy="24" r="11" fill="rgba(255,255,255,0.2)" stroke="${pal.border}" stroke-width="2.2"/><circle cx="24" cy="24" r="4" fill="#f6dc96"/>`;
  }

  const tierGlint =
    tier === 'special'
      ? `<polygon points="38.5,8.5 39.8,11.6 43,12.9 39.8,14.2 38.5,17.3 37.2,14.2 34,12.9 37.2,11.6" fill="#fff6d6" opacity="0.92"/><circle cx="9.5" cy="38.5" r="1.5" fill="#f6dc96" opacity="0.72"/>`
      : tier === 'high'
      ? `<polygon points="39,9 40.2,11.5 42.7,12.7 40.2,13.9 39,16.4 37.8,13.9 35.3,12.7 37.8,11.5" fill="#f6dc96" opacity="0.78"/>`
      : '';

  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="psk_${skillId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.bg1}"/>
        <stop offset="100%" stop-color="${pal.bg2}"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="8" fill="url(#psk_${skillId})" stroke="${pal.border}" stroke-width="2.5"/>
    <rect x="5" y="5" width="38" height="38" rx="6" fill="none" stroke="${pal.glow}" stroke-opacity="0.38" stroke-width="1.15"/>
    <line x1="11" y1="3.4" x2="37" y2="3.4" stroke="rgba(255,244,210,0.48)" stroke-width="1.1"/>
    ${art}
    ${tierGlint}
  </svg>`;
}

export function getEquipmentTileSvg(item: EquipmentItem | { slot: EquipSlot; level: number; identified: boolean; specialEffect?: string; stunt?: string; gemLevel?: number }, size = 54): string {
  const isMythic = item.identified && item.specialEffect === 'wujibie';
  const is160 = item.level >= 160;
  const isEpic = item.identified && Boolean(item.specialEffect && item.stunt);
  const isBlue = item.identified && Boolean(item.specialEffect || item.stunt);
  const border = !item.identified
    ? is160 ? '#c99bd6' : '#a8967c'
    : isMythic
    ? '#f0c46c'
    : is160
    ? '#cfa0d8'
    : isEpic
    ? '#e8c370'
    : isBlue
    ? '#7bb4d6'
    : '#b89454';
  const bg1 = !item.identified ? (is160 ? '#3b2042' : '#2e2422') : isMythic ? '#4a1d2e' : is160 ? '#351c3b' : isBlue ? '#1d2d3b' : '#2d2320';
  const bg2 = !item.identified ? '#140f12' : isMythic ? '#1b0d14' : is160 ? '#180f1d' : isBlue ? '#121922' : '#161112';

  let shape = '';
  if (!item.identified) {
    shape = `
      <rect x="13" y="13" width="30" height="30" rx="6" fill="#751d1a" stroke="#f6dc96" stroke-width="2.2"/>
      <path d="M13 28 H43 M28 13 V43" stroke="#d49e38" stroke-width="2.4"/>
      <text x="28" y="34" text-anchor="middle" fill="#fff3cf" font-size="18" font-weight="900">?</text>
    `;
  } else {
    const bladeColor = item.level >= 150 ? '#e5b2d9' : item.level >= 130 ? '#f6dc96' : item.level >= 100 ? '#7cc4de' : '#f4ead6';
    switch (item.slot) {
      case 'weapon':
        shape = `<path d="M43 11 L20 34 M20 34 L14 28 L11 31 L17 37 L11 43 L14 46 L20 40 L26 46 L29 43 L23 37" stroke="#e8c370" stroke-width="2.6" stroke-linecap="round"/><path d="M43 11 L46 14 L24 36 L21 33 Z" fill="${bladeColor}" stroke="#fff" stroke-width="1.2"/>`;
        break;
      case 'helmet':
        shape = `<path d="M13 33 C13 20 20 14 28 14 C36 14 43 20 43 33 V39 H13 Z" fill="#4f403b" stroke="#f0d28b" stroke-width="2.4"/><path d="M28 8 V16 M18 39 V43 H38 V39" stroke="#e8c370" stroke-width="2.4"/><circle cx="28" cy="25" r="4" fill="${bladeColor}"/>`;
        break;
      case 'armor':
        shape = `<path d="M17 12 L10 19 L15 26 V44 H41 V26 L46 19 L39 12 L33 17 H23 Z" fill="#3c2f2c" stroke="#f0d28b" stroke-width="2.4" stroke-linejoin="round"/><path d="M28 17 V42 M18 28 H38" stroke="${bladeColor}" stroke-width="2.2"/>`;
        break;
      case 'belt':
        shape = `<rect x="8" y="21" width="40" height="14" rx="5" fill="#7c2d12" stroke="#f0d28b" stroke-width="2.4"/><rect x="21" y="18" width="14" height="20" rx="4" fill="#e8c370" stroke="#6e3a12" stroke-width="2"/><circle cx="28" cy="28" r="3.6" fill="${bladeColor}"/>`;
        break;
      case 'boots':
        shape = `<path d="M18 11 H32 V29 L43 34 V43 H14 V31 L18 26 Z" fill="#2c3a44" stroke="#f0d28b" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 19 H32" stroke="${bladeColor}" stroke-width="2.4"/>`;
        break;
      case 'necklace':
        shape = `<path d="M13 14 C13 28 19 36 28 36 C37 36 43 28 43 14" fill="none" stroke="#f0d28b" stroke-width="2.8" stroke-linecap="round"/><polygon points="28,30 35,38 28,46 21,38" fill="${bladeColor}" stroke="#fff" stroke-width="1.8"/>`;
        break;
    }
  }

  const gemDots =
    item.gemLevel && item.gemLevel > 0
      ? `<rect x="33" y="4" width="19" height="13" rx="4" fill="#161012" stroke="#e8c370" stroke-width="1.2"/><text x="42.5" y="13.5" text-anchor="middle" fill="#f6dc96" font-size="9.5" font-weight="900">+${item.gemLevel}</text>`
      : '';

  return `<svg width="${size}" height="${size}" viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eq_${item.slot}_${item.level}_${isMythic ? 'm' : isBlue ? 'b' : 'n'}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="52" height="52" rx="10" fill="url(#eq_${item.slot}_${item.level}_${isMythic ? 'm' : isBlue ? 'b' : 'n'})" stroke="${border}" stroke-width="${isMythic ? 3 : 2.2}"/>
    <rect x="5" y="5" width="46" height="46" rx="7.5" fill="none" stroke="rgba(246,220,150,${isMythic ? '0.32' : '0.16'})" stroke-width="1"/>
    <line x1="13" y1="3.4" x2="43" y2="3.4" stroke="rgba(255,244,210,${isMythic ? '0.62' : '0.32'})" stroke-width="1.1"/>
    ${shape}
    ${isMythic || is160 || isEpic ? `<polygon points="11,9 12.2,12 15,13 12.2,14 11,17 9.8,14 7,13 9.8,12" fill="#fff6d6" opacity="0.9"/>` : ''}
    ${gemDots}
  </svg>`;
}

export function getLingShiTileSvg(
  item: LingShiItem | { slot: LingShiSlot; level: number; identified: boolean; isTripleSame?: boolean; starLevel?: number },
  size = 54
): string {
  const triple = item.identified && Boolean(item.isTripleSame);
  const border = !item.identified ? '#c99bd6' : triple ? '#f0c972' : '#7bb4d6';
  const bg1 = !item.identified ? '#351c3b' : triple ? '#5a3016' : '#1d2e3d';
  const bg2 = !item.identified ? '#140f12' : triple ? '#24140d' : '#121922';
  const gemColor = triple ? '#e89ec8' : item.level >= 140 ? '#f0ca74' : '#7ac2e8';

  let art = '';
  if (!item.identified) {
    art = `<circle cx="28" cy="28" r="15" fill="#4a223e" stroke="#e8c370" stroke-width="2.2" stroke-dasharray="4 3"/><text x="28" y="34" text-anchor="middle" fill="#f6dc96" font-size="18" font-weight="900">?</text>`;
  } else if (item.slot === 'ring') {
    art = `<ellipse cx="28" cy="32" rx="13" ry="10" fill="none" stroke="#fde68a" stroke-width="4"/><polygon points="28,11 35,20 28,27 21,20" fill="${gemColor}" stroke="#fff" stroke-width="1.6"/>`;
  } else if (item.slot === 'earring') {
    art = `<path d="M22 14 C22 10 34 10 34 16 C34 21 28 23 28 26" fill="none" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/><polygon points="28,25 35,34 28,45 21,34" fill="${gemColor}" stroke="#fff" stroke-width="1.6"/>`;
  } else if (item.slot === 'bracelet') {
    art = `<ellipse cx="28" cy="29" rx="16" ry="12" fill="none" stroke="#fde68a" stroke-width="5"/><ellipse cx="28" cy="29" rx="16" ry="12" fill="none" stroke="${gemColor}" stroke-width="2" stroke-dasharray="6 5"/>`;
  } else {
    art = `<path d="M28 10 V17" stroke="#fde68a" stroke-width="2.6"/><polygon points="28,16 39,26 34,42 22,42 17,26" fill="${gemColor}" stroke="#fef08a" stroke-width="2.2"/><circle cx="28" cy="29" r="4" fill="#fffbeb"/>`;
  }

  const starPill =
    item.starLevel && item.starLevel > 0
      ? `<rect x="31" y="4" width="21" height="13" rx="4" fill="#161012" stroke="#e8c370" stroke-width="1.2"/><text x="41.5" y="13.5" text-anchor="middle" fill="#f6dc96" font-size="9" font-weight="900">★${item.starLevel}</text>`
      : '';

  return `<svg width="${size}" height="${size}" viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ls_${item.slot}_${triple ? 't' : 'n'}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="52" height="52" rx="10" fill="url(#ls_${item.slot}_${triple ? 't' : 'n'})" stroke="${border}" stroke-width="${triple ? 3 : 2.2}"/>
    <rect x="5" y="5" width="46" height="46" rx="7.5" fill="none" stroke="rgba(246,220,150,${triple ? '0.34' : '0.16'})" stroke-width="1"/>
    <line x1="13" y1="3.4" x2="43" y2="3.4" stroke="rgba(255,244,210,${triple ? '0.65' : '0.3'})" stroke-width="1.1"/>
    ${art}
    ${triple ? `<polygon points="11,9 12.2,12 15,13 12.2,14 11,17 9.8,14 7,13 9.8,12" fill="#fff6d6" opacity="0.92"/>` : ''}
    ${starPill}
  </svg>`;
}

export function getSummonHotbarSvg(size = 42): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="44" height="44" rx="9" fill="#3a1912" stroke="#f6dc96" stroke-width="2.4"/>
    <circle cx="24" cy="24" r="14" fill="rgba(232,195,112,0.18)" stroke="#e8c370" stroke-width="2" stroke-dasharray="5 3"/>
    <polygon points="24,10 28,20 38,24 28,28 24,38 20,28 10,24 20,20" fill="#fff3cf" stroke="#dc6a2c" stroke-width="1.4"/>
  </svg>`;
}

export function getFabaoIconSvg(fabaoId: FabaoId, size = 44): string {
  const pal: Record<FabaoId, { bg: string; border: string; art: string }> = {
    fengdai: {
      bg: '#163a52',
      border: '#6cb4d8',
      art: `<path d="M17 14 C13 22 11 33 24 37 C37 33 35 22 31 14 Z" fill="#4294b8" stroke="#e0f2fe" stroke-width="2"/><path d="M18 14 Q24 18 30 14" stroke="#f6dc96" stroke-width="2.8" fill="none"/><path d="M16 26 Q24 21 32 27" stroke="#fff" stroke-width="1.8" fill="none"/>`,
    },
    shixuefan: {
      bg: '#751c1a',
      border: '#e67363',
      art: `<line x1="16" y1="10" x2="16" y2="39" stroke="#f6dc96" stroke-width="3" stroke-linecap="round"/><path d="M17 12 L36 16 L30 24 L37 31 L17 33 Z" fill="#b83228" stroke="#f4b5aa" stroke-width="1.8"/>`,
    },
    fulingyu: {
      bg: '#4a1d3d',
      border: '#d489c5',
      art: `<polygon points="24,9 35,20 31,38 17,38 13,20" fill="#9a4b8a" stroke="#f2d6ea" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="#f6dc96"/>`,
    },
    jiulizhangu: {
      bg: '#752b14',
      border: '#e89c52',
      art: `<ellipse cx="24" cy="25" rx="14" ry="11" fill="#a85518" stroke="#f6dc96" stroke-width="2.2"/><ellipse cx="24" cy="25" rx="9" ry="7" fill="#f8eed6" stroke="#6e3514" stroke-width="1.4"/><line x1="11" y1="12" x2="21" y2="22" stroke="#f4b5aa" stroke-width="2.6" stroke-linecap="round"/><line x1="37" y1="12" x2="27" y2="22" stroke="#f4b5aa" stroke-width="2.6" stroke-linecap="round"/>`,
    },
    huilingzhan: {
      bg: '#4f1b3c',
      border: '#d489c5',
      art: `<path d="M13 24 H35 C34 33 29 37 24 37 C19 37 14 33 13 24 Z" fill="#a83b6e" stroke="#f6dc96" stroke-width="2"/><path d="M24 10 C28 15 29 19 24 23 C19 19 20 15 24 10 Z" fill="#f6dc96"/>`,
    },
    jinjiaxianyi: {
      bg: '#593312',
      border: '#f6dc96',
      art: `<path d="M16 12 L10 18 L14 25 V38 H34 V25 L38 18 L32 12 L27 16 H21 Z" fill="#d49e38" stroke="#fff6e0" stroke-width="2" stroke-linejoin="round"/><path d="M24 16 V36 M16 25 H32" stroke="#6e3a12" stroke-width="2"/>`,
    },
    jiangmodoupeng: {
      bg: '#231d38',
      border: '#9ca8d8',
      art: `<path d="M24 10 L36 18 L38 38 Q24 34 10 38 L12 18 Z" fill="#463f7a" stroke="#d9dff0" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="18" r="4" fill="#f6dc96"/>`,
    },
    xuanhuota: {
      bg: '#133a2c',
      border: '#63cfa7',
      art: `<polygon points="24,8 31,16 17,16" fill="#f6dc96"/><polygon points="24,15 34,24 14,24" fill="#d99a36" stroke="#f6dc96" stroke-width="1.4"/><polygon points="24,23 37,36 11,36" fill="#3a9b75" stroke="#f6dc96" stroke-width="1.8"/><rect x="21" y="30" width="6" height="6" fill="#f6dc96"/>`,
    },
  };
  const p = pal[fabaoId] ?? pal.fengdai;
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="44" height="44" rx="10" fill="${p.bg}" stroke="${p.border}" stroke-width="2.5"/>
    <rect x="5" y="5" width="38" height="38" rx="7.5" fill="none" stroke="rgba(246,220,150,0.22)" stroke-width="1"/>
    <line x1="11" y1="3.4" x2="37" y2="3.4" stroke="rgba(255,244,210,0.42)" stroke-width="1"/>
    <circle cx="24" cy="24" r="18" fill="none" stroke="rgba(246,220,150,0.18)" stroke-width="1"/>
    ${p.art}
  </svg>`;
}

export function getSchoolArtifactSvg(school: string, size = 56): string {
  const pal: Record<string, { bg: string; border: string; art: string }> = {
    datang: {
      bg: '#451a03',
      border: '#e8c370',
      art: `<line x1="12" y1="36" x2="36" y2="12" stroke="#f6dc96" stroke-width="4.5" stroke-linecap="round"/><polygon points="39,9 32,12 36,16" fill="#f6dc96"/><line x1="15" y1="27" x2="21" y2="33" stroke="#d99a36" stroke-width="3.5" stroke-linecap="round"/><circle cx="11" cy="37" r="3" fill="#c93b32"/>`,
    },
    longgong: {
      bg: '#163547',
      border: '#72b8d6',
      art: `<circle cx="24" cy="24" r="12" fill="#2c7fa3" stroke="#cbeaf7" stroke-width="2.2"/><circle cx="20" cy="20" r="4.5" fill="#e6f5fa" opacity="0.85"/><path d="M10 30 Q24 40 38 30" fill="none" stroke="#f6dc96" stroke-width="2.2" stroke-linecap="round"/>`,
    },
    fangcun: {
      bg: '#341a3d',
      border: '#c792d6',
      art: `<circle cx="24" cy="24" r="13" fill="#161012" stroke="#f6dc96" stroke-width="2.2"/><path d="M24 11 A13 13 0 0 1 24 37 A6.5 6.5 0 0 1 24 24 A6.5 6.5 0 0 0 24 11 Z" fill="#f8eed6"/><circle cx="24" cy="17.5" r="2.2" fill="#161012"/><circle cx="24" cy="30.5" r="2.2" fill="#f8eed6"/>`,
    },
    huasheng: {
      bg: '#133a2c',
      border: '#63cfa7',
      art: `<path d="M12 22 Q12 36 24 36 Q36 36 36 22 Z" fill="#c9852b" stroke="#f6dc96" stroke-width="2.2"/><ellipse cx="24" cy="22" rx="12" ry="4" fill="#f6dc96"/><circle cx="24" cy="13" r="4" fill="#63cfa7" opacity="0.85"/>`,
    },
    mowang: {
      bg: '#451212',
      border: '#d65a47',
      art: `<path d="M24 36 Q10 24 14 13 Q24 10 34 13 Q38 24 24 36 Z" fill="#b83228" stroke="#f6dc96" stroke-width="2.2"/><line x1="24" y1="36" x2="24" y2="14" stroke="#f6dc96" stroke-width="2"/><line x1="24" y1="34" x2="17" y2="17" stroke="#f0a89b" stroke-width="1.4"/><line x1="24" y1="34" x2="31" y2="17" stroke="#f0a89b" stroke-width="1.4"/>`,
    },
  };
  const p = pal[school] ?? pal.datang;
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="44" height="44" rx="11" fill="${p.bg}" stroke="${p.border}" stroke-width="2.5"/>
    <rect x="5" y="5" width="38" height="38" rx="8" fill="none" stroke="rgba(246,220,150,0.24)" stroke-width="1"/>
    <line x1="12" y1="3.4" x2="36" y2="3.4" stroke="rgba(255,244,210,0.48)" stroke-width="1.1"/>
    <g class="svg-slow-spin" style="transform-origin:24px 24px;">
      <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(246,220,150,0.28)" stroke-width="1.2" stroke-dasharray="3 3"/>
    </g>
    ${p.art}
  </svg>`;
}

export function getTalismanIconSvg(key: string, active: boolean, size = 38): string {
  const glyph: Record<string, string> = {
    atk: '伤',
    matk: '法',
    hp: '血',
    def: '防',
    spd: '速',
    seal: '封',
  };
  const ch = glyph[key] ?? '符';
  const paper = active ? '#f6dc96' : '#352825';
  const border = active ? '#b83228' : '#6e5c50';
  const ink = active ? '#9e251d' : '#b3a288';
  return `<svg width="${size}" height="${size}" viewBox="0 0 44 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="3" width="32" height="42" rx="4" fill="${paper}" stroke="${border}" stroke-width="2.2"/>
    <rect x="8.5" y="5.5" width="27" height="37" rx="2.5" fill="none" stroke="${active ? 'rgba(184,50,40,0.34)' : 'rgba(246,220,150,0.16)'}" stroke-width="0.9"/>
    ${active ? `<line x1="12" y1="4.2" x2="32" y2="4.2" stroke="#fff8e0" stroke-width="1.1" opacity="0.72"/>` : ''}
    <path d="M12,9.5 H32 M22,9.5 V15.5 M14,15.5 Q22,12.5 30,15.5" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>
    <text x="22" y="33.5" text-anchor="middle" fill="${ink}" font-family="'KaiTi','STKaiti',serif" font-size="17" font-weight="900">${ch}</text>
    <path d="M13,39 Q22,42 31,39" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
}

export function getSpiritRingMandalaSvg(
  color: string,
  pieces: number,
  tier: number,
  glyph: string,
  size = 58
): string {
  const cx = 32;
  const cy = 32;
  const r = 22;
  const beads = Array.from({ length: 6 }, (_, i) => {
    const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6;
    const bx = cx + Math.cos(ang) * r;
    const by = cy + Math.sin(ang) * r;
    const lit = i < pieces;
    const fill = lit ? (tier >= 3 ? '#f6dc96' : color) : '#261d1c';
    const stroke = lit ? '#fff6e0' : '#63534a';
    return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${lit ? 4.3 : 3.4}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
  }).join('');
  const outerRing =
    pieces >= 6 && tier >= 3
      ? `<g class="svg-slow-spin" style="transform-origin:32px 32px;"><circle cx="32" cy="32" r="29" fill="none" stroke="#f6dc96" stroke-width="2" stroke-dasharray="5 3"/><circle cx="32" cy="3" r="1.8" fill="#fff6d6"/><circle cx="32" cy="61" r="1.8" fill="#fff6d6"/><circle cx="3" cy="32" r="1.8" fill="#fff6d6"/><circle cx="61" cy="32" r="1.8" fill="#fff6d6"/></g>`
      : pieces >= 4
      ? `<g class="svg-slow-spin" style="transform-origin:32px 32px;"><circle cx="32" cy="32" r="28" fill="none" stroke="${color}" stroke-width="1.4" stroke-opacity="0.72" stroke-dasharray="4 4"/></g>`
      : '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="26" fill="rgba(22,16,18,0.94)" stroke="${pieces >= 6 ? '#f6dc96' : color}" stroke-width="1.8" stroke-opacity="${pieces > 0 ? 0.9 : 0.4}"/>
    ${outerRing}
    <circle cx="32" cy="32" r="22" fill="none" stroke="${color}" stroke-width="1.2" stroke-opacity="0.45"/>
    <circle cx="32" cy="32" r="12.5" fill="${pieces > 0 ? color : '#352825'}" fill-opacity="${pieces > 0 ? 0.24 : 0.45}" stroke="${tier >= 3 ? '#f6dc96' : color}" stroke-width="1.6"/>
    <text x="32" y="37.5" text-anchor="middle" fill="${pieces > 0 ? '#f6dc96' : '#b3a288'}" font-family="'KaiTi','STKaiti',serif" font-size="15" font-weight="900">${glyph}</text>
    ${beads}
  </svg>`;
}

export function getSeaShellSvg(opened: boolean, kind: string, size = 46): string {
  if (!opened) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shClosed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5caac4"/>
          <stop offset="100%" stop-color="#1b3e52"/>
        </linearGradient>
      </defs>
      <path d="M8,33 C8,16 17,9 26,9 C35,9 44,16 44,33 Q26,42 8,33 Z" fill="url(#shClosed)" stroke="#c7e8f5" stroke-width="2.2"/>
      <path d="M26,10 V36 M17,13 L23,36 M35,13 L29,36" stroke="#8fd0e6" stroke-width="1.5" stroke-opacity="0.7"/>
      <ellipse cx="26" cy="36" rx="14" ry="4" fill="#161012" stroke="#63cfa7" stroke-width="1.4"/>
      <circle cx="34" cy="18" r="2.5" fill="#e6f5fa" opacity="0.8"/>
    </svg>`;
  }
  const pearlColor =
    kind === 'pearl_king'
      ? '#f6dc96'
      : kind === 'five_treasure'
      ? '#c792d6'
      : kind === 'doudou'
      ? '#e08cb4'
      : kind === 'gold_chest'
      ? '#e59a4a'
      : '#63cfa7';
  const glowRing =
    kind === 'pearl_king'
      ? `<circle cx="26" cy="24" r="15" fill="none" stroke="#f6dc96" stroke-width="2" stroke-dasharray="4 3"/>`
      : '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
    <path d="M8,34 C10,20 18,14 26,14 C34,14 42,20 44,34 Z" fill="#261d1c" stroke="${pearlColor}" stroke-width="1.8" opacity="0.82"/>
    ${glowRing}
    <circle cx="26" cy="24" r="${kind === 'pearl_king' ? 11 : 8.5}" fill="${pearlColor}" stroke="#fff6e0" stroke-width="2"/>
    <circle cx="22.5" cy="20.5" r="3" fill="#ffffff" opacity="0.85"/>
    <ellipse cx="26" cy="37" rx="17" ry="5" fill="#161012" stroke="${pearlColor}" stroke-width="1.6"/>
  </svg>`;
}

export function getPalaceLanternSvg(lit: boolean, prize: string, size = 62): string {
  const glowColor = !lit
    ? '#b3a288'
    : prize === 'supreme'
    ? '#f6dc96'
    : prize === 'high_book'
    ? '#e67363'
    : prize === 'lingshi140'
    ? '#c792d6'
    : prize === 'five_treasure'
    ? '#63cfa7'
    : '#e59a4a';
  const body1 = !lit ? '#451a1a' : prize === 'supreme' ? '#d99a2e' : '#b83228';
  const body2 = !lit ? '#1c1018' : prize === 'supreme' ? '#8c5310' : '#631814';
  const glyph = !lit
    ? '福'
    : prize === 'supreme'
    ? '吉'
    : prize === 'high_book'
    ? '书'
    : prize === 'lingshi140'
    ? '灵'
    : prize === 'five_treasure'
    ? '宝'
    : prize === 'silver_pot'
    ? '财'
    : '露';
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="lan_${lit ? prize : 'off'}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${lit ? '#f6dc96' : '#6e211b'}"/>
        <stop offset="55%" stop-color="${body1}"/>
        <stop offset="100%" stop-color="${body2}"/>
      </radialGradient>
    </defs>
    ${lit ? `<circle cx="32" cy="34" r="28" fill="${glowColor}" opacity="0.18"/>` : ''}
    <line x1="32" y1="2" x2="32" y2="12" stroke="#e8c370" stroke-width="2.4"/>
    <rect x="21" y="10" width="22" height="5" rx="2.5" fill="#b88424" stroke="#f6dc96" stroke-width="1.2"/>
    <ellipse cx="32" cy="34" rx="20" ry="20" fill="url(#lan_${lit ? prize : 'off'})" stroke="${lit ? '#f6dc96' : '#9c8a72'}" stroke-width="2.2"/>
    <path d="M22,16 Q16,34 22,52 M42,16 Q48,34 42,52" fill="none" stroke="rgba(246,220,150,0.45)" stroke-width="1.4"/>
    <circle cx="32" cy="34" r="10.5" fill="rgba(22,16,18,0.62)" stroke="#e8c370" stroke-width="1.3"/>
    <text x="32" y="39" text-anchor="middle" fill="${lit ? '#f6dc96' : '#dfd0b6'}" font-size="13" font-weight="900">${glyph}</text>
    <rect x="23" y="52" width="18" height="4.5" rx="2" fill="#b88424" stroke="#f6dc96" stroke-width="1.1"/>
    <line x1="32" y1="56.5" x2="32" y2="68" stroke="#c93b32" stroke-width="3" stroke-linecap="round"/>
    <line x1="28" y1="57" x2="26" y2="66" stroke="#d99a2e" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="36" y1="57" x2="38" y2="66" stroke="#d99a2e" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
}

export function getZhonglingGemSvg(color: string, level: number, glyph: string, size = 56): string {
  const lit = level > 0;
  const maxGlow = level >= 8;
  return `<svg width="${size}" height="${size}" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="zl_${glyph}_${lit ? 'on' : 'off'}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${lit ? color : '#382b27'}"/>
        <stop offset="100%" stop-color="${lit ? '#161012' : '#120d0f'}"/>
      </linearGradient>
    </defs>
    ${maxGlow ? `<g class="svg-slow-spin" style="transform-origin:30px 30px;"><polygon points="30,2 50,12 58,30 50,48 30,58 10,48 2,30 10,12" fill="none" stroke="#f6dc96" stroke-width="1.9" stroke-dasharray="5 3"/></g>` : ''}
    <polygon points="30,6 47,14 54,30 47,46 30,54 13,46 6,30 13,14" fill="url(#zl_${glyph}_${lit ? 'on' : 'off'})" stroke="${maxGlow ? '#f6dc96' : lit ? color : '#63534a'}" stroke-width="2.4"/>
    <polygon points="30,13 42,19 47,30 42,41 30,47 18,41 13,30 18,19" fill="rgba(255,248,230,0.09)" stroke="${lit ? '#f6dc96' : '#7a685b'}" stroke-width="1.1"/>
    ${lit ? `<polygon points="18,18 30,13 42,18 30,22" fill="rgba(255,248,224,0.22)"/>` : ''}
    <text x="30" y="35.5" text-anchor="middle" fill="${lit ? '#f8eed6' : '#b3a288'}" font-family="'KaiTi','STKaiti',serif" font-size="${glyph.length > 1 ? 12.5 : 17}" font-weight="900">${glyph}</text>
    ${lit ? `<rect x="36" y="4" width="21" height="14" rx="5" fill="#161012" stroke="#e8c370" stroke-width="1.3"/><text x="46.5" y="14" text-anchor="middle" fill="#f6dc96" font-size="9.5" font-weight="900">${level}级</text>` : ''}
  </svg>`;
}

export function getShengSiJiePagodaSvg(clearedFloors: number, bestFloors: number, cycles: number): string {
  const tiers = [9, 8, 7, 6, 5, 4, 3, 2, 1];
  const rows = tiers
    .map((fl, idx) => {
      const y = 34 + idx * 27;
      const w = 52 + idx * 14;
      const x = 110 - w / 2;
      const cleared = fl <= clearedFloors;
      const isNext = fl === clearedFloors + 1;
      const isMilestone = fl === 3 || fl === 6 || fl === 9;
      const fill = cleared
        ? isMilestone
          ? '#b8761c'
          : '#266958'
        : isNext
        ? '#7a271c'
        : '#261d1c';
      const stroke = cleared ? '#f6dc96' : isNext ? '#e59a4a' : '#63534a';
      return `
        <g>
          <!-- Upturned Tang Pagoda Eaves -->
          <path d="M${x - 10},${y + 4} Q${x + w / 2},${y - 5} ${x + w + 10},${y + 4} L${x + w + 2},${y + 9} L${x - 2},${y + 9} Z" fill="${cleared ? '#c98e2b' : isNext ? '#b84a24' : '#382b27'}" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="${x}" y="${y + 8}" width="${w}" height="17" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${isNext ? 2 : 1.3}"/>
          ${isNext ? `<rect x="${x - 3}" y="${y + 5}" width="${w + 6}" height="22" rx="4" fill="none" stroke="#f6dc96" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''}
          <text x="110" y="${y + 20}" text-anchor="middle" fill="${cleared ? '#f8eed6' : isNext ? '#f6dc96' : '#b3a288'}" font-size="9.5" font-weight="900">第${fl}重${isMilestone ? '★' : ''} ${cleared ? '✓' : isNext ? '◀战' : ''}</text>
        </g>
      `;
    })
    .join('');
  return `<svg width="220" height="304" viewBox="0 0 220 304" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="ssjAura" cx="50%" cy="28%" r="55%">
        <stop offset="0%" stop-color="${bestFloors >= 9 ? '#f6dc96' : '#d489c5'}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#140e10" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="220" height="304" rx="14" fill="url(#ssjAura)"/>
    <!-- Golden Lotus Spire -->
    <circle cx="110" cy="18" r="11" fill="${clearedFloors >= 9 ? '#f6dc96' : '#d99a2e'}" opacity="${clearedFloors >= 9 ? '0.95' : '0.45'}"/>
    <polygon points="110,4 116,24 104,24" fill="#f6dc96" stroke="#8c5310" stroke-width="1.2"/>
    <circle cx="110" cy="24" r="4" fill="#d96b63" stroke="#f6dc96" stroke-width="1.2"/>
    ${rows}
    <!-- Base Lotus Pedestal -->
    <rect x="18" y="278" width="184" height="16" rx="6" fill="#161012" stroke="#e8c370" stroke-width="1.4"/>
    <text x="110" y="289" text-anchor="middle" fill="#f6dc96" font-size="10" font-weight="900">九重生死劫 · 历史最高 ${bestFloors}/9${cycles > 0 ? ` · 轮回${cycles}次` : ''}</text>
  </svg>`;
}

export function getImmortalChildSvg(pathId: 'huangdi' | 'chiyou' | 'mojin', totalArts: number): string {
  const stage = totalArts >= 60 ? 3 : totalArts >= 30 ? 2 : 1;
  const pal =
    pathId === 'huangdi'
      ? { primary: '#63cfa7', robe: '#165a47', trim: '#f6dc96', aura: '#8cdbc0' }
      : pathId === 'chiyou'
      ? { primary: '#e59a4a', robe: '#853214', trim: '#f6dc96', aura: '#f0b87a' }
      : { primary: '#d489c5', robe: '#591e48', trim: '#f6dc96', aura: '#e5b2d9' };
  const sixGlyphs = ['礼', '乐', '射', '御', '书', '数'];
  const orbitOrbs = sixGlyphs
    .map((g, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6;
      const ox = 110 + Math.cos(ang) * 84;
      const oy = 104 + Math.sin(ang) * 76;
      const lit = totalArts >= (i + 1) * 10;
      return `
        <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="13" fill="${lit ? 'rgba(42,26,28,0.96)' : 'rgba(22,16,18,0.88)'}" stroke="${lit ? '#e8c370' : '#63534a'}" stroke-width="${lit ? 2.2 : 1.2}"/>
        <text x="${ox.toFixed(1)}" y="${(oy + 4.5).toFixed(1)}" text-anchor="middle" fill="${lit ? '#f6dc96' : '#8c7a69'}" font-size="11" font-weight="900">${g}</text>
      `;
    })
    .join('');

  return `<svg width="220" height="218" viewBox="0 0 220 218" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="chAura_${pathId}" cx="50%" cy="48%" r="52%">
        <stop offset="0%" stop-color="${pal.aura}" stop-opacity="${stage === 3 ? '0.4' : '0.22'}"/>
        <stop offset="100%" stop-color="#140e10" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="110" cy="104" r="96" fill="url(#chAura_${pathId})"/>
    ${stage >= 2 ? `<g class="svg-slow-spin" style="transform-origin:110px 104px;"><circle cx="110" cy="104" r="70" fill="none" stroke="${pal.trim}" stroke-width="${stage === 3 ? 2.4 : 1.4}" stroke-dasharray="6 4" opacity="0.82"/><circle cx="110" cy="34" r="2.6" fill="#fff6d6"/><circle cx="110" cy="174" r="2.6" fill="#fff6d6"/></g>` : ''}
    ${stage === 3 ? `<path d="M46,124 Q110,164 174,124" fill="none" stroke="#f6dc96" stroke-width="3.2" stroke-linecap="round" opacity="0.88"/>` : ''}
    <!-- Tang Twin-Bun Hair & Jade Crown -->
    <circle cx="80" cy="64" r="14" fill="#23181a" stroke="${pal.trim}" stroke-width="1.8"/>
    <circle cx="140" cy="64" r="14" fill="#23181a" stroke="${pal.trim}" stroke-width="1.8"/>
    <path d="M84,60 Q110,44 136,60 L132,84 L88,84 Z" fill="#23181a"/>
    <polygon points="110,42 120,58 100,58" fill="${pal.trim}" stroke="#8c5310" stroke-width="1.4"/>
    <!-- Cute Rosy Tang Face -->
    <circle cx="110" cy="86" r="24" fill="#fde6d2" stroke="#c9852b" stroke-width="1.5"/>
    <circle cx="101" cy="85" r="3" fill="#1a1112"/>
    <circle cx="119" cy="85" r="3" fill="#1a1112"/>
    <circle cx="100" cy="84" r="1" fill="#fff"/>
    <circle cx="118" cy="84" r="1" fill="#fff"/>
    <ellipse cx="94" cy="91" rx="4" ry="2.2" fill="#e67363" opacity="0.52"/>
    <ellipse cx="126" cy="91" rx="4" ry="2.2" fill="#e67363" opacity="0.52"/>
    <path d="M104,95 Q110,101 116,95" fill="none" stroke="#8c361c" stroke-width="2" stroke-linecap="round"/>
    <!-- Imperial Tang Silk Robe -->
    <path d="M78,154 L88,112 Q110,104 132,112 L142,154 Q110,164 78,154 Z" fill="${pal.robe}" stroke="${pal.trim}" stroke-width="2.2"/>
    <path d="M98,111 L110,136 L122,111" fill="none" stroke="${pal.trim}" stroke-width="2.4"/>
    <circle cx="110" cy="136" r="6" fill="${pal.primary}" stroke="#f6dc96" stroke-width="1.8"/>
    <!-- Floating Six-Arts Orbit Orbs -->
    ${orbitOrbs}
    <rect x="34" y="190" width="152" height="20" rx="10" fill="#161012" stroke="${stage === 3 ? '#f6dc96' : pal.primary}" stroke-width="1.5"/>
    <text x="110" y="204" text-anchor="middle" fill="${stage === 3 ? '#f6dc96' : '#f4ead6'}" font-size="10.5" font-weight="900">${stage === 3 ? '六艺成年毕业神童 (60/60)' : stage === 2 ? `少年英才 (${totalArts}/60)` : `幼年稚童 (${totalArts}/60)`}</text>
  </svg>`;
}

export function getTier4FabaoSvg(glyph: string, color: string, level: number, size = 62): string {
  const lit = level > 0;
  const maxGlow = level >= 9;
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="t4_${glyph}_${lit ? 'on' : 'off'}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${lit ? color : '#382b27'}"/>
        <stop offset="100%" stop-color="${lit ? '#161012' : '#120d0f'}"/>
      </radialGradient>
    </defs>
    ${maxGlow ? `<g class="svg-slow-spin" style="transform-origin:32px 32px;"><circle cx="32" cy="32" r="30" fill="none" stroke="#f6dc96" stroke-width="1.9" stroke-dasharray="5 3"/><circle cx="32" cy="2" r="1.8" fill="#fff6d6"/><circle cx="62" cy="32" r="1.8" fill="#fff6d6"/><circle cx="32" cy="62" r="1.8" fill="#fff6d6"/><circle cx="2" cy="32" r="1.8" fill="#fff6d6"/></g>` : ''}
    <polygon points="32,4 52,12 60,32 52,52 32,60 12,52 4,32 12,12" fill="url(#t4_${glyph}_${lit ? 'on' : 'off'})" stroke="${maxGlow ? '#f6dc96' : lit ? color : '#63534a'}" stroke-width="2.4"/>
    <circle cx="32" cy="32" r="19" fill="none" stroke="${lit ? '#f6dc96' : '#63534a'}" stroke-width="1.3" opacity="0.78"/>
    ${lit ? `<path d="M18,16 Q32,10 46,16" fill="none" stroke="rgba(255,246,216,0.45)" stroke-width="1.2" stroke-linecap="round"/>` : ''}
    <text x="32" y="38.5" text-anchor="middle" fill="${lit ? '#f8eed6' : '#b3a288'}" font-family="'KaiTi','STKaiti',serif" font-size="19" font-weight="900">${glyph}</text>
    ${lit ? `<rect x="37" y="4" width="23" height="14" rx="5" fill="#161012" stroke="#ecc97b" stroke-width="1.2"/><text x="48.5" y="14" text-anchor="middle" fill="#f3d58d" font-size="9.5" font-weight="900">${level}层</text>` : ''}
  </svg>`;
}

export function getCookingHearthSvg(totalCooked: number, unlockedCount: number): string {
  const mastered = unlockedCount >= 6;
  return `<svg width="340" height="252" viewBox="0 0 340 252" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="hearthGlow" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stop-color="${mastered ? '#f3d58d' : '#e08944'}" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#140e10" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="wokBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c97d22"/>
        <stop offset="100%" stop-color="#6b2814"/>
      </linearGradient>
    </defs>
    <rect width="340" height="252" rx="14" fill="url(#hearthGlow)" stroke="rgba(232,195,112,0.28)" stroke-width="1.4"/>
    <line x1="48" y1="1.6" x2="292" y2="1.6" stroke="rgba(246,220,150,0.48)" stroke-width="1.1"/>
    <!-- Aromatic Rising Golden Steam Curls -->
    <g class="svg-orbit-pulse">
      <path d="M135,104 Q122,74 142,48 Q154,32 140,18" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
      <path d="M170,98 Q186,66 164,40 Q154,24 172,12" fill="none" stroke="#f6dc96" stroke-width="3.6" stroke-linecap="round" opacity="0.88"/>
      <path d="M205,104 Q218,76 198,52 Q186,36 202,20" fill="none" stroke="#f3c284" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
    </g>
    <!-- Imperial Kitchen Stone Hearth Counter -->
    <path d="M52,168 L288,168 L272,226 L68,226 Z" fill="#2a1e1d" stroke="#c8933c" stroke-width="2.2"/>
    <rect x="44" y="160" width="252" height="14" rx="5" fill="#4a3832" stroke="#ecc97b" stroke-width="1.6"/>
    <!-- Glowing Firebox Window with Tang Flames -->
    <path d="M126,226 L126,192 Q170,174 214,192 L214,226 Z" fill="#450a0a" stroke="#e89c52" stroke-width="2"/>
    <path d="M142,224 Q152,188 164,212 Q172,180 184,210 Q196,192 200,224 Z" fill="#dc6a2c"/>
    <path d="M154,224 Q168,196 176,214 Q182,198 190,224 Z" fill="#f6dc96"/>
    <!-- Imperial Bronze Cauldron / Tang Wok -->
    <ellipse cx="170" cy="118" rx="74" ry="18" fill="#f8eed6" stroke="#ecc97b" stroke-width="2.4"/>
    <path d="M96,118 Q106,166 170,166 Q234,166 244,118 Z" fill="url(#wokBody)" stroke="#ecc97b" stroke-width="2.2"/>
    <!-- Simmering Golden Broth Bubbles -->
    <ellipse cx="170" cy="118" rx="64" ry="12" fill="#d48c28"/>
    <circle cx="144" cy="116" r="5" fill="#fff3cf"/><circle cx="176" cy="120" r="6" fill="#f6dc96"/><circle cx="202" cy="115" r="4" fill="#fef9c3"/>
    <!-- Wok Handles -->
    <path d="M96,122 Q78,118 82,134 Q86,144 102,140" fill="none" stroke="#ecc97b" stroke-width="3.2"/>
    <path d="M244,122 Q262,118 258,134 Q254,144 238,140" fill="none" stroke="#ecc97b" stroke-width="3.2"/>
    <!-- 6 Imperial Gourmet Stars -->
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => {
        const sx = 95 + i * 30;
        const lit = i < unlockedCount;
        return `<circle cx="${sx}" cy="240" r="8" fill="${lit ? '#e8c370' : '#261d1c'}" stroke="${lit ? '#fff7dc' : '#786858'}" stroke-width="1.4"/><text x="${sx}" y="244" text-anchor="middle" fill="${lit ? '#421f08' : '#786858'}" font-size="10" font-weight="900">★</text>`;
      })
      .join('')}
    <rect x="78" y="64" width="184" height="22" rx="11" fill="rgba(22,16,18,0.92)" stroke="${mastered ? '#ecc97b' : '#d6894a'}" stroke-width="1.5"/>
    <text x="170" y="79" text-anchor="middle" fill="${mastered ? '#f3d58d' : '#f4ead6'}" font-size="11" font-weight="900">${mastered ? `长安御膳大厨 · 已烹 ${totalCooked} 肴` : `盛唐百味坊 (${unlockedCount}/6 名菜 · 烹 ${totalCooked})`}</text>
  </svg>`;
}

export function getTangDishSvg(dishId: string, unlocked: boolean, size = 60): string {
  const stroke = unlocked ? '#f6dc96' : '#5c4c44';
  const dim = unlocked ? '' : 'opacity="0.45"';
  let art = '';
  if (dishId === 'fotiaoqiang') {
    art = `<ellipse cx="32" cy="48" rx="18" ry="6" fill="#7c2d12"/><path d="M16,28 Q14,48 32,48 Q50,48 48,28 Z" fill="#b45309" stroke="${stroke}" stroke-width="2"/><ellipse cx="32" cy="28" rx="16" ry="5" fill="#f6dc96"/><path d="M24,20 Q28,12 32,18 Q36,10 40,20" fill="none" stroke="#f8e6b8" stroke-width="2.2" stroke-linecap="round"/>`;
  } else if (dishId === 'kaoya') {
    art = `<ellipse cx="32" cy="42" rx="23" ry="11" fill="#f4ead6" stroke="${stroke}" stroke-width="2"/><ellipse cx="32" cy="36" rx="16" ry="9" fill="#b83228" stroke="#e8c370" stroke-width="1.6"/><circle cx="24" cy="33" r="3" fill="#f6dc96"/><circle cx="40" cy="35" r="2.5" fill="#63cfa7"/>`;
  } else if (dishId === 'zhenlujiu') {
    art = `<circle cx="32" cy="42" r="13" fill="#2e7396" stroke="${stroke}" stroke-width="2"/><circle cx="32" cy="24" r="8" fill="#6cb4d8" stroke="${stroke}" stroke-width="1.8"/><rect x="28" y="12" width="8" height="6" rx="2" fill="#f6dc96"/><path d="M20,33 L44,33" stroke="#c93b2e" stroke-width="2.4"/>`;
  } else if (dishId === 'changshoumian') {
    art = `<path d="M12,30 Q14,50 32,50 Q50,50 52,30 Z" fill="#244760" stroke="${stroke}" stroke-width="2"/><ellipse cx="32" cy="30" rx="20" ry="7" fill="#fef3c7" stroke="#f6dc96" stroke-width="1.6"/><circle cx="32" cy="29" r="5" fill="#e59a4a"/><circle cx="23" cy="30" r="2.5" fill="#46b28a"/><circle cx="41" cy="30" r="2.5" fill="#46b28a"/>`;
  } else if (dishId === 'shedanjiu') {
    art = `<path d="M20,18 L44,18 L38,38 L26,38 Z" fill="#5e2752" stroke="${stroke}" stroke-width="2"/><rect x="30" y="38" width="4" height="10" fill="#f6dc96"/><ellipse cx="32" cy="49" rx="11" ry="4" fill="#c9852b" stroke="${stroke}" stroke-width="1.5"/><ellipse cx="32" cy="22" rx="10" ry="3" fill="#63cfa7"/>`;
  } else {
    art = `<ellipse cx="32" cy="44" rx="22" ry="9" fill="#1b5e54" stroke="${stroke}" stroke-width="2"/><circle cx="24" cy="38" r="7" fill="#d99a2e" stroke="#fff3cf" stroke-width="1.5"/><circle cx="40" cy="38" r="7" fill="#d99a2e" stroke="#fff3cf" stroke-width="1.5"/><circle cx="32" cy="28" r="7.5" fill="#f6dc96" stroke="#fff8e6" stroke-width="1.5"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g ${dim}>${art}</g></svg>`;
}

// Sprint 60: Unified Tang Antique-Gold Client Dock Medallion Emblems (Zero Raw System Emoji!)
export function getDockEmblemSvg(
  key: 'worldmap' | 'quests' | 'alchemy' | 'forge' | 'treasure' | 'ghostmarket' | 'squad',
  size = 28
): string {
  const id = `dk_${key}`;
  let glyph = '';
  if (key === 'worldmap') {
    // Imperial Waypoint Banner Flag (导标旗)
    glyph = `<path d="M12,7 L12,26" stroke="#f4d892" stroke-width="2.2" stroke-linecap="round"/><path d="M13,8 L25,11.5 L13,16 Z" fill="#c93b2e" stroke="#f4d892" stroke-width="1.3"/><circle cx="12" cy="6.5" r="2" fill="#f4d892"/><path d="M8,26 Q16,23 24,26" fill="none" stroke="#c9a050" stroke-width="1.4"/>`;
  } else if (key === 'quests') {
    // Crossed Tang Halberd & Martial Seal (武神/抓鬼)
    glyph = `<path d="M9,23 L23,9 M23,23 L9,9" stroke="#f4d892" stroke-width="2.2" stroke-linecap="round"/><polygon points="16,6 20,11 16,16 12,11" fill="#c93b2e" stroke="#f4d892" stroke-width="1.2"/><circle cx="16" cy="22" r="2.2" fill="#f4d892"/>`;
  } else if (key === 'alchemy') {
    // Bagua Bronze Furnace & Taiji Flame (八卦炼妖炉)
    glyph = `<circle cx="16" cy="17" r="7.5" fill="#2a1d1a" stroke="#f4d892" stroke-width="1.8"/><path d="M16,9.5 A7.5,7.5 0 0,1 16,24.5 A3.75,3.75 0 0,1 16,17 A3.75,3.75 0 0,0 16,9.5 Z" fill="#e8be66"/><circle cx="16" cy="13.2" r="1.3" fill="#2a1d1a"/><circle cx="16" cy="20.8" r="1.3" fill="#e8be66"/><path d="M13,7 Q16,4 19,7" fill="none" stroke="#d9534f" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (key === 'forge') {
    // Tang Imperial Hammer & Anvil (长安打铁炉)
    glyph = `<rect x="8" y="8" width="12" height="5.5" rx="1.6" fill="#e8be66" stroke="#fff3c4" stroke-width="1"/><path d="M15,13.5 L22,24" stroke="#c9a050" stroke-width="2.6" stroke-linecap="round"/><path d="M7,23 L17,23 L15,26 L9,26 Z" fill="#8c6239" stroke="#f4d892" stroke-width="1.1"/>`;
  } else if (key === 'treasure') {
    // Scroll Map & Jade Compass (寻宝阁)
    glyph = `<rect x="7" y="9" width="18" height="14" rx="2.2" fill="#2a1e18" stroke="#f4d892" stroke-width="1.6"/><path d="M10,19 Q14,13 18,16 T23,12" fill="none" stroke="#e8be66" stroke-width="1.6" stroke-dasharray="2 1.5"/><circle cx="21" cy="13" r="2.2" fill="#c93b2e" stroke="#f4d892" stroke-width="1"/>`;
  } else if (key === 'ghostmarket') {
    // Tang Palace Silk Lantern (长安鬼市)
    glyph = `<line x1="16" y1="5" x2="16" y2="8.5" stroke="#f4d892" stroke-width="1.8"/><rect x="12.5" y="8.5" width="7" height="2.2" rx="1" fill="#e8be66"/><ellipse cx="16" cy="16.5" rx="7.2" ry="6.2" fill="#b83228" stroke="#f4d892" stroke-width="1.5"/><line x1="16" y1="10.5" x2="16" y2="22.5" stroke="#f4d892" stroke-width="1" opacity="0.7"/><rect x="12.5" y="22.5" width="7" height="2" rx="1" fill="#e8be66"/><line x1="16" y1="24.5" x2="16" y2="27.5" stroke="#e8be66" stroke-width="1.6"/>`;
  } else {
    // Five-Star Imperial Squad Crest (五开珍宝阁)
    glyph = `<polygon points="16,5.5 25,11 22,22.5 10,22.5 7,11" fill="#261c1d" stroke="#f4d892" stroke-width="1.6"/><circle cx="16" cy="14.5" r="4.2" fill="#c93b2e" stroke="#f4d892" stroke-width="1.2"/><circle cx="16" cy="6.5" r="1.5" fill="#f4d892"/><circle cx="24" cy="11.5" r="1.5" fill="#f4d892"/><circle cx="8" cy="11.5" r="1.5" fill="#f4d892"/><circle cx="11" cy="22" r="1.5" fill="#f4d892"/><circle cx="21" cy="22" r="1.5" fill="#f4d892"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <defs>
      <radialGradient id="${id}_bg" cx="50%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#3a2923"/>
        <stop offset="100%" stop-color="#171112"/>
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="14.8" fill="url(#${id}_bg)" stroke="#cfa456" stroke-width="1.3"/>
    <circle cx="16" cy="16" r="12.2" fill="none" stroke="rgba(244,216,146,0.24)" stroke-width="0.9"/>
    <circle cx="16" cy="2.2" r="1.1" fill="#f6dc96"/><circle cx="29.8" cy="16" r="1.1" fill="#f6dc96"/>
    <circle cx="16" cy="29.8" r="1.1" fill="#f6dc96"/><circle cx="2.2" cy="16" r="1.1" fill="#f6dc96"/>
    ${glyph}
  </svg>`;
}

// Sprint 62: Bespoke Tang Battle Action Hotbar Icons (replaces raw emojis 🗡️ 🛡️ 💊 🕸️)
export function getBattleActionIconSvg(kind: 'attack' | 'defend' | 'pill' | 'capture', size = 36): string {
  const pal =
    kind === 'attack'
      ? { bg1: '#5c241d', bg2: '#231011', border: '#e8c370' }
      : kind === 'defend'
      ? { bg1: '#2a3742', bg2: '#151a20', border: '#a8c6d8' }
      : kind === 'pill'
      ? { bg1: '#1d4d3c', bg2: '#0f241c', border: '#79ccb0' }
      : { bg1: '#4c255e', bg2: '#1e1026', border: '#d8b27c' };

  let art = '';
  if (kind === 'attack') {
    // Crossed Tang gilded broadswords
    art = `<path d="M12,35 L34,13 M30,13 L35,13 L35,18" stroke="#f4d892" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
           <path d="M36,35 L14,13 M18,13 L13,13 L13,18" stroke="#e2a854" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
           <path d="M11,29 L19,37 M37,29 L29,37" stroke="#c93b2e" stroke-width="2.8" stroke-linecap="round"/>
           <circle cx="24" cy="24" r="3" fill="#fff3c4"/>`;
  } else if (kind === 'defend') {
    // Tang imperial gilded buckler shield
    art = `<path d="M24,9 L37,15 V26 C37,33 24,40 24,40 C24,40 11,33 11,26 V15 Z" fill="#232d36" stroke="#e8c370" stroke-width="2.2"/>
           <path d="M24,13 L33,17.5 V25.5 C33,30.5 24,35.5 24,35.5 C24,35.5 15,30.5 15,25.5 V17.5 Z" fill="rgba(168,198,216,0.22)" stroke="#a8c6d8" stroke-width="1.3"/>
           <circle cx="24" cy="24" r="4" fill="#e8c370" stroke="#fff3c4" stroke-width="1.2"/>`;
  } else if (kind === 'pill') {
    // Celadon jade elixir gourd (金香玉药葫芦)
    art = `<circle cx="24" cy="30" r="9.5" fill="#2e7f63" stroke="#e8c370" stroke-width="2"/>
           <circle cx="24" cy="17.5" r="5.5" fill="#3a9677" stroke="#e8c370" stroke-width="1.8"/>
           <rect x="21" y="9" width="6" height="4" rx="1.4" fill="#c93b2e" stroke="#f4d892" stroke-width="1"/>
           <path d="M18,22.5 L30,22.5" stroke="#c93b2e" stroke-width="2.4" stroke-linecap="round"/>
           <circle cx="21" cy="29" r="2" fill="#bbf7d0" opacity="0.8"/>`;
  } else {
    // Golden celestial spirit capture ring & net (乾坤捉妖索)
    art = `<circle cx="24" cy="24" r="13.5" fill="none" stroke="#f3d58d" stroke-width="2.2"/>
           <path d="M13,18 Q24,25 35,18 M13,30 Q24,23 35,30 M18,13 Q25,24 18,35 M30,13 Q23,24 30,35" fill="none" stroke="#d8b27c" stroke-width="1.4" opacity="0.85"/>
           <circle cx="24" cy="24" r="3.5" fill="#c93b2e" stroke="#f3d58d" stroke-width="1.3"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <defs>
      <linearGradient id="ba_${kind}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.bg1}"/>
        <stop offset="100%" stop-color="${pal.bg2}"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="8" fill="url(#ba_${kind})" stroke="${pal.border}" stroke-width="2"/>
    <rect x="4.5" y="4.5" width="39" height="39" rx="6" fill="none" stroke="rgba(248,224,166,0.24)" stroke-width="1"/>
    <line x1="11" y1="3.4" x2="37" y2="3.4" stroke="rgba(255,244,210,0.48)" stroke-width="1.1"/>
    ${art}
  </svg>`;
}

// Sprint 62: Engraved Antique-Gold Taiji Bagua Furnace Medallion (replaces raw ☯️)
export function getBaguaMedallionSvg(size = 42): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto 5px;">
    <polygon points="24,2 39,8.5 46,24 39,39.5 24,46 9,39.5 2,24 9,8.5" fill="#241818" stroke="#ecc97b" stroke-width="2"/>
    <circle cx="24" cy="24" r="15" fill="#181113" stroke="#d4a754" stroke-width="1.5"/>
    <path d="M24,9 A15,15 0 0,1 24,39 A7.5,7.5 0 0,1 24,24 A7.5,7.5 0 0,0 24,9 Z" fill="#e8c370"/>
    <circle cx="24" cy="16.5" r="2.4" fill="#1c1315"/>
    <circle cx="24" cy="31.5" r="2.4" fill="#e8c370"/>
    <circle class="svg-slow-spin" cx="24" cy="24" r="18.2" fill="none" stroke="rgba(244,216,146,0.42)" stroke-width="1.1" stroke-dasharray="4 3"/>
  </svg>`;
}

// Sprint 63: Museum-Grade Tang Imperial Antique Relics & Sealed Wooden Curio Crates
export function getTangAntiqueSvg(id: AntiqueId, owned: boolean, size = 62): string {
  const stroke = owned ? '#ecc97b' : '#574c45';
  const dim = owned ? '' : 'opacity="0.34"';
  let art = '';
  if (id === 'tang_sancai') {
    // Tang Tri-Color Glazed Camel (唐三彩骆驼)
    art = `<ellipse cx="32" cy="54" rx="20" ry="4" fill="#3a2518"/>
           <path d="M18,52 L20,38 Q22,26 30,27 Q35,20 40,27 Q46,28 46,38 L47,52" fill="#d97706" stroke="${stroke}" stroke-width="1.8"/>
           <path d="M24,28 Q28,18 33,24 Q37,16 41,25" fill="#2e7f63" stroke="#f3d58d" stroke-width="1.4"/>
           <path d="M18,32 Q12,24 14,15 Q17,12 20,16 L21,28" fill="#e8be66" stroke="${stroke}" stroke-width="1.6"/>
           <circle cx="15.5" cy="16" r="1.4" fill="#1c1315"/>`;
  } else if (id === 'qinghua_vase') {
    // Celadon Plum Vase (天青釉梅瓶)
    art = `<ellipse cx="32" cy="55" rx="14" ry="3.5" fill="#1e2a30"/>
           <path d="M26,11 L38,11 L36,16 C47,20 48,34 40,46 L39,54 L25,54 L24,46 C16,34 17,20 28,16 Z" fill="#3b7a8c" stroke="${stroke}" stroke-width="2"/>
           <path d="M22,29 Q32,23 42,29 M24,38 Q32,33 40,38" fill="none" stroke="#cfe9f5" stroke-width="1.6" opacity="0.8"/>
           <ellipse cx="32" cy="11" rx="6" ry="2" fill="#8ecae6" stroke="${stroke}" stroke-width="1.4"/>`;
  } else if (id === 'jade_bi') {
    // Heshi Dragon Jade Bi Disc (和氏蟠螭玉璧)
    art = `<circle cx="32" cy="32" r="21" fill="#2e7f63" stroke="${stroke}" stroke-width="2.2"/>
           <circle cx="32" cy="32" r="15.5" fill="none" stroke="#a7f3d0" stroke-width="1.2" stroke-dasharray="4 3"/>
           <circle cx="32" cy="32" r="7.5" fill="#1a1315" stroke="${stroke}" stroke-width="2"/>
           <path d="M22,18 Q32,12 42,18 M22,46 Q32,52 42,46" fill="none" stroke="#f3d58d" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (id === 'bronze_ding') {
    // Shang-Zhou Taotie Bronze Ding (饕餮青铜鼎)
    art = `<path d="M18,22 L18,14 M46,22 L46,14" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round"/>
           <rect x="14" y="21" width="36" height="22" rx="8" fill="#5e5236" stroke="${stroke}" stroke-width="2"/>
           <path d="M21,43 L18,55 M32,43 L32,55 M43,43 L46,55" stroke="#8c7548" stroke-width="3.6" stroke-linecap="round"/>
           <path d="M20,30 H44 M23,35 H41" stroke="#f3d58d" stroke-width="1.5" stroke-dasharray="3 2"/>`;
  } else if (id === 'gold_dragon_seal') {
    // Tang Zhenguan Golden Dragon Seal (贞观金龙印)
    art = `<rect x="14" y="34" width="36" height="17" rx="3" fill="#c98c2b" stroke="#fff3c4" stroke-width="1.8"/>
           <rect x="18" y="45" width="28" height="4" rx="1" fill="#b83228"/>
           <path d="M20,34 C19,20 26,13 32,13 C38,13 45,20 44,34" fill="none" stroke="#f3d58d" stroke-width="4" stroke-linecap="round"/>
           <circle cx="32" cy="21" r="4.5" fill="#e8be66" stroke="#7a4c0e" stroke-width="1.4"/>`;
  } else if (id === 'celestial_mirror') {
    // Tang Grape-Beast Bronze Mirror (海兽葡萄鎏金铜镜)
    art = `<circle cx="32" cy="32" r="22" fill="#4a3828" stroke="#ecc97b" stroke-width="2.4"/>
           <circle cx="32" cy="32" r="15" fill="#7c5d36" stroke="#f3d58d" stroke-width="1.4"/>
           <circle cx="32" cy="32" r="5" fill="#f3d58d" stroke="#5c3610" stroke-width="1.4"/>
           <circle cx="32" cy="14" r="2.2" fill="#d489c5"/><circle cx="50" cy="32" r="2.2" fill="#d489c5"/><circle cx="32" cy="50" r="2.2" fill="#d489c5"/><circle cx="14" cy="32" r="2.2" fill="#d489c5"/>`;
  } else if (id === 'imperial_sword') {
    // King Yue Zhanlu Imperial Sword (越王湛卢神锋)
    art = `<path d="M13,51 L48,16 L51,13 L45,16 L16,45 Z" fill="#e8e2d5" stroke="${stroke}" stroke-width="1.6"/>
           <path d="M16,48 L46,18" stroke="#c93b2e" stroke-width="1.6"/>
           <path d="M17,37 L27,47" stroke="#e8c370" stroke-width="4" stroke-linecap="round"/>
           <path d="M11,53 L21,43" stroke="#8c261c" stroke-width="4.2" stroke-linecap="round"/>
           <circle cx="11" cy="53" r="3" fill="#f3d58d"/>`;
  } else {
    // Zhenguan Imperial Silk Scroll (贞观盛世御笔卷轴)
    art = `<rect x="11" y="16" width="42" height="32" rx="3" fill="#efe2c4" stroke="${stroke}" stroke-width="1.8"/>
           <rect x="8" y="13" width="5" height="38" rx="2" fill="#6b281c" stroke="#ecc97b" stroke-width="1.2"/>
           <rect x="51" y="13" width="5" height="38" rx="2" fill="#6b281c" stroke="#ecc97b" stroke-width="1.2"/>
           <path d="M18,38 Q25,24 32,33 Q38,21 46,38 Z" fill="#2e7f63" opacity="0.82"/>
           <circle cx="42" cy="23" r="3.5" fill="#c93b2e"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="ant_${id}_${owned ? 'y' : 'n'}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${owned ? '#4a3524' : '#21191a'}"/>
        <stop offset="100%" stop-color="#140f11"/>
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="10" fill="url(#ant_${id}_${owned ? 'y' : 'n'})" stroke="${stroke}" stroke-width="1.6"/>
    <rect x="5" y="5" width="54" height="54" rx="7.5" fill="none" stroke="${owned ? 'rgba(246,220,150,0.26)' : 'rgba(214,174,98,0.1)'}" stroke-width="1"/>
    ${owned ? `<line x1="14" y1="3.4" x2="50" y2="3.4" stroke="rgba(255,244,210,0.52)" stroke-width="1.1"/><polygon points="52,11 53.3,14.2 56.5,15.5 53.3,16.8 52,20 50.7,16.8 47.5,15.5 50.7,14.2" fill="#fff6d6" opacity="0.88"/>` : ''}
    <g ${dim}>${art}</g>
  </svg>`;
}

export function getAntiqueCrateSvg(index: number, opened: boolean, isAuthentic?: boolean, size = 64): string {
  const glow = opened ? (isAuthentic ? '#ecc97b' : '#7a685c') : '#d4a754';
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <rect x="9" y="18" width="46" height="36" rx="5" fill="${opened ? '#221717' : '#3a221c'}" stroke="${glow}" stroke-width="2"/>
    <path d="M7,20 L57,20 L53,12 L11,12 Z" fill="${opened ? '#2d1c19' : '#4e2d24'}" stroke="${glow}" stroke-width="1.8"/>
    <line x1="15" y1="13.4" x2="49" y2="13.4" stroke="rgba(255,244,210,0.45)" stroke-width="1"/>
    <rect x="14" y="24" width="36" height="24" rx="2" fill="none" stroke="rgba(236,201,123,0.34)" stroke-width="1.2"/>
    ${
      opened
        ? isAuthentic
          ? `<circle cx="32" cy="36" r="10" fill="rgba(232,195,112,0.26)" stroke="#f6dc96" stroke-width="1.8"/><text x="32" y="41.5" text-anchor="middle" fill="#f6dc96" font-family="'KaiTi','STKaiti',serif" font-size="15" font-weight="900">真</text>`
          : `<text x="32" y="41.5" text-anchor="middle" fill="#9c8a7c" font-family="'KaiTi','STKaiti',serif" font-size="15" font-weight="900">赝</text>`
        : `<rect x="26" y="17" width="12" height="24" rx="2" fill="#b83228" stroke="#f3d58d" stroke-width="1.2"/><text x="32" y="33.5" text-anchor="middle" fill="#fdf3d7" font-family="'KaiTi','STKaiti',serif" font-size="12" font-weight="900">${['甲', '乙', '丙'][index] ?? '秘'}</text>`
    }
  </svg>`;
}

// Sprint 64: Illuminated Tang Imperial Biwu 8-Team Knockout Bracket Diagram SVG
export function getBiwuBracketSvg(
  squadName: string,
  season: number,
  currentRound: 1 | 2 | 3,
  bracketTeams: string[],
  championships: number
): string {
  const short = (s: string) => (s.length > 9 ? s.slice(0, 9) : s);
  const t = (i: number) => short(bracketTeams[i] ?? `豪强战队${i + 1}`);
  const me = short(squadName);
  const sf1Done = currentRound >= 2;
  const finalReady = currentRound >= 3;
  const gold = '#ecc97b';
  const dim = 'rgba(214,174,98,0.28)';

  const nodeBox = (x: number, y: number, w: number, label: string, active: boolean, isMe = false) => `
    <rect x="${x}" y="${y}" width="${w}" height="28" rx="6" fill="${isMe ? '#3b241d' : active ? '#291e1d' : '#181214'}" stroke="${isMe ? '#f3d58d' : active ? gold : dim}" stroke-width="${isMe ? 1.8 : 1.2}"/>
    <text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" fill="${isMe ? '#f6dc96' : active ? '#f0e2c6' : '#8a7a68'}" font-size="10.2" font-weight="${isMe ? '900' : '800'}">${label}</text>
  `;

  return `<svg width="100%" viewBox="0 0 840 226" xmlns="http://www.w3.org/2000/svg" style="display:block;">
    <defs>
      <radialGradient id="biwuPedestal" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#5a261c"/>
        <stop offset="100%" stop-color="#1c1315"/>
      </radialGradient>
    </defs>
    <rect x="4" y="4" width="832" height="218" rx="10" fill="#151012" stroke="rgba(214,174,98,0.38)" stroke-width="1.4"/>
    <line x1="180" y1="5.4" x2="660" y2="5.4" stroke="rgba(246,220,150,0.48)" stroke-width="1.1"/>
    <!-- Left Bracket Connectors (Player's Side) -->
    <path d="M138,34 H164 V60 H190 M138,86 H164 V60" fill="none" stroke="${sf1Done ? gold : dim}" stroke-width="${sf1Done ? 2.2 : 1.4}"/>
    <path d="M138,140 H164 V166 H190 M138,192 H164 V166" fill="none" stroke="${dim}" stroke-width="1.4"/>
    <path d="M312,60 H336 V113 H356 M312,166 H336 V113" fill="none" stroke="${finalReady ? gold : dim}" stroke-width="${finalReady ? 2.4 : 1.4}"/>
    <!-- Right Bracket Connectors -->
    <path d="M702,34 H676 V60 H650 M702,86 H676 V60" fill="none" stroke="${dim}" stroke-width="1.4"/>
    <path d="M702,140 H676 V166 H650 M702,192 H676 V166" fill="none" stroke="${dim}" stroke-width="1.4"/>
    <path d="M528,60 H504 V113 H484 M528,166 H504 V113" fill="none" stroke="${finalReady ? '#d65a4f' : dim}" stroke-width="${finalReady ? 2.2 : 1.4}"/>

    <!-- Left 4 Quarterfinalists -->
    ${nodeBox(18, 20, 120, `我方·${me}`, true, true)}
    ${nodeBox(18, 72, 120, t(0), currentRound === 1)}
    ${nodeBox(18, 126, 120, t(1), false)}
    ${nodeBox(18, 178, 120, t(2), currentRound <= 2)}

    <!-- Left 2 Semifinalists -->
    ${nodeBox(190, 46, 122, sf1Done ? `晋级·${me}` : '八强胜者', sf1Done, sf1Done)}
    ${nodeBox(190, 152, 122, t(2), currentRound === 2)}

    <!-- Right 4 Quarterfinalists -->
    ${nodeBox(702, 20, 120, t(3), false)}
    ${nodeBox(702, 72, 120, t(4), false)}
    ${nodeBox(702, 126, 120, t(5), true)}
    ${nodeBox(702, 178, 120, t(6), false)}

    <!-- Right 2 Semifinalists -->
    ${nodeBox(528, 46, 122, t(3), false)}
    ${nodeBox(528, 152, 122, t(5), true)}

    <!-- Center Imperial 武状元金匾 Pedestal -->
    <rect x="356" y="42" width="128" height="142" rx="10" fill="url(#biwuPedestal)" stroke="${finalReady ? '#f6dc96' : gold}" stroke-width="2"/>
    <rect x="362" y="48" width="116" height="130" rx="7" fill="none" stroke="rgba(246,220,150,0.34)" stroke-width="1"/>
    <rect x="394" y="56" width="52" height="20" rx="4" fill="#b83228" stroke="#f3d58d" stroke-width="1.2"/>
    <text x="420" y="70" text-anchor="middle" fill="#fdf3d7" font-size="10.5" font-weight="900">第${season}届</text>
    <text x="420" y="102" text-anchor="middle" fill="#f6dc96" font-family="'KaiTi','STKaiti',serif" font-size="18" font-weight="900" letter-spacing="2">武状元</text>
    <text x="420" y="122" text-anchor="middle" fill="#d9c6a6" font-size="10.5" font-weight="800">${currentRound === 1 ? '八强突围进行中' : currentRound === 2 ? '四强半决赛待战' : '紫禁总决赛一触即发'}</text>
    <line x1="376" y1="136" x2="464" y2="136" stroke="rgba(236,201,123,0.4)" stroke-width="1"/>
    <text x="420" y="155" text-anchor="middle" fill="#e8c370" font-size="11.5" font-weight="900">已夺 ${championships} 冠</text>
    <text x="420" y="172" text-anchor="middle" fill="#63cfa7" font-size="10" font-weight="800">双攻+${(Math.min(5, championships) * 0.8).toFixed(1)}% · 速+${Math.min(5, championships) * 12}</text>
  </svg>`;
}

// Sprint 65: Taoist Pill Alchemy Cauldron & 6 Classic Tang Elixirs SVGs
export function getPillCauldronSvg(totalBrewed: number, unlockedCount: number): string {
  const mastered = unlockedCount >= 6;
  return `<svg width="336" height="248" viewBox="0 0 336 248" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="pillAura" cx="50%" cy="56%" r="54%">
        <stop offset="0%" stop-color="${mastered ? '#46b28a' : '#d8a441'}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#140f11" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="bronzeBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8c6838"/>
        <stop offset="100%" stop-color="#36241a"/>
      </linearGradient>
    </defs>
    <rect width="336" height="248" rx="12" fill="url(#pillAura)" stroke="rgba(232,195,112,0.28)" stroke-width="1.4"/>
    <line x1="48" y1="1.6" x2="288" y2="1.6" stroke="rgba(246,220,150,0.48)" stroke-width="1.1"/>
    <!-- Orbiting Taoist Spirit Halo & 6 Elixir Nodes -->
    <g class="svg-slow-spin" style="transform-origin:168px 122px;">
      <circle cx="168" cy="122" r="78" fill="none" stroke="rgba(232,195,112,0.34)" stroke-width="1.4" stroke-dasharray="6 4"/>
    </g>
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => {
        const ang = ((-90 + i * 60) * Math.PI) / 180;
        const ox = 168 + Math.cos(ang) * 78;
        const oy = 122 + Math.sin(ang) * 78;
        const lit = i < unlockedCount;
        return `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="7" fill="${lit ? '#46b28a' : '#261d1c'}" stroke="${lit ? '#f6dc96' : '#6e5e50'}" stroke-width="1.5"/>`;
      })
      .join('')}
    <!-- Rising Celadon & Gold Spirit Smoke -->
    <g class="svg-orbit-pulse">
      <path d="M150,86 Q138,58 156,36 M168,80 Q182,52 164,26 M186,86 Q198,60 180,38" fill="none" stroke="${mastered ? '#63cfa7' : '#ecc97b'}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
    </g>
    <!-- Spirit Flame Under Tripod -->
    <path d="M134,214 Q148,184 160,202 Q168,176 178,200 Q192,184 202,214 Z" fill="#2e7f63" opacity="0.88"/>
    <path d="M148,214 Q162,192 168,206 Q176,190 188,214 Z" fill="#f3d58d"/>
    <!-- Three-Legged Taoist Bronze Cauldron -->
    <path d="M130,174 L120,214 M168,178 L168,216 M206,174 L216,214" stroke="#b8904a" stroke-width="5" stroke-linecap="round"/>
    <path d="M114,108 C108,154 128,180 168,180 C208,180 228,154 222,108 Z" fill="url(#bronzeBody)" stroke="#ecc97b" stroke-width="2.2"/>
    <ellipse cx="168" cy="108" rx="54" ry="13" fill="#2b1e1a" stroke="#f3d58d" stroke-width="2"/>
    <!-- Taiji Seal Engraved on Cauldron Belly -->
    <circle cx="168" cy="144" r="15" fill="#1e1516" stroke="#ecc97b" stroke-width="1.6"/>
    <path d="M168,129 A15,15 0 0,1 168,159 A7.5,7.5 0 0,1 168,144 A7.5,7.5 0 0,0 168,129 Z" fill="#e8c370"/>
    <!-- Cauldron Ears -->
    <path d="M115,112 Q98,96 112,88 Q122,94 122,104" fill="none" stroke="#ecc97b" stroke-width="3"/>
    <path d="M221,112 Q238,96 224,88 Q214,94 214,104" fill="none" stroke="#ecc97b" stroke-width="3"/>
    <!-- Status Plaque -->
    <rect x="64" y="220" width="208" height="22" rx="7" fill="rgba(22,16,18,0.94)" stroke="${mastered ? '#46b28a' : '#ecc97b'}" stroke-width="1.4"/>
    <text x="168" y="235" text-anchor="middle" fill="${mastered ? '#63cfa7' : '#f3d58d'}" font-size="11" font-weight="900">${mastered ? `三界药王丹尊 · 已炼 ${totalBrewed} 炉` : `太上八卦丹炉 (${unlockedCount}/6 丹方 · 炼 ${totalBrewed} 炉)`}</text>
  </svg>`;
}

export function getTangElixirSvg(id: ElixirId, unlocked: boolean, size = 56): string {
  const stroke = unlocked ? '#ecc97b' : '#574c45';
  const dim = unlocked ? '' : 'opacity="0.35"';
  let art = '';
  if (id === 'jinxingyu') {
    // Celadon jade gourd (金香玉)
    art = `<circle cx="32" cy="40" r="13" fill="#2e7f63" stroke="${stroke}" stroke-width="2"/><circle cx="32" cy="23" r="7.5" fill="#3a9677" stroke="${stroke}" stroke-width="1.8"/><rect x="28" y="11" width="8" height="5" rx="2" fill="#b83228" stroke="#f3d58d" stroke-width="1.2"/><line x1="23" y1="30" x2="41" y2="30" stroke="#b83228" stroke-width="2.4"/>`;
  } else if (id === 'jiuzhuan') {
    // Nine-Turn Golden Revival Pill (九转回魂丹)
    art = `<circle cx="32" cy="32" r="17" fill="none" stroke="#e8c370" stroke-width="1.8" stroke-dasharray="4 2.5"/><circle cx="32" cy="32" r="11" fill="#c98c2b" stroke="#fff3c4" stroke-width="1.8"/><circle cx="28" cy="28" r="3" fill="#fff7dc" opacity="0.8"/>`;
  } else if (id === 'wulongdan') {
    // Five-Dragon Jade Cleanse Pill (五龙丹)
    art = `<polygon points="32,12 49,24 43,46 21,46 15,24" fill="#4c255e" stroke="${stroke}" stroke-width="1.8"/><circle cx="32" cy="32" r="9" fill="#d489c5" stroke="#f6dc96" stroke-width="1.6"/><circle cx="32" cy="32" r="3.5" fill="#fff"/>`;
  } else if (id === 'dingxiang') {
    // Celadon-Azure Immortal Dew Flask (定神香仙露)
    art = `<path d="M27,13 L37,13 L35,20 C45,24 46,40 38,50 L26,50 C18,40 19,24 29,20 Z" fill="#2b6782" stroke="${stroke}" stroke-width="2"/><path d="M24,35 Q32,30 40,35" fill="none" stroke="#cfe9f5" stroke-width="2"/>`;
  } else if (id === 'huxindan') {
    // Crimson Phoenix Heart-Guard Pill (凤凰护心丹)
    art = `<path d="M32,12 C42,22 46,31 43,41 C40,49 24,49 21,41 C18,31 22,22 32,12 Z" fill="#b83228" stroke="${stroke}" stroke-width="2"/><circle cx="32" cy="35" r="7" fill="#f3d58d"/>`;
  } else {
    // Nine-Ring Immortal Golden Elixir (太上九转金丹)
    art = `<circle cx="32" cy="32" r="20" fill="none" stroke="#f6dc96" stroke-width="1.6"/><circle cx="32" cy="32" r="14" fill="none" stroke="#46b28a" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="32" cy="32" r="9" fill="#e8c370" stroke="#fff8e1" stroke-width="2"/><circle cx="32" cy="32" r="3.5" fill="#b83228"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <rect x="2" y="2" width="60" height="60" rx="10" fill="${unlocked ? '#281d1c' : '#181214'}" stroke="${stroke}" stroke-width="1.5"/>
    <rect x="5" y="5" width="54" height="54" rx="7.5" fill="none" stroke="${unlocked ? 'rgba(246,220,150,0.26)' : 'rgba(214,174,98,0.1)'}" stroke-width="1"/>
    ${unlocked ? `<line x1="14" y1="3.4" x2="50" y2="3.4" stroke="rgba(255,244,210,0.52)" stroke-width="1.1"/><polygon points="52,11 53.3,14.2 56.5,15.5 53.3,16.8 52,20 50.7,16.8 47.5,15.5 50.7,14.2" fill="#fff6d6" opacity="0.86"/>` : ''}
    <g ${dim}>${art}</g>
  </svg>`;
}

// Sprint 66: Imperial Tang Grandmaster Dragon Seal Monument SVG (凌烟阁功勋大印)
export function getGrandmasterSealSvg(
  claimedRank: number,
  rankName: string,
  sealGlyph: string,
  totalPoints: number,
  nextMinPoints: number | null
): string {
  const pct = nextMinPoints ? Math.min(100, Math.round((totalPoints / Math.max(1, nextMinPoints)) * 100)) : 100;
  const r = 68;
  const circ = 2 * Math.PI * r;
  const dash = ((pct / 100) * circ).toFixed(1);
  return `<svg width="320" height="236" viewBox="0 0 320 236" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="sealBg" cx="50%" cy="46%" r="54%">
        <stop offset="0%" stop-color="${claimedRank >= 6 ? '#8c3224' : '#633c1c'}" stop-opacity="0.46"/>
        <stop offset="100%" stop-color="#140f11" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="320" height="236" rx="12" fill="url(#sealBg)" stroke="rgba(232,195,112,0.28)" stroke-width="1.4"/>
    <line x1="48" y1="1.6" x2="272" y2="1.6" stroke="rgba(246,220,150,0.48)" stroke-width="1.1"/>
    <g class="svg-slow-spin" style="transform-origin:160px 104px;">
      <circle cx="160" cy="104" r="90" fill="none" stroke="rgba(232,195,112,0.26)" stroke-width="1.2" stroke-dasharray="5 4"/>
    </g>
    <!-- Progress Ring -->
    <circle cx="160" cy="104" r="${r}" fill="rgba(22,16,18,0.88)" stroke="rgba(214,174,98,0.22)" stroke-width="6"/>
    <circle cx="160" cy="104" r="${r}" fill="none" stroke="${claimedRank >= 8 ? '#63cfa7' : '#ecc97b'}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${dash} ${circ.toFixed(1)}" transform="rotate(-90 160 104)"/>
    <!-- 8 Imperial Rank Stars Around Rim -->
    ${[0, 1, 2, 3, 4, 5, 6, 7]
      .map((i) => {
        const ang = ((-90 + i * 45) * Math.PI) / 180;
        const sx = 160 + Math.cos(ang) * 82;
        const sy = 104 + Math.sin(ang) * 82;
        const lit = i < claimedRank;
        return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="5.5" fill="${lit ? '#e8c370' : '#241b1c'}" stroke="${lit ? '#fff7dc' : '#635448'}" stroke-width="1.3"/>`;
      })
      .join('')}
    <!-- Carved Tang Cinnabar Square Imperial Seal -->
    <rect x="122" y="66" width="76" height="76" rx="10" fill="${claimedRank > 0 ? '#9c261d' : '#291e1e'}" stroke="#ecc97b" stroke-width="2.4"/>
    <rect x="128" y="72" width="64" height="64" rx="6" fill="none" stroke="rgba(253,243,215,0.45)" stroke-width="1.2"/>
    <text x="160" y="117" text-anchor="middle" fill="${claimedRank > 0 ? '#fdf3d7' : '#9c8b78'}" font-family="KaiTi, STKaiti, serif" font-size="38" font-weight="900">${sealGlyph}</text>
    <!-- Bottom Rank Plaque -->
    <rect x="44" y="194" width="232" height="28" rx="7" fill="rgba(22,16,18,0.95)" stroke="#ecc97b" stroke-width="1.4"/>
    <text x="160" y="212" text-anchor="middle" fill="#f6dc96" font-family="'KaiTi','STKaiti','Microsoft YaHei',serif" font-size="13" font-weight="900">${rankName} · 功勋 ${totalPoints}</text>
  </svg>`;
}

// Sprint 67: Bespoke Tang Divine Pet Ornament Gear Piece SVGs (项圈/护腕/战铠)
export function getPetOrnamentSvg(slot: 'collar' | 'bracer' | 'armor', level: number, size = 46): string {
  const lit = level > 0;
  const maxed = level >= 10;
  const stroke = maxed ? '#f6dc96' : lit ? '#ecc97b' : '#574c45';
  let art = '';
  if (slot === 'collar') {
    // Gilded dragon-jade neck ring with crimson imperial bead (天罡赤金项圈)
    art = `<ellipse cx="24" cy="22" rx="14" ry="11" fill="none" stroke="${lit ? '#e8c370' : '#6e5e50'}" stroke-width="3.6"/>
           <circle cx="24" cy="33" r="5" fill="${lit ? '#b83228' : '#3a2b28'}" stroke="${stroke}" stroke-width="1.5"/>
           <circle cx="14" cy="27" r="2.2" fill="#46b28a"/><circle cx="34" cy="27" r="2.2" fill="#46b28a"/>`;
  } else if (slot === 'bracer') {
    // Dragon-scale golden bracer (龙鳞噬魂护腕)
    art = `<path d="M13,15 L35,15 L33,35 L15,35 Z" fill="${lit ? '#7a4c18' : '#2c221e'}" stroke="${stroke}" stroke-width="2"/>
           <path d="M15,21 H33 M15,27 H33" stroke="#f3d58d" stroke-width="1.4" opacity="0.8"/>
           <polygon points="24,11 29,18 24,24 19,18" fill="${lit ? '#d65a4f' : '#4a3a36'}" stroke="#f6dc96" stroke-width="1.2"/>`;
  } else {
    // Xuanwu gilded pet breastplate armor (玄武镇岳战铠)
    art = `<path d="M12,13 L24,9 L36,13 L34,31 L24,38 L14,31 Z" fill="${lit ? '#2e5d4a' : '#261e1d'}" stroke="${stroke}" stroke-width="2"/>
           <path d="M16,17 L24,14 L32,17 L30,28 L24,33 L18,28 Z" fill="rgba(232,195,112,0.22)" stroke="#e8c370" stroke-width="1.2"/>
           <circle cx="24" cy="23" r="3.6" fill="${lit ? '#f3d58d' : '#5e5046'}"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <rect x="2" y="2" width="44" height="44" rx="8" fill="${maxed ? '#38221c' : lit ? '#241a1a' : '#161113'}" stroke="${stroke}" stroke-width="1.6"/>
    ${art}
    ${lit ? `<rect x="25" y="2" width="21" height="13" rx="4" fill="#161012" stroke="${maxed ? '#63cfa7' : '#ecc97b'}" stroke-width="1"/><text x="35.5" y="11.5" text-anchor="middle" fill="${maxed ? '#63cfa7' : '#f6dc96'}" font-size="8.5" font-weight="900">+${level}</text>` : ''}
  </svg>`;
}

// Sprint 68: Interactive Big-Dipper Seven-Star Disha Constellation SVG (北斗七星地煞阵)
export function getDishaDipperSvg(
  stars: Array<{ star: number; dipperName: string; name: string; x: number; y: number }>,
  clearedStars: number[],
  selectedStar: number
): string {
  const clearedSet = new Set(clearedStars);
  let lines = '';
  for (let i = 0; i < stars.length - 1; i++) {
    const a = stars[i];
    const b = stars[i + 1];
    const lit = clearedSet.has(a.star) && clearedSet.has(b.star);
    lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${lit ? '#e8c370' : 'rgba(214,174,98,0.3)'}" stroke-width="${lit ? 2.8 : 1.6}" stroke-dasharray="${lit ? '' : '6 4'}"/>`;
  }
  const nodes = stars
    .map((s) => {
      const done = clearedSet.has(s.star);
      const sel = s.star === selectedStar;
      return `
        <g data-select-disha-star="${s.star}" style="cursor:pointer;">
          ${sel ? `<circle cx="${s.x}" cy="${s.y}" r="28" fill="none" stroke="#f6dc96" stroke-width="1.8" stroke-dasharray="5 3"/>` : ''}
          <circle cx="${s.x}" cy="${s.y}" r="21" fill="${done ? '#274d3d' : sel ? '#5c221b' : '#241a1a'}" stroke="${done ? '#63cfa7' : sel ? '#f6dc96' : '#c9a050'}" stroke-width="${sel ? 2.4 : 1.6}"/>
          <text x="${s.x}" y="${s.y - 2}" text-anchor="middle" fill="${done ? '#e9fbf4' : '#f6dc96'}" font-size="11.5" font-weight="900">${s.star}★</text>
          <text x="${s.x}" y="${s.y + 11}" text-anchor="middle" fill="${done ? '#79ccb0' : '#d8c5a3'}" font-size="9.5" font-weight="800">${s.dipperName}</text>
          <text x="${s.x}" y="${s.y + 34}" text-anchor="middle" fill="${done ? '#63cfa7' : sel ? '#f6dc96' : '#b3a288'}" font-size="10.5" font-weight="900">${s.name.split('·')[1]?.trim() ?? s.name}</text>
        </g>
      `;
    })
    .join('');
  return `<svg width="100%" viewBox="0 0 840 206" xmlns="http://www.w3.org/2000/svg" style="display:block;">
    <defs>
      <radialGradient id="dipperBg" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#33201e"/>
        <stop offset="100%" stop-color="#140f11"/>
      </radialGradient>
    </defs>
    <rect x="4" y="4" width="832" height="198" rx="10" fill="url(#dipperBg)" stroke="rgba(214,174,98,0.38)" stroke-width="1.4"/>
    ${lines}
    ${nodes}
  </svg>`;
}

// PLATINUM SPRINT 70: Bespoke Tang 5-School Weapon Soul Awakening SVG (五门神兵铸魂觉醒图腾)
export function getWeaponSoulBladeSvg(school: SchoolId, level: number, size = 76): string {
  const lv = Math.max(0, Math.min(10, level));
  const lit = lv > 0;
  const maxed = lv >= 10;
  const accent = maxed ? '#63cfa7' : lit ? '#f3cc6b' : '#7a6957';
  const coreGlow = maxed ? 'rgba(99,207,167,0.34)' : lit ? 'rgba(232,195,112,0.28)' : 'rgba(122,105,87,0.12)';

  // 10-segment spirit halo around the forged weapon
  let ringSegs = '';
  for (let i = 0; i < 10; i++) {
    const ang = (-90 + i * 36) * (Math.PI / 180);
    const x = (40 + Math.cos(ang) * 32).toFixed(1);
    const y = (40 + Math.sin(ang) * 32).toFixed(1);
    const segOn = i < lv;
    ringSegs += `<circle cx="${x}" cy="${y}" r="${segOn ? 3.1 : 2.1}" fill="${segOn ? accent : '#312624'}" stroke="${segOn ? '#fff2cc' : '#574a42'}" stroke-width="0.9"/>`;
  }

  let weaponArt = '';
  if (school === 'datang') {
    // Crimson Imperial Dragon Sword (赤霄龙吟剑)
    weaponArt = `<polygon points="40,12 45,22 43,53 37,53 35,22" fill="${lit ? '#e8c370' : '#6c5d51'}" stroke="#fff2cc" stroke-width="1.2"/>
      <line x1="40" y1="16" x2="40" y2="51" stroke="#b83228" stroke-width="1.8"/>
      <path d="M27,53 Q40,48 53,53 L49,57 Q40,54 31,57 Z" fill="#b83228" stroke="#f6dc96" stroke-width="1.1"/>
      <rect x="38" y="56" width="4" height="10" rx="1.5" fill="#7a4c18" stroke="#e8c370" stroke-width="1"/>`;
  } else if (school === 'longgong') {
    // Ocean Dragon Trident Spear (沧海蛟龙枪)
    weaponArt = `<line x1="40" y1="14" x2="40" y2="66" stroke="#c9a050" stroke-width="2.6"/>
      <polygon points="40,10 45,25 40,29 35,25" fill="${lit ? '#63cfa7' : '#665c55'}" stroke="#f6dc96" stroke-width="1.1"/>
      <path d="M31,20 Q30,30 40,32 Q50,30 49,20" fill="none" stroke="${accent}" stroke-width="2.2"/>
      <circle cx="40" cy="34" r="3.5" fill="#b83228" stroke="#f6dc96" stroke-width="1"/>`;
  } else if (school === 'fangcun') {
    // Imperial Bagua Daoist Talisman & Jade Whisk (太清八卦符)
    weaponArt = `<polygon points="40,15 55,24 55,44 40,53 25,44 25,24" fill="${lit ? '#2a201e' : '#1b1516'}" stroke="${accent}" stroke-width="2"/>
      <circle cx="40" cy="34" r="9.5" fill="none" stroke="#f6dc96" stroke-width="1.5"/>
      <path d="M40,24.5 A4.75,4.75 0 0,1 40,34 A4.75,4.75 0 0,0 40,43.5 A9.5,9.5 0 0,1 40,24.5 Z" fill="${accent}"/>
      <circle cx="40" cy="29.3" r="1.7" fill="#181214"/><circle cx="40" cy="38.7" r="1.7" fill="${accent}"/>
      <line x1="40" y1="53" x2="40" y2="65" stroke="#c9a050" stroke-width="2.2"/>`;
  } else if (school === 'huasheng') {
    // Golden Lotus Zen Khakkhara Staff (金莲罗汉禅杖)
    weaponArt = `<line x1="40" y1="28" x2="40" y2="66" stroke="#c9a050" stroke-width="2.8"/>
      <circle cx="40" cy="24" r="11" fill="none" stroke="${accent}" stroke-width="2.4"/>
      <circle cx="31" cy="26" r="2.6" fill="#f3d58d"/><circle cx="49" cy="26" r="2.6" fill="#f3d58d"/>
      <polygon points="40,15 44,23 40,29 36,23" fill="${lit ? '#63cfa7' : '#6c5d51'}" stroke="#f6dc96" stroke-width="1.1"/>`;
  } else {
    // Blazing Ox-King War Axe (焚天牛魔焰斧)
    weaponArt = `<line x1="40" y1="15" x2="40" y2="66" stroke="#8a5a2b" stroke-width="3"/>
      <path d="M40,20 C54,14 60,26 57,41 C52,46 46,43 40,39 C34,43 28,46 23,41 C20,26 26,14 40,20 Z" fill="${lit ? '#992a22' : '#4a3533'}" stroke="${accent}" stroke-width="1.8"/>
      <circle cx="40" cy="30" r="4.2" fill="#f3cc6b" stroke="#221717" stroke-width="1.2"/>`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="wsBg_${school}_${lv}" cx="50%" cy="50%" r="54%">
        <stop offset="0%" stop-color="${coreGlow}"/>
        <stop offset="100%" stop-color="#151012"/>
      </radialGradient>
    </defs>
    <circle cx="40" cy="40" r="37" fill="url(#wsBg_${school}_${lv})" stroke="${maxed ? '#63cfa7' : lit ? 'rgba(232,195,112,0.58)' : 'rgba(214,174,98,0.25)'}" stroke-width="1.5"/>
    ${lit ? `<circle class="svg-slow-spin" cx="40" cy="40" r="25.5" fill="none" stroke="${maxed ? 'rgba(99,207,167,0.42)' : 'rgba(232,195,112,0.34)'}" stroke-width="1" stroke-dasharray="4 4"/>` : ''}
    ${ringSegs}
    ${weaponArt}
    ${maxed ? `<polygon points="62,15 64,20 69,22 64,24 62,29 60,24 55,22 60,20" fill="#fff6d6" opacity="0.92"/>` : ''}
  </svg>`;
}

// Sprint 71: Bespoke Tang School Chief Disciple Imperial Plaque SVG (五门首席大弟子金匾印)
export function getChiefThroneBadgeSvg(school: SchoolId, claimed: boolean, size = 44): string {
  const glyph = school === 'datang' ? '唐' : school === 'longgong' ? '龙' : school === 'fangcun' ? '方' : school === 'huasheng' ? '禅' : '魔';
  const stroke = claimed ? '#f6dc96' : 'rgba(214,174,98,0.42)';
  const fillBg = claimed ? '#7a251d' : '#1f181a';
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <polygon points="24,3 42,12 42,36 24,45 6,36 6,12" fill="${fillBg}" stroke="${stroke}" stroke-width="2"/>
    <polygon points="24,8 37,15 37,33 24,40 11,33 11,15" fill="none" stroke="${claimed ? '#e8c370' : 'rgba(182,166,140,0.28)'}" stroke-width="1.2"/>
    <text x="24" y="30" text-anchor="middle" fill="${claimed ? '#f6dc96' : '#9c8c74'}" font-size="18" font-weight="900" font-family="KaiTi,STKaiti,serif">${glyph}</text>
  </svg>`;
}

// Sprint 72: Interactive Tang Silk Road Guild Caravan Trade Route Map SVG (丝路四城商道图)
export function getSilkRoadMapSvg(
  cities: Array<{ id: string; name: string; regionTag: string; specialtyName: string; hotName: string; x: number; y: number }>,
  currentCity: string
): string {
  let paths = '';
  for (let i = 0; i < cities.length - 1; i++) {
    const a = cities[i];
    const b = cities[i + 1];
    paths += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(232,195,112,0.52)" stroke-width="2.4" stroke-dasharray="7 5"/>`;
  }
  // Curved sea/mountain shortcut between Chang'an & Changshou
  paths += `<path d="M${cities[0].x},${cities[0].y} Q330,40 ${cities[2].x},${cities[2].y}" fill="none" stroke="rgba(214,174,98,0.28)" stroke-width="1.6" stroke-dasharray="5 5"/>`;

  const nodes = cities
    .map((c) => {
      const here = c.id === currentCity;
      return `
        <g data-caravan-travel="${c.id}" style="cursor:${here ? 'default' : 'pointer'};">
          ${here ? `<circle class="svg-orbit-pulse" cx="${c.x}" cy="${c.y}" r="32" fill="none" stroke="#f6dc96" stroke-width="2" stroke-dasharray="6 3"/>` : ''}
          <ellipse cx="${c.x}" cy="${c.y + 24}" rx="18" ry="4.5" fill="rgba(0,0,0,0.45)"/>
          <circle cx="${c.x}" cy="${c.y}" r="23" fill="${here ? '#7a251d' : '#241a1a'}" stroke="${here ? '#f6dc96' : '#c9a050'}" stroke-width="${here ? 2.6 : 1.6}"/>
          <circle cx="${c.x}" cy="${c.y}" r="18.5" fill="none" stroke="${here ? 'rgba(246,220,150,0.45)' : 'rgba(214,174,98,0.22)'}" stroke-width="0.9"/>
          <text x="${c.x}" y="${c.y - 2}" text-anchor="middle" fill="${here ? '#f6dc96' : '#e8c370'}" font-size="11.5" font-weight="900">${here ? '商队' : c.name.slice(0, 2)}</text>
          <text x="${c.x}" y="${c.y + 11}" text-anchor="middle" fill="${here ? '#63cfa7' : '#b3a288'}" font-size="8.5" font-weight="800">${here ? '当前驻地' : '点击启程'}</text>
          <text x="${c.x}" y="${c.y + 37}" text-anchor="middle" fill="${here ? '#f6dc96' : '#dfd0b6'}" font-size="11" font-weight="900">${c.name}</text>
          <text x="${c.x}" y="${c.y + 50}" text-anchor="middle" fill="#63cfa7" font-size="9" font-weight="800">低:${c.specialtyName} · 高:${c.hotName}</text>
        </g>
      `;
    })
    .join('');

  return `<svg width="100%" viewBox="0 0 856 190" xmlns="http://www.w3.org/2000/svg" style="display:block;">
    <defs>
      <radialGradient id="silkMapBg" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#30201d"/>
        <stop offset="100%" stop-color="#140f11"/>
      </radialGradient>
    </defs>
    <rect x="4" y="4" width="848" height="182" rx="10" fill="url(#silkMapBg)" stroke="rgba(214,174,98,0.46)" stroke-width="1.5"/>
    <rect x="9" y="9" width="838" height="172" rx="7" fill="none" stroke="rgba(232,195,112,0.18)" stroke-width="1"/>
    <path d="M14,68 Q95,38 182,58 T366,46 T558,60 T748,44 T842,62 L842,10 L14,10 Z" fill="rgba(232,195,112,0.04)"/>
    <g transform="translate(814, 34)" opacity="0.72">
      <circle cx="0" cy="0" r="14" fill="rgba(20,14,16,0.72)" stroke="#e8c370" stroke-width="1"/>
      <polygon points="0,-10 3,0 0,10 -3,0" fill="#f6dc96"/>
      <polygon points="-10,0 0,-3 10,0 0,3" fill="#c9a050"/>
      <text x="0" y="-16" text-anchor="middle" fill="#e8c370" font-size="8" font-weight="900" font-family="KaiTi,STKaiti,serif">北</text>
    </g>
    <text x="22" y="25" fill="#e8c370" font-size="10.5" font-weight="900" font-family="KaiTi,STKaiti,serif">盛唐丝路帮派商道 · 点击任意商埠即刻驼队启程刷新行情</text>
    ${paths}
    ${nodes}
  </svg>`;
}

// Sprint 73: Carved Tang Five-Element Primordial Beast Bloodline Seal SVG (五行圣兽血脉印)
export function getPetBloodlineSealSvg(elementChar: string, level: number, size = 42): string {
  const lv = Math.max(0, Math.min(10, level));
  const lit = lv > 0;
  const maxed = lv >= 10;
  const stroke = maxed ? '#63cfa7' : lit ? '#f3cc6b' : 'rgba(214,174,98,0.36)';
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <circle cx="24" cy="24" r="21" fill="${maxed ? '#214537' : lit ? '#59201a' : '#1b1517'}" stroke="${stroke}" stroke-width="2"/>
    <circle class="${lit ? 'svg-slow-spin' : ''}" cx="24" cy="24" r="16" fill="none" stroke="${maxed ? '#63cfa7' : '#e8c370'}" stroke-width="1.1" stroke-dasharray="4 2" opacity="${lit ? 0.85 : 0.3}"/>
    <text x="24" y="30" text-anchor="middle" fill="${maxed ? '#e9fbf4' : lit ? '#f6dc96' : '#8f7f6b'}" font-size="18" font-weight="900" font-family="KaiTi,STKaiti,serif">${elementChar}</text>
  </svg>`;
}

// Sprint 74: Bespoke Tang Daming Palace 12-Tier Imperial Jade Pagoda SVG (大明宫十二重玉阶殿图)
export function getDamingPalaceTowerSvg(clearedFloors: number, nextFloor: number): string {
  const tiers: string[] = [];
  for (let f = 12; f >= 1; f--) {
    const idxFromTop = 12 - f;
    const y = 30 + idxFromTop * 24;
    const halfW = 30 + idxFromTop * 5.6;
    const cx = 118;
    const done = f <= clearedFloors;
    const active = f === nextFloor && clearedFloors < 12;
    const fill = done ? '#214839' : active ? '#7a251d' : '#21191a';
    const stroke = done ? '#63cfa7' : active ? '#f6dc96' : 'rgba(214,174,98,0.34)';
    tiers.push(`
      <g>
        <path d="M${(cx - halfW - 7).toFixed(1)},${y + 5} Q${cx},${y - 3} ${(cx + halfW + 7).toFixed(1)},${y + 5} L${(cx + halfW).toFixed(1)},${y + 19} L${(cx - halfW).toFixed(1)},${y + 19} Z" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 1.8 : 1.1}"/>
        <text x="${cx}" y="${y + 14.5}" text-anchor="middle" fill="${done ? '#e9fbf4' : active ? '#f6dc96' : '#9c8c74'}" font-size="9.5" font-weight="900">${f}重${done ? ' ✓' : active ? ' ▶' : ''}</text>
      </g>
    `);
  }
  return `<svg width="236" height="328" viewBox="0 0 236 328" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="dmBg" cx="50%" cy="22%" r="72%">
        <stop offset="0%" stop-color="#3c221d"/>
        <stop offset="100%" stop-color="#140f11"/>
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="232" height="324" rx="10" fill="url(#dmBg)" stroke="rgba(232,195,112,0.52)" stroke-width="1.4"/>
    <rect x="7" y="7" width="222" height="314" rx="7" fill="none" stroke="rgba(232,195,112,0.18)" stroke-width="0.9"/>
    <circle cx="118" cy="18" r="15" fill="${clearedFloors >= 12 ? 'rgba(99,207,167,0.22)' : 'rgba(246,220,150,0.2)'}"/>
    <ellipse cx="118" cy="316" rx="92" ry="7" fill="rgba(0,0,0,0.52)"/>
    <polygon points="118,8 124,22 112,22" fill="${clearedFloors >= 12 ? '#63cfa7' : '#f3cc6b'}" stroke="#fff2cc" stroke-width="0.8"/>
    ${tiers.join('')}
  </svg>`;
}

// DIAMOND MILESTONE Sprint 75: Carved Tang Go-Stone SVG for Cixin Dugu (慈心渡鬼白莲子/黑煞子)
export function getCixinGoStoneSvg(isWhiteLotus: boolean, isHint: boolean, size = 56): string {
  const hintRing = isHint
    ? `<circle cx="30" cy="30" r="27" fill="none" stroke="#f6dc96" stroke-width="2" stroke-dasharray="5 3"/>`
    : '';
  if (isWhiteLotus) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
      ${hintRing}
      <defs>
        <radialGradient id="cxWhite" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#fbf7ec"/>
          <stop offset="72%" stop-color="#dfd3b8"/>
          <stop offset="100%" stop-color="#a89472"/>
        </radialGradient>
      </defs>
      <circle cx="30" cy="30" r="22" fill="url(#cxWhite)" stroke="#63cfa7" stroke-width="1.8"/>
      <path d="M30,17 C33,23 33,27 30,32 C27,27 27,23 30,17 Z M20,27 C25,27 28,29 30,34 C25,33 21,31 20,27 Z M40,27 C39,31 35,33 30,34 C32,29 35,27 40,27 Z" fill="#2e8b6e" opacity="0.88"/>
      <circle cx="30" cy="35" r="2.2" fill="#d8a441"/>
    </svg>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    ${hintRing}
    <defs>
      <radialGradient id="cxBlack" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#483635"/>
        <stop offset="68%" stop-color="#1e1517"/>
        <stop offset="100%" stop-color="#0d090b"/>
      </radialGradient>
    </defs>
    <circle cx="30" cy="30" r="22" fill="url(#cxBlack)" stroke="${isHint ? '#f6dc96' : '#b83228'}" stroke-width="1.8"/>
    <text x="30" y="36" text-anchor="middle" fill="${isHint ? '#f6dc96' : '#d65a4f'}" font-size="16" font-weight="900" font-family="KaiTi,STKaiti,serif">煞</text>
  </svg>`;
}

// Sprint 76: Bespoke Tang 5-Hero Tactical Formation Sandbox SVG (盛唐奇门五开阵眼沙盘图)
export function getFormationTacticalSvg(
  formationId: FormationId,
  formationName: string,
  level: number,
  heroes: Array<{ name: string; schoolName: string }>
): string {
  const layouts: Record<FormationId, Array<{ x: number; y: number; tag: string }>> = {
    tianfu: [
      { x: 184, y: 120, tag: '阵眼·伤+15%' },
      { x: 100, y: 66, tag: '左翼·伤+15%' },
      { x: 268, y: 66, tag: '右翼·伤+15%' },
      { x: 100, y: 174, tag: '后左·伤+15%' },
      { x: 268, y: 174, tag: '后右·伤+15%' },
    ],
    fengyang: [
      { x: 184, y: 64, tag: '锋矢·伤+10%' },
      { x: 96, y: 112, tag: '左风·伤+10%' },
      { x: 272, y: 112, tag: '右风·伤+10%' },
      { x: 126, y: 176, tag: '速翼·速+6%' },
      { x: 242, y: 176, tag: '速翼·速+6%' },
    ],
    niaoxiang: [
      { x: 184, y: 58, tag: '鹤首·速+16%' },
      { x: 108, y: 104, tag: '左羽·速+16%' },
      { x: 260, y: 104, tag: '右羽·速+16%' },
      { x: 64, y: 168, tag: '掠影·速+16%' },
      { x: 304, y: 168, tag: '掠影·速+16%' },
    ],
    huyi: [
      { x: 184, y: 74, tag: '虎首·伤+12%' },
      { x: 84, y: 92, tag: '左爪·防+8%' },
      { x: 284, y: 92, tag: '右爪·防+8%' },
      { x: 118, y: 168, tag: '虎腰·伤+12%' },
      { x: 250, y: 168, tag: '虎尾·防+8%' },
    ],
    leijue: [
      { x: 184, y: 122, tag: '八卦心·抗封' },
      { x: 184, y: 54, tag: '乾位·双防+10%' },
      { x: 88, y: 122, tag: '震位·抗封+12%' },
      { x: 280, y: 122, tag: '兑位·抗封+12%' },
      { x: 184, y: 188, tag: '坤位·双防+10%' },
    ],
  };
  const pts = layouts[formationId] ?? layouts.tianfu;
  let lines = '';
  for (let i = 1; i < pts.length; i++) {
    lines += `<line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[i].x}" y2="${pts[i].y}" stroke="rgba(232,195,112,0.5)" stroke-width="1.8" stroke-dasharray="5 4"/>`;
  }
  lines += `<polygon points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}" fill="rgba(232,195,112,0.06)" stroke="rgba(214,174,98,0.28)" stroke-width="1.2"/>`;

  const nodes = pts
    .map((p, idx) => {
      const h = heroes[idx] ?? { name: `${idx + 1}号位`, schoolName: '五门' };
      const isLeader = idx === 0;
      return `
        <g>
          <circle cx="${p.x}" cy="${p.y}" r="${isLeader ? 23 : 19}" fill="${isLeader ? '#7a251d' : '#241a1a'}" stroke="${isLeader ? '#f6dc96' : '#c9a050'}" stroke-width="${isLeader ? 2.4 : 1.5}"/>
          <text x="${p.x}" y="${p.y - 1}" text-anchor="middle" fill="#f6dc96" font-size="${isLeader ? 11 : 10}" font-weight="900">${h.name.slice(0, 3)}</text>
          <text x="${p.x}" y="${p.y + 10}" text-anchor="middle" fill="#63cfa7" font-size="8" font-weight="800">${idx + 1}号位</text>
          <text x="${p.x}" y="${p.y + 31}" text-anchor="middle" fill="#dfd0b6" font-size="8.5" font-weight="800">${p.tag}</text>
        </g>
      `;
    })
    .join('');

  return `<svg width="368" height="236" viewBox="0 0 368 236" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="formMapBg" cx="50%" cy="50%" r="62%">
        <stop offset="0%" stop-color="#33201d"/>
        <stop offset="100%" stop-color="#140f11"/>
      </radialGradient>
    </defs>
    <rect x="3" y="3" width="362" height="230" rx="10" fill="url(#formMapBg)" stroke="rgba(232,195,112,0.52)" stroke-width="1.4"/>
    <rect x="8" y="8" width="352" height="220" rx="7" fill="none" stroke="rgba(232,195,112,0.18)" stroke-width="0.9"/>
    <circle class="svg-slow-spin" cx="184" cy="120" r="92" fill="none" stroke="rgba(232,195,112,0.22)" stroke-width="1.2" stroke-dasharray="6 5"/>
    <circle cx="184" cy="120" r="76" fill="none" stroke="rgba(214,174,98,0.14)" stroke-width="1"/>
    <text x="15" y="22" fill="#f6dc96" font-size="11.5" font-weight="900" font-family="KaiTi,STKaiti,serif">${formationName} · Lv.${level}/5</text>
    <text x="353" y="22" text-anchor="end" fill="#63cfa7" font-size="10" font-weight="800">实战阵法加成 +${((level - 1) * 2.5).toFixed(1)}%</text>
    ${lines}
    ${nodes}
  </svg>`;
}

// Sprint 77: Bespoke Daoist Nine Qianyuan Meridian Orbit SVG (奇经九丹周天星轨图)
export function getQianyuanOrbitSvg(
  orbsRefined: number,
  defs: Array<{ tier: number; glyph: string }>
): string {
  const cx = 182;
  const cy = 152;
  const r = 104;
  const spokes: string[] = [];
  const orbs: string[] = [];
  defs.forEach((d, idx) => {
    const ang = -Math.PI / 2 + (idx * Math.PI * 2) / 9;
    const ox = cx + Math.cos(ang) * r;
    const oy = cy + Math.sin(ang) * r;
    const lit = orbsRefined >= d.tier;
    const isNext = orbsRefined + 1 === d.tier;
    spokes.push(`<line x1="${cx}" y1="${cy}" x2="${ox.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="${lit ? '#e8c370' : isNext ? '#b83228' : 'rgba(214,174,98,0.18)'}" stroke-width="${lit ? 2.1 : 1.2}"/>`);
    orbs.push(`
      <g>
        ${isNext ? `<circle class="svg-orbit-pulse" cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="24" fill="none" stroke="#f6dc96" stroke-width="1.8" stroke-dasharray="4 3"/>` : ''}
        <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="${lit ? 20 : 17}" fill="${lit ? '#214839' : isNext ? '#7a251d' : '#1d1618'}" stroke="${lit ? '#63cfa7' : isNext ? '#f6dc96' : 'rgba(214,174,98,0.34)'}" stroke-width="${lit || isNext ? 2 : 1.2}"/>
        <text x="${ox.toFixed(1)}" y="${(oy + 5).toFixed(1)}" text-anchor="middle" fill="${lit ? '#e9fbf4' : isNext ? '#f6dc96' : '#8c7b6b'}" font-size="13.5" font-weight="900" font-family="KaiTi,STKaiti,serif">${d.glyph}</text>
      </g>
    `);
  });
  return `<svg width="364" height="304" viewBox="0 0 364 304" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <radialGradient id="qyBg" cx="50%" cy="50%" r="58%">
        <stop offset="0%" stop-color="#3c221d"/>
        <stop offset="100%" stop-color="#140f11"/>
      </radialGradient>
    </defs>
    <rect x="3" y="3" width="358" height="298" rx="10" fill="url(#qyBg)" stroke="rgba(232,195,112,0.52)" stroke-width="1.4"/>
    <rect x="8" y="8" width="348" height="288" rx="7" fill="none" stroke="rgba(232,195,112,0.16)" stroke-width="0.9"/>
    <circle class="svg-slow-spin" cx="${cx}" cy="${cy}" r="${r + 22}" fill="none" stroke="rgba(232,195,112,0.24)" stroke-width="1.2" stroke-dasharray="6 4"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${orbsRefined > 0 ? 'rgba(232,195,112,0.58)' : 'rgba(214,174,98,0.22)'}" stroke-width="1.6"/>
    ${spokes.join('')}
    <circle cx="${cx}" cy="${cy}" r="42" fill="none" stroke="rgba(246,220,150,0.28)" stroke-width="1" stroke-dasharray="3 3"/>
    <circle cx="${cx}" cy="${cy}" r="36" fill="${orbsRefined >= 9 ? '#214839' : '#59201a'}" stroke="${orbsRefined >= 9 ? '#63cfa7' : '#f6dc96'}" stroke-width="2.2"/>
    <text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="#f6dc96" font-size="14" font-weight="900" font-family="KaiTi,STKaiti,serif">乾元丹</text>
    <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="${orbsRefined >= 9 ? '#63cfa7' : '#dfd0b6'}" font-size="10.5" font-weight="900">${orbsRefined} / 9 丹</text>
    ${orbs.join('')}
  </svg>`;
}

// Sprint 78: Bespoke Tang Noble Clan Carved Imperial Plaque SVG (盛唐名门世家鎏金御匾)
export function getClanPlaqueSvg(houseName: string, motto: string, sealChar: string, totalLevels: number): string {
  const maxed = totalLevels >= 30;
  return `<svg width="316" height="106" viewBox="0 0 316 106" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
    <defs>
      <linearGradient id="plaqueBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5d1f19"/>
        <stop offset="100%" stop-color="#2a1111"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="308" height="98" rx="9" fill="url(#plaqueBg)" stroke="${maxed ? '#63cfa7' : '#e8c370'}" stroke-width="2.2"/>
    <rect x="11" y="11" width="294" height="84" rx="5" fill="none" stroke="rgba(246,220,150,0.48)" stroke-width="1.1"/>
    <circle cx="15" cy="15" r="2.2" fill="#f6dc96"/><circle cx="301" cy="15" r="2.2" fill="#f6dc96"/>
    <circle cx="15" cy="91" r="2.2" fill="#f6dc96"/><circle cx="301" cy="91" r="2.2" fill="#f6dc96"/>
    <line x1="94" y1="18" x2="262" y2="18" stroke="rgba(246,220,150,0.34)" stroke-width="1"/>
    <line x1="94" y1="88" x2="262" y2="88" stroke="rgba(246,220,150,0.34)" stroke-width="1"/>
    <rect x="22" y="25" width="36" height="56" rx="4" fill="#8b261d" stroke="#f6dc96" stroke-width="1.2"/>
    <text x="40" y="61" text-anchor="middle" fill="#f6dc96" font-size="22" font-weight="900" font-family="KaiTi,STKaiti,serif">${sealChar}</text>
    <text x="178" y="49" text-anchor="middle" fill="#f6dc96" font-size="26" font-weight="900" letter-spacing="4" font-family="KaiTi,STKaiti,serif">${houseName}</text>
    <text x="178" y="74" text-anchor="middle" fill="${maxed ? '#63cfa7' : '#dfd0b6'}" font-size="11.5" font-weight="800" letter-spacing="2">${motto}</text>
  </svg>`;
}

// Sprint 79: Bespoke Tang Penglai Spirit-Vein Crystal Ore SVG (蓬莱玄矿晶石)
export function getOreVeinCrystalSvg(tier: OreVeinTier, mined: boolean, size = 46): string {
  if (!mined) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
      <polygon points="24,6 40,17 37,39 11,39 8,17" fill="#291f1d" stroke="#c9a050" stroke-width="1.6"/>
      <path d="M16,22 L25,16 L32,26 L22,33" fill="none" stroke="#e8c370" stroke-width="1.6" opacity="0.72"/>
      <circle cx="24" cy="24" r="3" fill="#f6dc96"/>
    </svg>`;
  }
  const palette: Record<OreVeinTier, { fill: string; stroke: string; core: string }> = {
    pangu: { fill: '#7a251d', stroke: '#f6dc96', core: '#f6dc96' },
    jade_core: { fill: '#214d3d', stroke: '#63cfa7', core: '#e9fbf4' },
    stardust: { fill: '#573619', stroke: '#e8c370', core: '#f6dc96' },
    mithril: { fill: '#35343c', stroke: '#c9b89c', core: '#f4ead6' },
    iron: { fill: '#2b2321', stroke: '#9c8c74', core: '#d8c5a3' },
  };
  const p = palette[tier];
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <ellipse cx="24" cy="42.5" rx="14" ry="3" fill="rgba(0,0,0,0.48)"/>
    <polygon points="24,5 35,20 30,41 18,41 13,20" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.8"/>
    <polygon points="10,25 18,18 20,41 11,38" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.2" opacity="0.82"/>
    <polygon points="38,25 30,18 28,41 37,38" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.2" opacity="0.82"/>
    <polygon points="24,11 28,22 24,33 20,22" fill="${p.core}" opacity="0.88"/>
    ${tier === 'pangu' || tier === 'jade_core' ? `<polygon points="36,8 37.5,11.5 41,13 37.5,14.5 36,18 34.5,14.5 31,13 34.5,11.5" fill="#fff6d6" opacity="0.9"/>` : ''}
  </svg>`;
}

// IMPERIAL MILESTONE Sprint 80: Bespoke Tang Silk-Bound Thread-Stitched Tome SVG (盛唐线装古籍天书)
export function getSacredTomeSvg(sealChar: string, chapters: number, size = 48): string {
  const lit = chapters > 0;
  const maxed = chapters >= 5;
  const cover = maxed ? '#214839' : lit ? '#6e231c' : '#261d1c';
  const border = maxed ? '#63cfa7' : lit ? '#e8c370' : 'rgba(214,174,98,0.34)';
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
    <rect x="11" y="6" width="31" height="39" rx="3.5" fill="#e6d4b2" opacity="0.34"/>
    <rect x="8" y="4" width="32" height="40" rx="4" fill="${cover}" stroke="${border}" stroke-width="1.8"/>
    <line x1="14" y1="4" x2="14" y2="44" stroke="${border}" stroke-width="1.2"/>
    <line x1="8" y1="13" x2="14" y2="13" stroke="#f6dc96" stroke-width="1"/>
    <line x1="8" y1="24" x2="14" y2="24" stroke="#f6dc96" stroke-width="1"/>
    <line x1="8" y1="35" x2="14" y2="35" stroke="#f6dc96" stroke-width="1"/>
    <rect x="20" y="9" width="15" height="30" rx="2" fill="#f4ead5" stroke="#c9a050" stroke-width="1"/>
    <text x="27.5" y="29" text-anchor="middle" fill="${maxed ? '#1b4737' : '#7a1f18'}" font-size="15" font-weight="900" font-family="KaiTi,STKaiti,serif">${sealChar}</text>
    ${maxed ? `<circle cx="36" cy="10" r="3" fill="#63cfa7" stroke="#f6dc96" stroke-width="1"/>` : ''}
  </svg>`;
}

// Visual Polish Phase 3: Bespoke Tang Micro-SVG HUD Icons (Currency Chips & Tactical Controls)
export function getCurrencyMicroSvg(kind: 'silver' | 'c66' | 'stone' | 'map' | 'doudou', size = 14): string {
  switch (kind) {
    case 'silver':
      return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
        <path d="M2 11 C3 7 6 7 9 7 C12 7 15 7 16 11 C15 14 12 15 9 15 C6 15 3 14 2 11 Z" fill="#e8be5a" stroke="#fff2c2" stroke-width="1.2"/>
        <ellipse cx="9" cy="7.5" rx="3.4" ry="2.2" fill="#f7e2a0" stroke="#9b6614" stroke-width="1"/>
      </svg>`;
    case 'c66':
      return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
        <path d="M9 2 C12 6 14 9 14 12 C14 14.8 11.8 16.5 9 16.5 C6.2 16.5 4 14.8 4 12 C4 9 6 6 9 2 Z" fill="#46b28a" stroke="#a6edd0" stroke-width="1.2"/>
        <circle cx="7.4" cy="11.2" r="1.4" fill="#e9fbf4" opacity="0.85"/>
      </svg>`;
    case 'stone':
      return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
        <polygon points="9,1.8 15,6.5 13,15.5 5,15.5 3,6.5" fill="#6cb4d8" stroke="#d8f0fc" stroke-width="1.2"/>
        <polygon points="9,4 12,8 9,13 6,8" fill="#e0f4ff" opacity="0.75"/>
      </svg>`;
    case 'map':
      return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
        <rect x="2.5" y="3.5" width="13" height="11" rx="2" fill="#d8be8e" stroke="#9e6d24" stroke-width="1.2"/>
        <path d="M5 11 Q8 7 12.5 8.5" fill="none" stroke="#8b261d" stroke-width="1.4" stroke-dasharray="2 1.2"/>
        <path d="M11 6.5 L13.5 9 M13.5 6.5 L11 9" stroke="#b83228" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`;
    case 'doudou':
      return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
        <circle cx="9" cy="9.5" r="6.2" fill="#d489c5" stroke="#f7e2a0" stroke-width="1.3"/>
        <circle cx="7.2" cy="7.5" r="1.8" fill="#fff5fd" opacity="0.75"/>
        <circle cx="9" cy="3.2" r="1.3" fill="#f6dc96"/>
      </svg>`;
  }
}

export function getHudControlSvg(
  kind:
    | 'strike'
    | 'back'
    | 'flag'
    | 'repeat'
    | 'shield'
    | 'chain'
    | 'ai'
    | 'report'
    | 'emote'
    | 'target'
    | 'auto'
    | 'speed'
    | 'bgm'
    | 'sfx_on'
    | 'sfx_off',
  size = 13
): string {
  const s = `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">`;
  switch (kind) {
    case 'strike':
      return `${s}<path d="M3 13 L12.5 3.5 M9 3 H13 V7 M5 8 L8 11" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'back':
      return `${s}<path d="M9.5 3.5 L4.5 8 L9.5 12.5 M5 8 H13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'flag':
      return `${s}<path d="M4 2.5 V14 M4 3 L12.5 5.2 L4 8.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'repeat':
      return `${s}<path d="M3 7 A5 5 0 0 1 12.2 4.8 M13 9 A5 5 0 0 1 3.8 11.2 M12.5 2.5 V5.2 H9.8 M3.5 13.5 V10.8 H6.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'shield':
      return `${s}<path d="M8 2 L13 4.2 V8.2 C13 11.2 8 13.8 8 13.8 C8 13.8 3 11.2 3 8.2 V4.2 Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
    case 'chain':
      return `${s}<path d="M4.5 5.5 H11.5 L9.5 3.5 M11.5 10.5 H4.5 L6.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'ai':
      return `${s}<polygon points="8,1.8 9.8,6.2 14.2,8 9.8,9.8 8,14.2 6.2,9.8 1.8,8 6.2,6.2" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.22"/></svg>`;
    case 'report':
      return `${s}<path d="M3 13 V8 M8 13 V4 M13 13 V6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
    case 'emote':
      return `${s}<circle cx="8" cy="8" r="5.8" stroke="currentColor" stroke-width="1.5"/><circle cx="6.2" cy="6.8" r="0.9" fill="currentColor"/><circle cx="9.8" cy="6.8" r="0.9" fill="currentColor"/><path d="M5.6 9.8 Q8 11.8 10.4 9.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    case 'target':
      return `${s}<circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/><path d="M8 1.5 V3.5 M8 12.5 V14.5 M1.5 8 H3.5 M12.5 8 H14.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    case 'auto':
      return `${s}<circle cx="8" cy="8" r="4.8" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/><polygon points="6.8,5.5 11,8 6.8,10.5" fill="currentColor"/></svg>`;
    case 'speed':
      return `${s}<polygon points="3.5,4 8.5,8 3.5,12" fill="currentColor"/><polygon points="8.5,4 13.5,8 8.5,12" fill="currentColor"/></svg>`;
    case 'bgm':
      return `${s}<path d="M6.5 11.5 V4.2 L13 2.8 V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4.8" cy="11.8" r="2" fill="currentColor"/><circle cx="11.3" cy="10.4" r="2" fill="currentColor"/></svg>`;
    case 'sfx_on':
      return `${s}<path d="M2.8 6.2 H5.4 L9 3.2 V12.8 L5.4 9.8 H2.8 Z" fill="currentColor"/><path d="M11.2 5.4 A3.5 3.5 0 0 1 11.2 10.6 M13.1 3.8 A5.8 5.8 0 0 1 13.1 12.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    case 'sfx_off':
      return `${s}<path d="M2.8 6.2 H5.4 L9 3.2 V12.8 L5.4 9.8 H2.8 Z" fill="currentColor" fill-opacity="0.55"/><path d="M11 5.5 L14.2 10.5 M14.2 5.5 L11 10.5" stroke="#d9685d" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  }
}
