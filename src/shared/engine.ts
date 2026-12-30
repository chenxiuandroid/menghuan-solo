import {
  AntiqueCrateOffer,
  AntiqueDef,
  AntiqueId,
  BanditRaidState,
  BaseStats,
  BattleEncounterId,
  BiwuRoundDef,
  BiwuTournamentState,
  CaravanState,
  CardCodexDef,
  CardCodexId,
  ChildPathId,
  CixinBoardState,
  ClanHouseId,
  ClanVirtueDef,
  ClanVirtueId,
  CombatStats,
  CookingDishDef,
  CookingDishId,
  CostumeId,
  DamingFloorDef,
  DishaStarDef,
  ElixirDef,
  ElixirId,
  Equip160TraitId,
  EquipSetId,
  EquipSlot,
  EquipmentItem,
  EscortTask,
  FabaoId,
  FormationId,
  GameState,
  GemType,
  GhostMarketItem,
  GuildMazeState,
  GuildSkillId,
  GuildWarNodeId,
  HeroCharacter,
  HonorRankDef,
  LanternFestivalState,
  LanternPrizeKind,
  LanternTileState,
  LingShiAttr,
  LingShiItem,
  LingShiSlot,
  LingShiStatKey,
  MazeTileKind,
  MazeTileState,
  MemoryGameState,
  MemoryTileState,
  MountId,
  NobleClanState,
  OreVeinNode,
  OreVeinTier,
  PenglaiMiningState,
  PetAptitudes,
  PetBloodlineDef,
  PetBloodlineId,
  PetDyeId,
  PetInnerCoreId,
  PetInstance,
  PetTraitDef,
  PetTraitId,
  QianyuanOrbDef,
  RunestoneComboId,
  SacredTomeDef,
  SacredTomeId,
  SchoolChiefDef,
  SchoolId,
  SeaDivingState,
  SeaShellKind,
  SeaShellTile,
  SixArtId,
  SpiritRingSetId,
  SpiritRingTier,
  SquadDyeThemeDef,
  SquadDyeThemeId,
  Tier4FabaoId,
  TradeCityId,
  TradeGoodId,
  TransformCardId,
  WeaponGlowTier,
  WeaponSoulDef,
  WorldMapId,
  ZhonglingSetId,
  ZhuaguiTask,
  ZodiacSpiritDef,
} from './types.js';
import {
  ACHIEVEMENT_MILESTONES,
  BIWU_BRACKET_RIVALS,
  BIWU_ROUNDS,
  CARD_CODEX_LIST,
  CHILD_PATHS,
  CLAN_HOUSES,
  CLAN_VIRTUES,
  COOKING_DISHES,
  CRAFT_COSTS,
  DAILY_ACTIVITY_CHESTS,
  DAMING_PALACE_FLOORS,
  DISHA_STAR_TIERS,
  EQUIP_160_TRAITS,
  EQUIP_SETS,
  EQUIP_SLOTS,
  FISHING_SPECIES,
  FORMATIONS,
  FishingSpeciesDef,
  GEMS,
  GUILD_SKILLS,
  HUASHENG_TIERS,
  getSmeltSlotMeta,
  JIANHUI_RANKS,
  LIMITED_COSTUMES,
  LINGSHI_SLOTS,
  LINGSHI_STAT_META,
  MEMORY_PAIR_DEFS,
  MERIDIANS,
  MONOPOLY_TILES,
  MYTHIC_MOUNTS,
  PET_BLOODLINE_DEFS,
  PET_GEAR_SETS,
  PET_INNER_CORES,
  PET_SKILLS,
  PET_SPECIES,
  PET_TRAITS,
  QIANYUAN_ORBS,
  RUNESTONE_COMBOS,
  SACRED_TOME_DEFS,
  SCHOOLS,
  SCHOOL_CHIEF_DEFS,
  SCHOOL_MERIDIAN_IDS,
  SCHOOL_SKILL_IDS,
  SHENGSIJIE_FLOORS,
  SIX_ARTS,
  SPECIAL_EFFECTS,
  SPIRIT_RING_SETS,
  SQUAD_DYE_THEMES,
  TANG_ANTIQUES,
  TANG_ELIXIRS,
  TANG_HONOR_RANKS,
  STUNTS,
  SUPER_MYTHIC_EXCHANGES,
  SWORN_PRESETS,
  TIER4_FABAOS,
  TRADE_CITIES,
  TRADE_GOODS,
  TRANSFORM_CARDS,
  WEAPON_SOUL_DEFS,
  ZHONGLING_SETS,
  ZODIAC_SPIRITS,
} from './gameData.js';

export function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ============================================================
// Stat Calculators (Heroes & Pets)
// ============================================================

export function getHeroEquippedItems(hero: HeroCharacter, allEquip: EquipmentItem[]): EquipmentItem[] {
  const result: EquipmentItem[] = [];
  for (const eqUid of Object.values(hero.equipment)) {
    if (!eqUid) continue;
    const found = allEquip.find((e) => e.uid === eqUid);
    if (found && found.identified) result.push(found);
  }
  return result;
}

export function getHeroWeaponGlow(hero: HeroCharacter, allEquip: EquipmentItem[]): WeaponGlowTier {
  const weaponUid = hero.equipment.weapon;
  if (!weaponUid) return 'none';
  const w = allEquip.find((e) => e.uid === weaponUid && e.identified);
  if (!w) return 'none';
  if (w.specialEffect === 'wujibie') return 'mythic_wjb';
  if (w.level >= 160) return 'dragon160';
  if (w.level >= 150) return 'gold150';
  if (w.level >= 130) return 'cyan130';
  return 'none';
}

export function rollGhostMarketOffers(): GhostMarketItem[] {
  const hotBooks = ['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'h_falian', 'shuiman', 'benlei', 'longhun_xiao'];
  const bookId = pick(hotBooks);
  const bookDef = PET_SKILLS[bookId];
  const eqSlot = pick<EquipSlot>(['weapon', 'necklace', 'belt', 'boots']);
  const lsSlot = pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']);
  const petSpId = pick(['diting', 'baize', 'jiuweihu', 'sunwukong', 'chiguo', 'qilin']);
  const petSp = PET_SPECIES[petSpId];

  return [
    {
      id: uid('gm'),
      kind: 'book',
      title: `五折高兽决 · ${bookDef.name}`,
      subtitle: bookDef.desc,
      price: Math.round(bookDef.bookPrice * 0.55),
      originalPrice: bookDef.bookPrice,
      tag: '5.5折捡漏',
      payload: bookId,
    },
    {
      id: uid('gm'),
      kind: 'equip150',
      title: `150级强化书铁 · ${EQUIP_SLOTS[eqSlot].namesByLevel[150]}`,
      subtitle: '直接产出 150级强化未鉴定军火，冲无级别神兵！',
      price: 420000,
      originalPrice: 680000,
      tag: '鬼市军火',
      payload: eqSlot,
    },
    {
      id: uid('gm'),
      kind: 'lingshi140',
      title: `140级珍稀灵饰 · ${LINGSHI_SLOTS[lsSlot].namesByLevel[140]}`,
      subtitle: '免晶石直购 140级未鉴定灵饰，博三同极品！',
      price: 390000,
      originalPrice: 620000,
      tag: '三同胚子',
      payload: lsSlot,
    },
    {
      id: uid('gm'),
      kind: 'highmap',
      title: '特赦令牌 · 高级藏宝图礼盒',
      subtitle: '内含 高级藏宝图 ×1 + 五宝 ×2，立即放七彩光柱！',
      price: 340000,
      originalPrice: 550000,
      tag: '稀世高图',
      payload: '1',
    },
    {
      id: uid('gm'),
      kind: 'pet',
      title: `鬼市变异神胚 · ${petSp.name}`,
      subtitle: `保底 5 技能变异高资【${petSp.name}】，自带专属特殊神技！`,
      price: Math.round(petSp.buyPrice * 0.72),
      originalPrice: Math.round(petSp.buyPrice * 1.2),
      tag: '变异直拍',
      spriteKey: petSp.spriteKey,
      payload: petSp.id,
    },
    {
      id: uid('gm'),
      kind: 'supplies',
      title: '五开囤货大礼包',
      subtitle: '超级金柳露 ×15 + 强化石 ×45 + 鉴定符 ×25！',
      price: 460000,
      originalPrice: 780000,
      tag: '超值补给',
      payload: 'bundle',
    },
  ];
}

export function computeHeroStats(
  hero: HeroCharacter,
  allEquip: EquipmentItem[],
  allLingShi: LingShiItem[] = [],
  fabaoLevels: Partial<Record<FabaoId, number>> = {},
  guildSkills: Partial<Record<GuildSkillId, number>> = {},
  activeCostume: CostumeId = 'none',
  swornLevel = 0,
  tempBuffTier: 0 | 150 | 186 = 0,
  huashengLevel = 0,
  shengsijieCleared = 0,
  dyeThemesCount = 0,
  childArts?: Partial<Record<SixArtId, number>>,
  tier4Fabaos?: Partial<Record<Tier4FabaoId, number>>,
  cookedDishes?: CookingDishId[],
  zodiacClearedCount = 0,
  ownedAntiques?: AntiqueId[],
  biwuChampionships = 0,
  unlockedElixirs?: ElixirId[],
  honorClaimedRank = 0,
  dishaStarsClearedCount = 0,
  cardCodexStars = 0,
  claimedChiefs?: SchoolId[],
  caravanLevel = 0,
  damingCleared = 0,
  cixinMeritLevel = 0,
  formationMasteryExtra = 0,
  qianyuanOrbs = 0,
  clanVirtues?: Partial<Record<ClanVirtueId, number>>,
  penglaiMiningLevel = 0,
  sacredTomes?: Partial<Record<SacredTomeId, number>>
): {
  combat: CombatStats;
  stunts: string[];
  hasFennu: boolean;
  hasShenyou: boolean;
  totalStats: BaseStats;
  activeSets: Array<{ id: Exclude<EquipSetId, 'none'>; name: string; count: number; tier: 1 | 3 | 5; color: string }>;
} {
  const school = SCHOOLS[hero.school];
  const g = school.growthFactor;
  const items = getHeroEquippedItems(hero, allEquip);

  const totalStats: BaseStats = { ...hero.baseStats };
  // Apply 🌌 Potential Fruit Star Chart (潜能果星盘) & 五行天象共鸣 (+8% all stats when all 5 stars >= 5!)
  const pStars = hero.potentialStars ?? {};
  const starKeys: Array<keyof BaseStats> = ['vit', 'mag', 'str', 'end', 'agi'];
  let resonanceActive = true;
  for (const sk of starKeys) {
    const cnt = pStars[sk] ?? 0;
    totalStats[sk] += Math.round(cnt * 1.5);
    if (cnt < 5) resonanceActive = false;
  }
  const starResBonus = resonanceActive ? 0.08 : 0;
  let eqAtk = 0;
  let eqHit = 0;
  let eqDef = 0;
  let eqHp = 0;
  let eqSpd = 0;
  let eqSpirit = 0;
  let lsMatk = 0;
  let lsMdef = 0;
  let lsCrit = 0;
  let lsMcrit = 0;
  let lsSealHit = 0;
  let lsSealRes = 0;
  let dmgPctBonus = 0;
  const stunts: string[] = [];
  let hasFennu = false;
  let hasShenyou = false;

  // Apply equipped Spirit Accessories (灵饰)
  if (hero.lingshi && allLingShi.length > 0) {
    for (const lsUid of Object.values(hero.lingshi)) {
      if (!lsUid) continue;
      const ls = allLingShi.find((x) => x.uid === lsUid && x.identified);
      if (!ls) continue;
      const allAttrs: LingShiAttr[] = [...(ls.mainAttr ? [ls.mainAttr] : []), ...ls.subAttrs];
      for (const a of allAttrs) {
        const meta = LINGSHI_STAT_META[a.key];
        const totalVal = a.value + (ls.starLevel ?? 0) * (meta?.perStar ?? 0);
        switch (a.key) {
          case 'atk': eqAtk += totalVal; break;
          case 'matk': lsMatk += totalVal; break;
          case 'crit': lsCrit += totalVal / 100; break;
          case 'mcrit': lsMcrit += totalVal / 100; break;
          case 'spd': eqSpd += totalVal; break;
          case 'sealHit': lsSealHit += totalVal / 100; break;
          case 'hp': eqHp += totalVal; break;
          case 'def': eqDef += totalVal; break;
          case 'mdef': lsMdef += totalVal; break;
          case 'sealRes': lsSealRes += totalVal / 100; break;
        }
      }
    }
  }

  const setCounts: Partial<Record<Exclude<EquipSetId, 'none'>, number>> = {};
  for (const item of items) {
    if (item.enchantSet && item.enchantSet !== 'none') {
      setCounts[item.enchantSet] = (setCounts[item.enchantSet] ?? 0) + 1;
    }
    const mult = item.specialEffect === 'wujibie' ? 1.12 : item.specialEffect === 'jianyi' ? 1.05 : 1.0;
    const gemMult = item.specialEffect === 'jingzhi' ? 1.12 : 1.0;

    if (item.atk) eqAtk += Math.round(item.atk * mult);
    if (item.hit) eqHit += Math.round(item.hit * mult);
    if (item.def) eqDef += Math.round(item.def * mult);
    if (item.hp) eqHp += Math.round(item.hp * mult);
    if (item.spd) eqSpd += Math.round(item.spd * mult);
    if (item.spirit) eqSpirit += Math.round(item.spirit * mult);
    if (item.smeltBonus && item.smeltBonus > 0) {
      if (item.slot === 'weapon') eqAtk += item.smeltBonus;
      else if (item.slot === 'necklace') eqSpirit += item.smeltBonus;
      else if (item.slot === 'belt') eqHp += item.smeltBonus;
      else if (item.slot === 'boots') eqSpd += item.smeltBonus;
      else eqDef += item.smeltBonus;
    }

    if (item.bonusStats) {
      totalStats.vit += item.bonusStats.vit ?? 0;
      totalStats.mag += item.bonusStats.mag ?? 0;
      totalStats.str += item.bonusStats.str ?? 0;
      totalStats.end += item.bonusStats.end ?? 0;
      totalStats.agi += item.bonusStats.agi ?? 0;
    }

    if (item.gemType && item.gemLevel > 0) {
      const lv = item.gemLevel;
      switch (item.gemType) {
        case 'sun':
          eqAtk += Math.round(lv * 8 * gemMult);
          eqSpirit += Math.round(lv * 2 * gemMult);
          break;
        case 'agate':
          eqHit += Math.round(lv * 25 * gemMult);
          break;
        case 'sarira':
          eqSpirit += Math.round(lv * 6 * gemMult);
          break;
        case 'black':
          eqSpd += Math.round(lv * 8 * gemMult);
          break;
        case 'radiance':
          eqHp += Math.round(lv * 40 * gemMult);
          break;
        case 'moon':
          eqDef += Math.round(lv * 12 * gemMult);
          break;
      }
    }

    if (item.specialEffect === 'fennu') hasFennu = true;
    if (item.specialEffect === 'shenyou') hasShenyou = true;
    if (item.specialEffect === 'yongbumosun') dmgPctBonus += 0.03;
    if (item.stunt && !stunts.includes(item.stunt)) stunts.push(item.stunt);
    if (item.trait160) {
      if (item.trait160 === 'pierce') {
        eqAtk += 55;
        lsCrit += 0.018;
      } else if (item.trait160 === 'phys_crit') {
        eqAtk += 25;
        lsCrit += 0.024;
      } else if (item.trait160 === 'mag_crit') {
        lsMatk += 28;
        lsMcrit += 0.024;
      } else if (item.trait160 === 'seal_hit') {
        eqSpd += 18;
        lsSealHit += 0.025;
      } else if (item.trait160 === 'heal_power') {
        eqHp += 280;
        eqDef += 35;
        lsMdef += 35;
      }
    }
  }

  const lv = hero.level;
  const cultBonus = 1 + hero.cultivation * 0.02;
  const card = TRANSFORM_CARDS[hero.transformCard ?? 'none'] ?? TRANSFORM_CARDS.none;
  const meds = hero.meridians ?? [];
  const hasMed = (id: string) => meds.includes(id);

  const medAtkPct = hasMed('dt_wushuang') ? 0.1 : 0;
  const medMatkPct = (hasMed('lg_kanglong') ? 0.14 : 0) + (hasMed('mw_fentian') ? 0.14 : 0);
  const medMcrit = (hasMed('lg_kanglong') ? 0.05 : 0) + (hasMed('mw_fentian') ? 0.06 : 0);
  const medSealHit = hasMed('fc_cuimian') ? 0.14 : 0;

  // Apply equipped Classic Fabao bonuses!
  let fbAtk = 0;
  let fbMatk = 0;
  let fbDef = 0;
  let fbMdef = 0;
  let fbSpd = 0;
  for (const fb of hero.fabao ?? []) {
    const flv = Math.max(1, fabaoLevels[fb] ?? 1);
    if (fb === 'fengdai') fbSpd += 26 + flv * 8;
    else if (fb === 'shixuefan') fbAtk += 24 + flv * 8;
    else if (fb === 'fulingyu') fbMatk += 35 + flv * 12;
    else if (fb === 'jinjiaxianyi') fbDef += 30 + flv * 10;
    else if (fb === 'jiangmodoupeng') fbMdef += 30 + flv * 10;
  }

  // Apply 🔮 Enchantment Gear Set Tiered Bonuses (1 / 3 / 5 pieces!)
  const activeSets: Array<{ id: Exclude<EquipSetId, 'none'>; name: string; count: number; tier: 1 | 3 | 5; color: string }> = [];
  let setAtk = 0;
  let setMatk = 0;
  let setHp = 0;
  let setDef = 0;
  let setSpd = 0;
  let setCrit = 0;
  let setMcrit = 0;
  let setSealHit = 0;
  for (const [sid, cnt] of Object.entries(setCounts) as Array<[Exclude<EquipSetId, 'none'>, number]>) {
    const def = EQUIP_SETS[sid];
    if (!def || cnt <= 0) continue;
    const tier: 1 | 3 | 5 = cnt >= 5 ? 5 : cnt >= 3 ? 3 : 1;
    const b = def.bonuses[tier];
    setAtk += b.atk ?? 0;
    setMatk += b.matk ?? 0;
    setHp += b.hp ?? 0;
    setDef += b.def ?? 0;
    setSpd += b.spd ?? 0;
    setCrit += b.crit ?? 0;
    setMcrit += b.mcrit ?? 0;
    setSealHit += b.sealHit ?? 0;
    activeSets.push({ id: sid, name: def.name, count: cnt, tier, color: def.color });
  }

  // Apply 🏯 Guild Auxiliary Skills (强身术/强壮/神速/冥想 — shared by all 5 heroes!)
  const gsQiangshen = clamp(guildSkills.qiangshen ?? 0, 0, 20);
  const gsQiangzhuang = clamp(guildSkills.qiangzhuang ?? 0, 0, 20);
  const gsShensu = clamp(guildSkills.shensu ?? 0, 0, 20);
  const gsMingxiang = clamp(guildSkills.mingxiang ?? 0, 0, 20);

  // Apply 🏺 School Divine Artifact (Lv.1-5) + 3 Lingxi Jade Sockets (1.5x resonance when all 3 match!)
  let artAtk = 0;
  let artMatk = 0;
  let artHp = 0;
  let artDef = 0;
  let artMdef = 0;
  let artSpd = 0;
  let artCrit = 0;
  let artMcrit = 0;
  let artSeal = 0;
  if (hero.artifact && hero.artifact.level > 0) {
    const aLv = clamp(hero.artifact.level, 1, 5);
    if (hero.school === 'datang') {
      artAtk += aLv * 60;
      artCrit += aLv * 0.02;
    } else if (hero.school === 'longgong') {
      artMatk += aLv * 60;
      artMcrit += aLv * 0.02;
    } else if (hero.school === 'fangcun') {
      artSpd += aLv * 18;
      artSeal += aLv * 0.03;
    } else if (hero.school === 'huasheng') {
      artHp += aLv * 320;
      artDef += aLv * 28;
      artMdef += aLv * 28;
    } else {
      artMatk += aLv * 55;
      artMcrit += aLv * 0.03;
    }
    const jades = hero.artifact.jades ?? ['red', 'red', 'red'];
    const same3 = jades[0] === jades[1] && jades[1] === jades[2];
    const jMult = same3 ? 1.5 : 1.0;
    for (const j of jades) {
      if (j === 'red') {
        artAtk += Math.round(45 * jMult);
        artCrit += 0.02 * jMult;
      } else if (j === 'blue') {
        artMatk += Math.round(45 * jMult);
        artMcrit += 0.02 * jMult;
      } else if (j === 'gold') {
        artSpd += Math.round(16 * jMult);
        artSeal += 0.02 * jMult;
      } else {
        artHp += Math.round(220 * jMult);
        artDef += Math.round(22 * jMult);
        artMdef += Math.round(22 * jMult);
      }
    }
  }

  // Apply 👘 Limited Costume Bonuses (青花瓷/浪淘沙/冰寒绡/炽焰龙甲/紫气鸿蒙!)
  const cosHpPct = activeCostume === 'chiyanlong' ? 0.06 : activeCostume === 'ziqihongmeng' ? 0.05 : 0;
  const cosAtkPct = activeCostume === 'langtaosha' ? 0.06 : activeCostume === 'ziqihongmeng' ? 0.05 : 0;
  const cosMatkPct = activeCostume === 'qinghuaci' ? 0.06 : activeCostume === 'ziqihongmeng' ? 0.05 : 0;
  const cosSpdFlat = activeCostume === 'binghanxiao' ? 28 : 0;
  const cosSpdPct = activeCostume === 'ziqihongmeng' ? 0.05 : 0;
  const cosCrit = activeCostume === 'chiyanlong' ? 0.04 : 0;
  const cosSealRes = activeCostume === 'binghanxiao' ? 0.05 : 0;

  // Apply 🏮 Peach-Blossom Sworn Brotherhood Bonuses (Lv.2 / 4 / 6 / 8 / 10!)
  const swHpPct = (swornLevel >= 2 ? 0.04 : 0) + (swornLevel >= 8 ? 0.06 : 0) + (swornLevel >= 10 ? 0.08 : 0);
  const swDmgPct = (swornLevel >= 2 ? 0.03 : 0) + (swornLevel >= 6 ? 0.05 : 0) + (swornLevel >= 10 ? 0.08 : 0);
  const swSpdFlat = swornLevel >= 4 ? 25 : 0;
  const swSpdPct = swornLevel >= 10 ? 0.08 : 0;
  const swCrit = swornLevel >= 4 ? 0.03 : 0;
  const swSealRes = swornLevel >= 6 ? 0.06 : 0;

  // Apply 💎 5-Color Runestone Combinations (百步穿杨/隔山打牛/日落西山/慈悲为怀/望穿秋水 Lv.1-4!)
  let rnAtk = 0;
  let rnMatk = 0;
  let rnHp = 0;
  let rnDef = 0;
  let rnMdef = 0;
  let rnSpd = 0;
  let rnCrit = 0;
  let rnMcrit = 0;
  let rnSealHit = 0;
  let rnSealRes = 0;
  if (hero.runestones && hero.runestones.comboId !== 'none' && hero.runestones.level > 0) {
    const rLv = clamp(hero.runestones.level, 1, 4);
    const cid = hero.runestones.comboId;
    if (cid === 'baibuchuanyang') {
      rnAtk += rLv * 28;
      rnCrit += rLv * 0.015;
    } else if (cid === 'geshandaniu') {
      rnMatk += rLv * 30;
      rnMcrit += rLv * 0.015;
    } else if (cid === 'riluoxishan') {
      rnSpd += rLv * 12;
      rnSealHit += rLv * 0.02;
      rnDef += rLv * 15;
      rnMdef += rLv * 15;
    } else if (cid === 'cibeiweihuai') {
      rnHp += rLv * 160;
      rnDef += rLv * 22;
      rnMdef += rLv * 22;
      rnSealRes += rLv * 0.02;
    } else if (cid === 'wangchuanqiushui') {
      rnHp += rLv * 95;
      rnAtk += rLv * 18;
      rnMatk += rLv * 22;
      rnSpd += rLv * 8;
    }
  }

  // Apply 🔮 6-Piece 天工器灵套装 (风起雷涌/急火攻心/惊雷碎梦/妙手回春/独当一面!)
  let srAtk = 0;
  let srMatk = 0;
  let srHp = 0;
  let srDef = 0;
  let srMdef = 0;
  let srSpd = 0;
  let srCrit = 0;
  let srMcrit = 0;
  let srSealHit = 0;
  let srSealRes = 0;
  if (hero.spiritRing && hero.spiritRing.setId !== 'none' && hero.spiritRing.pieces > 0) {
    const pcs = clamp(hero.spiritRing.pieces, 0, 6);
    const pieceFactor = pcs >= 6 ? 1.0 : pcs >= 4 ? 0.72 : pcs >= 2 ? 0.42 : 0.18;
    const tierMult = hero.spiritRing.tier >= 3 ? 2.0 : hero.spiritRing.tier === 2 ? 1.45 : 1.0;
    const m = pieceFactor * tierMult;
    const sid = hero.spiritRing.setId;
    if (sid === 'fengqileiyong') {
      srAtk += Math.round(70 * m);
      srCrit += 0.03 * m;
      srSpd += Math.round(12 * m);
    } else if (sid === 'jihuogongxin') {
      srMatk += Math.round(72 * m);
      srMcrit += 0.035 * m;
    } else if (sid === 'jingleisuimeng') {
      srSpd += Math.round(24 * m);
      srSealHit += 0.045 * m;
      srDef += Math.round(30 * m);
      srMdef += Math.round(30 * m);
    } else if (sid === 'miaoshouhuichun') {
      srHp += Math.round(490 * m);
      srDef += Math.round(55 * m);
      srMdef += Math.round(55 * m);
      srSealRes += 0.03 * m;
    } else if (sid === 'dudangyimian') {
      srHp += Math.round(325 * m);
      srAtk += Math.round(38 * m);
      srMatk += Math.round(38 * m);
      srDef += Math.round(38 * m);
      srMdef += Math.round(38 * m);
    }
  }

  // Apply 💎 超级灵饰钟灵石套装 (163 / 心源 / 健步如飞 / 血气方刚 1..8级!)
  let zlAtk = 0;
  let zlMatk = 0;
  let zlHp = 0;
  let zlDef = 0;
  let zlMdef = 0;
  let zlSpd = 0;
  let zlCrit = 0;
  let zlMcrit = 0;
  let zlSealHit = 0;
  let zlSealRes = 0;
  if (hero.zhongling && hero.zhongling.setId !== 'none' && hero.zhongling.level > 0) {
    const zLv = clamp(hero.zhongling.level, 1, 8);
    const zid = hero.zhongling.setId;
    if (zid === 'zl_163') {
      zlAtk += zLv * 18;
      zlCrit += zLv * 0.008;
    } else if (zid === 'zl_xinyuan') {
      zlMatk += zLv * 20;
      zlMcrit += zLv * 0.01;
    } else if (zid === 'zl_jianbu') {
      zlSpd += zLv * 9;
      zlSealHit += zLv * 0.012;
      zlDef += zLv * 12;
      zlMdef += zLv * 12;
    } else if (zid === 'zl_xueqi') {
      zlHp += zLv * 145;
      zlDef += zLv * 18;
      zlMdef += zLv * 18;
      zlSealRes += zLv * 0.012;
    }
  }

  // Apply 📜 Chang'an Palace Temporary Attribute Talismans (150/186级全套临时符!)
  const tbAtk = tempBuffTier === 186 ? 160 : tempBuffTier === 150 ? 95 : 0;
  const tbMatk = tempBuffTier === 186 ? 145 : tempBuffTier === 150 ? 85 : 0;
  const tbHp = tempBuffTier === 186 ? 680 : tempBuffTier === 150 ? 400 : 0;
  const tbDef = tempBuffTier === 186 ? 120 : tempBuffTier === 150 ? 70 : 0;
  const tbSpd = tempBuffTier === 186 ? 45 : tempBuffTier === 150 ? 28 : 0;
  const tbSeal = tempBuffTier === 186 ? 0.08 : tempBuffTier === 150 ? 0.05 : 0;

  // Apply 🪷 化圣一至九层境界加成 (每层全队全属性 +2.2%、双暴 +0.8%，化圣九层高达 +19.8% 全属性!)
  const hsLv = clamp(huashengLevel, 0, 9);
  const hsStatPct = hsLv * 0.022;
  const hsCrit = hsLv * 0.008;

  // Apply 🗼 生死劫九重宝塔永久渡劫印记 (每通1关永久双攻+0.6%、双防+0.8%，九关圆满 +5.4%双攻 / +7.2%双防!)
  const ssjLv = clamp(shengsijieCleared, 0, 9);
  const ssjAtkPct = ssjLv * 0.006;
  const ssjDefPct = ssjLv * 0.008;

  // Apply 🎨 五开霓裳战队主题收藏加成 (每解锁1套全队气血&速度 +0.5%，6套大满贯 +3%!)
  const themeBonusPct = clamp(dyeThemesCount, 0, 6) * 0.005;

  // Apply 👶 五开六艺仙童永久属性加持 (礼/乐/射/御/书/数 Lv.0..10 -> 满60级全队+900血/+160双攻/+140双防/+50速!)
  const chHp = clamp(childArts?.li ?? 0, 0, 10) * 90;
  const chMdef = clamp(childArts?.yue ?? 0, 0, 10) * 14;
  const chAtk = clamp(childArts?.she ?? 0, 0, 10) * 16;
  const chDef = clamp(childArts?.yu ?? 0, 0, 10) * 14;
  const chMatk = clamp(childArts?.shu ?? 0, 0, 10) * 16;
  const chSpd = clamp(childArts?.shu_math ?? 0, 0, 10) * 5;

  // Apply 👑 四级至尊法宝被动加成 (宿幕星河/凌波仙符/河图洛书/蟠龙玉璧/落雨金钱 Lv.1..9!)
  let t4Atk = 0;
  let t4Matk = 0;
  let t4Hp = 0;
  let t4Def = 0;
  let t4Mdef = 0;
  let t4Spd = 0;
  let t4Mcrit = 0;
  let t4SealHit = 0;
  let t4SealRes = 0;
  if (tier4Fabaos) {
    const lvStar = clamp(tier4Fabaos.sumuxinghe ?? 0, 0, 9);
    if (lvStar > 0) {
      t4Matk += 90 + (lvStar - 1) * 18;
      t4Mcrit += 0.04 + (lvStar - 1) * 0.006;
    }
    const lvLing = clamp(tier4Fabaos.lingboxianfu ?? 0, 0, 9);
    if (lvLing > 0) {
      t4Atk += 85 + (lvLing - 1) * 18;
      t4Spd += 35 + (lvLing - 1) * 6;
      t4SealHit += 0.03;
    }
    const lvHetu = clamp(tier4Fabaos.hetuluoshu ?? 0, 0, 9);
    if (lvHetu > 0) {
      t4Hp += 420 + (lvHetu - 1) * 75;
      t4SealHit += 0.05;
      t4SealRes += 0.06 + (lvHetu - 1) * 0.01;
    }
    const lvPan = clamp(tier4Fabaos.panlongyubi ?? 0, 0, 9);
    if (lvPan > 0) {
      t4Hp += 520 + (lvPan - 1) * 65;
      t4Def += 90 + (lvPan - 1) * 15;
      t4Mdef += 90 + (lvPan - 1) * 15;
    }
  }

  // Apply 🍳 盛唐百味烹饪图鉴永久增益 (6道名菜: 佛跳墙/烤鸭/珍露酒/长寿面/蛇胆酒/桂花丸!)
  const cookSet = new Set(cookedDishes ?? []);
  const ckHp = cookSet.has('fotiaoqiang') ? 420 : 0;
  const ckAtk = cookSet.has('kaoya') ? 75 : 0;
  const ckMatk = cookSet.has('zhenlujiu') ? 75 : 0;
  const ckDef = cookSet.has('changshoumian') ? 60 : 0;
  const ckSpd = cookSet.has('shedanjiu') ? 28 : 0;
  const ckCrit = cookSet.has('guihuawan') ? 0.025 : 0;

  // Apply 🌟 十二生肖天降星宿永久星力 (每斩1尊生肖星宿: 气血+0.5% / 双攻+0.4%, 12尊大圆满 +6%血/+4.8%双攻!)
  const zdCnt = clamp(zodiacClearedCount, 0, 12);
  const zdHpPct = zdCnt * 0.005;
  const zdAtkPct = zdCnt * 0.004;

  // Apply 🏺 盛唐长安古玩博古架永久国宝光环 (8件真品 + 全收集大唐博物宗师共鸣 +3%双攻/+3%气血!)
  const antSet = new Set(ownedAntiques ?? []);
  const antFull = antSet.size >= 8;
  const antHpPct = (antSet.has('tang_sancai') ? 0.015 : 0) + (antSet.has('heirloom_scroll') ? 0.02 : 0) + (antFull ? 0.03 : 0);
  const antAtkPct = (antSet.has('gold_dragon_seal') ? 0.018 : 0) + (antSet.has('imperial_sword') ? 0.02 : 0) + (antSet.has('heirloom_scroll') ? 0.02 : 0) + (antFull ? 0.03 : 0);
  const antMatkPct = (antSet.has('qinghua_vase') ? 0.015 : 0) + (antSet.has('imperial_sword') ? 0.02 : 0) + (antSet.has('heirloom_scroll') ? 0.02 : 0) + (antFull ? 0.03 : 0);
  const antDefPct = (antSet.has('bronze_ding') ? 0.018 : 0) + (antSet.has('heirloom_scroll') ? 0.02 : 0);
  const antSpdPct = (antSet.has('jade_bi') ? 0.015 : 0) + (antSet.has('heirloom_scroll') ? 0.02 : 0);
  const antCrit = antSet.has('celestial_mirror') ? 0.02 : 0;

  // Apply 🏆 长安比武大会·武状元金匾永久光环 (每夺1冠双攻+0.8%/速度+12，最高5冠五连冠大唐武圣 +4.0%双攻/+60速!)
  const biwuStacks = clamp(biwuChampionships, 0, 5);
  const biwuAtkPct = biwuStacks * 0.008;
  const biwuSpdFlat = biwuStacks * 12;

  // Apply 🌿 太上老君八卦丹房·六味传世仙丹永久底蕴 (金香玉/九转/五龙/定神香/护心丹/九转金丹!)
  const elSet = new Set(unlockedElixirs ?? []);
  const elHp = elSet.has('jinxingyu') ? 380 : 0;
  const elDef = elSet.has('jiuzhuan') ? 65 : 0;
  const elSealRes = elSet.has('wulongdan') ? 0.05 : 0;
  const elMatk = elSet.has('dingxiang') ? 65 : 0;
  const elAtk = elSet.has('huxindan') ? 65 : 0;
  const elSpd = elSet.has('jiuzhuantiandan') ? 32 : 0;
  const elCrit = elSet.has('jiuzhuantiandan') ? 0.025 : 0;

  // Apply 👑 盛唐凌烟阁功勋殿·宗师印玺永久敕封光环 (Rank 1..8 -> 最高 +10%双攻/+10%血/+75速/+3%双暴!)
  const honorDef = honorClaimedRank > 0 ? TANG_HONOR_RANKS[clamp(honorClaimedRank, 1, 8) - 1] : undefined;
  const honAtkPct = honorDef?.atkPct ?? 0;
  const honHpPct = honorDef?.hpPct ?? 0;
  const honSpdFlat = honorDef?.spdFlat ?? 0;
  const honCrit = honorDef?.critBonus ?? 0;

  // Apply ☄️ 梦幻经典七星地煞永久煞印 (1★..7★: 每星双攻+0.6%/双防+0.6%/双暴+0.5%，7★满星 +4.2%双攻防/+3.5%双暴!)
  const dsCnt = clamp(dishaStarsClearedCount, 0, 7);
  const dsAtkPct = dsCnt * 0.006;
  const dsDefPct = dsCnt * 0.006;
  const dsCrit = dsCnt * 0.005;

  // Apply 🎭 七十二变 · 十二变身玉符殿图鉴星级 (0..60★: 每星+0.1%气血与双攻; 30★+1.0%双暴; 60★满星+6.0%血攻/+2.5%双暴!)
  const ccStars = clamp(cardCodexStars, 0, 60);
  const ccHpPct = ccStars * 0.001;
  const ccAtkPct = ccStars * 0.001;
  const ccCrit = ccStars >= 60 ? 0.025 : ccStars >= 30 ? 0.01 : 0;

  // Apply 🐉 PLATINUM SPRINT 70: 五门神兵铸魂觉醒 (0..10重，每重按门派精进核心数值，满10重觉醒+4%门派核心百分比!)
  const ws = clamp(hero.weaponSoul ?? 0, 0, 10);
  let wsHp = 0;
  let wsAtk = 0;
  let wsMatk = 0;
  let wsDef = 0;
  let wsSpd = 0;
  let wsCrit = 0;
  let wsMcrit = 0;
  let wsSealHit = 0;
  let wsSealRes = 0;
  let wsHpPct = 0;
  let wsAtkPct = 0;
  let wsMatkPct = 0;
  let wsSpdPct = 0;
  if (ws > 0) {
    if (hero.school === 'datang') {
      wsAtk = ws * 42;
      wsCrit = ws * 0.006;
      wsSpd = ws * 8;
      if (ws >= 10) wsAtkPct = 0.04;
    } else if (hero.school === 'longgong') {
      wsMatk = ws * 44;
      wsMcrit = ws * 0.006;
      wsSpd = ws * 8;
      if (ws >= 10) wsMatkPct = 0.04;
    } else if (hero.school === 'fangcun') {
      wsSpd = ws * 16;
      wsSealHit = ws * 0.008;
      wsHp = ws * 140;
      if (ws >= 10) wsSpdPct = 0.04;
    } else if (hero.school === 'huasheng') {
      wsHp = ws * 220;
      wsDef = ws * 26;
      wsSealRes = ws * 0.008;
      if (ws >= 10) wsHpPct = 0.04;
    } else {
      wsMatk = ws * 44;
      wsMcrit = ws * 0.007;
      wsHp = ws * 120;
      if (ws >= 10) wsMatkPct = 0.04;
    }
  }

  // Apply 👑 Sprint 71: 五门首席大弟子宝座金印 (夺魁单门加成本命，五门齐夺激活【五门大首席·盛唐盟主】全队+2.5%血攻!)
  const chiefSet = new Set(claimedChiefs ?? []);
  const chiefAll5 = chiefSet.size >= 5;
  const chfAtkPct =
    (chiefSet.has('datang') && hero.school === 'datang' ? 0.04 : 0) +
    (chiefSet.has('mowang') ? 0.01 : 0) +
    (chiefAll5 ? 0.025 : 0);
  const chfMatkPct =
    (chiefSet.has('longgong') && hero.school === 'longgong' ? 0.04 : 0) +
    (chiefSet.has('mowang') && hero.school === 'mowang' ? 0.04 : 0) +
    (chiefSet.has('mowang') ? 0.01 : 0) +
    (chiefAll5 ? 0.025 : 0);
  const chfHpPct =
    (chiefSet.has('huasheng') && hero.school === 'huasheng' ? 0.06 : 0) +
    (chiefSet.has('huasheng') ? 0.012 : 0) +
    (chiefAll5 ? 0.025 : 0);
  const chfSpdFlat = chiefSet.has('fangcun') && hero.school === 'fangcun' ? 35 : 0;
  const chfCrit = chiefSet.has('datang') ? 0.006 : 0;
  const chfMcrit = chiefSet.has('longgong') ? 0.006 : 0;
  const chfSealRes = chiefSet.has('fangcun') ? 0.015 : 0;

  // Apply 🐫 Sprint 72: 盛唐丝路跑商商号等级 (Lv.0..10: 每级全队气血与双攻+0.4%，满10级 +4.0%血攻 & +20%战利品银两!)
  const cvLv = clamp(caravanLevel, 0, 10);
  const cvPct = cvLv * 0.004;

  // Apply 🏛️ Sprint 74: 盛唐大明宫十二重玉阶御印 (0..12层: 每层全队血攻+0.5% · 速+5，满12层 +6.0%血攻/+60速!)
  const dmCnt = clamp(damingCleared, 0, 12);
  const dmPct = dmCnt * 0.005;
  const dmSpdFlat = dmCnt * 5;

  // Apply 🪷 DIAMOND SPRINT 75: 慈心渡鬼十二层功德莲台 (0..12层: 每层全队血防+0.4% · 双暴+0.3%，满12层 +4.8%血防/+3.6%双暴!)
  const cxLv = clamp(cixinMeritLevel, 0, 12);
  const cxHpDefPct = cxLv * 0.004;
  const cxCrit = cxLv * 0.003;

  // Apply 🧭 Sprint 76: 盛唐奇门兵法总悟 (五大阵法超出基础 5 级的研习重数 0..20: 每重+0.25%血攻/+2速，满25/25级 +5.0%血攻/+40速!)
  const fmExtra = clamp(formationMasteryExtra, 0, 20);
  const fmPct = fmExtra * 0.0025;
  const fmSpdFlat = fmExtra * 2;

  // Apply ☯️ Sprint 77: 奇经九丹 · 盛唐乾元丹脉 (0..9丹: 每丹+0.8%血攻/+8速/+0.4%双暴，满9丹 +7.2%血攻/+72速/+3.6%双暴 & 开局怒气+25!)
  const qyCnt = clamp(qianyuanOrbs, 0, 9);
  const qyPct = qyCnt * 0.008;
  const qySpdFlat = qyCnt * 8;
  const qyCrit = qyCnt * 0.004;

  // Apply 🏯 Sprint 78: 盛唐名门世家 · 宗族六大家风 (0..30重，满30重唤醒【盛唐第一名门】额外全队+3%血攻!)
  const clLoy = clamp(clanVirtues?.loyalty ?? 0, 0, 5);
  const clMar = clamp(clanVirtues?.martial ?? 0, 0, 5);
  const clCom = clamp(clanVirtues?.commerce ?? 0, 0, 5);
  const clMed = clamp(clanVirtues?.medicine ?? 0, 0, 5);
  const clDao = clamp(clanVirtues?.daoism ?? 0, 0, 5);
  const clLit = clamp(clanVirtues?.literature ?? 0, 0, 5);
  const clTotal = clLoy + clMar + clCom + clMed + clDao + clLit;
  const clFull30 = clTotal >= 30 ? 0.03 : 0;
  const clHpFlat = clLoy * 220;
  const clAtkFlat = clMar * 36;
  const clMatkFlat = clDao * 38;
  const clDefFlat = clMed * 28;
  const clSpdFlat = (clCom + clLit) * 6;
  const clHpPct = clLoy * 0.003 + clFull30;
  const clAtkPct = clMar * 0.003 + clFull30;
  const clMatkPct = clDao * 0.003 + clFull30;
  const clCrit = clLit * 0.004;
  const clSealRes = clMed * 0.008;

  // Apply ⛏️ Sprint 79: 盛唐蓬莱灵脉采矿宗师 (Lv.0..10: 每级全队血防+0.4% · 速+4，满10级 +4.0%血防/+40速!)
  const pmLv = clamp(penglaiMiningLevel, 0, 10);
  const pmHpDefPct = pmLv * 0.004;
  const pmSpdFlat = pmLv * 4;

  // Apply 📜 IMPERIAL MILESTONE Sprint 80: 盛唐天书九卷 (9卷×5章=45章，满45章唤醒【盛唐文武大圣】额外血攻+3.5% · 双暴+1.5%!)
  const tmTiance = clamp(sacredTomes?.tiance ?? 0, 0, 5);
  const tmLonggong = clamp(sacredTomes?.longgong ?? 0, 0, 5);
  const tmLingtai = clamp(sacredTomes?.lingtai ?? 0, 0, 5);
  const tmJingang = clamp(sacredTomes?.jingang ?? 0, 0, 5);
  const tmPingtian = clamp(sacredTomes?.pingtian ?? 0, 0, 5);
  const tmShennong = clamp(sacredTomes?.shennong ?? 0, 0, 5);
  const tmTiangong = clamp(sacredTomes?.tiangong ?? 0, 0, 5);
  const tmShanhai = clamp(sacredTomes?.shanhai ?? 0, 0, 5);
  const tmZhenguan = clamp(sacredTomes?.zhenguan ?? 0, 0, 5);
  const tmTotal = tmTiance + tmLonggong + tmLingtai + tmJingang + tmPingtian + tmShennong + tmTiangong + tmShanhai + tmZhenguan;
  const tmFull45 = tmTotal >= 45;
  const tmHpFlat = tmJingang * 210;
  const tmAtkFlat = tmTiance * 32 + tmTiangong * 24;
  const tmMatkFlat = tmLonggong * 34 + tmTiangong * 24;
  const tmDefFlat = (tmShennong + tmTiangong) * 24;
  const tmSpdFlat = tmLingtai * 9 + tmShanhai * 6;
  const tmHpPct = tmShennong * 0.0025 + (tmShanhai + tmZhenguan) * 0.002 + (tmFull45 ? 0.035 : 0);
  const tmAtkPct = tmPingtian * 0.0025 + (tmShanhai + tmZhenguan) * 0.002 + (tmFull45 ? 0.035 : 0);
  const tmCrit = (tmTiance + tmPingtian) * 0.002 + (tmFull45 ? 0.015 : 0);
  const tmMcrit = (tmLonggong + tmPingtian) * 0.002 + (tmFull45 ? 0.015 : 0);
  const tmSealHit = tmLingtai * 0.003;
  const tmSealRes = tmJingang * 0.003;

  const maxHp = Math.round(
    (280 + lv * 22 + totalStats.vit * g.hpPerVit + eqHp + setHp + gsQiangzhuang * 55 + artHp + rnHp + srHp + zlHp + tbHp + chHp + t4Hp + ckHp + elHp + wsHp + clHpFlat + tmHpFlat) *
      (1 + (card.hpPct ?? 0) + starResBonus + gsQiangshen * 0.02 + cosHpPct + swHpPct + hsStatPct + themeBonusPct + zdHpPct + antHpPct + honHpPct + ccHpPct + wsHpPct + chfHpPct + cvPct + dmPct + cxHpDefPct + fmPct + qyPct + clHpPct + pmHpDefPct + tmHpPct)
  );
  const maxMp = Math.round((140 + lv * 10 + totalStats.mag * g.mpPerMag) * (1 + gsMingxiang * 0.03));
  const rawAtk = 95 + lv * 5.2 + totalStats.str * g.atkPerStr + eqAtk + eqHit / 3 + fbAtk + setAtk + artAtk + rnAtk + srAtk + zlAtk + tbAtk + chAtk + t4Atk + ckAtk + elAtk + wsAtk + clAtkFlat + tmAtkFlat;
  const rawMatk = 85 + lv * 4.8 + totalStats.mag * g.matkPerMag + eqSpirit + lsMatk + totalStats.str * 0.28 + eqAtk * 0.25 + fbMatk + setMatk + gsMingxiang * 8 + artMatk + rnMatk + srMatk + zlMatk + tbMatk + chMatk + t4Matk + ckMatk + elMatk + wsMatk + clMatkFlat + tmMatkFlat;
  const rawDef = 75 + lv * 4.2 + totalStats.end * g.defPerEnd + eqDef + fbDef + setDef + gsQiangzhuang * 6 + artDef + rnDef + srDef + zlDef + tbDef + chDef + t4Def + ckDef + elDef + wsDef + clDefFlat + tmDefFlat;
  const rawMdef = 70 + lv * 3.8 + totalStats.mag * 0.65 + totalStats.vit * 0.25 + totalStats.end * 0.2 + eqSpirit * 0.85 + lsMdef + fbMdef + artMdef + rnMdef + srMdef + zlMdef + tbDef + chMdef + t4Mdef + ckDef + elDef + wsDef + clDefFlat + tmDefFlat;
  const spd = Math.round(
    (45 + lv * 2.1 + totalStats.agi * g.spdPerAgi + totalStats.vit * 0.1 + totalStats.end * 0.1 + eqSpd + fbSpd + setSpd + gsShensu * 5 + artSpd + cosSpdFlat + swSpdFlat + rnSpd + srSpd + zlSpd + tbSpd + chSpd + t4Spd + ckSpd + biwuSpdFlat + elSpd + honSpdFlat + wsSpd + chfSpdFlat + dmSpdFlat + fmSpdFlat + qySpdFlat + clSpdFlat + pmSpdFlat + tmSpdFlat) *
      (1 + (card.spdPct ?? 0) + starResBonus + cosSpdPct + swSpdPct + hsStatPct + themeBonusPct + antSpdPct + wsSpdPct)
  );

  return {
    combat: {
      maxHp,
      maxMp,
      atk: Math.round(rawAtk * cultBonus * (1 + dmgPctBonus + (card.atkPct ?? 0) + medAtkPct + starResBonus + cosAtkPct + swDmgPct + hsStatPct + ssjAtkPct + zdAtkPct + antAtkPct + biwuAtkPct + honAtkPct + dsAtkPct + ccAtkPct + wsAtkPct + chfAtkPct + cvPct + dmPct + fmPct + qyPct + clAtkPct + tmAtkPct)),
      matk: Math.round(rawMatk * cultBonus * (1 + dmgPctBonus + (card.matkPct ?? 0) + medMatkPct + starResBonus + cosMatkPct + swDmgPct + hsStatPct + ssjAtkPct + zdAtkPct + antMatkPct + biwuAtkPct + honAtkPct + dsAtkPct + ccAtkPct + wsMatkPct + chfMatkPct + cvPct + dmPct + fmPct + qyPct + clMatkPct + tmAtkPct)),
      def: Math.round(rawDef * (1 + hero.cultivation * 0.015 + hsStatPct + ssjDefPct + antDefPct + dsDefPct + cxHpDefPct + pmHpDefPct)),
      mdef: Math.round(rawMdef * (1 + hero.cultivation * 0.015 + hsStatPct + ssjDefPct + antDefPct + dsDefPct + cxHpDefPct + pmHpDefPct)),
      spd,
      critRate: clamp((hero.school === 'datang' ? 0.14 : 0.08) + (card.critBonus ?? 0) + lsCrit + setCrit + artCrit + cosCrit + swCrit + rnCrit + srCrit + zlCrit + hsCrit + ckCrit + antCrit + elCrit + honCrit + dsCrit + ccCrit + wsCrit + chfCrit + cxCrit + qyCrit + clCrit + tmCrit, 0, 0.88),
      mcritRate: clamp((hero.school === 'mowang' ? 0.16 : hero.school === 'longgong' ? 0.09 : 0.06) + (card.mcritBonus ?? 0) + lsMcrit + medMcrit + setMcrit + artMcrit + cosCrit + swCrit + rnMcrit + srMcrit + zlMcrit + hsCrit + t4Mcrit + ckCrit + antCrit + elCrit + honCrit + dsCrit + ccCrit + wsMcrit + chfMcrit + cxCrit + qyCrit + clCrit + tmMcrit, 0, 0.88),
      sealHit: (hero.school === 'fangcun' ? 0.18 + hero.cultivation * 0.008 : 0.04) + lsSealHit + medSealHit + setSealHit + artSeal + rnSealHit + srSealHit + zlSealHit + tbSeal + t4SealHit + wsSealHit + tmSealHit,
      sealRes: 0.06 + hero.cultivation * 0.008 + lsSealRes + cosSealRes + swSealRes + rnSealRes + srSealRes + zlSealRes + t4SealRes + elSealRes + wsSealRes + chfSealRes + clSealRes + tmSealRes,
    },
    stunts,
    hasFennu,
    hasShenyou,
    totalStats,
    activeSets,
  };
}

export function getEffectivePetSkills(pet: PetInstance): string[] {
  const list = [...pet.skills];
  const gear = PET_GEAR_SETS[pet.gearSetId ?? 'none'];
  if (gear?.grantSkill && !list.includes(gear.grantSkill)) {
    list.push(gear.grantSkill);
  }
  return list;
}

export function computePetStats(
  pet: PetInstance,
  mountBonus?: { id: MountId; level: number },
  petBloodlines?: Partial<Record<PetBloodlineId, number>>
): CombatStats {
  const lv = pet.level;
  const a = pet.aptitudes;
  const s = pet.allocStats;
  const effSkills = getEffectivePetSkills(pet);
  const has = (id: string) => effSkills.includes(id);
  const gear = PET_GEAR_SETS[pet.gearSetId ?? 'none'];

  // Classic XYQ-inspired pet formula + Pet Gear Set bonuses
  let maxHp = Math.round((lv * a.hp) / 1000 + s.vit * a.growth * 6.0 + 220) + (gear?.bonusHp ?? 0);
  const maxMp = Math.round((lv * a.mag) / 500 + s.mag * 3.2 + 120);
  let atk = Math.round((lv * a.atk * (14 + 10 * a.growth)) / 7500 + s.str * a.growth * 0.78 + 90) + (gear?.bonusAtk ?? 0);
  let matk = Math.round((lv * a.mag * 0.22) / 10 + s.mag * 0.72 * a.growth + lv * 2.8 + 80) + (gear?.bonusMatk ?? 0);
  let def = Math.round((lv * a.def * 0.26) / 10 + s.end * a.growth * 1.35 + 65) + (gear?.bonusDef ?? 0);
  let mdef = Math.round(s.mag * 0.62 + s.vit * 0.25 + lv * 2.6 + 65);
  let spd = Math.round((a.spd * (s.agi + lv * 0.75)) / 1000 + 35) + (gear?.bonusSpd ?? 0);

  // Skill stat modifiers!
  if (has('xumi')) {
    // 须弥真言：法力点数 × 0.42 直接转化为法术伤害！
    matk += Math.round(s.mag * 0.42 * 1.15);
  }
  if (has('h_fangyu')) {
    def += Math.round(lv * 1.15);
  }
  if (has('h_minjie')) {
    spd = Math.round(spd * 1.2);
  }
  if (pet.isMutant) {
    maxHp = Math.round(maxHp * 1.06);
    atk = Math.round(atk * 1.05);
    matk = Math.round(matk * 1.05);
  }
  if (pet.advanced) {
    // ✨ 易经丹 110灵性进阶：全属性暴涨！
    maxHp = Math.round(maxHp * 1.14);
    atk = Math.round(atk * 1.14);
    matk = Math.round(matk * 1.14);
    def = Math.round(def * 1.1);
    spd = Math.round(spd * 1.1);
  }
  if (pet.innerCore) {
    const icLv = clamp(pet.innerCore.level, 1, 5);
    if (pet.innerCore.id === 'xuanwuqu') maxHp = Math.round(maxHp * (1 + 0.12 + (icLv - 1) * 0.03));
    if (pet.innerCore.id === 'sheshenji') atk = Math.round(atk * (1 + 0.04 + (icLv - 1) * 0.015));
  }
  if (mountBonus && mountBonus.level > 0) {
    const mLv = clamp(mountBonus.level, 1, 10);
    if (mountBonus.id === 'xiangyun') spd = Math.round(spd * (1 + mLv * 0.02));
    else if (mountBonus.id === 'jinmaohou') atk = Math.round(atk * (1 + mLv * 0.022));
    else if (mountBonus.id === 'bingjinghu') matk = Math.round(matk * (1 + mLv * 0.022));
    else if (mountBonus.id === 'xuanwugui') {
      maxHp = Math.round(maxHp * (1 + mLv * 0.025));
      def = Math.round(def * (1 + mLv * 0.02));
    } else if (mountBonus.id === 'qinglongnian') {
      const m = 1 + mLv * 0.018;
      maxHp = Math.round(maxHp * m);
      atk = Math.round(atk * m);
      matk = Math.round(matk * m);
      def = Math.round(def * m);
      spd = Math.round(spd * m);
    }
  }

  let critRate = 0.06;
  if (has('h_bisha')) critRate += 0.2;
  else if (has('l_bisha')) critRate += 0.1;

  let mcritRate = 0.05;
  if (has('h_fabao')) mcritRate += 0.16;
  else if (has('l_fabao')) mcritRate += 0.08;
  if (pet.innerCore?.id === 'cuixinlang') mcritRate += clamp(pet.innerCore.level, 1, 5) * 0.03;

  let sealRes = has('l_guihun') ? 1.0 : 0.05;
  if (pet.advanced && pet.trait && pet.trait !== 'none') {
    if (pet.trait === 'lipo') atk = Math.round(atk * 1.12);
    else if (pet.trait === 'shunfa') {
      matk = Math.round(matk * 1.12);
      mcritRate += 0.06;
    } else if (pet.trait === 'lingren') {
      critRate += 0.08;
    } else if (pet.trait === 'nijing') {
      maxHp = Math.round(maxHp * 1.14);
      def = Math.round(def * 1.1);
      mdef = Math.round(mdef * 1.1);
      sealRes = Math.min(1.0, sealRes + 0.12);
    }
  }
  if ((pet.intimacy ?? 0) >= 100) {
    // 💖 豪宅庭院牧场满亲密度【心意相通】：全属性 +5% & 双暴 +4%！
    maxHp = Math.round(maxHp * 1.05);
    atk = Math.round(atk * 1.05);
    matk = Math.round(matk * 1.05);
    spd = Math.round(spd * 1.04);
    critRate += 0.04;
    mcritRate += 0.04;
  }
  const activeBlessings = (pet.superBlessings ?? []).filter((id) => effSkills.includes(id));
  if (activeBlessings.length > 0) {
    // 🌟 召唤兽超级赐福（每条赐福双攻 +3%、双暴 +1.5%，四赐福高达 +12% 双攻 & +6% 双暴！）
    const bCnt = Math.min(4, activeBlessings.length);
    atk = Math.round(atk * (1 + bCnt * 0.03));
    matk = Math.round(matk * (1 + bCnt * 0.03));
    critRate += bCnt * 0.015;
    mcritRate += bCnt * 0.015;
  }
  if (pet.ornaments) {
    // 🛡️ 召唤兽天罡饰品精魄三件套（项圈+速暴 / 护腕+双攻 / 战铠+血防；全10锻30/30额外+8%攻血！）
    const cLv = clamp(pet.ornaments.collar ?? 0, 0, 10);
    const bLv = clamp(pet.ornaments.bracer ?? 0, 0, 10);
    const aLv = clamp(pet.ornaments.armor ?? 0, 0, 10);
    spd += cLv * 10;
    critRate += cLv * 0.008;
    mcritRate += cLv * 0.008;
    atk += bLv * 26;
    matk += bLv * 26;
    maxHp += aLv * 115;
    def += aLv * 16;
    mdef += aLv * 16;
    if (cLv >= 10 && bLv >= 10 && aLv >= 10) {
      maxHp = Math.round(maxHp * 1.08);
      atk = Math.round(atk * 1.08);
      matk = Math.round(matk * 1.08);
    }
  }
  if (petBloodlines) {
    // 🐉 Sprint 73: 五行圣兽血脉觉醒谱（青龙/白虎/朱雀/玄武/麒麟 0..10重，满50重唤醒全宠+5%全属性！）
    const ql = clamp(petBloodlines.qinglong ?? 0, 0, 10);
    const bh = clamp(petBloodlines.baihu ?? 0, 0, 10);
    const zq = clamp(petBloodlines.zhuque ?? 0, 0, 10);
    const xw = clamp(petBloodlines.xuanwu ?? 0, 0, 10);
    const qi = clamp(petBloodlines.qilin ?? 0, 0, 10);
    const totBl = ql + bh + zq + xw + qi;
    if (totBl > 0) {
      spd += ql * 12;
      atk += bh * 38;
      matk += zq * 42;
      maxHp += xw * 180;
      def += xw * 22;
      mdef += xw * 22;
      critRate += ql * 0.005 + bh * 0.008;
      mcritRate += ql * 0.005 + zq * 0.008;
      sealRes = Math.min(1.0, sealRes + qi * 0.008);

      const all5Bonus = totBl >= 50 ? 0.05 : 0;
      const qilinPct = qi * 0.009 + all5Bonus;
      atk = Math.round(atk * (1 + ql * 0.006 + bh * 0.008 + qilinPct));
      matk = Math.round(matk * (1 + ql * 0.006 + zq * 0.008 + qilinPct));
      maxHp = Math.round(maxHp * (1 + xw * 0.008 + qilinPct));
      def = Math.round(def * (1 + qilinPct));
      mdef = Math.round(mdef * (1 + qilinPct));
      spd = Math.round(spd * (1 + qilinPct));
    }
  }

  return {
    maxHp,
    maxMp,
    atk,
    matk,
    def,
    mdef,
    spd,
    critRate,
    mcritRate,
    sealHit: 0,
    sealRes,
  };
}

export function getPetRecommendedAlloc(speciesId: string, level: number, skills: string[]): BaseStats {
  const sp = PET_SPECIES[speciesId];
  const totalPts = 50 + level * 5;
  const isMagic = skills.includes('xumi') || skills.includes('taishan') || skills.includes('liehuo') || sp?.roleHint === 'magic';
  if (isMagic) {
    return {
      vit: Math.round(totalPts * 0.14),
      mag: Math.round(totalPts * 0.72),
      str: Math.round(totalPts * 0.02),
      end: Math.round(totalPts * 0.04),
      agi: Math.round(totalPts * 0.08),
    };
  }
  if (sp?.roleHint === 'tank') {
    return {
      vit: Math.round(totalPts * 0.42),
      mag: Math.round(totalPts * 0.04),
      str: Math.round(totalPts * 0.14),
      end: Math.round(totalPts * 0.26),
      agi: Math.round(totalPts * 0.14),
    };
  }
  // Physical attack pet (全力 / 4力1体)
  return {
    vit: Math.round(totalPts * 0.18),
    mag: Math.round(totalPts * 0.02),
    str: Math.round(totalPts * 0.68),
    end: Math.round(totalPts * 0.04),
    agi: Math.round(totalPts * 0.08),
  };
}

// ============================================================
// Pet Creation, C66 Washing, Alchemy (炼妖) & Book Slapping (打书)
// ============================================================

export function rollAptitudes(speciesId: string, isMutant = false): PetAptitudes {
  const sp = PET_SPECIES[speciesId] ?? PET_SPECIES.dahai;
  const r = sp.aptitudeRanges;
  const boost = isMutant ? 1.06 : 1.0;
  return {
    atk: Math.round(randInt(r.atk[0], r.atk[1]) * boost),
    def: Math.round(randInt(r.def[0], r.def[1]) * boost),
    hp: Math.round(randInt(r.hp[0], r.hp[1]) * boost),
    mag: Math.round(randInt(r.mag[0], r.mag[1]) * boost),
    spd: Math.round(randInt(r.spd[0], r.spd[1]) * boost),
    growth: Number(clamp(randFloat(r.growth[0], r.growth[1]) * (isMutant ? 1.015 : 1), 1.08, 1.3).toFixed(3)),
  };
}

export function createPet(
  speciesId: string,
  level: number,
  origin: string,
  opts?: { isMutant?: boolean; guaranteedSkills?: string[]; minSkills?: number }
): PetInstance {
  const sp = PET_SPECIES[speciesId] ?? PET_SPECIES.dahai;
  const isMutant = opts?.isMutant ?? Math.random() < 0.06;
  const aptitudes = rollAptitudes(speciesId, isMutant);

  const skillSet = new Set<string>(opts?.guaranteedSkills ?? []);
  // Roll innate skills (high chance)
  for (const sk of sp.innateSkills) {
    if (Math.random() < 0.85) skillSet.add(sk);
  }
  // Roll pool skills
  for (const sk of sp.poolSkills) {
    if (skillSet.has(sk)) continue;
    const chance = sk === sp.specialSkill ? 0.42 : 0.48;
    if (Math.random() < chance) skillSet.add(sk);
  }
  const minSkills = opts?.minSkills ?? 2;
  while (skillSet.size < minSkills && skillSet.size < sp.poolSkills.length) {
    skillSet.add(pick(sp.poolSkills));
  }

  const skills = Array.from(skillSet);
  return {
    uid: uid('pet'),
    speciesId: sp.id,
    name: isMutant ? `变异${sp.name}` : sp.name,
    level,
    isWild: false,
    isMutant,
    aptitudes,
    allocStats: getPetRecommendedAlloc(sp.id, level, skills),
    skills,
    bookLog: [`[${origin}] 获得 ${skills.length} 技能 ${isMutant ? '变异' : ''}${sp.name}`],
    origin,
    createdAt: Date.now(),
  };
}

/**
 * 超级金柳露洗练 (C66 Wash)
 */
export function washPetWithC66(pet: PetInstance): { updated: PetInstance; rolledFullSkills: boolean; mutantHit: boolean } {
  const sp = PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai;
  const mutantHit = Math.random() < 0.08;
  const aptitudes = rollAptitudes(sp.id, mutantHit);

  const skillSet = new Set<string>();
  // Innate skills nearly guaranteed on C66
  for (const sk of sp.innateSkills) {
    if (Math.random() < 0.92) skillSet.add(sk);
  }
  for (const sk of sp.poolSkills) {
    if (skillSet.has(sk)) continue;
    const chance = sk === sp.specialSkill ? 0.55 : 0.56;
    if (Math.random() < chance) skillSet.add(sk);
  }
  if (skillSet.size < 2) {
    skillSet.add(sp.poolSkills[0]);
    if (sp.poolSkills[1]) skillSet.add(sp.poolSkills[1]);
  }
  const skills = Array.from(skillSet);
  const updated: PetInstance = {
    ...pet,
    name: mutantHit ? `变异${sp.name}` : sp.name,
    isMutant: mutantHit,
    aptitudes,
    skills,
    allocStats: getPetRecommendedAlloc(sp.id, pet.level, skills),
    bookLog: [`[超级金柳露] 洗出 ${skills.length} 技能${mutantHit ? '【变异】' : ''}，攻资${aptitudes.atk} 法资${aptitudes.mag}`, ...(pet.bookLog ?? []).slice(0, 9)],
    origin: '洗练',
  };
  return {
    updated,
    rolledFullSkills: skills.length >= sp.poolSkills.length,
    mutantHit,
  };
}

export interface AlchemyResult {
  pet: PetInstance;
  outcomeType: 'primary' | 'secondary' | 'turtle_fail' | 'paopao_jackpot';
  maxPossibleSkills: number;
  inheritedSpecials: string[];
  summary: string;
}

/**
 * 经典梦幻炼妖炉 (Pet Fusion / Alchemy)
 * - 50% 主宠造型 / 45% 副宠造型 / 3.5% 大海龟翻车 / 1.5% 超级泡泡欧皇彩蛋
 * - 必带技能规则：产出的造型若仍有必带技能不在合并技能池中，则自动附带！（垫书核心玩法）
 * - 技能继承：每个池中技能独立按真实高爽感概率继承（最高 12 技能翻页神宠）
 */
export function performAlchemy(mainPet: PetInstance, subPet: PetInstance): AlchemyResult {
  const roll = Math.random();
  let outcomeType: AlchemyResult['outcomeType'];
  let resultSpeciesId: string;

  if (roll < 0.035) {
    outcomeType = 'turtle_fail';
    resultSpeciesId = 'dahai';
  } else if (roll < 0.05) {
    outcomeType = 'paopao_jackpot';
    resultSpeciesId = 'paopao';
  } else if (roll < 0.54) {
    outcomeType = 'primary';
    resultSpeciesId = mainPet.speciesId;
  } else {
    outcomeType = 'secondary';
    resultSpeciesId = subPet.speciesId;
  }

  const targetSp = PET_SPECIES[resultSpeciesId];
  const mergedPool = new Set<string>([...mainPet.skills, ...subPet.skills]);

  // Classic XYQ innate skill bonus: if you cleared the target species' innate skills from parents,
  // you get extra innate skills guaranteed on the baby!
  const bonusInnate: string[] = [];
  if (outcomeType === 'primary' || outcomeType === 'secondary') {
    for (const innate of targetSp.innateSkills) {
      if (!mergedPool.has(innate)) {
        bonusInnate.push(innate);
      }
    }
  }
  const maxPossibleSkills = Math.min(12, mergedPool.size + bonusInnate.length);

  const resultSkills = new Set<string>(bonusInnate);

  if (outcomeType === 'turtle_fail') {
    resultSkills.clear();
    resultSkills.add('l_fanzhen');
    if (Math.random() < 0.5) resultSkills.add('l_fashu');
  } else if (outcomeType === 'paopao_jackpot') {
    for (const sk of targetSp.innateSkills) resultSkills.add(sk);
    for (const sk of mergedPool) {
      if (Math.random() < 0.65 && resultSkills.size < 10) resultSkills.add(sk);
    }
  } else {
    // Classic fusion inheritance roll: each non-duplicate parent skill has ~52%-58% chance (slightly boosted for exhilarating solo play!)
    for (const sk of mergedPool) {
      if (resultSkills.size >= 12) break;
      const isSpecial = PET_SKILLS[sk]?.tier === 'special';
      const prob = isSpecial ? 0.52 : 0.56;
      if (Math.random() < prob) {
        resultSkills.add(sk);
      }
    }
    // Guarantee at least 2 skills so fusion feels rewarding
    if (resultSkills.size < 2) {
      const arr = Array.from(mergedPool);
      for (const sk of arr) {
        resultSkills.add(sk);
        if (resultSkills.size >= Math.min(2, arr.length)) break;
      }
    }
  }

  // Average aptitudes * variance
  const blend = (a: number, b: number, min: number, max: number) => {
    const avg = (a + b) / 2;
    const factor = outcomeType === 'turtle_fail' ? randFloat(0.75, 0.9) : randFloat(0.88, 1.12);
    return Math.round(clamp(avg * factor, min, max));
  };

  const aptitudes: PetAptitudes =
    outcomeType === 'paopao_jackpot'
      ? rollAptitudes('paopao', true)
      : {
          atk: blend(mainPet.aptitudes.atk, subPet.aptitudes.atk, 900, 1660),
          def: blend(mainPet.aptitudes.def, subPet.aptitudes.def, 900, 1620),
          hp: blend(mainPet.aptitudes.hp, subPet.aptitudes.hp, 2600, 6200),
          mag: blend(mainPet.aptitudes.mag, subPet.aptitudes.mag, 1500, 3350),
          spd: blend(mainPet.aptitudes.spd, subPet.aptitudes.spd, 900, 1650),
          growth: Number(
            clamp(
              ((mainPet.aptitudes.growth + subPet.aptitudes.growth) / 2) * randFloat(0.965, 1.032),
              1.08,
              1.3
            ).toFixed(3)
          ),
        };

  const skillList = Array.from(resultSkills).slice(0, 12);
  const newLevel = Math.max(mainPet.level, subPet.level, 55);
  const inheritedSpecials = skillList.filter((id) => PET_SKILLS[id]?.tier === 'special');

  const pet: PetInstance = {
    uid: uid('pet'),
    speciesId: targetSp.id,
    name: outcomeType === 'paopao_jackpot' ? '欧皇泡泡' : targetSp.name,
    level: newLevel,
    isWild: false,
    isMutant: outcomeType === 'paopao_jackpot',
    aptitudes,
    allocStats: getPetRecommendedAlloc(targetSp.id, newLevel, skillList),
    skills: skillList,
    origin: '炼妖合成',
    bookLog: [
      `[炼妖] ${mainPet.name}(${mainPet.skills.length}技) + ${subPet.name}(${subPet.skills.length}技) → ${skillList.length}技 ${targetSp.name}` +
        (inheritedSpecials.length > 0 ? `【保留 ${inheritedSpecials.map((s) => PET_SKILLS[s].name).join('/')}！】` : ''),
    ],
    createdAt: Date.now(),
  };

  let summary = `炼妖成功！获得 ${skillList.length} 技能 ${pet.name}`;
  if (outcomeType === 'turtle_fail') {
    summary = '惨遭大海龟！炉火一抖，竟然合出了一只大海龟……';
  } else if (outcomeType === 'paopao_jackpot') {
    summary = `天降祥瑞！！炼妖炉金光冲天，竟合出 ${skillList.length} 技能 欧皇泡泡！`;
  } else if (skillList.length >= 8) {
    summary = `全服轰动！合出 ${skillList.length} 技能极品 ${pet.name}！`;
  }

  return {
    pet,
    outcomeType,
    maxPossibleSkills,
    inheritedSpecials,
    summary,
  };
}

export interface BookSlapResult {
  updated: PetInstance;
  addedSkillId: string;
  replacedSkillId?: string;
  expandedSlot: boolean;
  droppedSpecial?: string;
  message: string;
}

/**
 * 经典魔兽要诀打书 (Pet Skill Book Slapping)
 * - 技能数 < 3：有高概率直接顶开新格子（垫书开格）
 * - 技能数 >= 3：随机覆盖已有技能之一（已拥有该技能时禁止打同一本）
 */
export function slapBookOnPet(pet: PetInstance, skillId: string, lockedSkillId?: string): BookSlapResult {
  const newSkill = PET_SKILLS[skillId];
  if (!newSkill) {
    throw new Error(`未知兽决: ${skillId}`);
  }
  if (pet.skills.includes(skillId)) {
    throw new Error(`该召唤兽已拥有【${newSkill.name}】，无需重复打书`);
  }

  const nextSkills = [...pet.skills];
  let replacedSkillId: string | undefined;
  let expandedSlot = false;
  let droppedSpecial: string | undefined;

  // Classic slot-expansion chance when < 3 skills (low books open 2->3 slots!)
  const expandChance = nextSkills.length === 0 ? 1 : nextSkills.length === 1 ? 0.78 : nextSkills.length === 2 ? 0.42 : 0;

  const effectiveLock = lockedSkillId ?? pet.lockedSkillId;
  const lockApplied = Boolean(effectiveLock && nextSkills.includes(effectiveLock) && nextSkills.length >= 2);

  if (Math.random() < expandChance && nextSkills.length < 12) {
    nextSkills.push(skillId);
    expandedSlot = true;
  } else {
    const candidateIndices = nextSkills
      .map((s, i) => ({ s, i }))
      .filter((x) => !lockApplied || x.s !== effectiveLock)
      .map((x) => x.i);
    const idx = candidateIndices.length > 0 ? pick(candidateIndices) : randInt(0, nextSkills.length - 1);
    replacedSkillId = nextSkills[idx];
    nextSkills[idx] = skillId;
    if (PET_SKILLS[replacedSkillId]?.tier === 'special') {
      droppedSpecial = replacedSkillId;
    }
  }

  const replacedName = replacedSkillId ? PET_SKILLS[replacedSkillId]?.name ?? replacedSkillId : '';
  const message = expandedSlot
    ? `【开格子！】打入 ${newSkill.name}，成功顶出第 ${nextSkills.length} 个技能格！`
    : droppedSpecial
    ? `【心碎瞬间！】打入 ${newSkill.name}，竟然一发顶掉了特殊技能【${replacedName}】！`
    : `${lockApplied ? '【🔒锁技护体！】' : ''}打入【${newSkill.name}】，顶掉了【${replacedName}】`;

  const updated: PetInstance = {
    ...pet,
    skills: nextSkills,
    allocStats: getPetRecommendedAlloc(pet.speciesId, pet.level, nextSkills),
    bookLog: [message, ...(pet.bookLog ?? []).slice(0, 14)],
  };

  return {
    updated,
    addedSkillId: skillId,
    replacedSkillId,
    expandedSlot,
    droppedSpecial,
    message,
  };
}

export interface AutoPadResult {
  updated: PetInstance;
  booksUsed: number;
  silverSpent: number;
  clearedAll: boolean;
  droppedSpecial: boolean;
  summary: string;
}

/**
 * 炼妖神助手：一键用便宜蓝书自动垫掉召唤兽的【必带技能】
 * 垫掉必带后放进八卦炼妖炉，可额外多搏出必带技能格子！
 */
export function autoPadInnateSkills(pet: PetInstance, silverBudget: number): AutoPadResult {
  const sp = PET_SPECIES[pet.speciesId];
  if (!sp) {
    return { updated: pet, booksUsed: 0, silverSpent: 0, clearedAll: true, droppedSpecial: false, summary: '未知造型' };
  }
  const innateSet = new Set(sp.innateSkills);
  const cheapPool = ['l_mingxiang', 'l_huigen', 'l_fanzhen', 'l_qugui', 'l_fashu', 'l_touxi', 'l_bisha', 'l_xixue', 'l_lianji', 'l_moxin', 'l_fabao']
    .filter((id) => !innateSet.has(id) && PET_SKILLS[id]);

  let current = pet;
  let booksUsed = 0;
  let silverSpent = 0;
  let droppedSpecial = false;

  for (let step = 0; step < 12; step++) {
    const remainingInnate = current.skills.filter((s) => innateSet.has(s));
    if (remainingInnate.length === 0) break;

    const candidate = cheapPool.find((id) => !current.skills.includes(id));
    if (!candidate) break;

    const price = PET_SKILLS[candidate].bookPrice;
    if (silverSpent + price > silverBudget) break;

    const res = slapBookOnPet(current, candidate);
    current = res.updated;
    booksUsed += 1;
    silverSpent += price;
    if (res.droppedSpecial) {
      droppedSpecial = true;
      break;
    }
  }

  const left = current.skills.filter((s) => innateSet.has(s));
  const clearedAll = left.length === 0;
  const summary =
    booksUsed === 0
      ? clearedAll
        ? `【${current.name}】已无必带技能，可直接进炉炼妖！`
        : '银两不足或暂无可用蓝书'
      : clearedAll
      ? `🎯 一键垫书大成功！消耗 ${booksUsed} 本蓝书，已清空全部必带技能，快去炼妖冲翻页！`
      : droppedSpecial
      ? `⚠️ 垫了 ${booksUsed} 本蓝书时触发特殊技能变动，已自动紧急停手！`
      : `📘 自动垫了 ${booksUsed} 本蓝书，仍余 ${left.length} 个必带技能（可再点一次）`;

  return { updated: current, booksUsed, silverSpent, clearedAll, droppedSpecial, summary };
}

// ============================================================
// Equipment Crafting & Identification (打造 & 鉴定模拟器)
// ============================================================

export function craftUnidentifiedEquipment(
  slot: EquipSlot,
  level: number,
  reinforced: boolean,
  crafter = '长安名匠'
): EquipmentItem {
  const slotInfo = EQUIP_SLOTS[slot];
  const baseName = slotInfo.namesByLevel[level] ?? `${level}级${slotInfo.label}`;
  return {
    uid: uid('eq'),
    name: baseName,
    slot,
    level,
    reinforced,
    identified: false,
    crafter,
    qualityScore: 0,
    gemLevel: 0,
    createdAt: Date.now(),
  };
}

export interface IdentifyOutcome {
  item: EquipmentItem;
  unlockedAchievements: Array<{ id: string; title: string; desc: string; points: number }>;
  highlightLevel: 'normal' | 'good' | 'epic' | 'mythic';
  bannerText: string;
}

/**
 * 经典灵宝/神兵图鉴鉴定
 * 还原国标 -> 爆属性 -> 绿字双加 -> 蓝字特技 + 特效（无级别限制 / 愤怒 / 罗汉 / 晶清 / 破血）
 */
export function identifyEquipment(item: EquipmentItem): IdentifyOutcome {
  if (item.identified) {
    return { item, unlockedAchievements: [], highlightLevel: 'normal', bannerText: '该装备已鉴定' };
  }

  const lv = item.level;
  const rBoost = item.reinforced ? 1.12 : 1.0;
  // Slight exponential roll so most rolls are solid and occasional rolls burst sky-high
  const rollAttr = (baseMin: number, baseMax: number) => {
    const t = Math.pow(Math.random(), 0.85);
    return Math.round((baseMin + (baseMax - baseMin) * t) * rBoost);
  };

  const rolled: EquipmentItem = {
    ...item,
    identified: true,
  };

  const scale = lv >= 160 ? 1.72 : lv / 100; // 0.6, 0.8, 1.0, 1.3, 1.5, 1.72 (160 YuanShen boost!)
  let qualityAccum = 0;

  if (item.slot === 'weapon') {
    const atkMin = Math.round(315 * scale);
    const atkMax = Math.round(425 * scale);
    const hitMin = Math.round(355 * scale);
    const hitMax = Math.round(490 * scale);
    rolled.atk = rollAttr(atkMin, atkMax);
    rolled.hit = rollAttr(hitMin, hitMax);
    qualityAccum = ((rolled.atk - atkMin) / (atkMax * rBoost - atkMin)) * 55 + 30;
  } else if (item.slot === 'helmet') {
    const defMin = Math.round(54 * scale);
    const defMax = Math.round(78 * scale);
    rolled.def = rollAttr(defMin, defMax);
    rolled.atk = rollAttr(Math.round(14 * scale), Math.round(24 * scale));
    qualityAccum = ((rolled.def - defMin) / (defMax * rBoost - defMin)) * 55 + 30;
  } else if (item.slot === 'armor') {
    const defMin = Math.round(165 * scale);
    const defMax = Math.round(235 * scale);
    rolled.def = rollAttr(defMin, defMax);
    qualityAccum = ((rolled.def - defMin) / (defMax * rBoost - defMin)) * 55 + 30;
  } else if (item.slot === 'belt') {
    const hpMin = Math.round(215 * scale);
    const hpMax = Math.round(320 * scale);
    const defMin = Math.round(52 * scale);
    const defMax = Math.round(76 * scale);
    rolled.hp = rollAttr(hpMin, hpMax);
    rolled.def = rollAttr(defMin, defMax);
    qualityAccum = ((rolled.hp - hpMin) / (hpMax * rBoost - hpMin)) * 55 + 30;
  } else if (item.slot === 'boots') {
    const spdMin = Math.round(34 * scale);
    const spdMax = Math.round(52 * scale);
    const defMin = Math.round(52 * scale);
    const defMax = Math.round(75 * scale);
    rolled.spd = rollAttr(spdMin, spdMax);
    rolled.def = rollAttr(defMin, defMax);
    qualityAccum = ((rolled.spd - spdMin) / (spdMax * rBoost - spdMin)) * 55 + 30;
  } else if (item.slot === 'necklace') {
    const spMin = Math.round(125 * scale);
    const spMax = Math.round(182 * scale);
    rolled.spirit = rollAttr(spMin, spMax);
    qualityAccum = ((rolled.spirit - spMin) / (spMax * rBoost - spMin)) * 60 + 30;
  }

  // 绿字双加 (Weapons & Armor primarily)
  const statKeys: Array<keyof BaseStats> = ['vit', 'mag', 'str', 'end', 'agi'];
  const greenChance = item.slot === 'weapon' || item.slot === 'armor' ? (item.reinforced ? 0.65 : 0.45) : 0.16;
  if (Math.random() < greenChance) {
    const k1 = pick(statKeys);
    const k2 = pick(statKeys.filter((k) => k !== k1));
    const v1 = randInt(Math.round(12 * scale), Math.round(28 * scale));
    const isDouble = Math.random() < 0.65;
    rolled.bonusStats = { [k1]: v1 };
    if (isDouble) {
      rolled.bonusStats[k2] = randInt(Math.round(10 * scale), Math.round(24 * scale));
      qualityAccum += 12;
    } else {
      qualityAccum += 6;
    }
  }

  // 蓝字特效 roll (Generous solo-simulator tuning so players feel authentic thrill without 10,000 tries!)
  const effectRoll = Math.random();
  const reinforceBonus = item.reinforced ? 1.25 : 1.0;
  if (effectRoll < 0.032 * reinforceBonus) {
    rolled.specialEffect = 'wujibie'; // 无级别限制！！
    qualityAccum += 35;
  } else if (item.slot === 'belt' && effectRoll < 0.19 * reinforceBonus) {
    rolled.specialEffect = 'fennu'; // 愤怒腰带！
    qualityAccum += 25;
  } else if (item.slot === 'weapon' && effectRoll < 0.14 * reinforceBonus) {
    rolled.specialEffect = 'shenyou';
    qualityAccum += 16;
  } else if (effectRoll < 0.23 * reinforceBonus) {
    rolled.specialEffect = pick(['yongbumosun', 'jingzhi', 'jianyi']);
    qualityAccum += 14;
  }

  // 蓝字特技 roll (Independent so 双蓝字 happens!)
  const stuntRoll = Math.random();
  if (stuntRoll < 0.22 * reinforceBonus) {
    const pool = ['poxue', 'luohan', 'jingqing', 'shuiqing', 'yeshou', 'sihai', 'ruodian', 'cihang'];
    rolled.stunt = pick(pool);
    qualityAccum += 20;
  }

  // 👑 160级元身战魄打造必带 160 专属蓝字特性！(穿刺/物暴/法暴/封中/治疗!)
  if (lv >= 160) {
    const tPool: Equip160TraitId[] = ['pierce', 'phys_crit', 'mag_crit', 'seal_hit', 'heal_power'];
    rolled.trait160 = pick(tPool);
    qualityAccum += 16;
  }

  rolled.qualityScore = clamp(Math.round(qualityAccum), 35, 100);

  const unlockedAchievements: IdentifyOutcome['unlockedAchievements'] = [];
  let highlightLevel: IdentifyOutcome['highlightLevel'] = 'normal';
  let bannerText = `鉴定完成：${rolled.name}`;

  if (rolled.specialEffect === 'wujibie') {
    highlightLevel = 'mythic';
    bannerText = `⚡ 炸裂全服！【${rolled.name}】爆出神话特效「无级别限制」！！`;
    unlockedAchievements.push({
      id: 'ach_wujibie',
      title: '牛了！无级别啊',
      desc: `鉴定 ${rolled.level} 级${EQUIP_SLOTS[rolled.slot].label}时爆出【无级别限制】！`,
      points: 5,
    });
  } else if (rolled.specialEffect === 'fennu') {
    highlightLevel = 'epic';
    bannerText = `🔥 极品出炉！【${rolled.name}】爆出腰带神特效「愤怒」！`;
    unlockedAchievements.push({
      id: 'ach_fennu',
      title: '我的愤怒',
      desc: '鉴定腰带时获得特效【愤怒】',
      points: 2,
    });
  }

  if (rolled.specialEffect && rolled.stunt) {
    if (highlightLevel !== 'mythic') highlightLevel = 'epic';
    bannerText = `✨ 双蓝字降临！【${rolled.name}】同时带有【${STUNTS[rolled.stunt].name}】与【${SPECIAL_EFFECTS[rolled.specialEffect].name}】！`;
    unlockedAchievements.push({
      id: 'ach_double_blue',
      title: '一样加成 · 双蓝字',
      desc: '单件装备同时鉴定出特技与特效！',
      points: 3,
    });
  } else if (rolled.stunt && highlightLevel === 'normal') {
    const topStunts = ['luohan', 'jingqing', 'poxue', 'cihang'];
    highlightLevel = topStunts.includes(rolled.stunt) ? 'epic' : 'good';
    bannerText = `💎 蓝字大特技！【${rolled.name}】附带【${STUNTS[rolled.stunt].name}】`;
    if (topStunts.includes(rolled.stunt)) {
      unlockedAchievements.push({
        id: `ach_stunt_${rolled.stunt}`,
        title: `神技 · ${STUNTS[rolled.stunt].name}`,
        desc: `成功鉴定出顶级特技【${STUNTS[rolled.stunt].name}】`,
        points: 2,
      });
    }
  } else if (rolled.specialEffect && highlightLevel === 'normal') {
    highlightLevel = 'good';
    bannerText = `✨ 爆出蓝字特效【${SPECIAL_EFFECTS[rolled.specialEffect].name}】！`;
  } else if (rolled.qualityScore >= 82 && highlightLevel === 'normal') {
    highlightLevel = 'good';
    bannerText = `🌟 极品爆属性！【${rolled.name}】评分高达 ${rolled.qualityScore}`;
  }

  return {
    item: rolled,
    unlockedAchievements,
    highlightLevel,
    bannerText,
  };
}

export function socketGemOnEquipment(
  item: EquipmentItem,
  gemType: GemType
): { updated: EquipmentItem; costGems: number } {
  const valid = EQUIP_SLOTS[item.slot].validGems;
  if (!valid.includes(gemType)) {
    throw new Error(`${EQUIP_SLOTS[item.slot].label}不能镶嵌${GEMS[gemType].name}`);
  }
  if (item.gemType && item.gemType !== gemType && item.gemLevel > 0) {
    throw new Error(`该装备已镶嵌 ${GEMS[item.gemType].name}，请继续升级同种宝石`);
  }
  const maxLv = item.specialEffect === 'wujibie' ? 15 : item.specialEffect === 'jingzhi' ? Math.floor(item.level / 10) + 1 : Math.floor(item.level / 10);
  if (item.gemLevel >= maxLv) {
    throw new Error(`已达到最高可镶嵌锻数 (${maxLv} 锻)`);
  }
  const costGems = item.gemLevel + 1;
  return {
    updated: {
      ...item,
      gemType,
      gemLevel: item.gemLevel + 1,
    },
    costGems,
  };
}

// ============================================================
// Spirit Accessories (灵饰打造、三同鉴定与星辉石) & CBG Appraisal
// ============================================================

export function craftUnidentifiedLingShi(slot: LingShiSlot, level: number): LingShiItem {
  const meta = LINGSHI_SLOTS[slot];
  return {
    uid: uid('ls'),
    name: meta.namesByLevel[level] ?? `${level}级${meta.label}`,
    slot,
    level,
    identified: false,
    subAttrs: [],
    starLevel: 0,
    createdAt: Date.now(),
  };
}

export function identifyLingShi(item: LingShiItem): {
  item: LingShiItem;
  isTripleSame: boolean;
  bannerText: string;
  achievement?: { id: string; title: string; desc: string; points: number };
} {
  if (item.identified) return { item, isTripleSame: Boolean(item.isTripleSame), bannerText: '已鉴定' };
  const slotDef = LINGSHI_SLOTS[item.slot];
  const scale = item.level / 100;

  const rollStat = (key: LingShiStatKey, isMain = false): LingShiAttr => {
    const m = LINGSHI_STAT_META[key];
    const mult = isMain ? 1.45 : 1.0;
    const raw = randFloat(m.basePer100[0], m.basePer100[1]) * scale * mult;
    return { key, value: m.isPct ? Number(raw.toFixed(1)) : Math.round(raw) };
  };

  const mainKey = pick(slotDef.mainPool);
  const mainAttr = rollStat(mainKey, true);

  // 68% chance for 3 sub-attributes, 32% for 2 sub-attributes
  const subCount = Math.random() < 0.68 ? 3 : 2;
  const subKeys: LingShiStatKey[] = [];

  // Generous solo-simulator thrill: 9% direct triple-same burst + natural random triple chance!
  if (subCount === 3 && Math.random() < 0.09) {
    const tripleKey = pick(slotDef.subPool);
    subKeys.push(tripleKey, tripleKey, tripleKey);
  } else {
    for (let i = 0; i < subCount; i++) {
      subKeys.push(pick(slotDef.subPool));
    }
  }

  const subAttrs = subKeys.map((k) => rollStat(k, false));
  const isTripleSame = subAttrs.length === 3 && subAttrs[0].key === subAttrs[1].key && subAttrs[1].key === subAttrs[2].key;

  const updated: LingShiItem = {
    ...item,
    identified: true,
    mainAttr,
    subAttrs,
    isTripleSame,
  };

  const statName = LINGSHI_STAT_META[subAttrs[0].key].label;
  return {
    item: updated,
    isTripleSame,
    bannerText: isTripleSame
      ? `✨ 天降极品！【${updated.name}】爆出「三${statName}」一样的加成！！`
      : `鉴定灵饰：${updated.name}（${subAttrs.map((s) => LINGSHI_STAT_META[s.key].label).join('/')}）`,
    achievement: isTripleSame
      ? {
          id: `ach_triple_ls_${subAttrs[0].key}`,
          title: `一样的加成 · 三${statName}！`,
          desc: `鉴定 ${updated.level} 级${slotDef.label}【${updated.name}】爆出三条相同属性「${statName}」！`,
          points: 5,
        }
      : undefined,
  };
}

export function appraiseEquipmentCBG(eq: EquipmentItem): number {
  if (!eq.identified) return 0;
  let rmb = eq.level * 1.2 + eq.qualityScore * 3 + eq.gemLevel * 120;
  if (eq.level >= 160) rmb += 3800;
  if (eq.trait160) rmb += EQUIP_160_TRAITS[eq.trait160]?.cbgValue ?? 4500;
  if (eq.stunt) rmb += ['luohan', 'jingqing', 'cihang', 'poxue'].includes(eq.stunt) ? 2800 : 650;
  if (eq.specialEffect === 'wujibie') rmb += eq.level >= 160 ? 220000 : eq.level >= 150 ? 158000 : eq.level >= 130 ? 68000 : 18800;
  else if (eq.specialEffect === 'fennu') rmb += 4200;
  else if (eq.specialEffect) rmb += 1100;
  if (eq.specialEffect && eq.stunt) rmb = Math.round(rmb * 1.85);
  if (eq.enchantSet && eq.enchantSet !== 'none') rmb += 1600;
  if (eq.smeltBonus && eq.smeltBonus > 0) rmb += Math.round(eq.smeltBonus * 32);
  return Math.round(rmb);
}

export function enchantEquipmentWithOrb(eq: EquipmentItem, targetSet?: Exclude<EquipSetId, 'none'>): EquipmentItem {
  if (!eq.identified) throw new Error('未鉴定装备无法附魔点化');
  const pool: Array<Exclude<EquipSetId, 'none'>> = ['set_mantian', 'set_dingxin', 'set_hundun', 'set_huahun', 'set_linghou'];
  const chosen = targetSet ?? pick(pool);
  return { ...eq, enchantSet: chosen };
}

export function appraiseLingShiCBG(ls: LingShiItem): number {
  if (!ls.identified) return 0;
  let rmb = ls.level * 2 + ls.subAttrs.length * 180 + ls.starLevel * 320;
  if (ls.isTripleSame) {
    const k = ls.subAttrs[0].key;
    const premium = ['atk', 'matk', 'spd', 'hp', 'def'].includes(k);
    rmb += (ls.level >= 140 ? 68000 : 28000) * (premium ? 1.45 : 0.75);
  }
  return Math.round(rmb);
}

export function appraisePetCBG(pet: PetInstance): number {
  let rmb = 80 + Math.pow(pet.skills.length, 2.55) * 28;
  const redCount = pet.skills.filter((s) => PET_SKILLS[s]?.tier === 'high').length;
  const specCount = pet.skills.filter((s) => PET_SKILLS[s]?.tier === 'special').length;
  rmb += redCount * 240 + specCount * 2400;
  if (pet.skills.length >= 10) rmb *= 2.4;
  if (pet.isMutant) rmb *= 1.25;
  if (pet.advanced) rmb *= 1.65;
  if (pet.innerCore) rmb += pet.innerCore.level * 950;
  if (pet.advanced && pet.trait && pet.trait !== 'none') rmb += PET_TRAITS[pet.trait]?.cbgValue ?? 0;
  const effSk = getEffectivePetSkills(pet);
  const bCnt = Math.min(4, (pet.superBlessings ?? []).filter((id) => effSk.includes(id)).length);
  if (bCnt > 0) rmb += bCnt * 1200 + (bCnt >= 4 ? 1200 : 0);
  if (pet.ornaments) {
    const oTot = clamp(pet.ornaments.collar ?? 0, 0, 10) + clamp(pet.ornaments.bracer ?? 0, 0, 10) + clamp(pet.ornaments.armor ?? 0, 0, 10);
    if (oTot > 0) rmb += oTot * 150 + (oTot >= 30 ? 500 : 0); // 30/30 maxed ornaments = +¥5,000!
  }
  return Math.round(rmb);
}

export function advancePetWithYijing(pet: PetInstance): PetInstance {
  if (pet.advanced) return pet;
  return {
    ...pet,
    advanced: true,
    bookLog: ['[易经丹进阶] 灵性达到 110 大圆满！全属性暴涨 14%，激活紫金星环！', ...(pet.bookLog ?? []).slice(0, 14)],
  };
}

// ============================================================
// Initial 5-Account Squad Save Factory (单人五开豪华开局!)
// ============================================================

export function createInitialGameState(): GameState {
  const schoolOrder: SchoolId[] = ['datang', 'longgong', 'fangcun', 'huasheng', 'mowang'];
  const startLevel = 69; // 经典 69 精锐五开！

  const equipments: EquipmentItem[] = [];
  const pets: PetInstance[] = [];

  const heroes: HeroCharacter[] = schoolOrder.map((schoolId, idx) => {
    const sc = SCHOOLS[schoolId];
    const totalPts = 50 + startLevel * 5;
    const heroId = `hero_${idx}`;

    // Give each hero starter 60-level weapon + armor + necklace + belt so battle feels crisp immediately
    const starterWeapon = identifyEquipment(craftUnidentifiedEquipment('weapon', 60, true, '长安官府')).item;
    starterWeapon.equippedBy = heroId;
    if (schoolId === 'datang') {
      starterWeapon.stunt = 'poxue';
      starterWeapon.gemType = 'sun';
      starterWeapon.gemLevel = 5;
    }
    if (schoolId === 'huasheng') {
      starterWeapon.stunt = 'jingqing';
    }
    if (schoolId === 'fangcun') {
      starterWeapon.stunt = 'luohan';
    }

    const starterBelt = identifyEquipment(craftUnidentifiedEquipment('belt', 60, true, '长安官府')).item;
    starterBelt.equippedBy = heroId;
    if (schoolId === 'huasheng' || schoolId === 'fangcun') {
      starterBelt.specialEffect = 'fennu';
      starterBelt.gemType = 'black';
      starterBelt.gemLevel = 5;
    }

    const starterNeck = identifyEquipment(craftUnidentifiedEquipment('necklace', 60, true, '长安官府')).item;
    starterNeck.equippedBy = heroId;
    if (schoolId === 'longgong' || schoolId === 'mowang') {
      starterNeck.gemType = 'sarira';
      starterNeck.gemLevel = 5;
    }

    equipments.push(starterWeapon, starterBelt, starterNeck);

    // Give each hero a distinct iconic starter pet!
    let starterPet: PetInstance;
    if (idx === 0) {
      starterPet = createPet('tongzi', 72, '初始', { guaranteedSkills: ['h_bisha', 'h_lianji', 'h_xixue', 'h_touxi', 'shane'] });
      starterPet.name = '善恶莲华童';
    } else if (idx === 1) {
      starterPet = createPet('huayao', 72, '初始', { guaranteedSkills: ['xumi', 'taishan', 'h_moxin', 'h_fabao', 'h_falian'] });
      starterPet.name = '须弥丹青画魂';
    } else if (idx === 2) {
      starterPet = createPet('paopao', 72, '初始', { isMutant: true, guaranteedSkills: ['h_bisha', 'h_shenyou', 'h_xixue', 'h_minjie', 'lipi'] });
      starterPet.name = '超级泡泡';
    } else if (idx === 3) {
      starterPet = createPet('vampy', 72, '初始', { guaranteedSkills: ['h_bisha', 'h_xixue', 'h_touxi', 'h_shenyou', 'l_lianji'] });
      starterPet.name = '五技吸血鬼';
    } else {
      starterPet = createPet('huayao', 72, '初始', { guaranteedSkills: ['xumi', 'liehuo', 'h_moxin', 'h_fabao'] });
      starterPet.name = '烈火须弥画魂';
    }
    starterPet.ownerHeroId = heroId;
    pets.push(starterPet);

    const defaultAutoSkill = SCHOOL_SKILL_IDS[schoolId][0]; // 横扫 / 龙卷 / 失心 / 推气 / 飞砂

    return {
      id: heroId,
      slotIndex: idx,
      name: sc.defaultName,
      school: schoolId,
      schoolName: sc.name,
      spriteKey: sc.spriteKey,
      level: startLevel,
      exp: 0,
      baseStats: {
        vit: Math.round((totalPts * sc.defaultBuild.vit) / 100),
        mag: Math.round((totalPts * sc.defaultBuild.mag) / 100),
        str: Math.round((totalPts * sc.defaultBuild.str) / 100),
        end: Math.round((totalPts * sc.defaultBuild.end) / 100),
        agi: Math.round((totalPts * sc.defaultBuild.agi) / 100),
      },
      unspentPoints: 15,
      cultivation: 8,
      equipment: {
        weapon: starterWeapon.uid,
        belt: starterBelt.uid,
        necklace: starterNeck.uid,
      },
      activePetUid: starterPet.uid,
      autoAction: {
        type: 'skill',
        skillId: defaultAutoSkill,
      },
    };
  });

  // Add 4 awesome spare alchemy embryos (胚子) right in the pet box so players can fuse IMMEDIATELY!
  const spare1 = createPet('vampy', 65, '初始', { guaranteedSkills: ['l_bisha', 'l_lianji', 'h_yezhan', 'l_mingxiang', 'l_huigen'] });
  spare1.name = '5技已垫书吸血鬼';
  const spare2 = createPet('huayao', 65, '初始', { guaranteedSkills: ['xumi', 'taishan', 'h_fabao', 'l_fashu'] });
  spare2.name = '4技须弥画魂胚';
  const spare3 = createPet('tongzi', 65, '初始', { guaranteedSkills: ['shane', 'h_bisha', 'h_shenyou', 'l_touxi'] });
  spare3.name = '4技善恶童子胚';
  const spare4 = createPet('guiwang', 65, '初始', { guaranteedSkills: ['lipi', 'h_bisha', 'h_touxi', 'l_qugui'] });
  spare4.name = '4技力劈鬼将胚';
  pets.push(spare1, spare2, spare3, spare4);

  // Add 5 unidentified 130/150 starter items right in inventory so players can identify IMMEDIATELY!
  const unidSlots: Array<[EquipSlot, number]> = [
    ['weapon', 150],
    ['necklace', 150],
    ['belt', 130],
    ['boots', 130],
    ['armor', 130],
  ];
  for (const [slot, lv] of unidSlots) {
    equipments.push(craftUnidentifiedEquipment(slot, lv, true, '大唐御匠'));
  }

  // Add 4 starter unidentified 120/140 LingShi so players can experience "一样的加成" immediately!
  const starterLingShis: LingShiItem[] = [
    craftUnidentifiedLingShi('ring', 140),
    craftUnidentifiedLingShi('earring', 140),
    craftUnidentifiedLingShi('bracelet', 120),
    craftUnidentifiedLingShi('pendant', 120),
  ];

  return {
    version: 3,
    squadName: '长安精锐五开队',
    formation: 'tianfu',
    battleSpeed: 1,
    autoBattle: false,
    incenseEnabled: true,
    zhuaguiTask: generateZhuaguiTask(1),
    heroes,
    pets,
    equipments,
    lingshis: starterLingShis,
    inventory: {
      silver: 9800000, // 980万启动银两，尽情炼妖打书鉴军火！
      gold: 888,
      c66: 40,
      enhanceStones: 200,
      identifyScrolls: 40,
      treasureMaps: 8,
      highTreasureMaps: 2,
      fiveTreasures: 5,
      wheelTickets: 3,
      hpPills: 25,
      mpPills: 25,
      revivePills: 12,
      cleansePills: 12,
      books: {
        h_bisha: 3,
        h_touxi: 3,
        h_lianji: 2,
        h_xixue: 2,
        h_shenyou: 2,
        h_moxin: 3,
        h_fabao: 3,
        h_falian: 2,
        taishan: 2,
        l_mingxiang: 6,
        l_huigen: 6,
        l_bisha: 4,
      },
      gems: {
        sun: 20,
        agate: 20,
        sarira: 20,
        black: 20,
        radiance: 20,
        moon: 20,
      },
    },
    achievements: [],
    stats: {
      battlesWon: 0,
      battlesLost: 0,
      alchemyCount: 0,
      maxPetSkillsRolled: 5,
      booksUsed: 0,
      itemsIdentified: 0,
      wujibieCount: 0,
      petsCaptured: 0,
      zhuaguiCompleted: 0,
      tripleLingShiCount: 0,
      arenaTierCleared: 0,
    },
    updatedAt: Date.now(),
  };
}

export function generateZhuaguiTask(ring: number): ZhuaguiTask {
  const safeRing = clamp(ring, 1, 10);
  const maps: Array<Exclude<WorldMapId, 'changan'>> = ['donghai', 'dayanta', 'difu'];
  const mapId = safeRing === 10 ? 'difu' : maps[(safeRing - 1) % maps.length];

  const coordsByMap: Record<Exclude<WorldMapId, 'changan'>, Array<[number, number]>> = {
    donghai: [[465, 365], [640, 445], [530, 295], [760, 470]],
    dayanta: [[470, 380], [660, 340], [790, 445], [560, 485]],
    difu: [[495, 415], [685, 360], [820, 460], [575, 490]],
    tiangong: [[455, 395], [645, 425], [820, 395]],
    longgong: [[445, 395], [645, 435], [815, 385]],
    huaguoshan: [[445, 405], [645, 435], [820, 395]],
  };
  const [x, y] = pick(coordsByMap[mapId]);

  if (safeRing === 10) {
    return {
      ring: 10,
      ghostName: '十殿鬼尊 (第十环重赏)',
      ghostTrait: 'boss_10',
      ghostTraitLabel: '第十环首领 · 必掉高兽决或130/150强化军火！',
      speciesId: 'guiwang',
      mapId,
      x,
      y,
    };
  }

  const variants: Array<{
    name: string;
    trait: ZhuaguiTask['ghostTrait'];
    label: string;
    speciesId: string;
  }> = [
    { name: '牛头鬼王', trait: 'phys_res', label: '高物抗 · 怕法术（龙宫/魔王/须弥秒杀！）', speciesId: 'guiwang' },
    { name: '马面鬼王', trait: 'mag_res', label: '高法抗 · 怕物理（大唐横扫/善恶点杀！）', speciesId: 'vampy' },
    { name: '千年血鬼', trait: 'balanced', label: '高气血 · 攻防均衡', speciesId: 'tongzi' },
    { name: '幽魂法鬼', trait: 'speedy', label: '高敏高法 · 方寸先手封印最佳', speciesId: 'huayao' },
  ];
  const chosen = pick(variants);
  return {
    ring: safeRing,
    ghostName: chosen.name,
    ghostTrait: chosen.trait,
    ghostTraitLabel: chosen.label,
    speciesId: chosen.speciesId,
    mapId,
    x,
    y,
  };
}

export function computeSquadPower(state: GameState): number {
  let total = 0;
  const activeMount = state.activeMount ?? 'xiangyun';
  const mountLv = state.mountLevels?.[activeMount] ?? 1;
  const mountBonus = mountLv > 0 ? { id: activeMount, level: mountLv } : undefined;
  const swornLv = state.sworn?.formed ? state.sworn.level : 0;
  const tbTier: 0 | 150 | 186 = state.tempBuffs && state.tempBuffs.battlesLeft > 0 ? state.tempBuffs.tier : 0;
  for (const h of state.heroes) {
    const c = computeHeroStats(h, state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}, state.activeCostume ?? 'none', swornLv, tbTier, state.huashengLevel ?? 0, Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0), state.unlockedDyeThemes?.length ?? 0, state.child?.adopted ? state.child.arts : undefined, state.tier4Fabaos, state.cooking?.unlockedDishes, state.stats.zodiacCleared?.length ?? 0, state.antiques?.ownedIds, state.biwu?.championships ?? 0, state.pillAlchemy?.unlockedElixirs, state.honorHall?.claimedRank ?? 0, state.stats.dishaStarsCleared?.length ?? 0, getCardCodexTotalStars(state), state.stats.schoolChiefsClaimed, state.caravan?.guildLevel ?? 0, state.stats.damingCleared ?? 0, state.cixinBoard?.meritLevel ?? 0, getFormationMasteryTotal(state) - 5, state.qianyuanOrbs ?? 0, state.nobleClan?.virtues, state.penglaiMining?.miningLevel ?? 0, state.sacredTomes).combat;
    total += Math.round(c.maxHp * 0.45 + c.atk * 1.8 + c.matk * 1.8 + c.def * 1.2 + c.spd * 2.2 + h.cultivation * 180);
    if (h.activePetUid) {
      const pet = state.pets.find((p) => p.uid === h.activePetUid);
      if (pet) {
        const ps = computePetStats(pet, mountBonus, state.petBloodlines);
        total += Math.round(ps.maxHp * 0.35 + ps.atk * 1.4 + ps.matk * 1.5 + pet.skills.length * 320);
      }
    }
  }
  return total;
}

/**
 * 一键五开智能配装：根据大唐/龙宫/方寸/化生/魔王门派特性，自动为全队 5 人穿戴最高分装备与灵饰！
 */
export function autoEquipBestForSquad(state: GameState): {
  changedEquip: number;
  changedLingShi: number;
  summary: string;
} {
  const scoreEquipForSchool = (eq: EquipmentItem, school: SchoolId): number => {
    let sc = eq.level * 2 + eq.qualityScore * 3 + eq.gemLevel * 18;
    if (eq.specialEffect === 'wujibie') sc += 650;
    if (school === 'datang') {
      sc += (eq.atk ?? 0) * 3.2 + (eq.hit ?? 0) * 1.1 + (eq.bonusStats?.str ?? 0) * 6;
      if (eq.stunt === 'poxue' || eq.stunt === 'ruodian') sc += 260;
    } else if (school === 'longgong' || school === 'mowang') {
      sc += (eq.spirit ?? 0) * 4.0 + (eq.bonusStats?.mag ?? 0) * 6 + (eq.atk ?? 0) * 0.7;
    } else if (school === 'fangcun') {
      sc += (eq.spd ?? 0) * 4.5 + (eq.def ?? 0) * 1.2 + (eq.bonusStats?.agi ?? 0) * 6;
      if (eq.specialEffect === 'fennu') sc += 320;
      if (eq.stunt === 'luohan' || eq.stunt === 'jingqing') sc += 280;
    } else {
      sc += (eq.hp ?? 0) * 0.8 + (eq.def ?? 0) * 2.2 + (eq.spd ?? 0) * 2.0 + (eq.bonusStats?.vit ?? 0) * 5;
      if (eq.specialEffect === 'fennu') sc += 360;
      if (eq.stunt === 'luohan' || eq.stunt === 'jingqing' || eq.stunt === 'cihang') sc += 340;
    }
    return sc;
  };

  const scoreLingShiForSchool = (ls: LingShiItem, school: SchoolId): number => {
    let sc = ls.level * 2 + (ls.starLevel ?? 0) * 45 + (ls.isTripleSame ? 480 : 0);
    const all = [...(ls.mainAttr ? [ls.mainAttr] : []), ...ls.subAttrs];
    for (const a of all) {
      if (school === 'datang') {
        if (a.key === 'atk') sc += a.value * 8;
        else if (a.key === 'crit') sc += a.value * 45;
        else if (a.key === 'spd') sc += a.value * 4;
      } else if (school === 'longgong' || school === 'mowang') {
        if (a.key === 'matk') sc += a.value * 8;
        else if (a.key === 'mcrit') sc += a.value * 45;
        else if (a.key === 'spd') sc += a.value * 3;
      } else if (school === 'fangcun') {
        if (a.key === 'spd') sc += a.value * 10;
        else if (a.key === 'sealHit') sc += a.value * 55;
      } else {
        if (a.key === 'hp') sc += a.value * 1.4;
        else if (a.key === 'def' || a.key === 'mdef') sc += a.value * 5;
        else if (a.key === 'spd') sc += a.value * 6;
      }
      if (a.key === 'hp') sc += a.value * 0.6;
      if (a.key === 'def' || a.key === 'mdef') sc += a.value * 2;
    }
    return sc;
  };

  const prevEqMap = new Map(state.heroes.map((h) => [h.id, { ...h.equipment }]));
  const prevLsMap = new Map(state.heroes.map((h) => [h.id, { ...(h.lingshi ?? {}) }]));

  // Unassign all first cleanly, then greedily assign highest-value items per slot
  for (const eq of state.equipments) eq.equippedBy = undefined;
  for (const ls of state.lingshis ?? []) ls.equippedBy = undefined;
  for (const h of state.heroes) {
    h.equipment = {};
    h.lingshi = {};
  }

  const eqSlots: EquipSlot[] = ['weapon', 'necklace', 'belt', 'boots', 'armor', 'helmet'];
  for (const slot of eqSlots) {
    const pool = state.equipments.filter((e) => e.identified && e.slot === slot);
    const taken = new Set<string>();
    for (const h of state.heroes) {
      const best = pool
        .filter((e) => !taken.has(e.uid))
        .sort((a, b) => scoreEquipForSchool(b, h.school) - scoreEquipForSchool(a, h.school))[0];
      if (best) {
        taken.add(best.uid);
        h.equipment[slot] = best.uid;
        best.equippedBy = h.id;
      }
    }
  }

  const lsSlots: LingShiSlot[] = ['ring', 'earring', 'bracelet', 'pendant'];
  const allLs = state.lingshis ?? [];
  for (const slot of lsSlots) {
    const pool = allLs.filter((l) => l.identified && l.slot === slot);
    const taken = new Set<string>();
    for (const h of state.heroes) {
      const best = pool
        .filter((l) => !taken.has(l.uid))
        .sort((a, b) => scoreLingShiForSchool(b, h.school) - scoreLingShiForSchool(a, h.school))[0];
      if (best) {
        taken.add(best.uid);
        h.lingshi = h.lingshi ?? {};
        h.lingshi[slot] = best.uid;
        best.equippedBy = h.id;
      }
    }
  }

  let changedEquip = 0;
  let changedLingShi = 0;
  for (const h of state.heroes) {
    const oldEq = prevEqMap.get(h.id) ?? {};
    for (const sl of eqSlots) if (h.equipment[sl] !== oldEq[sl]) changedEquip += 1;
    const oldLs = prevLsMap.get(h.id) ?? {};
    for (const sl of lsSlots) if (h.lingshi?.[sl] !== oldLs[sl]) changedLingShi += 1;
  }

  return {
    changedEquip,
    changedLingShi,
    summary: `⚡ 智能配装完成！全队 5 人已按门派最优换装（更新 ${changedEquip} 件装备 + ${changedLingShi} 件灵饰），当前总战力 ${computeSquadPower(state).toLocaleString()}！`,
  };
}

export function forecastAlchemyOutcome(mainPet: PetInstance, subPet: PetInstance): {
  maxMainSkills: number;
  maxSubSkills: number;
  mainBonusInnate: number;
  subBonusInnate: number;
  specials: string[];
} {
  const merged = new Set<string>([...mainPet.skills, ...subPet.skills]);
  const mainSp = PET_SPECIES[mainPet.speciesId];
  const subSp = PET_SPECIES[subPet.speciesId];
  const mainBonusInnate = mainSp ? mainSp.innateSkills.filter((s) => !merged.has(s)).length : 0;
  const subBonusInnate = subSp ? subSp.innateSkills.filter((s) => !merged.has(s)).length : 0;
  const specials = Array.from(merged)
    .filter((id) => PET_SKILLS[id]?.tier === 'special')
    .map((id) => PET_SKILLS[id].name);
  return {
    maxMainSkills: Math.min(12, merged.size + mainBonusInnate),
    maxSubSkills: Math.min(12, merged.size + subBonusInnate),
    mainBonusInnate,
    subBonusInnate,
    specials,
  };
}

export function getCraftCost(level: number, reinforced: boolean): { silver: number; stones: number } {
  const base = CRAFT_COSTS[level] ?? CRAFT_COSTS[100];
  return {
    silver: base.bookIronSilver,
    stones: reinforced ? base.reinforceStones : 0,
  };
}

// ============================================================
// Sprint 14: Pet Yuanxiao & Zhenjing Nourishment + Squad Tactical Presets
// ============================================================

export function eatPetYuanxiao(
  pet: PetInstance,
  stat: 'atk' | 'mag' | 'hp' | 'spd'
): { updated: PetInstance; gain: number; message: string } {
  const eaten = pet.yuanxiaoEaten ?? 0;
  if (eaten >= 15) {
    return { updated: pet, gain: 0, message: `【${pet.name}】已吃满 15 枚元宵！` };
  }
  const caps = { atk: 1700, mag: 3450, hp: 6800, spd: 1700 };
  const labels = { atk: '攻击资质', mag: '法力资质', hp: '体力资质', spd: '速度资质' };
  const cur = pet.aptitudes[stat];
  const rawGain = stat === 'hp' ? 85 : stat === 'mag' ? 45 : 25;
  const nextVal = Math.min(caps[stat], cur + rawGain);
  const gain = nextVal - cur;
  const updated: PetInstance = {
    ...pet,
    yuanxiaoEaten: eaten + 1,
    aptitudes: { ...pet.aptitudes, [stat]: nextVal },
  };
  return {
    updated,
    gain,
    message: `🥟 【${pet.name}】服下梦幻元宵，${labels[stat]} +${gain}（现 ${nextVal} · 已食 ${eaten + 1}/15）！`,
  };
}

export function eatPetZhenjing(pet: PetInstance): { updated: PetInstance; gain: number; message: string } {
  const eaten = pet.zhenjingEaten ?? 0;
  if (eaten >= 5 || pet.aptitudes.growth >= 1.3) {
    return { updated: pet, gain: 0, message: `【${pet.name}】成长已达上限或已服满 5 本炼兽真经！` };
  }
  const nextGrowth = Math.min(1.3, Number((pet.aptitudes.growth + 0.008).toFixed(3)));
  const gain = Number((nextGrowth - pet.aptitudes.growth).toFixed(3));
  const updated: PetInstance = {
    ...pet,
    zhenjingEaten: eaten + 1,
    aptitudes: { ...pet.aptitudes, growth: nextGrowth },
  };
  return {
    updated,
    gain,
    message: `📜 【${pet.name}】参悟炼兽真经，成长 +${gain.toFixed(3)}（现 ${nextGrowth.toFixed(3)} · 已服 ${eaten + 1}/5）！`,
  };
}

export function applySquadPreset(state: GameState, preset: 'farm' | 'boss'): { summary: string } {
  const unlockedFabaos = new Set<FabaoId>(
    Object.entries(state.fabaoLevels ?? {})
      .filter(([, lv]) => (lv ?? 0) > 0)
      .map(([id]) => id as FabaoId)
  );
  const pickOwned = (prefs: FabaoId[]): FabaoId[] => prefs.filter((id) => unlockedFabaos.has(id)).slice(0, 2);

  if (preset === 'farm') {
    state.formation = 'tianfu';
    state.activePreset = 'farm';
    for (const h of state.heroes) {
      if (h.school === 'datang') {
        h.autoAction = { type: 'skill', skillId: 'pofu' };
        h.fabao = pickOwned(['shixuefan', 'fengdai', 'jiulizhangu']);
      } else if (h.school === 'longgong') {
        h.autoAction = { type: 'skill', skillId: 'longjuan' };
        h.fabao = pickOwned(['fulingyu', 'fengdai', 'huilingzhan']);
      } else if (h.school === 'fangcun') {
        h.autoAction = { type: 'skill', skillId: 'wulei' };
        h.fabao = pickOwned(['fengdai', 'fulingyu', 'huilingzhan']);
      } else if (h.school === 'huasheng') {
        h.autoAction = { type: 'skill', skillId: 'jiji' };
        h.fabao = pickOwned(['fengdai', 'huilingzhan', 'fulingyu']);
      } else {
        h.autoAction = { type: 'skill', skillId: 'feisha' };
        h.fabao = pickOwned(['fulingyu', 'huilingzhan', 'fengdai']);
      }
    }
    return {
      summary: '⚡ 已切至【抓鬼挂机全秒套】：天覆阵 + 五门全屏 AOE 秒怪 + 输出/抢速法宝！',
    };
  } else {
    state.formation = 'huyi';
    state.activePreset = 'boss';
    for (const h of state.heroes) {
      if (h.school === 'datang') {
        h.autoAction = { type: 'skill', skillId: 'hengsao' };
        h.fabao = pickOwned(['shixuefan', 'jinjiaxianyi', 'fengdai']);
      } else if (h.school === 'longgong') {
        h.autoAction = { type: 'skill', skillId: 'longteng' };
        h.fabao = pickOwned(['fulingyu', 'jiangmodoupeng', 'huilingzhan']);
      } else if (h.school === 'fangcun') {
        h.autoAction = { type: 'skill', skillId: 'shixin' };
        h.fabao = pickOwned(['fengdai', 'xuanhuota', 'jinjiaxianyi']);
      } else if (h.school === 'huasheng') {
        h.autoAction = { type: 'skill', skillId: 'tuiqi' };
        h.fabao = pickOwned(['xuanhuota', 'jinjiaxianyi', 'jiangmodoupeng']);
      } else {
        h.autoAction = { type: 'skill', skillId: 'sanmei' };
        h.fabao = pickOwned(['fulingyu', 'jiangmodoupeng', 'xuanhuota']);
      }
    }
    return {
      summary: '🛡️ 已切至【地煞武神坛抗压套】：虎翼阵 + 失心点杀/化生推血 + 金甲/斗篷/玄火塔！',
    };
  }
}

// ============================================================
// Sprint 15: Pet High-Tier Inner Cores & 5x Batch Alchemy
// ============================================================

export function upgradePetInnerCore(
  pet: PetInstance,
  coreId: PetInnerCoreId
): { updated: PetInstance; cost: number; level: number; message: string } {
  const def = PET_INNER_CORES[coreId];
  const sameCore = pet.innerCore?.id === coreId;
  const nextLv = sameCore ? Math.min(5, (pet.innerCore?.level ?? 0) + 1) : 1;
  const cost = Math.round(def.baseCost * (1 + (nextLv - 1) * 0.45));
  const updated: PetInstance = {
    ...pet,
    innerCore: { id: coreId, level: nextLv },
    bookLog: [`[高级内丹] ${sameCore ? '领悟升级' : '镶嵌'}【${def.name} · ${nextLv}层】！`, ...(pet.bookLog ?? []).slice(0, 14)],
  };
  return {
    updated,
    cost,
    level: nextLv,
    message: `🔮 【${pet.name}】成功${sameCore ? '领悟升级' : '镶嵌'}高级内丹【${def.name} · 第 ${nextLv}/5 层】！`,
  };
}

export interface BatchAlchemySummary {
  results: AlchemyResult[];
  bestResult: AlchemyResult;
  rebateSilver: number;
  bestIndex: number;
}

export function runBatchAlchemy5x(mainSpeciesId: string, subSpeciesId: string): BatchAlchemySummary {
  const results: AlchemyResult[] = [];
  for (let i = 0; i < 5; i++) {
    const mPet = createPet(mainSpeciesId, 65, '一车胚子', { minSkills: 4 });
    const sPet = createPet(subSpeciesId, 65, '一车胚子', { minSkills: 4 });
    results.push(performAlchemy(mPet, sPet));
  }
  const scoreRes = (r: AlchemyResult): number => {
    const specCount = r.pet.skills.filter((s) => PET_SKILLS[s]?.tier === 'special').length;
    return r.pet.skills.length * 100 + specCount * 220 + appraisePetCBG(r.pet) * 0.01;
  };
  let bestIndex = 0;
  let bestScore = -1;
  results.forEach((r, idx) => {
    const sc = scoreRes(r);
    if (sc > bestScore) {
      bestScore = sc;
      bestIndex = idx;
    }
  });
  const rebateSilver = 4 * 55000;
  return {
    results,
    bestResult: results[bestIndex],
    rebateSilver,
    bestIndex,
  };
}

// ============================================================
// Sprint 16: Junk Pet Release & Squad Bulk Gem / Star Forging
// ============================================================

export function releaseJunkPets(
  state: GameState,
  protectedUids: Set<string> = new Set()
): { releasedCount: number; refundSilver: number } {
  const activeUids = new Set(state.heroes.map((h) => h.activePetUid).filter((x): x is string => Boolean(x)));
  let releasedCount = 0;
  state.pets = state.pets.filter((p) => {
    const hasSpecial = p.skills.some((s) => PET_SKILLS[s]?.tier === 'special');
    const isProtected =
      activeUids.has(p.uid) ||
      protectedUids.has(p.uid) ||
      p.skills.length >= 5 ||
      hasSpecial ||
      p.isMutant ||
      p.advanced ||
      Boolean(p.innerCore);
    if (!isProtected) {
      releasedCount += 1;
      return false;
    }
    return true;
  });
  const refundSilver = releasedCount * 60000;
  state.inventory.silver += refundSilver;
  return { releasedCount, refundSilver };
}

export function upgradeAllEquippedGemsOneStep(state: GameState): { upgradedCount: number; totalSpent: number } {
  const slotGem: Record<EquipSlot, GemType> = {
    weapon: 'sun',
    helmet: 'sun',
    necklace: 'sarira',
    armor: 'moon',
    belt: 'radiance',
    boots: 'black',
  };
  let upgradedCount = 0;
  let totalSpent = 0;
  for (const h of state.heroes) {
    for (const [slot, uid] of Object.entries(h.equipment) as Array<[EquipSlot, string | undefined]>) {
      if (!uid) continue;
      const idx = state.equipments.findIndex((e) => e.uid === uid);
      if (idx < 0) continue;
      const eq = state.equipments[idx];
      if (!eq.identified || eq.gemLevel >= 10) continue;
      const cost = (eq.gemLevel + 1) * 45000;
      if (state.inventory.silver < cost) continue;
      const gem = eq.gemType ?? slotGem[slot];
      const { updated } = socketGemOnEquipment(eq, gem);
      state.equipments[idx] = updated;
      state.inventory.silver -= cost;
      totalSpent += cost;
      upgradedCount += 1;
    }
  }
  return { upgradedCount, totalSpent };
}

export function upgradeAllEquippedLingShiOneStep(state: GameState): { upgradedCount: number; totalSpent: number } {
  let upgradedCount = 0;
  let totalSpent = 0;
  const list = state.lingshis ?? [];
  for (const h of state.heroes) {
    for (const uid of Object.values(h.lingshi ?? {})) {
      if (!uid) continue;
      const ls = list.find((l) => l.uid === uid);
      if (!ls || !ls.identified || ls.starLevel >= 8) continue;
      const cost = 70000;
      if (state.inventory.silver < cost) continue;
      ls.starLevel += 1;
      state.inventory.silver -= cost;
      totalSpent += cost;
      upgradedCount += 1;
    }
  }
  return { upgradedCount, totalSpent };
}

// ============================================================
// Sprint 17: Chang'an Mansion Money Tree Harvest & Mount Command
// ============================================================

export function harvestMoneyTree(state: GameState): {
  silver: number;
  fiveTreasures: number;
  c66: number;
  bonusBook?: string;
  jackpot: boolean;
  summary: string;
} {
  state.estate = state.estate ?? { fengshuiLevel: 1, treeStage: 0, treesHarvested: 0, elixirClaimedCount: 0 };
  const fsMult = 1 + (state.estate.fengshuiLevel - 1) * 0.25;
  const jackpot = Math.random() < 0.26 + (state.estate.fengshuiLevel - 1) * 0.12;
  const silver = Math.round(randInt(240000, 520000) * fsMult * (jackpot ? 1.45 : 1));
  const fiveTreasures = jackpot ? 2 : 1;
  const c66 = randInt(2, 4);
  state.inventory.silver += silver;
  state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + fiveTreasures;
  state.inventory.c66 += c66;

  let bonusBook: string | undefined;
  if (jackpot) {
    bonusBook = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bonusBook] = (state.inventory.books[bonusBook] ?? 0) + 1;
  }
  state.estate.treeStage = 0;
  state.estate.treesHarvested += 1;

  const bookMsg = bonusBook ? ` + 额外爆出高级兽决【${PET_SKILLS[bonusBook].name}】！` : '';
  return {
    silver,
    fiveTreasures,
    c66,
    bonusBook,
    jackpot,
    summary: `${jackpot ? '🌟 紫气早熟特大丰收！' : '💰 摇钱树元宝雨！'}收获 ${(silver / 10000).toFixed(1)}万银两 + 五宝×${fiveTreasures} + C66×${c66}${bookMsg}`,
  };
}

export function getMountDef(id: MountId) {
  return MYTHIC_MOUNTS[id];
}

// ============================================================
// Sprint 18: 梦幻藏宝阁 (CBG) Surplus Consignment Market
// ============================================================

export function consignSurplusOnCBG(
  state: GameState,
  kind: 'pet' | 'equip' | 'lingshi',
  itemUid: string
): { soldTitle: string; rmbValue: number; silverEarned: number } {
  if (kind === 'pet') {
    const activeSet = new Set(state.heroes.map((h) => h.activePetUid).filter(Boolean));
    if (activeSet.has(itemUid)) throw new Error('出战召唤兽不可上架藏宝阁');
    const idx = state.pets.findIndex((p) => p.uid === itemUid);
    if (idx < 0) throw new Error('未找到该召唤兽');
    const pet = state.pets[idx];
    const rmbValue = appraisePetCBG(pet);
    const silverEarned = Math.max(120000, Math.min(8000000, Math.round(rmbValue * 260)));
    state.pets.splice(idx, 1);
    state.inventory.silver += silverEarned;
    return { soldTitle: `${pet.skills.length}技 ${pet.name}`, rmbValue, silverEarned };
  }
  if (kind === 'equip') {
    const idx = state.equipments.findIndex((e) => e.uid === itemUid);
    if (idx < 0) throw new Error('未找到该装备');
    const eq = state.equipments[idx];
    if (eq.equippedBy || !eq.identified) throw new Error('已穿戴或未鉴定装备不可上架藏宝阁');
    const rmbValue = appraiseEquipmentCBG(eq);
    const silverEarned = Math.max(120000, Math.min(8000000, Math.round(rmbValue * 260)));
    state.equipments.splice(idx, 1);
    state.inventory.silver += silverEarned;
    return { soldTitle: `${eq.level}级 ${eq.name}`, rmbValue, silverEarned };
  }
  const list = state.lingshis ?? [];
  const idx = list.findIndex((l) => l.uid === itemUid);
  if (idx < 0) throw new Error('未找到该灵饰');
  const ls = list[idx];
  if (ls.equippedBy || !ls.identified) throw new Error('已佩戴或未鉴定灵饰不可上架藏宝阁');
  const rmbValue = appraiseLingShiCBG(ls);
  const silverEarned = Math.max(120000, Math.min(8000000, Math.round(rmbValue * 260)));
  list.splice(idx, 1);
  state.inventory.silver += silverEarned;
  return { soldTitle: `${ls.level}级 ${ls.name}`, rmbValue, silverEarned };
}

// ============================================================
// Sprint 20: Achievement Milestone Vault & 5-Axis Squad Radar
// ============================================================

export function claimAchievementMilestone(
  state: GameState,
  targetPoints: number
): { title: string; rewardSummary: string } {
  const def = ACHIEVEMENT_MILESTONES.find((m) => m.points === targetPoints);
  if (!def) throw new Error('未知成就里程碑');
  const totalPts = state.achievements.reduce((s, a) => s + a.points, 0);
  if (totalPts < targetPoints) throw new Error('成就点数尚未达标');
  state.claimedMilestones = state.claimedMilestones ?? [];
  if (state.claimedMilestones.includes(targetPoints)) throw new Error('该里程碑宝箱已领取');

  state.claimedMilestones.push(targetPoints);
  if (targetPoints === 10) {
    state.inventory.silver += 500000;
    state.inventory.c66 += 10;
  } else if (targetPoints === 20) {
    state.inventory.silver += 800000;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 2;
  } else if (targetPoints === 35) {
    state.inventory.silver += 1500000;
    state.inventory.enhanceStones += 60;
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(craftUnidentifiedLingShi('ring', 140), craftUnidentifiedLingShi('earring', 140));
  } else if (targetPoints === 50) {
    state.inventory.silver += 2800000;
    state.equipments.unshift(craftUnidentifiedEquipment('weapon', 150, true, '成就殿堂'));
    state.inventory.books.h_bisha = (state.inventory.books.h_bisha ?? 0) + 1;
    state.inventory.books.h_moxin = (state.inventory.books.h_moxin ?? 0) + 1;
  } else if (targetPoints === 75) {
    state.inventory.silver += 5000000;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 3;
    const bossDiting = createPet('diting', 120, '成就殿堂御赐', {
      isMutant: true,
      guaranteedSkills: ['guanzhao', 'xumi', 'h_moxin', 'h_fabao', 'h_falian', 'taishan', 'liehuo', 'shuiman'],
    });
    state.pets.unshift(bossDiting);
  }
  return { title: def.name, rewardSummary: def.desc };
}

export function computeSquadRadarMetrics(state: GameState): {
  phys: number;
  magic: number;
  speed: number;
  tank: number;
  pets: number;
  raw: { phys: number; magic: number; speed: number; tank: number; pets: number };
} {
  let physSum = 0;
  let magicSum = 0;
  let speedSum = 0;
  let tankSum = 0;
  let petSum = 0;
  const activeMount = state.activeMount ?? 'xiangyun';
  const mountLv = state.mountLevels?.[activeMount] ?? 1;
  const mountBonus = mountLv > 0 ? { id: activeMount, level: mountLv } : undefined;
  const swornLv = state.sworn?.formed ? state.sworn.level : 0;
  const tbTier: 0 | 150 | 186 = state.tempBuffs && state.tempBuffs.battlesLeft > 0 ? state.tempBuffs.tier : 0;
  for (const h of state.heroes) {
    const c = computeHeroStats(h, state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}, state.activeCostume ?? 'none', swornLv, tbTier, state.huashengLevel ?? 0, Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0), state.unlockedDyeThemes?.length ?? 0, state.child?.adopted ? state.child.arts : undefined, state.tier4Fabaos, state.cooking?.unlockedDishes, state.stats.zodiacCleared?.length ?? 0, state.antiques?.ownedIds, state.biwu?.championships ?? 0, state.pillAlchemy?.unlockedElixirs, state.honorHall?.claimedRank ?? 0, state.stats.dishaStarsCleared?.length ?? 0, getCardCodexTotalStars(state), state.stats.schoolChiefsClaimed, state.caravan?.guildLevel ?? 0, state.stats.damingCleared ?? 0, state.cixinBoard?.meritLevel ?? 0, getFormationMasteryTotal(state) - 5, state.qianyuanOrbs ?? 0, state.nobleClan?.virtues, state.penglaiMining?.miningLevel ?? 0, state.sacredTomes).combat;
    physSum += c.atk;
    magicSum += c.matk;
    speedSum += c.spd;
    tankSum += c.maxHp + c.def * 2.5;
    if (h.activePetUid) {
      const p = state.pets.find((x) => x.uid === h.activePetUid);
      if (p) {
        const ps = computePetStats(p, mountBonus, state.petBloodlines);
        petSum += ps.atk + ps.matk + p.skills.length * 420;
      }
    }
  }
  return {
    phys: clamp(Math.round((physSum / 9500) * 100), 18, 100),
    magic: clamp(Math.round((magicSum / 8500) * 100), 18, 100),
    speed: clamp(Math.round((speedSum / 2600) * 100), 18, 100),
    tank: clamp(Math.round((tankSum / 28000) * 100), 18, 100),
    pets: clamp(Math.round((petSum / 32000) * 100), 18, 100),
    raw: {
      phys: Math.round(physSum),
      magic: Math.round(magicSum),
      speed: Math.round(speedSum / 5),
      tank: Math.round(tankSum / 5),
      pets: Math.round(petSum),
    },
  };
}

// ============================================================
// Sprint 21: Wandering Daoist High Beast Book Blind Boxes
// ============================================================

export function pullWanderingDaoistBooks(
  state: GameState,
  count: 1 | 5
): { pulledIds: string[]; hasMythic: boolean; cost: number } {
  const cost = count === 5 ? 1800000 : 380000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  const standardPool = [
    'h_bisha',
    'h_touxi',
    'h_lianji',
    'h_xixue',
    'h_yezhan',
    'h_shenyou',
    'h_moxin',
    'h_fabao',
    'h_falian',
    'h_minjie',
    'taishan',
    'benlei',
    'shuiman',
    'liehuo',
  ];
  const pulledIds: string[] = [];
  let hasMythic = false;
  for (let i = 0; i < count; i++) {
    const id = Math.random() < 0.16 ? 'longhun_xiao' : pick(standardPool);
    if (id === 'longhun_xiao') hasMythic = true;
    state.inventory.books[id] = (state.inventory.books[id] ?? 0) + 1;
    pulledIds.push(id);
  }
  return { pulledIds, hasMythic, cost };
}

// ============================================================
// Sprint 22: 5-School Artifact Bulk Resonance & 5x Fast-Dig Maps
// ============================================================

export function alignAllFiveArtifactsLingxi(state: GameState): { cost: number; powerAfter: number } {
  const cost = 300000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  for (const h of state.heroes) {
    const ideal =
      h.school === 'datang' ? 'red' : h.school === 'fangcun' ? 'gold' : h.school === 'huasheng' ? 'green' : 'blue';
    h.artifact = {
      level: h.artifact?.level ?? 1,
      jades: [ideal, ideal, ideal],
    };
  }
  return { cost, powerAfter: computeSquadPower(state) };
}

export interface FastDigLootCard {
  title: string;
  subtitle: string;
  kind: 'book' | 'equip' | 'lingshi' | 'pet' | 'silver' | 'mats';
  payload: string;
  jackpot: boolean;
}

export function fastDigTreasureMaps(state: GameState, isHigh: boolean, maxCount = 5): FastDigLootCard[] {
  const avail = isHigh ? state.inventory.highTreasureMaps ?? 0 : state.inventory.treasureMaps;
  const count = Math.min(maxCount, avail);
  if (count <= 0) return [];
  if (isHigh) {
    state.inventory.highTreasureMaps = avail - count;
    state.stats.highMapsDug = (state.stats.highMapsDug ?? 0) + count;
  } else {
    state.inventory.treasureMaps = avail - count;
  }

  const cards: FastDigLootCard[] = [];
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    if (isHigh) {
      if (r < 0.34) {
        const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao', 'taishan', 'shuiman']);
        state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
        cards.push({
          title: PET_SKILLS[bk].name,
          subtitle: bk === 'longhun_xiao' ? '绝世神技高兽决!' : '特赦高图红书!',
          kind: 'book',
          payload: bk,
          jackpot: true,
        });
      } else if (r < 0.58) {
        const slot = pick<EquipSlot>(['weapon', 'necklace', 'boots', 'belt']);
        const eq = craftUnidentifiedEquipment(slot, 150, true, '高级藏宝图');
        state.equipments.unshift(eq);
        cards.push({ title: `150 ${eq.name}`, subtitle: '未鉴定强化神兵!', kind: 'equip', payload: slot, jackpot: true });
      } else if (r < 0.78) {
        const lsSlot = pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']);
        const ls = craftUnidentifiedLingShi(lsSlot, 140);
        state.lingshis = state.lingshis ?? [];
        state.lingshis.unshift(ls);
        cards.push({ title: `140 ${ls.name}`, subtitle: '未鉴定140灵饰!', kind: 'lingshi', payload: lsSlot, jackpot: true });
      } else if (r < 0.90) {
        const spId = pick(['diting', 'sunwukong', 'jiuweihu', 'baize', 'qilin']);
        const baby = createPet(spId, 75, '高图幼儿园', { isMutant: true, minSkills: 5 });
        state.pets.unshift(baby);
        cards.push({
          title: `${baby.skills.length}技 ${baby.name}`,
          subtitle: '变异神兽幼儿园!',
          kind: 'pet',
          payload: PET_SPECIES[spId].spriteKey,
          jackpot: true,
        });
      } else {
        const ag = randInt(550000, 1180000);
        state.inventory.silver += ag;
        cards.push({ title: `+${(ag / 10000).toFixed(1)}万银`, subtitle: '东海龙王金库!', kind: 'silver', payload: '💰', jackpot: false });
      }
    } else {
      if (r < 0.32) {
        state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
        cards.push({ title: '五宝 ×1', subtitle: '合成高级藏宝图!', kind: 'mats', payload: '🎁', jackpot: true });
      } else if (r < 0.58) {
        const ag = randInt(95000, 220000);
        state.inventory.silver += ag;
        cards.push({ title: `+${(ag / 10000).toFixed(1)}万银`, subtitle: '长安藏宝银箱', kind: 'silver', payload: '💰', jackpot: false });
      } else if (r < 0.80) {
        state.inventory.c66 += 2;
        state.inventory.enhanceStones += 8;
        cards.push({ title: 'C66×2 强化×8', subtitle: '寻宝极品材料包', kind: 'mats', payload: '🧪', jackpot: false });
      } else {
        const bk = pick(['l_bisha', 'l_touxi', 'l_moxin', 'h_bisha']);
        state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
        cards.push({ title: PET_SKILLS[bk].name, subtitle: '宝图挖出魔兽要诀!', kind: 'book', payload: bk, jackpot: bk === 'h_bisha' });
      }
    }
  }
  return cards;
}

// ============================================================
// Sprint 23: Smart 1-Click Auto-Assign Top 5 Pets for Squad
// ============================================================

export function autoAssignBestPetsForSquad(state: GameState): {
  assignedNames: string[];
  powerAfter: number;
} {
  const activeMount = state.activeMount ?? 'xiangyun';
  const mountLv = state.mountLevels?.[activeMount] ?? 1;
  const mountBonus = mountLv > 0 ? { id: activeMount, level: mountLv } : undefined;

  const scorePetForRole = (p: PetInstance, school: SchoolId): number => {
    const ps = computePetStats(p, mountBonus, state.petBloodlines);
    const baseVal = ps.maxHp * 0.35 + ps.atk * 1.4 + ps.matk * 1.5 + p.skills.length * 320;
    const isMagicPet = p.skills.includes('guanzhao') || p.skills.includes('xumi') || ps.matk > ps.atk * 1.2;
    const roleBonus =
      (school === 'longgong' || school === 'mowang') && isMagicPet
        ? 450
        : school === 'datang' && !isMagicPet
        ? 450
        : 0;
    return baseVal + roleBonus;
  };

  const taken = new Set<string>();
  const assignedNames: string[] = [];
  for (const h of state.heroes) {
    const best = state.pets
      .filter((p) => !taken.has(p.uid))
      .sort((a, b) => scorePetForRole(b, h.school) - scorePetForRole(a, h.school))[0];
    if (best) {
      taken.add(best.uid);
      h.activePetUid = best.uid;
      best.ownerHeroId = h.id;
      assignedNames.push(`${h.name}→${best.name}(${best.skills.length}技)`);
    }
  }
  return { assignedNames, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 24: Chang'an 16-Tile Treasure Monopoly Roll & Costumes
// ============================================================

export function rollMonopolyDice(state: GameState): {
  dice: number;
  prevTile: number;
  nextTile: number;
  passedStart: boolean;
  tileLabel: string;
  rewardText: string;
  jackpot: boolean;
} {
  const cost = 100000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  state.monopoly = state.monopoly ?? { tileIndex: 0, laps: 0, totalRolls: 0 };

  const dice = randInt(1, 6);
  const prevTile = state.monopoly.tileIndex;
  const rawNext = prevTile + dice;
  const passedStart = rawNext >= 16;
  const nextTile = rawNext % 16;
  state.monopoly.tileIndex = nextTile;
  state.monopoly.totalRolls += 1;

  let lapMsg = '';
  if (passedStart) {
    state.monopoly.laps += 1;
    state.inventory.silver += 350000;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    lapMsg = `【绕完第 ${state.monopoly.laps} 圈大赏 +35万银 & 五宝×2！】`;
  }

  const tile = MONOPOLY_TILES[nextTile];
  let rewardText = '';
  let jackpot = false;
  if (tile.kind === 'start') {
    state.inventory.silver += 300000;
    rewardText = '精准落于长安起点！再获 +30万银两！';
    jackpot = true;
  } else if (tile.kind === 'silver') {
    const amt = nextTile === 7 ? 280000 : 220000;
    state.inventory.silver += amt;
    rewardText = `开启长安银库，喜获 +${(amt / 10000).toFixed(0)}万银两！`;
  } else if (tile.kind === 'fivetreasure') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    rewardText = '拾获上古五宝 ×2！';
  } else if (tile.kind === 'c66') {
    const c = nextTile === 11 ? 6 : 5;
    state.inventory.c66 += c;
    rewardText = `获得超级金柳露 ×${c}！`;
  } else if (tile.kind === 'highbook') {
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    rewardText = `爆出高级红书【${PET_SKILLS[bk].name}】！`;
    jackpot = true;
  } else if (tile.kind === 'highmap') {
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    rewardText = '获得【高级藏宝图 ×1】！';
    jackpot = true;
  } else if (tile.kind === 'lingshi') {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    rewardText = `获得 140级未鉴定灵饰【${ls.name}】！`;
    jackpot = true;
  } else if (tile.kind === 'weapon150') {
    const w = craftUnidentifiedEquipment('weapon', 150, true, '大富翁神兵阁');
    state.equipments.unshift(w);
    rewardText = `获得 150级强化未鉴定武器【${w.name}】！`;
    jackpot = true;
  } else if (tile.kind === 'wheel') {
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 2;
    rewardText = '获得【鸿运转盘券 ×2】！';
  } else if (tile.kind === 'stones') {
    const st = nextTile === 13 ? 30 : 25;
    state.inventory.enhanceStones += st;
    rewardText = `获得强化石 ×${st}！`;
  } else if (tile.kind === 'pet') {
    const spId = pick(['diting', 'sunwukong', 'jiuweihu', 'baize', 'qilin']);
    const baby = createPet(spId, 75, '大富翁奇遇', { isMutant: true, minSkills: 5 });
    state.pets.unshift(baby);
    rewardText = `奇遇收服变异 ${baby.skills.length}技【${baby.name}】！`;
    jackpot = true;
  } else {
    state.inventory.silver += 980000;
    rewardText = '踏入百万龙王金库！豪夺 +98万银两！';
    jackpot = true;
  }

  return {
    dice,
    prevTile,
    nextTile,
    passedStart,
    tileLabel: tile.label,
    rewardText: `${lapMsg}${rewardText}`,
    jackpot,
  };
}

export function getOwnedCostumesCBGValue(state: GameState): number {
  return (state.ownedCostumes ?? []).reduce((sum, cid) => {
    if (cid === 'none') return sum;
    return sum + (LIMITED_COSTUMES[cid]?.cbgValue ?? 0);
  }, 0);
}

// ============================================================
// Sprint 26: Aolai Rhythm Fishing, Squad Bulk Stat Alloc & Bulk Cult+1
// ============================================================

export interface FishingCatchResult {
  quality: 'perfect' | 'good' | 'normal';
  species: FishingSpeciesDef;
  silverGain: number;
  bonusText: string;
  isNewSpecies: boolean;
  completedCodex: boolean;
}

export function resolveFishingCatch(state: GameState, needlePos: number): FishingCatchResult {
  state.fishing = state.fishing ?? { caughtSpecies: [], totalCatches: 0, perfectCatches: 0 };
  const clamped = Math.max(0, Math.min(100, needlePos));
  const quality: 'perfect' | 'good' | 'normal' =
    clamped >= 40 && clamped <= 60 ? 'perfect' : clamped >= 22 && clamped <= 78 ? 'good' : 'normal';

  const poolIds =
    quality === 'perfect'
      ? ['golden_arowana', 'koi_lucky', 'abyss_eel', 'sunken_chest']
      : quality === 'good'
      ? FISHING_SPECIES.map((s) => s.id)
      : ['spirit_crab', 'pearl_puffer', 'abyss_eel', 'koi_lucky'];

  const uncaughtInPool = poolIds.filter((id) => !state.fishing!.caughtSpecies.includes(id));
  const chosenId =
    uncaughtInPool.length > 0 && Math.random() < (quality === 'perfect' ? 0.65 : 0.45)
      ? pick(uncaughtInPool)
      : pick(poolIds);
  const species = FISHING_SPECIES.find((s) => s.id === chosenId) ?? FISHING_SPECIES[0];

  const baseSilver = randInt(species.silverRange[0], species.silverRange[1]);
  const silverGain = Math.round(baseSilver * (quality === 'perfect' ? 1.35 : quality === 'good' ? 1.1 : 1.0));
  state.inventory.silver += silverGain;

  let bonusText = species.bonusLabel;
  if (species.id === 'spirit_crab') {
    state.inventory.hpPills += 3;
    state.inventory.cleansePills += 2;
  } else if (species.id === 'pearl_puffer') {
    state.inventory.c66 += 2;
  } else if (species.id === 'abyss_eel') {
    state.inventory.enhanceStones += 12;
  } else if (species.id === 'koi_lucky') {
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
  } else if (species.id === 'golden_arowana') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
  } else {
    if (Math.random() < 0.55) {
      const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
      state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
      bonusText = `高级魔兽要诀【${PET_SKILLS[bk].name}】！`;
    } else {
      const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(ls);
      bonusText = `140级未鉴定灵饰【${ls.name}】！`;
    }
  }

  state.fishing.totalCatches += 1;
  if (quality === 'perfect') state.fishing.perfectCatches += 1;
  const isNewSpecies = !state.fishing.caughtSpecies.includes(species.id);
  if (isNewSpecies) state.fishing.caughtSpecies.push(species.id);
  const completedCodex = state.fishing.caughtSpecies.length >= FISHING_SPECIES.length;

  return { quality, species, silverGain, bonusText, isNewSpecies, completedCodex };
}

export function autoAllocateSquadStats(state: GameState): {
  totalAllocated: number;
  heroesAllocated: number;
  powerAfter: number;
} {
  let totalAllocated = 0;
  let heroesAllocated = 0;
  for (const h of state.heroes) {
    const pts = h.unspentPoints;
    if (pts <= 0) continue;
    heroesAllocated += 1;
    totalAllocated += pts;
    const weights: Array<[keyof BaseStats, number]> =
      h.school === 'datang'
        ? [['str', 4], ['agi', 1]]
        : h.school === 'longgong' || h.school === 'mowang'
        ? [['mag', 4], ['vit', 1]]
        : h.school === 'fangcun'
        ? [['agi', 3], ['vit', 1], ['end', 1]]
        : [['vit', 2], ['end', 2], ['agi', 1]];
    const totalW = weights.reduce((s, x) => s + x[1], 0);
    let rem = pts;
    for (let i = 0; i < weights.length; i++) {
      const [statKey, w] = weights[i];
      const add = i === weights.length - 1 ? rem : Math.floor((pts * w) / totalW);
      h.baseStats[statKey] += add;
      rem -= add;
    }
    h.unspentPoints = 0;
  }
  return { totalAllocated, heroesAllocated, powerAfter: computeSquadPower(state) };
}

export function upgradeSquadCultivationOneStep(state: GameState): {
  upgradedCount: number;
  totalSpent: number;
  powerAfter: number;
} {
  let upgradedCount = 0;
  let totalSpent = 0;
  for (const h of state.heroes) {
    if (h.cultivation >= 20) continue;
    const cost = (h.cultivation + 1) * 45000;
    if (state.inventory.silver < cost) continue;
    state.inventory.silver -= cost;
    h.cultivation += 1;
    upgradedCount += 1;
    totalSpent += cost;
  }
  return { upgradedCount, totalSpent, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 27: Pet 110-Spirit Trait Washing & 12-Chamber Guild Maze
// ============================================================

export function washPetTrait(
  pet: PetInstance,
  targetTrait?: Exclude<PetTraitId, 'none'>
): { updated: PetInstance; traitDef: PetTraitDef; message: string } {
  if (!pet.advanced) {
    throw new Error('需先使用易经丹完成 110 灵性进阶，才可洗练进阶特性');
  }
  const allTraits: Array<Exclude<PetTraitId, 'none'>> = ['shunfa', 'lingren', 'lipo', 'zhengfeng', 'nijing'];
  const candidates = targetTrait ? [targetTrait] : allTraits.filter((t) => t !== pet.trait);
  const chosen = pick(candidates);
  const traitDef = PET_TRAITS[chosen];
  const msg = `[110灵性特性] ${pet.name} 成功领悟【${traitDef.icon}${traitDef.name}】：${traitDef.shortTag}！`;
  return {
    updated: {
      ...pet,
      trait: chosen,
      bookLog: [msg, ...(pet.bookLog ?? []).slice(0, 14)],
    },
    traitDef,
    message: msg,
  };
}

export function createGuildMazeFloor(floor: number, totalFloorsCleared = 0): GuildMazeState {
  const safePool: MazeTileKind[] = [
    'silver', 'silver', 'silver', 'silver',
    'treasure', 'treasure', 'treasure',
    'shrine', 'shrine',
    'scroll', 'scroll',
  ];
  // Fisher-Yates shuffle safe tiles
  for (let i = safePool.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [safePool[i], safePool[j]] = [safePool[j], safePool[i]];
  }
  const bossIdx = randInt(6, 11);
  const tiles: MazeTileState[] = [];
  let safePtr = 0;
  for (let idx = 0; idx < 12; idx++) {
    const kind: MazeTileKind = idx === bossIdx ? 'boss' : safePool[safePtr++];
    tiles.push({ index: idx, kind, revealed: false, claimed: false });
  }
  return { floor, tiles, bossDefeated: false, totalFloorsCleared };
}

export function exploreMazeTile(
  state: GameState,
  tileIndex: number
): {
  tile: MazeTileState;
  isBoss: boolean;
  rewardText: string;
  jackpot: boolean;
} {
  if (!state.guildMaze || !Array.isArray(state.guildMaze.tiles) || state.guildMaze.tiles.length !== 12) {
    state.guildMaze = createGuildMazeFloor(1, 0);
  }
  const tile = state.guildMaze.tiles[tileIndex];
  if (!tile) throw new Error('无效迷宫坐标');
  if (tile.claimed) {
    return { tile, isBoss: tile.kind === 'boss', rewardText: tile.rewardNote ?? '已探索完毕', jackpot: false };
  }
  tile.revealed = true;
  if (tile.kind === 'boss') {
    tile.rewardNote = '👹 发现帮派迷宫守护魔将！点击迎战斩获本层终极大宝箱！';
    return { tile, isBoss: true, rewardText: tile.rewardNote, jackpot: true };
  }

  tile.claimed = true;
  const floorScale = 1 + (state.guildMaze.floor - 1) * 0.15;
  let rewardText = '';
  let jackpot = false;
  if (tile.kind === 'silver') {
    const ag = Math.round(randInt(180000, 320000) * floorScale);
    state.inventory.silver += ag;
    state.inventory.enhanceStones += 8;
    rewardText = `+${(ag / 10000).toFixed(1)}万银 · 强化石×8`;
  } else if (tile.kind === 'treasure') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    state.inventory.c66 += 3;
    rewardText = '上古五宝×2 · 金柳露×3';
  } else if (tile.kind === 'shrine') {
    for (const h of state.heroes) h.exp += Math.round(120000 * floorScale);
    state.inventory.hpPills += 5;
    state.inventory.mpPills += 5;
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
    rewardText = '全队+12万经验 · 转盘券×1';
  } else {
    jackpot = true;
    if (Math.random() < 0.55) {
      const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
      state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
      rewardText = `高红书【${PET_SKILLS[bk].name}】`;
    } else {
      const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(ls);
      rewardText = `140灵饰【${ls.name}】`;
    }
  }
  tile.rewardNote = rewardText;
  return { tile, isBoss: false, rewardText, jackpot };
}

export function sweepRemainingMazeSafeTiles(state: GameState): {
  exploredCount: number;
  bossRevealed: boolean;
  highlights: string[];
} {
  if (!state.guildMaze || state.guildMaze.tiles.length !== 12) {
    state.guildMaze = createGuildMazeFloor(1, 0);
  }
  let exploredCount = 0;
  let bossRevealed = false;
  const highlights: string[] = [];
  for (const t of state.guildMaze.tiles) {
    if (t.claimed) continue;
    const res = exploreMazeTile(state, t.index);
    exploredCount += 1;
    if (res.isBoss) bossRevealed = true;
    else if (res.jackpot || highlights.length < 4) highlights.push(res.rewardText);
  }
  return { exploredCount, bossRevealed, highlights };
}

// ============================================================
// Sprint 28: Daily Activity 0..100 Chests & Courtyard Pet Pasture Feeding
// ============================================================

export function addDailyActivity(state: GameState, delta: number): number {
  state.dailyActivity = state.dailyActivity ?? { points: 0, claimedTiers: [], resetsCompleted: 0 };
  state.dailyActivity.points = clamp(state.dailyActivity.points + delta, 0, 100);
  return state.dailyActivity.points;
}

export function claimDailyActivityChest(
  state: GameState,
  tierPoints: number
): { tier: number; summary: string; jackpot: boolean } {
  state.dailyActivity = state.dailyActivity ?? { points: 0, claimedTiers: [], resetsCompleted: 0 };
  const def = DAILY_ACTIVITY_CHESTS.find((c) => c.points === tierPoints);
  if (!def) throw new Error('无效活跃度档位');
  if (state.dailyActivity.points < tierPoints) throw new Error('活跃度不足');
  if (state.dailyActivity.claimedTiers.includes(tierPoints)) throw new Error('该活跃宝箱已领取');

  state.dailyActivity.claimedTiers.push(tierPoints);
  let summary = '';
  let jackpot = false;
  if (tierPoints === 20) {
    state.inventory.silver += 250000;
    state.inventory.enhanceStones += 15;
    summary = '开启【初露锋芒铜箱】：+25万银两 + 强化石×15！';
  } else if (tierPoints === 40) {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
    state.inventory.c66 += 5;
    summary = '开启【五开勤勉银箱】：上古五宝×3 + 超级金柳露×5！';
  } else if (tierPoints === 60) {
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 2;
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    summary = `开启【盛唐鸿运金箱】：鸿运转盘券×2 + 140灵饰【${ls.name}】！`;
    jackpot = true;
  } else if (tierPoints === 80) {
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    summary = `开启【紫气东来玉箱】：高级红书【${PET_SKILLS[bk].name}】 + 高级藏宝图×1！`;
    jackpot = true;
  } else {
    state.inventory.silver += 880000;
    const w150 = craftUnidentifiedEquipment('weapon', 150, true, '活跃百点龙箱');
    state.equipments.unshift(w150);
    const spId = pick(['diting', 'baize', 'sunwukong', 'jiuweihu', 'qilin']);
    const baby = createPet(spId, 75, '活跃至尊龙箱', { isMutant: true, minSkills: 5 });
    state.pets.unshift(baby);
    summary = `开启【长安至尊龙箱】：+88万银 + 150神兵【${w150.name}】 + 变异 ${baby.skills.length}技【${baby.name}】！`;
    jackpot = true;
  }
  return { tier: tierPoints, summary, jackpot };
}

export function resetDailyActivityCycle(state: GameState): void {
  state.dailyActivity = state.dailyActivity ?? { points: 0, claimedTiers: [], resetsCompleted: 0 };
  state.dailyActivity.points = 0;
  state.dailyActivity.claimedTiers = [];
  state.dailyActivity.resetsCompleted += 1;
}

export function feedActivePetsInPasture(state: GameState): {
  fedCount: number;
  maxedCount: number;
  powerAfter: number;
} {
  const cost = 80000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  const activeUids = state.heroes.map((h) => h.activePetUid).filter((x): x is string => Boolean(x));
  let fedCount = 0;
  let maxedCount = 0;
  for (const uidVal of activeUids) {
    const p = state.pets.find((x) => x.uid === uidVal);
    if (!p) continue;
    const cur = p.intimacy ?? 20;
    if (cur < 100) {
      p.intimacy = Math.min(100, cur + 20);
      fedCount += 1;
    }
    if ((p.intimacy ?? 0) >= 100) maxedCount += 1;
  }
  if (fedCount > 0) state.inventory.silver -= cost;
  return { fedCount, maxedCount, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 29: 99 ShenDouDou -> Super Mythic Pet Exchange Palace
// ============================================================

export function exchangeShenDouDouForMythic(
  state: GameState,
  presetId: string
): { pet: PetInstance; cbgValue: number } {
  const def = SUPER_MYTHIC_EXCHANGES.find((x) => x.id === presetId);
  if (!def) throw new Error('未知的超级神兽兑换项');
  const owned = state.inventory.shenDouDou ?? 0;
  if (owned < 99) throw new Error('神兜兜不足 99 个');
  state.inventory.shenDouDou = owned - 99;

  const sp = PET_SPECIES[def.speciesId] ?? PET_SPECIES.paopao;
  const lv = Math.min(155, Math.max(125, (state.heroes[0]?.level ?? 85) + 10));
  const pet: PetInstance = {
    uid: uid('mythic'),
    speciesId: def.speciesId,
    name: def.name,
    level: lv,
    isWild: false,
    isMutant: true,
    aptitudes: {
      atk: Math.max(1620, sp.aptitudeRanges.atk[1]),
      def: Math.max(1580, sp.aptitudeRanges.def[1]),
      hp: Math.max(5800, sp.aptitudeRanges.hp[1]),
      mag: Math.max(3350, sp.aptitudeRanges.mag[1]),
      spd: Math.max(1620, sp.aptitudeRanges.spd[1]),
      growth: 1.3,
    },
    allocStats: getPetRecommendedAlloc(def.speciesId, lv, def.skills),
    skills: [...def.skills],
    advanced: true,
    trait: def.trait,
    innerCore: { id: def.innerCoreId, level: 5 },
    intimacy: 100,
    origin: '99神兜兜兑换',
    bookLog: [`[神兽兜兜殿] 消耗 99 神兜兜迎请永生【${def.name}】（1.300满成长 · 110灵性进阶 · 5层满内丹 · 满亲密）！`],
    createdAt: Date.now(),
  };

  state.pets.unshift(pet);
  if (pet.skills.length > state.stats.maxPetSkillsRolled) {
    state.stats.maxPetSkillsRolled = pet.skills.length;
  }
  return { pet, cbgValue: appraisePetCBG(pet) };
}

// ============================================================
// Sprint 30: Peach-Blossom 5-Hero Sworn Brotherhood (桃园结义)
// ============================================================

export function getSwornUpgradeCost(currentLevel: number, formed: boolean): number {
  if (!formed) return 200000;
  return 160000 + currentLevel * 45000;
}

export function getSwornSilverBonusMult(state: GameState): number {
  return state.sworn?.formed && state.sworn.level >= 8 ? 1.15 : 1.0;
}

export function getSwornCBGValue(state: GameState): number {
  if (!state.sworn?.formed) return 0;
  return state.sworn.level * 1200;
}

export function formOrUpgradeSwornBond(
  state: GameState,
  presetId?: string
): { formedNow: boolean; level: number; cost: number; groupTitle: string; powerAfter: number } {
  const preset = SWORN_PRESETS.find((p) => p.id === (presetId ?? state.sworn?.presetId)) ?? SWORN_PRESETS[0];
  const formed = Boolean(state.sworn?.formed);
  if (formed && (state.sworn?.level ?? 1) >= 10) {
    throw new Error('金兰义气已达满级 Lv.10');
  }
  const cost = getSwornUpgradeCost(state.sworn?.level ?? 0, formed);
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;

  if (!formed) {
    state.sworn = {
      formed: true,
      presetId: preset.id,
      groupTitle: preset.groupTitle,
      memberTitles: [...preset.memberTitles],
      level: 1,
    };
    return { formedNow: true, level: 1, cost, groupTitle: preset.groupTitle, powerAfter: computeSquadPower(state) };
  }
  state.sworn!.level = Math.min(10, state.sworn!.level + 1);
  return {
    formedNow: false,
    level: state.sworn!.level,
    cost,
    groupTitle: state.sworn!.groupTitle,
    powerAfter: computeSquadPower(state),
  };
}

export function switchSwornPreset(state: GameState, presetId: string): void {
  const preset = SWORN_PRESETS.find((p) => p.id === presetId);
  if (!preset) return;
  if (!state.sworn) {
    state.sworn = {
      formed: false,
      presetId: preset.id,
      groupTitle: preset.groupTitle,
      memberTitles: [...preset.memberTitles],
      level: 0,
    };
  } else {
    state.sworn.presetId = preset.id;
    state.sworn.groupTitle = preset.groupTitle;
    state.sworn.memberTitles = [...preset.memberTitles];
  }
}

// ============================================================
// Sprint 31: Tungsten Equipment Smelting Furnace (钨金装备熔炼)
// ============================================================

export function smeltEquipmentWithTungsten(item: EquipmentItem): {
  updated: EquipmentItem;
  gain: number;
  cap: number;
  crit: boolean;
  maxed: boolean;
  label: string;
} {
  if (!item.identified) throw new Error('未鉴定装备无法熔炼');
  const meta = getSmeltSlotMeta(item.slot, item.level);
  const cur = item.smeltBonus ?? 0;
  if (cur >= meta.cap) {
    return { updated: item, gain: 0, cap: meta.cap, crit: false, maxed: true, label: meta.label };
  }
  const crit = Math.random() < 0.22;
  const rawStep = randInt(meta.stepMin, meta.stepMax) * (crit ? 2 : 1);
  const nextVal = Math.min(meta.cap, cur + rawStep);
  const gain = nextVal - cur;
  return {
    updated: { ...item, smeltBonus: nextVal },
    gain,
    cap: meta.cap,
    crit,
    maxed: nextVal >= meta.cap,
    label: meta.label,
  };
}

export function bulkSmeltSquadEquipped(state: GameState): {
  smeltedCount: number;
  critCount: number;
  totalSpent: number;
  powerAfter: number;
} {
  const costPerPiece = 60000;
  let smeltedCount = 0;
  let critCount = 0;
  let totalSpent = 0;
  for (const h of state.heroes) {
    for (const eqUid of Object.values(h.equipment)) {
      if (!eqUid) continue;
      const idx = state.equipments.findIndex((e) => e.uid === eqUid);
      if (idx < 0 || !state.equipments[idx].identified) continue;
      const meta = getSmeltSlotMeta(state.equipments[idx].slot, state.equipments[idx].level);
      if ((state.equipments[idx].smeltBonus ?? 0) >= meta.cap) continue;
      if (state.inventory.silver < costPerPiece) break;
      state.inventory.silver -= costPerPiece;
      const res = smeltEquipmentWithTungsten(state.equipments[idx]);
      state.equipments[idx] = res.updated;
      smeltedCount += 1;
      totalSpent += costPerPiece;
      if (res.crit) critCount += 1;
    }
  }
  return { smeltedCount, critCount, totalSpent, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 32: 5-Color Runestone Combinations (五色符石组合阵盘)
// ============================================================

export function getRecommendedRunestoneForSchool(school: SchoolId): Exclude<RunestoneComboId, 'none'> {
  if (school === 'datang') return 'baibuchuanyang';
  if (school === 'longgong' || school === 'mowang') return 'geshandaniu';
  if (school === 'fangcun') return 'riluoxishan';
  return 'cibeiweihuai';
}

export function getRunestonesCBGValue(state: GameState): number {
  return state.heroes.reduce((sum, h) => {
    const rn = h.runestones;
    if (!rn || rn.comboId === 'none' || rn.level <= 0) return sum;
    return sum + rn.level * 800;
  }, 0);
}

export function inlayOrUpgradeHeroRunestone(
  state: GameState,
  heroId: string,
  comboId: Exclude<RunestoneComboId, 'none'>
): { heroName: string; comboName: string; level: number; cost: number; powerAfter: number } {
  const hero = state.heroes.find((h) => h.id === heroId);
  const def = RUNESTONE_COMBOS[comboId];
  if (!hero || !def) throw new Error('无效角色或符石组合');
  const cur = hero.runestones;
  const sameCombo = cur?.comboId === comboId;
  const nextLv = sameCombo ? (cur?.level ?? 0) + 1 : Math.max(1, cur?.level ?? 1);
  if (sameCombo && nextLv > 4) throw new Error('该符石组合已达满级 4 级');
  const cost = sameCombo ? 140000 * nextLv : 120000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  hero.runestones = { comboId, level: Math.min(4, nextLv) };
  return {
    heroName: hero.name,
    comboName: def.name,
    level: hero.runestones.level,
    cost,
    powerAfter: computeSquadPower(state),
  };
}

export function autoInlayAllFiveRunestones(state: GameState): {
  upgradedCount: number;
  cost: number;
  powerAfter: number;
} {
  const cost = 360000;
  const needUpgrade = state.heroes.filter((h) => !h.runestones || h.runestones.comboId === 'none' || h.runestones.level < 4);
  if (needUpgrade.length === 0) return { upgradedCount: 0, cost: 0, powerAfter: computeSquadPower(state) };
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  let upgradedCount = 0;
  for (const h of state.heroes) {
    const bestCombo = getRecommendedRunestoneForSchool(h.school);
    const curLv = h.runestones && h.runestones.comboId !== 'none' ? h.runestones.level : 0;
    if (curLv >= 4 && h.runestones?.comboId === bestCombo) continue;
    h.runestones = { comboId: bestCombo, level: Math.min(4, curLv + 1) };
    upgradedCount += 1;
  }
  return { upgradedCount, cost, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 33: Chang'an Palace 150/186-Level Temporary Talismans
// ============================================================

export function applyFullSquadTempTalismans(
  state: GameState,
  tier: 150 | 186
): { tier: 150 | 186; cost: number; battlesLeft: number; powerAfter: number } {
  const cost = tier === 186 ? 260000 : 120000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  state.tempBuffs = { tier, battlesLeft: 10 };
  return { tier, cost, battlesLeft: 10, powerAfter: computeSquadPower(state) };
}

export function consumeTempTalismanBattle(state: GameState): number {
  if (!state.tempBuffs || state.tempBuffs.battlesLeft <= 0) return 0;
  state.tempBuffs.battlesLeft = Math.max(0, state.tempBuffs.battlesLeft - 1);
  if (state.tempBuffs.battlesLeft === 0) state.tempBuffs.tier = 0;
  return state.tempBuffs.battlesLeft;
}

export function consumeTempTalismanBattleWithAutoRenew(state: GameState): {
  battlesLeft: number;
  autoRenewed: boolean;
} {
  const rem = consumeTempTalismanBattle(state);
  if (rem === 0 && state.autoRenewTalismans && state.inventory.silver >= 260000) {
    applyFullSquadTempTalismans(state, 186);
    return { battlesLeft: 10, autoRenewed: true };
  }
  return { battlesLeft: rem, autoRenewed: false };
}

// ============================================================
// Sprint 34: Cross-Server Jianhui Ranked Ladder Rewards
// ============================================================

export function claimJianhuiRankReward(
  state: GameState,
  minRating: number
): { rankName: string; summary: string; jackpot: boolean } {
  state.jianhui = state.jianhui ?? { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
  const def = JIANHUI_RANKS.find((r) => r.minRating === minRating);
  if (!def) throw new Error('无效剑会段位');
  if (state.jianhui.peakRating < minRating) throw new Error('历史最高剑会积分尚未达到该段位');
  if (state.jianhui.claimedRanks.includes(minRating)) throw new Error('该段位奖励已领取');

  state.jianhui.claimedRanks.push(minRating);
  let summary = '';
  let jackpot = false;
  if (minRating === 1000) {
    state.inventory.silver += 300000;
    state.inventory.enhanceStones += 20;
    summary = '【🥉 青铜少侠】段位礼：+30万银两 + 强化石×20！';
  } else if (minRating === 1300) {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
    summary = '【🥈 白银侠客】段位礼：上古五宝×3 + 🐉 神兜兜×8！';
  } else if (minRating === 1600) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 2;
    summary = `【🥇 黄金宗师】段位礼：140灵饰【${ls.name}】 + 转盘券×2！`;
    jackpot = true;
  } else if (minRating === 2000) {
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    summary = `【💠 铂金天尊】段位礼：高级红书【${PET_SKILLS[bk].name}】 + 高级藏宝图×1！`;
    jackpot = true;
  } else if (minRating === 2400) {
    const w150 = craftUnidentifiedEquipment('weapon', 150, true, '剑会钻石赛季');
    state.equipments.unshift(w150);
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 15;
    summary = `【💎 钻石武圣】段位礼：150强化神兵【${w150.name}】 + 🐉 神兜兜×15！`;
    jackpot = true;
  } else {
    state.inventory.silver += 1280000;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 25;
    summary = '【👑 跨服无双王者】巅峰赛季大奖：+128万银两 + 🐉 神兜兜×25！';
    jackpot = true;
  }
  return { rankName: def.name, summary, jackpot };
}

// ============================================================
// Sprint 35: Tang Treasure Memory Pair Matching Game (秘宝翻翻乐)
// ============================================================

export function createMemoryBoard(roundsCleared = 0): MemoryGameState {
  const pairIds: string[] = [];
  for (const def of MEMORY_PAIR_DEFS) {
    pairIds.push(def.id, def.id);
  }
  for (let i = pairIds.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [pairIds[i], pairIds[j]] = [pairIds[j], pairIds[i]];
  }
  const tiles: MemoryTileState[] = pairIds.map((pid, idx) => ({
    index: idx,
    pairId: pid,
    matched: false,
  }));
  return { tiles, flips: 0, pairsMatched: 0, roundsCleared };
}

export function resolveMemoryPairMatch(
  state: GameState,
  idxA: number,
  idxB: number
): { matched: boolean; clearedAll: boolean; pairName: string; rewardText: string } {
  if (!state.memoryGame || state.memoryGame.tiles.length !== 12) {
    state.memoryGame = createMemoryBoard(0);
  }
  const mg = state.memoryGame;
  const a = mg.tiles[idxA];
  const b = mg.tiles[idxB];
  if (!a || !b || idxA === idxB || a.matched || b.matched) {
    return { matched: false, clearedAll: false, pairName: '', rewardText: '' };
  }
  mg.flips += 1;
  if (a.pairId !== b.pairId) {
    return { matched: false, clearedAll: false, pairName: '', rewardText: '玉牌图案不同，请记住位置再翻！' };
  }

  a.matched = true;
  b.matched = true;
  mg.pairsMatched += 1;
  const def = MEMORY_PAIR_DEFS.find((d) => d.id === a.pairId) ?? MEMORY_PAIR_DEFS[0];

  if (a.pairId === 'diting') state.inventory.silver += 200000;
  else if (a.pairId === 'sunwukong') state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 3;
  else if (a.pairId === 'baize') state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
  else if (a.pairId === 'paopao') state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
  else if (a.pairId === 'jiuweihu') state.inventory.c66 += 4;
  else state.inventory.enhanceStones += 18;

  let clearedAll = false;
  let rewardText = `✨ 配对成功【${def.name}】！获得 ${def.rewardLabel}！`;
  if (mg.pairsMatched >= 6) {
    clearedAll = true;
    mg.roundsCleared += 1;
    state.inventory.silver += 580000;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
    rewardText = `👑 6/6 全图大满贯（${mg.flips}次配对）！再赏 +58万银 + 高级藏宝图×1 + 🐉神兜兜×8！`;
  }
  return { matched: true, clearedAll, pairName: def.name, rewardText };
}

// ============================================================
// Sprint 36: Chang'an Escort Bureau (郑镖头五开运镖护送)
// ============================================================

export function generateEscortTask(tier: 'normal' | 'gold' = 'gold'): EscortTask {
  const routes: Array<{ targetMap: Exclude<WorldMapId, 'changan'>; receiverName: string; x: number; y: number }> = [
    { targetMap: 'donghai', receiverName: '东海湾·海湾渔翁', x: 540, y: 415 },
    { targetMap: 'dayanta', receiverName: '大雁塔·护法禅师', x: 745, y: 430 },
    { targetMap: 'difu', receiverName: '幽冥地府·白无常', x: 765, y: 410 },
    { targetMap: 'tiangong', receiverName: '凌霄天宫·天兵统领', x: 645, y: 400 },
    { targetMap: 'longgong', receiverName: '东海龙宫·龟丞相', x: 655, y: 435 },
    { targetMap: 'huaguoshan', receiverName: '花果山·通臂猿猴', x: 645, y: 435 },
  ];
  const r = pick(routes);
  return {
    tier,
    targetMap: r.targetMap,
    receiverName: r.receiverName,
    x: r.x,
    y: r.y,
  };
}

export function completeEscortDelivery(
  state: GameState,
  defeatedBandits = false
): { silverGain: number; milestoneHit: boolean; completedTotal: number; summary: string } {
  const tier = state.escortTask?.tier ?? 'gold';
  const receiver = state.escortTask?.receiverName ?? '三界驿站';
  state.escortTask = null;
  state.stats.escortsCompleted = (state.stats.escortsCompleted ?? 0) + 1;
  const completedTotal = state.stats.escortsCompleted;

  const baseSilver = tier === 'gold' ? 420000 : 220000;
  const silverGain = defeatedBandits ? baseSilver * 2 : baseSilver;
  state.inventory.silver += silverGain;
  state.inventory.enhanceStones += tier === 'gold' ? 6 : 4;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + (defeatedBandits ? 4 : 2);
  if (tier === 'gold') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
  }

  let milestoneNote = '';
  const milestoneHit = completedTotal % 5 === 0;
  if (milestoneHit) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 5;
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
    milestoneNote = ` 【🏆第${completedTotal}趟金牌护法大赏：140灵饰【${ls.name}】 + 🐉神兜兜×5 + 转盘券×1！】`;
  }

  const summary = `🚚 ${defeatedBandits ? '击退劫镖山贼双倍交镖！' : '平安送达！'}交予【${receiver}】获 +${(silverGain / 10000).toFixed(0)}万银${tier === 'gold' ? ' + 五宝×1' : ''} + 🐉神兜兜×${defeatedBandits ? 4 : 2}${milestoneNote}`;
  return { silverGain, milestoneHit, completedTotal, summary };
}

// ============================================================
// Sprint 37: 6-Piece Spirit Ring Sets (天工器灵套装) & Squad Power Doctor
// ============================================================

export function getRecommendedSpiritRingForSchool(school: SchoolId): Exclude<SpiritRingSetId, 'none'> {
  if (school === 'datang') return 'fengqileiyong';
  if (school === 'longgong' || school === 'mowang') return 'jihuogongxin';
  if (school === 'fangcun') return 'jingleisuimeng';
  return 'miaoshouhuichun';
}

export function getSpiritRingCBGValue(state: GameState): number {
  return state.heroes.reduce((sum, h) => {
    const sr = h.spiritRing;
    if (!sr || sr.setId === 'none' || sr.pieces <= 0) return sum;
    const basePerPiece = sr.tier >= 3 ? 500 : sr.tier === 2 ? 320 : 180;
    return sum + sr.pieces * basePerPiece;
  }, 0);
}

export function quenchHeroSpiritRing(
  state: GameState,
  heroId: string,
  targetSetId?: Exclude<SpiritRingSetId, 'none'>
): {
  heroName: string;
  setName: string;
  pieces: number;
  tier: SpiritRingTier;
  cost: number;
  ascended: boolean;
  powerAfter: number;
} {
  const hero = state.heroes.find((h) => h.id === heroId);
  if (!hero) throw new Error('无效角色');
  const desiredSet = targetSetId ?? (hero.spiritRing && hero.spiritRing.setId !== 'none' ? hero.spiritRing.setId : getRecommendedSpiritRingForSchool(hero.school));
  const def = SPIRIT_RING_SETS[desiredSet];
  if (!def) throw new Error('无效器灵套装');

  const cur = hero.spiritRing;
  // Switch set while keeping current pieces & tier!
  if (cur && cur.setId !== 'none' && cur.setId !== desiredSet) {
    const switchCost = 80000;
    if (state.inventory.silver < switchCost) throw new Error('银两不足');
    state.inventory.silver -= switchCost;
    hero.spiritRing = { setId: desiredSet, pieces: Math.max(1, cur.pieces), tier: Math.max(1, cur.tier) as SpiritRingTier };
    return {
      heroName: hero.name,
      setName: def.name,
      pieces: hero.spiritRing.pieces,
      tier: hero.spiritRing.tier,
      cost: switchCost,
      ascended: false,
      powerAfter: computeSquadPower(state),
    };
  }

  const curPieces = cur?.pieces ?? 0;
  const curTier: SpiritRingTier = cur && curPieces > 0 ? cur.tier : 0;

  if (curPieces >= 6 && curTier >= 3) {
    throw new Error('该角色 6 件传说天工器灵已达巅峰圆满');
  }

  let cost = 90000;
  let nextPieces = curPieces;
  let nextTier: SpiritRingTier = curTier;
  let ascended = false;

  if (curPieces < 6) {
    cost = 90000;
    nextPieces = curPieces + 1;
    nextTier = Math.max(1, curTier) as SpiritRingTier;
  } else {
    cost = curTier === 1 ? 280000 : 520000;
    nextTier = (curTier + 1) as SpiritRingTier;
    ascended = true;
  }

  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  hero.spiritRing = { setId: desiredSet, pieces: nextPieces, tier: nextTier };
  return {
    heroName: hero.name,
    setName: def.name,
    pieces: nextPieces,
    tier: nextTier,
    cost,
    ascended,
    powerAfter: computeSquadPower(state),
  };
}

export function autoQuenchAllFiveSpiritRings(state: GameState): {
  upgradedCount: number;
  cost: number;
  powerAfter: number;
} {
  const needs = state.heroes.filter((h) => !h.spiritRing || h.spiritRing.pieces < 6 || h.spiritRing.tier < 3);
  if (needs.length === 0) return { upgradedCount: 0, cost: 0, powerAfter: computeSquadPower(state) };
  const cost = 320000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  let upgradedCount = 0;
  for (const h of state.heroes) {
    const sr = h.spiritRing;
    const setId = sr && sr.setId !== 'none' ? sr.setId : getRecommendedSpiritRingForSchool(h.school);
    const curPieces = sr?.pieces ?? 0;
    const curTier: SpiritRingTier = sr && curPieces > 0 ? sr.tier : 0;
    if (curPieces >= 6 && curTier >= 3) continue;
    if (curPieces < 6) {
      h.spiritRing = { setId, pieces: curPieces + 1, tier: Math.max(1, curTier) as SpiritRingTier };
    } else {
      h.spiritRing = { setId, pieces: 6, tier: Math.min(3, curTier + 1) as SpiritRingTier };
    }
    upgradedCount += 1;
  }
  return { upgradedCount, cost, powerAfter: computeSquadPower(state) };
}

export interface PowerCheckItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  pct: number;
  done: boolean;
  urgent: boolean;
  color: string;
  ctaLabel: string;
  targetModal: 'forge' | 'squad' | 'treasure' | 'quests' | 'alchemy';
  targetTab: string;
  targetSubMode?: string;
  quickAction?: 'apply_talisman_186' | 'claim_all_free_rewards';
}

export function computePowerChecklist(state: GameState): {
  overallPct: number;
  actionableCount: number;
  items: PowerCheckItem[];
} {
  // 1. 186 Temporary Talismans
  const tb = state.tempBuffs;
  const tbActive = Boolean(tb && tb.battlesLeft > 0 && tb.tier > 0);
  const tbPct = tbActive ? Math.round((tb!.battlesLeft / 10) * 100) : 0;

  // 2. 6-Piece Spirit Ring Sets (each hero: 6 pieces + 2 tier ascensions = 8 steps -> 40 total)
  const srSteps = state.heroes.reduce((s, h) => {
    const sr = h.spiritRing;
    if (!sr || sr.setId === 'none' || sr.pieces <= 0) return s;
    return s + sr.pieces + Math.max(0, sr.tier - 1);
  }, 0);
  const srPct = Math.round((srSteps / 40) * 100);
  const srPiecesTotal = state.heroes.reduce((s, h) => s + (h.spiritRing?.pieces ?? 0), 0);
  const srLegendCount = state.heroes.filter((h) => h.spiritRing && h.spiritRing.pieces >= 6 && h.spiritRing.tier >= 3).length;

  // 3. 5-Color Runestone Combinations (20 total levels)
  const runeLv = state.heroes.reduce((s, h) => s + (h.runestones && h.runestones.comboId !== 'none' ? h.runestones.level : 0), 0);
  const runePct = Math.round((runeLv / 20) * 100);

  // 4. Tungsten Smelting (equipped identified gear)
  let eqTotal = 0;
  let eqSmeltMax = 0;
  for (const h of state.heroes) {
    for (const eqUid of Object.values(h.equipment)) {
      if (!eqUid) continue;
      const eq = state.equipments.find((e) => e.uid === eqUid && e.identified);
      if (!eq) continue;
      eqTotal += 1;
      if ((eq.smeltBonus ?? 0) >= getSmeltSlotMeta(eq.slot, eq.level).cap) eqSmeltMax += 1;
    }
  }
  const smeltPct = eqTotal > 0 ? Math.round((eqSmeltMax / eqTotal) * 100) : 100;

  // 5. Divine Artifacts (25 stars + 5 triple-jade)
  const artStars = state.heroes.reduce((s, h) => s + (h.artifact?.level ?? 1), 0);
  const same3 = state.heroes.filter((h) => {
    const j = h.artifact?.jades;
    return Boolean(j && j[0] === j[1] && j[1] === j[2]);
  }).length;
  const artPct = Math.round(((artStars + same3) / 30) * 100);

  // 6. Active Pet Intimacy (5 active pets to 100)
  let petIntSum = 0;
  let petIntMax = 0;
  for (const h of state.heroes) {
    const p = state.pets.find((x) => x.uid === h.activePetUid);
    const val = Math.min(100, p?.intimacy ?? 0);
    petIntSum += val;
    if (val >= 100) petIntMax += 1;
  }
  const intPct = Math.round((petIntSum / 500) * 100);

  // 7. Peach-Blossom Sworn Brotherhood (Lv.0..10)
  const swLv = state.sworn?.formed ? state.sworn.level : 0;
  const swPct = Math.round((swLv / 10) * 100);

  // 8. Unclaimed Free Chests & Harvests
  const da = state.dailyActivity ?? { points: 0, claimedTiers: [], resetsCompleted: 0 };
  const dailyReady = DAILY_ACTIVITY_CHESTS.filter((c) => da.points >= c.points && !da.claimedTiers.includes(c.points)).length;
  const achPts = state.achievements.reduce((s, a) => s + a.points, 0);
  const achReady = ACHIEVEMENT_MILESTONES.filter((m) => achPts >= m.points && !(state.claimedMilestones ?? []).includes(m.points)).length;
  const jh = state.jianhui ?? { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
  const jhReady = JIANHUI_RANKS.filter((r) => jh.peakRating >= r.minRating && !jh.claimedRanks.includes(r.minRating)).length;
  const treeReady = (state.estate?.treeStage ?? 1) === 3 ? 1 : 0;
  const totalFreeReady = dailyReady + achReady + jhReady + treeReady;

  const freeTarget: { modal: PowerCheckItem['targetModal']; tab: string } =
    dailyReady > 0
      ? { modal: 'quests', tab: 'pve' }
      : jhReady > 0
      ? { modal: 'quests', tab: 'arena' }
      : achReady > 0
      ? { modal: 'squad', tab: 'codex' }
      : { modal: 'treasure', tab: 'estate' };

  // 9. Super Zhongling Gem Sets (40 total levels across 5 heroes)
  const zlTotal = state.heroes.reduce((s, h) => s + (h.zhongling && h.zhongling.setId !== 'none' ? h.zhongling.level : 0), 0);
  const zlPct = Math.round((zlTotal / 40) * 100);

  // 10. Five-School Meridians (all school nodes unlocked)
  const totalMeridians = state.heroes.reduce((s, h) => s + (SCHOOL_MERIDIAN_IDS[h.school]?.length ?? 3), 0);
  const unlockedMeridians = state.heroes.reduce((s, h) => s + (h.meridians?.length ?? 0), 0);
  const medPct = totalMeridians > 0 ? Math.round((unlockedMeridians / totalMeridians) * 100) : 100;

  // 11. Huasheng Lv.1..9 Golden Lotus Ascension
  const hsLv = clamp(state.huashengLevel ?? 0, 0, 9);
  const hsPct = Math.round((hsLv / 9) * 100);

  // 12. Active 5 Pets 4-Super-Blessing Coverage
  let petBlessSum = 0;
  let petBlessCap = 0;
  let petFourBlessCnt = 0;
  for (const h of state.heroes) {
    const p = state.pets.find((x) => x.uid === h.activePetUid);
    const cap = p ? Math.min(4, p.skills.length) : 4;
    const cnt = Math.min(cap, p ? (p.superBlessings ?? []).filter((id) => p.skills.includes(id)).length : 0);
    petBlessSum += cnt;
    petBlessCap += cap;
    if (p && cap > 0 && cnt >= cap) petFourBlessCnt += 1;
  }
  const petBlessPct = petBlessCap > 0 ? Math.round((petBlessSum / petBlessCap) * 100) : 0;

  // 13. Tier-4 Imperial Fabaos (45 total layers across 5 fabaos)
  const t4Map = state.tier4Fabaos ?? {};
  const t4TotalLv = (Object.keys(TIER4_FABAOS) as Tier4FabaoId[]).reduce((s, id) => s + clamp(t4Map[id] ?? 0, 0, 9), 0);
  const t4Pct = Math.round((t4TotalLv / 45) * 100);

  // 14. Immortal Child Six-Arts (60 total arts)
  const childArts = getChildTotalArts(state);
  const childPct = Math.round((childArts / 60) * 100);

  // 15. ShengSiJie 1..9 Epic Pagoda (peak cleared floors)
  const peakSsj = clamp(Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0), 0, 9);
  const ssjPct = Math.round((peakSsj / 9) * 100);

  const items: PowerCheckItem[] = [
    {
      id: 'talismans',
      icon: '📜',
      title: '186级六道临时符',
      subtitle: tbActive ? `${tb!.tier}级生效中 · 剩 ${tb!.battlesLeft}/10 场` : '未打临时符（一键+6,500+战力！）',
      pct: tbPct,
      done: tbActive && tb!.battlesLeft >= 3,
      urgent: !tbActive,
      color: '#fde047',
      ctaLabel: tbActive && tb!.battlesLeft >= 3 ? '✅ 已生效' : '⚡ 一键打186符(26万)',
      targetModal: 'squad',
      targetTab: 'paperdoll',
      quickAction: tbActive && tb!.battlesLeft >= 3 ? undefined : 'apply_talisman_186',
    },
    {
      id: 'spiritring',
      icon: '🔮',
      title: '天工六件器灵套装',
      subtitle: `已淬 ${srPiecesTotal}/30 颗 · 传说满套 ${srLegendCount}/5 人`,
      pct: srPct,
      done: srSteps >= 40,
      urgent: srPiecesTotal < 10,
      color: '#c084fc',
      ctaLabel: srSteps >= 40 ? '✅ 全传说圆满' : '🚀 前往淬炼器灵',
      targetModal: 'forge',
      targetTab: 'artifact',
    },
    {
      id: 'runestones',
      icon: '💎',
      title: '五色符石组合阵盘',
      subtitle: `总等级 Lv.${runeLv}/20 · 实战穿透/法爆`,
      pct: runePct,
      done: runeLv >= 20,
      urgent: runeLv < 10,
      color: '#38bdf8',
      ctaLabel: runeLv >= 20 ? '✅ 20级大圆满' : '🚀 前往镶嵌符石',
      targetModal: 'forge',
      targetTab: 'runes',
    },
    {
      id: 'smelt',
      icon: '🔥',
      title: '八卦钨金熔炼炉',
      subtitle: `穿戴神装满熔 ${eqSmeltMax}/${eqTotal} 件`,
      pct: smeltPct,
      done: eqTotal > 0 && eqSmeltMax >= eqTotal,
      urgent: smeltPct < 50,
      color: '#fb923c',
      ctaLabel: eqTotal > 0 && eqSmeltMax >= eqTotal ? '✅ 全件满熔' : '🚀 前往一键熔炼',
      targetModal: 'forge',
      targetTab: 'smelt',
    },
    {
      id: 'artifact',
      icon: '🏺',
      title: '五门本命神器灵犀',
      subtitle: `神器 ${artStars}/25★ · 三同色共鸣 ${same3}/5 门`,
      pct: artPct,
      done: artStars >= 25 && same3 >= 5,
      urgent: same3 < 5,
      color: '#f59e0b',
      ctaLabel: artStars >= 25 && same3 >= 5 ? '✅ 五星三同色' : '🚀 升星洗灵犀',
      targetModal: 'forge',
      targetTab: 'artifact',
    },
    {
      id: 'intimacy',
      icon: '💖',
      title: '庭院五宠亲密度',
      subtitle: `满100心意相通 ${petIntMax}/5 宠 (+5%全属性)`,
      pct: intPct,
      done: petIntMax >= 5,
      urgent: petIntMax < 5,
      color: '#f472b6',
      ctaLabel: petIntMax >= 5 ? '✅ 心意相通满' : '🚀 前往豪宅喂养',
      targetModal: 'treasure',
      targetTab: 'estate',
    },
    {
      id: 'sworn',
      icon: '🏮',
      title: '桃园结拜金兰谱',
      subtitle: swLv > 0 ? `金兰 Lv.${swLv}/10（满级+¥12,000）` : '尚未结拜五开金兰',
      pct: swPct,
      done: swLv >= 10,
      urgent: swLv < 10,
      color: '#ef4444',
      ctaLabel: swLv >= 10 ? '✅ 义震三界满' : '🚀 前往桃园结义',
      targetModal: 'squad',
      targetTab: 'sworn',
    },
    {
      id: 'zhongling',
      icon: '💎',
      title: '超级钟灵石套装',
      subtitle: `总等级 Lv.${zlTotal}/40 · 163/心源/健步/血气`,
      pct: zlPct,
      done: zlTotal >= 40,
      urgent: zlTotal < 15,
      color: '#f472b6',
      ctaLabel: zlTotal >= 40 ? '✅ 8级套装圆满' : '🚀 前往镶嵌钟灵石',
      targetModal: 'forge',
      targetTab: 'lingshi',
      targetSubMode: 'zhongling',
    },
    {
      id: 'meridians',
      icon: '🌟',
      title: '五门奇经八脉',
      subtitle: `已打通 ${unlockedMeridians}/${totalMeridians} 脉 · 开局百怒与暴击`,
      pct: medPct,
      done: unlockedMeridians >= totalMeridians,
      urgent: unlockedMeridians < totalMeridians,
      color: '#fde047',
      ctaLabel: unlockedMeridians >= totalMeridians ? '✅ 全脉已贯通' : '🚀 前往打通经脉',
      targetModal: 'squad',
      targetTab: 'paperdoll',
    },
    {
      id: 'huasheng',
      icon: '🪷',
      title: '化圣渡劫九层金莲',
      subtitle: `当前化圣 ${hsLv}/9 层 · 全属性 +${(hsLv * 2.2).toFixed(1)}% (+¥${(hsLv * 3000).toLocaleString()})`,
      pct: hsPct,
      done: hsLv >= 9,
      urgent: hsLv < 3,
      color: '#f59e0b',
      ctaLabel: hsLv >= 9 ? '✅ 九层天尊圆满' : '🪷 前往渡劫化圣',
      targetModal: 'squad',
      targetTab: 'stars',
      targetSubMode: 'huasheng',
    },
    {
      id: 'petblessing',
      icon: '🌟',
      title: '出战宠四赐福洗练',
      subtitle: `四赐福神宠 ${petFourBlessCnt}/5 只 · 双攻+12%/+¥6,000`,
      pct: petBlessPct,
      done: petFourBlessCnt >= 5,
      urgent: petFourBlessCnt < 2,
      color: '#fde047',
      ctaLabel: petFourBlessCnt >= 5 ? '✅ 五宠全四赐福' : '🔥 前往炼妖洗赐福',
      targetModal: 'alchemy',
      targetTab: 'main',
    },
    {
      id: 'tier4fabao',
      icon: '👑',
      title: '四级至尊法宝殿',
      subtitle: `五件四级神宝 ${t4TotalLv}/45 层 · +¥${getTier4FabaoCBGValue(state).toLocaleString()}`,
      pct: t4Pct,
      done: t4TotalLv >= 45,
      urgent: t4TotalLv < 15,
      color: '#fbbf24',
      ctaLabel: t4TotalLv >= 45 ? '✅ 五宝全9层' : '👑 炼化四级法宝',
      targetModal: 'squad',
      targetTab: 'fabao',
      targetSubMode: 'tier4',
    },
    {
      id: 'child',
      icon: '👶',
      title: '六艺毕业仙童阁',
      subtitle: `六艺修为 ${childArts}/60 · 战中助阵 (+¥${getImmortalChildCBGValue(state).toLocaleString()})`,
      pct: childPct,
      done: childArts >= 60,
      urgent: childArts < 24,
      color: '#2dd4bf',
      ctaLabel: childArts >= 60 ? '✅ 六艺成年毕业' : '👶 前往养育神童',
      targetModal: 'squad',
      targetTab: 'sworn',
      targetSubMode: 'child',
    },
    {
      id: 'shengsijie',
      icon: '🗼',
      title: '生死劫九重宝塔',
      subtitle: `最高破劫 ${peakSsj}/9 关 · 双攻+${(peakSsj * 0.6).toFixed(1)}% (+¥${(peakSsj * 2000).toLocaleString()})`,
      pct: ssjPct,
      done: peakSsj >= 9,
      urgent: peakSsj < 3,
      color: '#facc15',
      ctaLabel: peakSsj >= 9 ? '✅ 九劫通天满' : '🗼 前往渡生死劫',
      targetModal: 'quests',
      targetTab: 'worldboss',
      targetSubMode: 'shengsijie',
    },
    {
      id: 'rewards',
      icon: '🎁',
      title: '免费待领宝箱与福利',
      subtitle: totalFreeReady > 0 ? `活跃${dailyReady} · 剑会${jhReady} · 成就${achReady} · 摇钱树${treeReady}` : '当前所有免费宝箱均已领取！',
      pct: totalFreeReady === 0 ? 100 : Math.max(15, 100 - totalFreeReady * 18),
      done: totalFreeReady === 0,
      urgent: totalFreeReady > 0,
      color: '#4ade80',
      ctaLabel: totalFreeReady > 0 ? `🎁 一键全领 ${totalFreeReady} 项!` : '✅ 已全领完',
      targetModal: freeTarget.modal,
      targetTab: freeTarget.tab,
      quickAction: totalFreeReady > 0 ? 'claim_all_free_rewards' : undefined,
    },
  ];

  const overallPct = Math.round(items.reduce((s, it) => s + it.pct, 0) / items.length);
  const actionableCount = items.filter((it) => !it.done).length;
  return { overallPct, actionableCount, items };
}

// ============================================================
// Sprint 38: 3v3 Mythic Pet Beast Arena (三界宠王斗兽台)
// ============================================================

export function getPetArenaLineupPets(state: GameState): PetInstance[] {
  const chosen: PetInstance[] = [];
  const used = new Set<string>();
  for (const pid of state.petArenaLineup ?? []) {
    if (chosen.length >= 3) break;
    const found = state.pets.find((p) => p.uid === pid);
    if (found && !used.has(found.uid)) {
      chosen.push(found);
      used.add(found.uid);
    }
  }
  const ranked = [...state.pets].sort((a, b) => appraisePetCBG(b) - appraisePetCBG(a));
  for (const p of ranked) {
    if (chosen.length >= 3) break;
    if (!used.has(p.uid)) {
      chosen.push(p);
      used.add(p.uid);
    }
  }
  return chosen;
}

export function setPetArenaSlot(state: GameState, slotIdx: 0 | 1 | 2, petUid: string): PetInstance[] {
  if (!state.pets.some((p) => p.uid === petUid)) throw new Error('未找到该召唤兽');
  const current = getPetArenaLineupPets(state).map((p) => p.uid);
  while (current.length < 3) current.push(petUid);
  const existingIdx = current.indexOf(petUid);
  if (existingIdx !== -1 && existingIdx !== slotIdx) {
    current[existingIdx] = current[slotIdx];
  }
  current[slotIdx] = petUid;
  state.petArenaLineup = current.slice(0, 3);
  return getPetArenaLineupPets(state);
}

// ============================================================
// Sprint 39: Chang'an Bandit Raid Defense & 5-Hero Optimal Transform Cards
// ============================================================

export function getOptimalTransformCardForSchool(school: SchoolId): Exclude<TransformCardId, 'none'> {
  if (school === 'datang') return 'guiwang_card';
  if (school === 'longgong' || school === 'mowang') return 'huayao_card';
  if (school === 'fangcun') return 'fenghuang_card';
  return 'longgui_card';
}

export function applyOptimalTransformCardsForSquad(state: GameState): {
  appliedCount: number;
  cost: number;
  powerAfter: number;
} {
  const needs = state.heroes.filter((h) => h.transformCard !== getOptimalTransformCardForSchool(h.school));
  if (needs.length === 0) return { appliedCount: 0, cost: 0, powerAfter: computeSquadPower(state) };
  const cost = 240000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  let appliedCount = 0;
  for (const h of state.heroes) {
    const best = getOptimalTransformCardForSchool(h.school);
    if (h.transformCard !== best) {
      h.transformCard = best;
      appliedCount += 1;
    }
  }
  return { appliedCount, cost, powerAfter: computeSquadPower(state) };
}

export function startChanganBanditRaid(state: GameState): BanditRaidState {
  const prevCleared = state.banditRaid?.totalRaidsCleared ?? 0;
  const raid: BanditRaidState = {
    active: true,
    totalRaidsCleared: prevCleared,
    raiders: [
      { id: 'raider_1', name: '👹 强盗先锋·夜蝠帮众', speciesId: 'vampy', x: 472, y: 312 },
      { id: 'raider_2', name: '🪓 劫财刀斧手·雷鸟贼', speciesId: 'leiniaoren', x: 752, y: 492 },
      { id: 'raider_3', name: '👑 强盗大头目·修罗贼王', speciesId: 'guiwang', isBoss: true, x: 585, y: 405 },
    ],
  };
  state.banditRaid = raid;
  return raid;
}

export function resolveBanditRaiderDefeated(
  state: GameState,
  raiderId?: string
): {
  raiderName: string;
  remaining: number;
  raidCleared: boolean;
  silverGain: number;
  summary: string;
} {
  if (!state.banditRaid || state.banditRaid.raiders.length === 0) {
    return { raiderName: '帮派强盗', remaining: 0, raidCleared: false, silverGain: 0, summary: '' };
  }
  const idx = raiderId
    ? state.banditRaid.raiders.findIndex((r) => r.id === raiderId)
    : 0;
  const targetIdx = idx >= 0 ? idx : 0;
  const [removed] = state.banditRaid.raiders.splice(targetIdx, 1);

  let silverGain = 280000;
  state.inventory.silver += silverGain;
  state.inventory.sectContrib = (state.inventory.sectContrib ?? 0) + 35;
  state.inventory.enhanceStones += 8;

  const remaining = state.banditRaid.raiders.length;
  let raidCleared = false;
  let summary = `🚨 清剿【${removed.name}】大捷！+28万银 + 门派贡献×35 + 强化石×8（长安城还剩 ${remaining}/3 伙强盗）`;

  if (remaining === 0) {
    raidCleared = true;
    state.banditRaid.active = false;
    state.banditRaid.totalRaidsCleared += 1;
    silverGain += 880000;
    state.inventory.silver += 880000;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 6;
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    summary = `🎆 【长安守城全胜大赏！】彻底击退全部强盗！+88万银 + 140灵饰【${ls.name}】 + 高级红书【${PET_SKILLS[bk].name}】 + 🐉神兜兜×6！`;
  }
  return { raiderName: removed.name, remaining, raidCleared, silverGain, summary };
}

// ============================================================
// Sprint 40: Equipment Blue-Text Blessing Reroll & Dragon Palace 4x4 Pearl Diving
// ============================================================

export function rerollEquipmentBlueText(eq: EquipmentItem): {
  updated: EquipmentItem;
  isWujibie: boolean;
  isDoubleBlue: boolean;
  summary: string;
} {
  if (!eq.identified) throw new Error('未鉴定装备无法洗练蓝字');
  const validEffects = Object.values(SPECIAL_EFFECTS)
    .filter((ef) => !ef.slotRestriction || ef.slotRestriction.includes(eq.slot))
    .map((ef) => ef.id);
  const allStunts = Object.keys(STUNTS);

  const roll = Math.random();
  let nextEffect: string | undefined;
  let nextStunt: string | undefined;

  if (roll < 0.42) {
    // 42% Dual-Blue Jackpot (特效 + 特技双蓝字!)
    nextEffect = Math.random() < 0.32 ? 'wujibie' : pick(validEffects);
    nextStunt = pick(allStunts);
  } else if (roll < 0.72) {
    nextEffect = Math.random() < 0.28 ? 'wujibie' : pick(validEffects);
  } else {
    nextStunt = pick(allStunts);
  }

  const isWujibie = nextEffect === 'wujibie';
  const isDoubleBlue = Boolean(nextEffect && nextStunt);
  const scoreBoost = isWujibie ? 98 : isDoubleBlue ? 94 : Math.max(eq.qualityScore, 82);
  const updated: EquipmentItem = {
    ...eq,
    specialEffect: nextEffect,
    stunt: nextStunt,
    qualityScore: Math.max(eq.qualityScore, scoreBoost),
  };

  const tags: string[] = [];
  if (nextEffect) tags.push(`【${SPECIAL_EFFECTS[nextEffect].name}】`);
  if (nextStunt) tags.push(`【${STUNTS[nextStunt].name}】`);
  const summary = isWujibie && isDoubleBlue
    ? `👑 逆天出货！双蓝字无级别神装 ${tags.join(' + ')}！`
    : isWujibie
    ? `🌟 紫气冲天！洗出绝世特效【无级别限制】！`
    : isDoubleBlue
    ? `💎 欧气爆棚！洗出极品双蓝字 ${tags.join(' + ')}！`
    : `✨ 天命祈福成功！获得蓝字 ${tags.join('')}！`;

  return { updated, isWujibie, isDoubleBlue, summary };
}

export function createSeaDivingBoard(kingsFound = 0, totalDives = 0): SeaDivingState {
  const pool: SeaShellKind[] = [
    'pearl_king',
    'five_treasure', 'five_treasure',
    'doudou', 'doudou', 'doudou',
    'gold_chest', 'gold_chest', 'gold_chest', 'gold_chest',
    'coral', 'coral', 'coral', 'coral', 'coral', 'coral',
  ];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const kingIndex = pool.indexOf('pearl_king');
  const shells: SeaShellTile[] = pool.map((kind, index) => ({ index, kind, opened: false }));
  return { shells, kingIndex, kingsFound, totalDives };
}

export function getSeaRadarDistance(fromIdx: number, kingIdx: number): number {
  const r1 = Math.floor(fromIdx / 4);
  const c1 = fromIdx % 4;
  const r2 = Math.floor(kingIdx / 4);
  const c2 = kingIdx % 4;
  return Math.abs(r1 - r2) + Math.abs(c1 - c2);
}

export function diveSeaShell(
  state: GameState,
  index: number,
  freeCost = false
): {
  kind: SeaShellKind;
  foundKing: boolean;
  radarDist: number;
  summary: string;
} {
  if (!state.seaDiving || state.seaDiving.shells.length !== 16) {
    state.seaDiving = createSeaDivingBoard(0, 0);
  }
  const sd = state.seaDiving;
  const tile = sd.shells[index];
  if (!tile || tile.opened) throw new Error('该珊瑚贝已开启');
  if (!freeCost) {
    if (state.inventory.silver < 80000) throw new Error('银两不足（潜海寻珠需 8 万银两）');
    state.inventory.silver -= 80000;
  }

  tile.opened = true;
  sd.totalDives += 1;
  const radarDist = getSeaRadarDistance(index, sd.kingIndex);
  let foundKing = false;
  let summary = '';

  if (tile.kind === 'pearl_king') {
    foundKing = true;
    sd.kingsFound += 1;
    state.inventory.silver += 1200000;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
    tile.note = '👑 夜明珠 +120万!';
    summary = '👑 【东海龙王夜明珠！】豪夺 +120万银 + 高级藏宝图×1 + 🐉神兜兜×8！可立即免费潜入下片深海宝礁！';
  } else if (tile.kind === 'five_treasure') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    state.inventory.enhanceStones += 12;
    tile.note = '💎 五宝×2 +石×12';
    summary = `💎 掘出避水五宝珠！+五宝×2 + 强化石×12（🧭 声呐探测：距龙王夜明珠仅 ${radarDist} 格！）`;
  } else if (tile.kind === 'doudou') {
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 3;
    state.inventory.c66 += 3;
    tile.note = '🐉 兜兜×3 +C66×3';
    summary = `🐉 发现龙宫神兜兜贝！+🐉神兜兜×3 + C66×3（🧭 声呐探测：距龙王夜明珠仅 ${radarDist} 格！）`;
  } else if (tile.kind === 'gold_chest') {
    state.inventory.silver += 220000;
    tile.note = '💰 沉船 +22万银';
    summary = `💰 开启沉船古金币箱！+22万银两（🧭 声呐探测：距龙王夜明珠仅 ${radarDist} 格！）`;
  } else {
    state.inventory.silver += 100000;
    state.inventory.enhanceStones += 4;
    tile.note = '🫧 珊瑚 +10万银';
    summary = `🫧 拾得璀璨珊瑚珠！+10万银 + 强化石×4（🧭 声呐探测：距龙王夜明珠仅 ${radarDist} 格！）`;
  }
  return { kind: tile.kind, foundKing, radarDist, summary };
}

export function diveFiveSeaShells(state: GameState): {
  openedCount: number;
  foundKing: boolean;
  bestRadarDist: number;
  summary: string;
} {
  if (!state.seaDiving || state.seaDiving.shells.length !== 16) {
    state.seaDiving = createSeaDivingBoard(0, 0);
  }
  if (state.seaDiving.shells[state.seaDiving.kingIndex]?.opened) {
    state.seaDiving = createSeaDivingBoard(state.seaDiving.kingsFound, state.seaDiving.totalDives);
  }
  const unopened = state.seaDiving.shells.filter((s) => !s.opened);
  if (unopened.length === 0) {
    state.seaDiving = createSeaDivingBoard(state.seaDiving.kingsFound, state.seaDiving.totalDives);
  }
  const cost = 350000;
  if (state.inventory.silver < cost) throw new Error('银两不足（避水珠五连潜需 35 万银两）');
  state.inventory.silver -= cost;

  let openedCount = 0;
  let foundKing = false;
  let bestRadarDist = 9;
  const highlights: string[] = [];

  for (let i = 0; i < 5; i++) {
    const rem = state.seaDiving.shells.filter((s) => !s.opened);
    if (rem.length === 0) break;
    const picked = pick(rem);
    const res = diveSeaShell(state, picked.index, true);
    openedCount += 1;
    if (res.radarDist < bestRadarDist) bestRadarDist = res.radarDist;
    highlights.push(state.seaDiving.shells[picked.index].note ?? '');
    if (res.foundKing) {
      foundKing = true;
      break;
    }
  }

  const summary = foundKing
    ? `👑 五连潜一举挖出【东海龙王夜明珠】（共开 ${openedCount} 贝）！+120万银 + 高级藏宝图 + 🐉神兜兜×8！`
    : `🌊 避水珠五连潜收获（${openedCount} 贝）：${highlights.join(' / ')} ｜ 🧭 最近距龙王夜明珠仅 ${bestRadarDist} 格！`;
  return { openedCount, foundKing, bestRadarDist, summary };
}

// ============================================================
// Sprint 41: Auto-Book Pet to Full-Red (一键智能打全红) & Squad 5-Star Potential Resonance
// ============================================================

export interface AutoFullRedResult {
  updated: PetInstance;
  booksSlapped: number;
  silverSpent: number;
  isFullRed: boolean;
  remainingLow: number;
  droppedSpecial: boolean;
  cbgBefore: number;
  cbgAfter: number;
  summary: string;
}

export function autoBookPetToFullRed(
  pet: PetInstance,
  silverBudget: number,
  ownedBooks: Record<string, number> = {}
): AutoFullRedResult {
  const cbgBefore = appraisePetCBG(pet);
  const lowCountOf = (p: PetInstance) => p.skills.filter((s) => PET_SKILLS[s]?.tier === 'low').length;
  if (lowCountOf(pet) === 0) {
    return {
      updated: pet,
      booksSlapped: 0,
      silverSpent: 0,
      isFullRed: true,
      remainingLow: 0,
      droppedSpecial: false,
      cbgBefore,
      cbgAfter: cbgBefore,
      summary: `🔥 【${pet.name}】已经是全红极品神宠，无需再打书！`,
    };
  }

  const isMagicPet = pet.skills.some((s) => ['xumi', 'guanzhao', 'taishan', 'liehuo', 'shuiman', 'benlei', 'longhun_xiao', 'chuqibuyi'].includes(s));
  const preferredPool = isMagicPet
    ? ['h_moxin', 'h_fabao', 'h_falian', 'h_shenyou', 'h_minjie', 'h_fangyu', 'taishan', 'liehuo', 'shuiman', 'benlei', 'h_yezhan', 'h_touxi', 'h_bisha']
    : ['h_bisha', 'h_touxi', 'h_lianji', 'h_xixue', 'h_yezhan', 'h_shenyou', 'h_minjie', 'h_fangyu', 'h_moxin', 'h_fabao', 'h_falian', 'taishan'];

  let current = pet;
  let booksSlapped = 0;
  let silverSpent = 0;
  let droppedSpecial = false;

  for (let step = 0; step < 26; step++) {
    if (lowCountOf(current) === 0) break;
    const candidate = preferredPool.find((id) => !current.skills.includes(id) && PET_SKILLS[id]);
    if (!candidate) break;

    const hasStock = (ownedBooks[candidate] ?? 0) > 0;
    const unitCost = hasStock ? 0 : Math.round(PET_SKILLS[candidate].bookPrice * 0.75);
    if (silverSpent + unitCost > silverBudget) break;

    if (hasStock) ownedBooks[candidate] = (ownedBooks[candidate] ?? 1) - 1;
    const res = slapBookOnPet(current, candidate, current.lockedSkillId);
    current = res.updated;
    booksSlapped += 1;
    silverSpent += unitCost;
    if (res.droppedSpecial) {
      droppedSpecial = true;
      break;
    }
  }

  const remainingLow = lowCountOf(current);
  const isFullRed = remainingLow === 0;
  const cbgAfter = appraisePetCBG(current);
  const summary =
    booksSlapped === 0
      ? '银两不足或暂无可替换的高级红书'
      : isFullRed
      ? `🔥 【全红毕业！】连打 ${booksSlapped} 本高兽决成功打成全红【${current.name}】！藏宝阁 ¥${cbgBefore.toLocaleString()} → ¥${cbgAfter.toLocaleString()}！`
      : droppedSpecial
      ? `💔 打入第 ${booksSlapped} 本红书时意外顶掉未锁定特殊技能，已及时止损（剩余 ${remainingLow} 蓝）！`
      : `📕 已连打 ${booksSlapped} 本高兽决（剩余 ${remainingLow} 本蓝书），藏宝阁 ¥${cbgBefore.toLocaleString()} → ¥${cbgAfter.toLocaleString()}！`;

  return {
    updated: current,
    booksSlapped,
    silverSpent,
    isFullRed,
    remainingLow,
    droppedSpecial,
    cbgBefore,
    cbgAfter,
    summary,
  };
}

export function autoCondenseSquadPotentialStars(state: GameState): {
  heroesUpgraded: number;
  cost: number;
  powerAfter: number;
} {
  const starKeys: Array<keyof BaseStats> = ['vit', 'mag', 'str', 'end', 'agi'];
  const needs = state.heroes.filter((h) => starKeys.some((k) => (h.potentialStars?.[k] ?? 0) < 20));
  if (needs.length === 0) return { heroesUpgraded: 0, cost: 0, powerAfter: computeSquadPower(state) };
  const cost = 1800000;
  if (state.inventory.silver < cost) throw new Error('银两不足（全队一键五行凝果需 180 万银两）');
  state.inventory.silver -= cost;
  let heroesUpgraded = 0;
  for (const h of state.heroes) {
    h.potentialStars = h.potentialStars ?? {};
    let changed = false;
    for (const k of starKeys) {
      const cur = h.potentialStars[k] ?? 0;
      if (cur < 20) {
        h.potentialStars[k] = Math.min(20, cur + 5);
        changed = true;
      }
    }
    if (changed) heroesUpgraded += 1;
  }
  return { heroesUpgraded, cost, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 42: Guild War 3-Lane Flag Capture & Bulk Guild Skills +1
// ============================================================

export function claimGuildWarSeasonChest(state: GameState): {
  season: number;
  seasonsWon: number;
  summary: string;
} {
  state.guildWar = state.guildWar ?? { season: 1, captured: [], chestClaimed: false, seasonsWon: 0 };
  const gw = state.guildWar;
  if (gw.captured.length < 3) throw new Error('需先夺下北路箭塔、中路粮仓与敌帮帅旗全部 3 面战旗');
  if (gw.chestClaimed) throw new Error('本届帮派联赛冠军分红箱已领取');

  gw.chestClaimed = true;
  gw.seasonsWon += 1;
  state.inventory.silver += 1500000;
  state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 10;
  state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 2;
  const w150 = craftUnidentifiedEquipment('weapon', 150, true, `帮派联赛第${gw.season}届冠军`);
  state.equipments.unshift(w150);

  return {
    season: gw.season,
    seasonsWon: gw.seasonsWon,
    summary: `🏆 【第${gw.season}届帮派联赛总冠军分红！】+150万银 + 150强化神兵【${w150.name}】 + 高级藏宝图×1 + 🐉神兜兜×10 + 转盘券×2！`,
  };
}

export function startNextGuildWarSeason(state: GameState): { season: number } {
  const prev = state.guildWar ?? { season: 1, captured: [] as GuildWarNodeId[], chestClaimed: false, seasonsWon: 0 };
  state.guildWar = {
    season: prev.season + 1,
    captured: [],
    chestClaimed: false,
    seasonsWon: prev.seasonsWon,
  };
  return { season: state.guildWar.season };
}

export function upgradeAllGuildSkillsOneStep(state: GameState): {
  upgradedCount: number;
  totalSpent: number;
  powerAfter: number;
} {
  state.guildSkills = state.guildSkills ?? {};
  const maxLv = 20;
  let upgradedCount = 0;
  let totalSpent = 0;
  for (const gs of Object.values(GUILD_SKILLS)) {
    const lv = state.guildSkills[gs.id] ?? 0;
    if (lv >= maxLv) continue;
    const cost = Math.round(gs.costPerLevel * (1 + lv * 0.25));
    if (state.inventory.silver < cost) continue;
    state.inventory.silver -= cost;
    state.guildSkills[gs.id] = lv + 1;
    totalSpent += cost;
    upgradedCount += 1;
  }
  return { upgradedCount, totalSpent, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 43: Tang Palace Lantern Wishing Festival & 5-Hero Full Meridians
// ============================================================

export function createLanternFestivalBoard(roundsCleared = 0): LanternFestivalState {
  const titles = ['金龙祥瑞宫灯', '凤求凰琉璃灯', '聚宝金蟾宫灯', '紫霄仙鹤宫灯', '灵兽招财花灯', '玉兔青莲仙灯'];
  const prizes: LanternPrizeKind[] = ['supreme', 'five_treasure', 'high_book', 'lingshi140', 'silver_pot', 'c66_pack'];
  for (let i = prizes.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [prizes[i], prizes[j]] = [prizes[j], prizes[i]];
  }
  const lanterns: LanternTileState[] = titles.map((title, index) => ({
    index,
    title,
    prize: prizes[index],
    lit: false,
  }));
  return { lanterns, roundsCleared };
}

export function lightPalaceLantern(
  state: GameState,
  index: number,
  freeCost = false
): {
  prize: LanternPrizeKind;
  allLit: boolean;
  jackpot: boolean;
  summary: string;
} {
  if (!state.lanternFestival || state.lanternFestival.lanterns.length !== 6) {
    state.lanternFestival = createLanternFestivalBoard(0);
  }
  const lf = state.lanternFestival;
  const tile = lf.lanterns[index];
  if (!tile || tile.lit) throw new Error('该宫灯已点亮');
  if (!freeCost) {
    if (state.inventory.silver < 100000) throw new Error('银两不足（点亮宫灯需 10 万银两）');
    state.inventory.silver -= 100000;
  }

  tile.lit = true;
  let jackpot = false;
  let summary = '';
  if (tile.prize === 'supreme') {
    jackpot = true;
    state.inventory.silver += 880000;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 6;
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
    tile.rewardNote = '👑 上上签 +88万+6兜兜!';
    summary = `👑 【${tile.title} · 上上签龙腾盛世！】+88万银 + 🐉神兜兜×6 + 转盘券×1！`;
  } else if (tile.prize === 'high_book') {
    jackpot = true;
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    state.inventory.c66 += 4;
    tile.rewardNote = `📕 ${PET_SKILLS[bk].name}`;
    summary = `📕 【${tile.title} · 鸿运签！】喜得高级红书【${PET_SKILLS[bk].name}】 + C66×4！`;
  } else if (tile.prize === 'lingshi140') {
    jackpot = true;
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    state.inventory.silver += 250000;
    tile.rewardNote = `💍 140灵饰 +25万`;
    summary = `💍 【${tile.title} · 瑞气签！】140级未鉴定灵饰【${ls.name}】 + 25万银！`;
  } else if (tile.prize === 'five_treasure') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
    state.inventory.enhanceStones += 16;
    tile.rewardNote = '💎 五宝×3 +石×16';
    summary = `💎 【${tile.title} · 大吉签！】上古五宝×3 + 强化石×16！`;
  } else if (tile.prize === 'silver_pot') {
    state.inventory.silver += 360000;
    state.inventory.enhanceStones += 10;
    tile.rewardNote = '💰 元宝 +36万银';
    summary = `💰 【${tile.title} · 财源签！】+36万银两 + 强化石×10！`;
  } else {
    state.inventory.c66 += 6;
    state.inventory.silver += 220000;
    tile.rewardNote = '🧪 C66×6 +22万';
    summary = `🧪 【${tile.title} · 仙露签！】超级金柳露×6 + 22万银！`;
  }

  const allLit = lf.lanterns.every((l) => l.lit);
  if (allLit) {
    lf.roundsCleared += 1;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 5;
    summary += ' 🎆 【满堂彩 6/6 全灯齐明！额外赏 高级藏宝图×1 + 🐉神兜兜×5！】';
  }
  return { prize: tile.prize, allLit, jackpot, summary };
}

export function lightAllPalaceLanterns(state: GameState): {
  litCount: number;
  allLit: boolean;
  summary: string;
} {
  if (!state.lanternFestival || state.lanternFestival.lanterns.length !== 6 || state.lanternFestival.lanterns.every((l) => l.lit)) {
    state.lanternFestival = createLanternFestivalBoard(state.lanternFestival?.roundsCleared ?? 0);
  }
  const unlit = state.lanternFestival.lanterns.filter((l) => !l.lit);
  const cost = Math.min(480000, unlit.length * 80000);
  if (state.inventory.silver < cost) throw new Error(`银两不足（一键点亮剩余 ${unlit.length} 盏宫灯需 ${Math.round(cost / 10000)} 万银两）`);
  state.inventory.silver -= cost;

  let litCount = 0;
  let allLit = false;
  const notes: string[] = [];
  for (const tile of unlit) {
    const res = lightPalaceLantern(state, tile.index, true);
    litCount += 1;
    if (res.allLit) allLit = true;
    if (tile.rewardNote) notes.push(tile.rewardNote);
  }
  return {
    litCount,
    allLit,
    summary: `🎆 盛唐上元满堂彩（点亮 ${litCount} 盏宫灯）：${notes.join(' / ')} + 满堂大赏【高级藏宝图×1 + 🐉神兜兜×5】！`,
  };
}

export function getRemainingMeridiansCost(state: GameState): { remainingNodes: number; discountedCost: number } {
  let remainingNodes = 0;
  let rawCost = 0;
  for (const h of state.heroes) {
    const unlocked = h.meridians ?? [];
    for (const mid of SCHOOL_MERIDIAN_IDS[h.school] ?? []) {
      if (!unlocked.includes(mid)) {
        remainingNodes += 1;
        rawCost += MERIDIANS[mid]?.costSilver ?? 180000;
      }
    }
  }
  return { remainingNodes, discountedCost: Math.round(rawCost * 0.72) };
}

export function unlockAllMeridiansForSquad(state: GameState): {
  unlockedCount: number;
  cost: number;
  powerAfter: number;
} {
  const { remainingNodes, discountedCost } = getRemainingMeridiansCost(state);
  if (remainingNodes === 0) return { unlockedCount: 0, cost: 0, powerAfter: computeSquadPower(state) };
  if (state.inventory.silver < discountedCost) {
    throw new Error(`银两不足（一键贯通剩余 ${remainingNodes} 条经脉需 ${Math.round(discountedCost / 10000)} 万银两）`);
  }
  state.inventory.silver -= discountedCost;
  let unlockedCount = 0;
  for (const h of state.heroes) {
    h.meridians = h.meridians ?? [];
    for (const mid of SCHOOL_MERIDIAN_IDS[h.school] ?? []) {
      if (!h.meridians.includes(mid)) {
        h.meridians.push(mid);
        unlockedCount += 1;
      }
    }
  }
  return { unlockedCount, cost: discountedCost, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 44: Super LingShi Zhongling Gem Sets (163/心源/健步如飞/血气方刚)
// ============================================================

export function getRecommendedZhonglingForSchool(school: SchoolId): Exclude<ZhonglingSetId, 'none'> {
  if (school === 'datang') return 'zl_163';
  if (school === 'longgong' || school === 'mowang') return 'zl_xinyuan';
  if (school === 'fangcun') return 'zl_jianbu';
  return 'zl_xueqi';
}

export function getZhonglingCBGValue(state: GameState): number {
  return state.heroes.reduce((sum, h) => {
    const zl = h.zhongling;
    if (!zl || zl.setId === 'none' || zl.level <= 0) return sum;
    return sum + zl.level * 500;
  }, 0);
}

export function upgradeHeroZhongling(
  state: GameState,
  heroId: string,
  setId: Exclude<ZhonglingSetId, 'none'>
): { heroName: string; setName: string; level: number; cost: number; powerAfter: number } {
  const hero = state.heroes.find((h) => h.id === heroId);
  const def = ZHONGLING_SETS[setId];
  if (!hero || !def) throw new Error('无效角色或钟灵石套装');
  const cur = hero.zhongling;
  const sameSet = cur?.setId === setId;
  const nextLv = sameSet ? (cur?.level ?? 0) + 1 : Math.max(1, cur?.level ?? 1);
  if (sameSet && nextLv > 8) throw new Error('该钟灵石套装已达顶级 8 级圆满');
  const cost = sameSet ? 100000 * nextLv : 90000;
  if (state.inventory.silver < cost) throw new Error('银两不足');
  state.inventory.silver -= cost;
  hero.zhongling = { setId, level: Math.min(8, nextLv) };
  return {
    heroName: hero.name,
    setName: def.name,
    level: hero.zhongling.level,
    cost,
    powerAfter: computeSquadPower(state),
  };
}

export function autoUpgradeAllFiveZhongling(state: GameState): {
  upgradedCount: number;
  cost: number;
  powerAfter: number;
} {
  const needs = state.heroes.filter((h) => !h.zhongling || h.zhongling.setId === 'none' || h.zhongling.level < 8);
  if (needs.length === 0) return { upgradedCount: 0, cost: 0, powerAfter: computeSquadPower(state) };
  const cost = 360000;
  if (state.inventory.silver < cost) throw new Error('银两不足（五开钟灵石齐升+1级需 36 万银两）');
  state.inventory.silver -= cost;
  let upgradedCount = 0;
  for (const h of state.heroes) {
    const setId = h.zhongling && h.zhongling.setId !== 'none' ? h.zhongling.setId : getRecommendedZhonglingForSchool(h.school);
    const curLv = h.zhongling && h.zhongling.setId !== 'none' ? h.zhongling.level : 0;
    if (curLv >= 8) continue;
    h.zhongling = { setId, level: Math.min(8, curLv + 1) };
    upgradedCount += 1;
  }
  return { upgradedCount, cost, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 46: Huasheng Lv.1..9 Golden Lotus Saint Ascension (化圣九层渡劫)
// ============================================================

export function getHuashengCBGValue(state: GameState): number {
  return clamp(state.huashengLevel ?? 0, 0, 9) * 3000;
}

export function ascendHuashengLayer(state: GameState): {
  level: number;
  tierName: string;
  cost: number;
  milestoneReward: string;
  powerAfter: number;
} {
  const cur = clamp(state.huashengLevel ?? 0, 0, 9);
  if (cur >= 9) throw new Error('已证道巅峰【化圣九层 · 天尊】，功德圆满！');
  const nextDef = HUASHENG_TIERS[cur];
  if (state.inventory.silver < nextDef.cost) {
    throw new Error(`银两不足（渡劫突破【${nextDef.name}】需 ${Math.round(nextDef.cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= nextDef.cost;
  state.huashengLevel = nextDef.level;

  let milestoneReward = '';
  if (nextDef.level === 3) {
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 5;
    milestoneReward = '🎁 三层天劫贺礼：🐉 神兜兜×5！';
  } else if (nextDef.level === 6) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
    milestoneReward = `🎁 六层天劫贺礼：💍 140级灵饰【${ls.name}】 + 🐉 神兜兜×8！`;
  } else if (nextDef.level === 9) {
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 2;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 15;
    state.equippedTitle = '三界化圣九重天';
    milestoneReward = '👑 【九重证道大赏！】🌟 高级藏宝图×2 + 🐉 神兜兜×15 + 自动佩戴绝版头衔【三界化圣九重天】！';
  }

  return {
    level: nextDef.level,
    tierName: nextDef.name,
    cost: nextDef.cost,
    milestoneReward,
    powerAfter: computeSquadPower(state),
  };
}

// ============================================================
// Sprint 47: Pet 4-Super-Blessing System (召唤兽四赐福洗练)
// ============================================================

export function rollPetSuperBlessings(
  pet: PetInstance,
  guaranteeFour = false
): {
  updated: PetInstance;
  blessedIds: string[];
  blessedNames: string[];
  isFourBlessing: boolean;
  cbgBefore: number;
  cbgAfter: number;
  summary: string;
} {
  const cbgBefore = appraisePetCBG(pet);
  const effSkills = getEffectivePetSkills(pet);
  const eligible = effSkills.filter((id) => {
    const t = PET_SKILLS[id]?.tier;
    return t === 'high' || t === 'special';
  });
  const pool = eligible.length > 0 ? [...eligible] : [...effSkills];
  if (pool.length === 0) throw new Error('该召唤兽暂无可赐福技能');

  for (let i = pool.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  let count = Math.min(4, pool.length);
  if (!guaranteeFour && pool.length >= 2) {
    const r = Math.random();
    count = r < 0.36 ? Math.min(4, pool.length) : r < 0.72 ? Math.min(3, pool.length) : Math.min(2, pool.length);
  }

  const blessedIds = pool.slice(0, count);
  const updated: PetInstance = { ...pet, superBlessings: blessedIds };
  const blessedNames = blessedIds.map((id) => `超·${PET_SKILLS[id]?.name ?? id}`);
  const isFourBlessing = blessedIds.length >= 4;
  const cbgAfter = appraisePetCBG(updated);
  const summary = isFourBlessing
    ? `👑 【四赐福极品诞生！】${updated.name} 激活四超级赐福【${blessedNames.join(' / ')}】，双攻+12%·双暴+6%，估价 ¥${cbgBefore.toLocaleString()} → ¥${cbgAfter.toLocaleString()}！`
    : `🌟 【${blessedIds.length}赐福成功！】${updated.name} 获得超级赐福【${blessedNames.join(' / ')}】，估价 ¥${cbgBefore.toLocaleString()} → ¥${cbgAfter.toLocaleString()}！`;

  return { updated, blessedIds, blessedNames, isFourBlessing, cbgBefore, cbgAfter, summary };
}

// ============================================================
// Sprint 48: 2.5D Chang'an Sky Red-Envelope Rain (天降财神红包雨)
// ============================================================

export function launchRedEnvelopeRain(
  state: GameState,
  freeTrigger = false
): { waveCount: number; kingIndex: number; cost: number } {
  const cost = freeTrigger ? 0 : 120000;
  if (cost > 0 && state.inventory.silver < cost) {
    throw new Error('银两不足（祈降长安财神红包雨需 12 万银两）');
  }
  if (cost > 0) state.inventory.silver -= cost;
  const waveCount = freeTrigger ? 3 : 6;
  const kingIndex = randInt(0, waveCount - 1);
  return { waveCount, kingIndex, cost };
}

export function claimSkyRedEnvelopeReward(
  state: GameState,
  isGoldenKing = false
): {
  silverGain: number;
  isKing: boolean;
  label: string;
  summary: string;
  totalClaimed: number;
} {
  state.stats.redEnvelopesClaimed = (state.stats.redEnvelopesClaimed ?? 0) + 1;
  const totalClaimed = state.stats.redEnvelopesClaimed;

  if (isGoldenKing) {
    const silverGain = 220000;
    state.inventory.silver += silverGain;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 2;
    state.inventory.c66 += 2;
    const hitMap = Math.random() < 0.35;
    if (hitMap) state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    const label = hitMap ? '👑 金顶红包 +22万 +高图 +2兜兜!' : '👑 金顶大红包 +22万 +2兜兜 +2C66!';
    return {
      silverGain,
      isKing: true,
      label,
      summary: `👑 【天降金顶财神大红包！】抢获 +22万银两 + 🐉神兜兜×2 + C66×2${hitMap ? ' + 🌟高级藏宝图×1' : ''}！`,
      totalClaimed,
    };
  }

  const r = Math.random();
  if (r < 0.34) {
    const silverGain = randInt(65000, 115000);
    state.inventory.silver += silverGain;
    return {
      silverGain,
      isKing: false,
      label: `🧧 财神红包 +${(silverGain / 10000).toFixed(1)}万银!`,
      summary: `🧧 抢到长安财神红包！获得 +${(silverGain / 10000).toFixed(1)}万银两！`,
      totalClaimed,
    };
  }
  if (r < 0.62) {
    const silverGain = 55000;
    state.inventory.silver += silverGain;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 1;
    return {
      silverGain,
      isKing: false,
      label: '🧧 祥瑞红包 +5.5万 +🐉兜兜×1!',
      summary: '🧧 抢到祥瑞红包！获得 +5.5万银两 + 🐉神兜兜×1！',
      totalClaimed,
    };
  }
  if (r < 0.84) {
    const silverGain = 50000;
    state.inventory.silver += silverGain;
    state.inventory.enhanceStones += 6;
    return {
      silverGain,
      isKing: false,
      label: '🧧 鸿运红包 +5万 +💎石×6!',
      summary: '🧧 抢到鸿运红包！获得 +5万银两 + 强化石×6！',
      totalClaimed,
    };
  }
  const silverGain = 60000;
  state.inventory.silver += silverGain;
  state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
  return {
    silverGain,
    isKing: false,
    label: '🧧 五宝红包 +6万 +💎五宝×1!',
    summary: '🧧 抢到五宝大吉红包！获得 +6万银两 + 稀世五宝×1！',
    totalClaimed,
  };
}

// ============================================================
// Sprint 49: ShengSiJie 1..9 Epic Boss Pagoda (生死劫九重渡劫宝塔)
// ============================================================

export function getShengSiJieCBGValue(state: GameState): number {
  const peak = Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0);
  return clamp(peak, 0, 9) * 2000;
}

export function resolveShengSiJieVictory(
  state: GameState,
  floor: number
): {
  floor: number;
  floorName: string;
  milestoneDrop: string;
  completedFullRun: boolean;
  nextFloorId?: BattleEncounterId;
} {
  const def = SHENGSIJIE_FLOORS.find((f) => f.floor === floor) ?? SHENGSIJIE_FLOORS[0];
  const cur = state.stats.shengsijieCleared ?? 0;
  if (floor > cur) state.stats.shengsijieCleared = floor;
  const best = Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0);
  state.stats.shengsijieBestCleared = best;

  let milestoneDrop = '';
  let completedFullRun = false;

  if (floor === 1) {
    state.inventory.enhanceStones += 10;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 2;
    milestoneDrop = '🪷 禅心劫赏：强化石×10 + 🐉神兜兜×2';
  } else if (floor === 2) {
    state.inventory.c66 += 4;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 2;
    milestoneDrop = '⚡ 雷霆劫赏：超级金柳露×4 + 🐉神兜兜×2';
  } else if (floor === 3) {
    const eq130 = craftUnidentifiedEquipment(pick<EquipSlot>(['weapon', 'necklace', 'belt', 'boots']), 130, true, '生死劫·孔雀明王');
    state.equipments.unshift(eq130);
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 4;
    milestoneDrop = `🦚 【三关大赏！】130强化神兵【${eq130.name}】 + 五宝×2 + 🐉神兜兜×4！`;
  } else if (floor === 4) {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 3;
    milestoneDrop = '🦊 青丘魅劫赏：五宝×2 + 🐉神兜兜×3';
  } else if (floor === 5) {
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 4;
    milestoneDrop = '🐵 齐天战劫赏：鸿运转盘券×1 + 🐉神兜兜×4';
  } else if (floor === 6) {
    const ls140 = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls140);
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
    milestoneDrop = `👹 【六关鬼尊大赏！】140灵饰【${ls140.name}】 + 高兽决【${PET_SKILLS[bk].name}】 + 🐉神兜兜×8！`;
  } else if (floor === 7) {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 6;
    milestoneDrop = '🪕 持国天王赏：五宝×3 + 🐉神兜兜×6';
  } else if (floor === 8) {
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
    milestoneDrop = '👁️ 混沌谛听赏：🌟高级藏宝图×1 + 🐉神兜兜×8';
  } else if (floor >= 9) {
    completedFullRun = true;
    state.stats.shengsijieCycles = (state.stats.shengsijieCycles ?? 0) + 1;
    const eq150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '生死劫九关·娑罗天尊')).item);
    state.equipments.unshift(eq150);
    const bk = pick(['h_bisha', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 15;
    state.equippedTitle = '生死劫·九劫通天';
    milestoneDrop = `👑 【九劫通天终极大赏！】150附魔神兵【${eq150.name}】 + 高兽决【${PET_SKILLS[bk].name}】 + 高级宝图×1 + 🐉神兜兜×15！`;
  }

  const nextFloorId = floor < 9 ? (`shengsijie_${floor + 1}` as BattleEncounterId) : undefined;
  return { floor, floorName: def.name, milestoneDrop, completedFullRun, nextFloorId };
}

export function resetShengSiJieCycle(state: GameState): { cycle: number } {
  const peak = Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0);
  if (peak < 9) throw new Error('须先通关第九关【娑罗天尊】方可开启生死劫轮回重修！');
  state.stats.shengsijieBestCleared = 9;
  state.stats.shengsijieCleared = 0;
  return { cycle: (state.stats.shengsijieCycles ?? 1) + 1 };
}

// ============================================================
// Sprint 50: 5-Hero Wardrobe Runway & Squad Uniform Dye Themes
// ============================================================

export function getSquadDyeThemeCBGValue(state: GameState): number {
  return clamp(state.unlockedDyeThemes?.length ?? 0, 0, SQUAD_DYE_THEMES.length) * 3000;
}

export function applySquadDyeTheme(
  state: GameState,
  themeId: SquadDyeThemeId
): {
  theme: SquadDyeThemeDef;
  newlyUnlocked: boolean;
  cost: number;
  unlockedCount: number;
  powerAfter: number;
} {
  const theme = SQUAD_DYE_THEMES.find((t) => t.id === themeId);
  if (!theme) throw new Error('无效战队染色主题');
  state.unlockedDyeThemes = state.unlockedDyeThemes ?? [];
  const alreadyOwned = state.unlockedDyeThemes.includes(themeId);
  const cost = alreadyOwned ? 0 : theme.cost;
  if (cost > 0 && state.inventory.silver < cost) {
    throw new Error(`银两不足（解锁【${theme.name}】五开套装需 ${Math.round(cost / 10000)} 万银两）`);
  }
  if (cost > 0) state.inventory.silver -= cost;
  if (!alreadyOwned) state.unlockedDyeThemes.push(themeId);
  state.activeDyeTheme = themeId;
  state.heroes.forEach((h, idx) => {
    h.dye = theme.dyes[idx % theme.dyes.length];
  });
  return {
    theme,
    newlyUnlocked: !alreadyOwned,
    cost,
    unlockedCount: state.unlockedDyeThemes.length,
    powerAfter: computeSquadPower(state),
  };
}

// ============================================================
// Sprint 51: 160-Level YuanShen Dragon-Soul Weapons Forging (五开一键铸五把160龙魂光武!)
// ============================================================

export function forgeSquadFive160Weapons(state: GameState): {
  forgedCount: number;
  costSilver: number;
  costStones: number;
  weapons: EquipmentItem[];
  powerAfter: number;
} {
  const costSilver = 1850000;
  const costStones = 30;
  if (state.inventory.silver < costSilver) {
    throw new Error('银两不足（五开一键铸造五把 160 绝世龙魂光武需 185 万银两）');
  }
  if (state.inventory.enhanceStones < costStones) {
    throw new Error('强化石不足（需 30 颗强化石激活元身战魄）');
  }
  state.inventory.silver -= costSilver;
  state.inventory.enhanceStones -= costStones;

  const schoolTrait: Record<SchoolId, Equip160TraitId> = {
    datang: 'phys_crit',
    longgong: 'mag_crit',
    fangcun: 'seal_hit',
    huasheng: 'heal_power',
    mowang: 'mag_crit',
  };
  const schoolStunt: Record<SchoolId, string> = {
    datang: 'poxue',
    longgong: 'luohan',
    fangcun: 'jingqing',
    huasheng: 'jingqing',
    mowang: 'luohan',
  };

  const weapons: EquipmentItem[] = [];
  for (const h of state.heroes) {
    const raw = craftUnidentifiedEquipment('weapon', 160, true, `${state.squadName}·元身战魄`);
    const idRes = identifyEquipment(raw);
    const w: EquipmentItem = {
      ...idRes.item,
      trait160: schoolTrait[h.school],
      stunt: schoolStunt[h.school],
      specialEffect: idRes.item.specialEffect ?? 'yongbumosun',
      gemType: h.school === 'datang' ? 'agate' : 'sun',
      gemLevel: Math.max(10, idRes.item.gemLevel),
      equippedBy: h.id,
    };
    // Unequip previous weapon cleanly
    const prevUid = h.equipment.weapon;
    if (prevUid) {
      const prevEq = state.equipments.find((e) => e.uid === prevUid);
      if (prevEq) prevEq.equippedBy = undefined;
    }
    h.equipment.weapon = w.uid;
    state.equipments.unshift(w);
    weapons.push(w);
  }
  state.stats.itemsIdentified += weapons.length;

  return {
    forgedCount: weapons.length,
    costSilver,
    costStones,
    weapons,
    powerAfter: computeSquadPower(state),
  };
}

// ============================================================
// Sprint 52: 5-Active-Pet Bulk 4-Super-Blessing Bundle (五出战宠齐洗四赐福优惠包!)
// ============================================================

export function autoBlessAllFiveActivePets(state: GameState): {
  blessedCount: number;
  cost: number;
  cbgGain: number;
  powerAfter: number;
  petNames: string[];
} {
  const targets: PetInstance[] = [];
  const seen = new Set<string>();
  for (const h of state.heroes) {
    if (!h.activePetUid || seen.has(h.activePetUid)) continue;
    const p = state.pets.find((x) => x.uid === h.activePetUid);
    if (!p) continue;
    seen.add(p.uid);
    const cur = (p.superBlessings ?? []).filter((id) => p.skills.includes(id)).length;
    const cap = Math.min(4, p.skills.length);
    if (cap > 0 && cur < cap) targets.push(p);
  }
  if (targets.length === 0) {
    return { blessedCount: 0, cost: 0, cbgGain: 0, powerAfter: computeSquadPower(state), petNames: [] };
  }
  const unitDiscount = 440000; // 44万/宠 (vs 58万单洗 — 75折五开特惠!)
  const cost = targets.length * unitDiscount;
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（为剩余 ${targets.length} 只出战神宠齐洗四赐福需 ${Math.round(cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= cost;
  let cbgGain = 0;
  const petNames: string[] = [];
  for (const t of targets) {
    const idx = state.pets.findIndex((x) => x.uid === t.uid);
    if (idx === -1) continue;
    const res = rollPetSuperBlessings(state.pets[idx], true);
    state.pets[idx] = res.updated;
    cbgGain += Math.max(0, res.cbgAfter - res.cbgBefore);
    petNames.push(res.updated.name);
  }
  return {
    blessedCount: petNames.length,
    cost,
    cbgGain,
    powerAfter: computeSquadPower(state),
    petNames,
  };
}

// ============================================================
// Sprint 53: 1-Click All-Free-Rewards Harvester (一键收割全部待领免费宝箱!)
// ============================================================

export function claimAllFreeRewards(state: GameState): {
  claimedCount: number;
  silverBefore: number;
  silverAfter: number;
  summaryLines: string[];
  totalSummary: string;
} {
  const silverBefore = state.inventory.silver;
  const summaryLines: string[] = [];

  // 1. Ready Daily Activity Chests
  const da = state.dailyActivity ?? { points: 0, claimedTiers: [], resetsCompleted: 0 };
  for (const c of DAILY_ACTIVITY_CHESTS) {
    if (da.points >= c.points && !da.claimedTiers.includes(c.points)) {
      const r = claimDailyActivityChest(state, c.points);
      summaryLines.push(`📅 ${c.name}：${r.summary}`);
    }
  }

  // 2. Ready Achievement Milestones
  const achPts = state.achievements.reduce((s, a) => s + a.points, 0);
  for (const ms of ACHIEVEMENT_MILESTONES) {
    if (achPts >= ms.points && !(state.claimedMilestones ?? []).includes(ms.points)) {
      const r = claimAchievementMilestone(state, ms.points);
      summaryLines.push(`🏅 ${r.title}：${r.rewardSummary}`);
    }
  }

  // 3. Ready Cross-Server Jianhui Rank Rewards
  const jh = state.jianhui ?? { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
  for (const rk of JIANHUI_RANKS) {
    if (jh.peakRating >= rk.minRating && !jh.claimedRanks.includes(rk.minRating)) {
      const r = claimJianhuiRankReward(state, rk.minRating);
      summaryLines.push(`⚔️ 剑会·${r.rankName}：${r.summary}`);
    }
  }

  // 4. Mature Purple Mansion Golden Money Tree
  if (state.estate?.treeStage === 3) {
    const r = harvestMoneyTree(state);
    summaryLines.push(`🌳 摇钱树丰收：${r.summary}`);
  }

  const silverAfter = state.inventory.silver;
  const claimedCount = summaryLines.length;
  const gain = Math.max(0, silverAfter - silverBefore);
  const totalSummary =
    claimedCount === 0
      ? '当前所有免费宝箱均已领取完毕！'
      : `🎁 一键满载收割 ${claimedCount} 项免费宝箱福利！共入账 +${(gain / 10000).toFixed(1)}万银两与海量稀世珍宝！`;
  return { claimedCount, silverBefore, silverAfter, summaryLines, totalSummary };
}

// ============================================================
// Sprint 54: Immortal Child Six-Arts Nursery (五开六艺仙魔神童养育!)
// ============================================================

export function getChildTotalArts(state: GameState): number {
  if (!state.child?.adopted) return 0;
  return SIX_ARTS.reduce((sum, a) => sum + clamp(state.child?.arts?.[a.id] ?? 0, 0, 10), 0);
}

export function getImmortalChildCBGValue(state: GameState): number {
  if (!state.child?.adopted) return 0;
  const total = getChildTotalArts(state);
  return 2000 + total * 300 + (total >= 60 ? 2000 : 0);
}

export function adoptOrSwitchChild(
  state: GameState,
  pathId: ChildPathId
): { name: string; pathName: string; isNewAdopt: boolean; cost: number; powerAfter: number } {
  const def = CHILD_PATHS[pathId];
  if (!def) throw new Error('无效神童流派');
  const isNew = !state.child?.adopted;
  const cost = isNew ? 180000 : 60000;
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（${isNew ? '领养盛唐神童需 18 万' : '转修神童秘籍需 6 万'}银两）`);
  }
  state.inventory.silver -= cost;
  const defaultName = pathId === 'huangdi' ? '灵汐仙童' : pathId === 'chiyou' ? '破军战童' : '赤焰法童';
  if (isNew) {
    state.child = {
      adopted: true,
      name: defaultName,
      pathId,
      arts: { li: 2, yue: 2, she: 2, yu: 2, shu: 2, shu_math: 2 },
      graduated: false,
    };
  } else {
    state.child!.pathId = pathId;
    state.child!.name = defaultName;
  }
  return {
    name: state.child!.name,
    pathName: def.name,
    isNewAdopt: isNew,
    cost,
    powerAfter: computeSquadPower(state),
  };
}

export function trainChildSixArt(
  state: GameState,
  artId: SixArtId
): { artName: string; level: number; totalArts: number; graduated: boolean; cost: number; powerAfter: number } {
  if (!state.child?.adopted) throw new Error('请先在仙童养育阁领养一位五开专属神童！');
  const def = SIX_ARTS.find((a) => a.id === artId);
  if (!def) throw new Error('无效六艺课程');
  const cur = clamp(state.child.arts[artId] ?? 0, 0, 10);
  if (cur >= 10) throw new Error(`【${def.name}】已达 10 级大圆满`);
  const cost = 60000;
  if (state.inventory.silver < cost) throw new Error('银两不足（六艺名师私塾需 6 万银两）');
  state.inventory.silver -= cost;
  state.child.arts[artId] = cur + 1;
  const totalArts = getChildTotalArts(state);
  if (totalArts >= 60) state.child.graduated = true;
  return {
    artName: def.name,
    level: state.child.arts[artId],
    totalArts,
    graduated: state.child.graduated,
    cost,
    powerAfter: computeSquadPower(state),
  };
}

export function graduateChildAllSixArts(state: GameState): {
  pointsAdded: number;
  cost: number;
  totalArts: number;
  cbgValue: number;
  powerAfter: number;
} {
  if (!state.child?.adopted) {
    adoptOrSwitchChild(state, 'huangdi');
  }
  const curTotal = getChildTotalArts(state);
  const remaining = Math.max(0, 60 - curTotal);
  if (remaining === 0) {
    return { pointsAdded: 0, cost: 0, totalArts: 60, cbgValue: getImmortalChildCBGValue(state), powerAfter: computeSquadPower(state) };
  }
  const cost = Math.min(680000, remaining * 16000);
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（六艺名师速成毕业礼盒需 ${Math.round(cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= cost;
  for (const a of SIX_ARTS) {
    state.child!.arts[a.id] = 10;
  }
  state.child!.graduated = true;
  return {
    pointsAdded: remaining,
    cost,
    totalArts: 60,
    cbgValue: getImmortalChildCBGValue(state),
    powerAfter: computeSquadPower(state),
  };
}

// ============================================================
// Sprint 55: Tier-4 Imperial Fabaos (四级至尊法宝：宿幕星河/凌波仙符/河图洛书/蟠龙玉璧/落雨金钱)
// ============================================================

export function getTier4FabaoCBGValue(state: GameState): number {
  const t4 = state.tier4Fabaos ?? {};
  return (Object.keys(TIER4_FABAOS) as Tier4FabaoId[]).reduce((sum, id) => {
    const lv = clamp(t4[id] ?? 0, 0, 9);
    if (lv <= 0) return sum;
    return sum + 1400 + (lv - 1) * 450;
  }, 0); // At Lv.9 each = 1400 + 3600 = ¥5,000 -> 5x = ¥25,000!
}

export function getTier4SilverBonusMult(state: GameState): number {
  const lv = clamp(state.tier4Fabaos?.luoyujinqian ?? 0, 0, 9);
  if (lv <= 0) return 1;
  return 1 + 0.2 + (lv - 1) * 0.03; // Lv.1 -> 1.20x, Lv.9 -> 1.44x!
}

export function refineTier4Fabao(
  state: GameState,
  id: Tier4FabaoId
): { name: string; level: number; unlockedNew: boolean; cost: number; powerAfter: number } {
  const def = TIER4_FABAOS[id];
  if (!def) throw new Error('无效四级法宝');
  state.tier4Fabaos = state.tier4Fabaos ?? {};
  const cur = clamp(state.tier4Fabaos[id] ?? 0, 0, 9);
  if (cur >= 9) throw new Error(`【${def.name}】已修炼至满 9 层大圆满`);
  const cost = cur === 0 ? def.unlockCost : Math.round(def.upgradeBase * (1 + cur * 0.22));
  if (state.inventory.silver < cost) throw new Error(`银两不足（炼化【${def.name}】需 ${Math.round(cost / 10000)} 万银两）`);
  state.inventory.silver -= cost;
  state.tier4Fabaos[id] = cur + 1;
  return {
    name: def.name,
    level: state.tier4Fabaos[id]!,
    unlockedNew: cur === 0,
    cost,
    powerAfter: computeSquadPower(state),
  };
}

export function bulkRefineAllTier4Fabaos(state: GameState): {
  upgradedCount: number;
  cost: number;
  powerAfter: number;
} {
  state.tier4Fabaos = state.tier4Fabaos ?? {};
  const ids = Object.keys(TIER4_FABAOS) as Tier4FabaoId[];
  const needs = ids.filter((id) => clamp(state.tier4Fabaos?.[id] ?? 0, 0, 9) < 9);
  if (needs.length === 0) return { upgradedCount: 0, cost: 0, powerAfter: computeSquadPower(state) };
  let rawCost = 0;
  for (const id of needs) {
    const def = TIER4_FABAOS[id];
    const cur = clamp(state.tier4Fabaos[id] ?? 0, 0, 9);
    rawCost += cur === 0 ? def.unlockCost : Math.round(def.upgradeBase * (1 + cur * 0.22));
  }
  const cost = Math.round(rawCost * 0.8); // 8折五宝齐炼优惠！
  if (state.inventory.silver < cost) throw new Error(`银两不足（五件四级至尊法宝齐升需 ${Math.round(cost / 10000)} 万银两）`);
  state.inventory.silver -= cost;
  for (const id of needs) {
    state.tier4Fabaos[id] = clamp((state.tier4Fabaos[id] ?? 0) + 1, 1, 9);
  }
  return { upgradedCount: needs.length, cost, powerAfter: computeSquadPower(state) };
}

// ============================================================
// Sprint 56: 2.5D World Live Wild Mutant Pet Kindergarten (野外宝宝幼儿园突发奇遇)
// ============================================================

export interface KindergartenBabySpawn {
  speciesId: string;
  name: string;
  spriteKey: string;
  isRareJackpot: boolean;
}

const KINDERGARTEN_SPECIES_POOL = ['diting', 'jiuweihu', 'sunwukong', 'baize', 'chiguo', 'paopao', 'qilin'] as const;

export function launchPetKindergartenWave(
  state: GameState,
  free = false
): { babies: KindergartenBabySpawn[]; cost: number } {
  const cost = free ? 0 : 350000;
  if (!free && state.inventory.silver < cost) {
    throw new Error('银两不足（召唤 2.5D 实景变异宝宝幼儿园奇遇需 35 万银两）');
  }
  if (cost > 0) state.inventory.silver -= cost;

  // Pick 3 distinct high-tier mythic species; index 1 (center baby) is guaranteed Golden-Ring Rare Jackpot!
  const pool = [...KINDERGARTEN_SPECIES_POOL];
  const chosen: string[] = [];
  for (let i = 0; i < 3; i++) {
    const idx = randInt(0, pool.length - 1);
    chosen.push(pool[idx]);
    pool.splice(idx, 1);
  }
  const rareIdx = randInt(0, 2);
  const babies: KindergartenBabySpawn[] = chosen.map((speciesId, idx) => {
    const sp = PET_SPECIES[speciesId] ?? PET_SPECIES.paopao;
    return {
      speciesId,
      name: sp.name,
      spriteKey: sp.spriteKey,
      isRareJackpot: idx === rareIdx,
    };
  });
  return { babies, cost };
}

export function catchKindergartenBaby(
  state: GameState,
  speciesId: string,
  isRareJackpot: boolean
): {
  pet: PetInstance;
  cbgValue: number;
  isRareJackpot: boolean;
  totalCaught: number;
  summary: string;
} {
  const sp = PET_SPECIES[speciesId] ?? PET_SPECIES.paopao;
  const minSkills = isRareJackpot ? randInt(6, 8) : randInt(5, 6);
  const baby = createPet(sp.id, 75, isRareJackpot ? '金环宝宝幼儿园' : '野外宝宝幼儿园', {
    isMutant: true,
    minSkills,
  });
  // Vibrant mutant kindergarten dye sheen!
  const dyePool: PetDyeId[] = ['gold', 'violet', 'ice', 'crimson', 'jade'];
  baby.dye = isRareJackpot ? 'gold' : pick(dyePool);
  // Boost growth slightly for rare golden-ring kindergarten catches
  if (isRareJackpot) {
    baby.aptitudes.growth = Math.min(1.3, Number((baby.aptitudes.growth + 0.025).toFixed(3)));
  }
  state.pets.unshift(baby);
  state.stats.petsCaptured = (state.stats.petsCaptured ?? 0) + 1;
  state.stats.kindergartenBabiesCaught = (state.stats.kindergartenBabiesCaught ?? 0) + 1;
  if (baby.skills.length > state.stats.maxPetSkillsRolled) {
    state.stats.maxPetSkillsRolled = baby.skills.length;
  }
  addDailyActivity(state, 10);
  const cbgValue = appraisePetCBG(baby);
  const summary = isRareJackpot
    ? `👑 金环宝宝幼儿园爆货！亲手收服 ${baby.skills.length}技变异【${baby.name}】（成长 ${baby.aptitudes.growth.toFixed(3)} · 估价 ¥${cbgValue.toLocaleString()}）！`
    : `🌈 宝宝幼儿园捕捉成功！喜提 ${baby.skills.length}技变异【${baby.name}】（估价 ¥${cbgValue.toLocaleString()}）！`;
  return {
    pet: baby,
    cbgValue,
    isRareJackpot,
    totalCaught: state.stats.kindergartenBabiesCaught,
    summary,
  };
}

// ============================================================
// Sprint 57: 160-Level YuanShen Transcendence Furnace (150→160 元身幻化升阶 · 无损保留宝石蓝字熔炼!)
// ============================================================

export function getEquipped160Count(state: GameState): number {
  let count = 0;
  for (const h of state.heroes) {
    for (const slot of Object.keys(EQUIP_SLOTS) as EquipSlot[]) {
      const uid = h.equipment[slot];
      if (!uid) continue;
      const eq = state.equipments.find((e) => e.uid === uid);
      if (eq && eq.identified && eq.level >= 160) count += 1;
    }
  }
  return count;
}

function pickSmart160TraitForEquip(state: GameState, eq: EquipmentItem): Equip160TraitId {
  const owner = eq.equippedBy ? state.heroes.find((h) => h.id === eq.equippedBy) : undefined;
  if (owner) {
    if (owner.school === 'datang') return eq.slot === 'weapon' || eq.slot === 'helmet' ? 'phys_crit' : 'pierce';
    if (owner.school === 'longgong' || owner.school === 'mowang') return 'mag_crit';
    if (owner.school === 'fangcun') return 'seal_hit';
    if (owner.school === 'huasheng') return 'heal_power';
  }
  if (eq.slot === 'necklace') return 'mag_crit';
  if (eq.slot === 'boots') return 'seal_hit';
  if (eq.slot === 'weapon') return 'phys_crit';
  return pick<Equip160TraitId>(['pierce', 'phys_crit', 'mag_crit', 'seal_hit', 'heal_power']);
}

export function transcendEquipmentTo160(
  state: GameState,
  equipUid: string,
  customCost?: number
): {
  updated: EquipmentItem;
  oldName: string;
  oldLevel: number;
  traitDef: (typeof EQUIP_160_TRAITS)[Equip160TraitId];
  cost: number;
  cbgBefore: number;
  cbgAfter: number;
  powerAfter: number;
} {
  const idx = state.equipments.findIndex((e) => e.uid === equipUid);
  if (idx < 0) throw new Error('未找到该装备');
  const eq = state.equipments[idx];
  if (!eq.identified) throw new Error('请先鉴定装备再进行 160 级元身幻化');
  if (eq.level >= 160) throw new Error('该神装已是 160 级元身巅峰！');

  const cost = typeof customCost === 'number' ? customCost : 380000;
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（160级元身幻化升阶需 ${Math.round(cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= cost;

  const cbgBefore = appraiseEquipmentCBG(eq);
  const oldName = eq.name;
  const oldLevel = eq.level;

  const fresh = identifyEquipment(craftUnidentifiedEquipment(eq.slot, 160, true, `${state.squadName}·元身幻化`)).item;
  const trait160 = pickSmart160TraitForEquip(state, eq);

  const updated: EquipmentItem = {
    ...eq,
    name: EQUIP_SLOTS[eq.slot].namesByLevel[160] ?? fresh.name,
    level: 160,
    reinforced: true,
    identified: true,
    qualityScore: Math.max(eq.qualityScore, fresh.qualityScore, 92),
    atk: fresh.atk ? Math.max(Math.round((eq.atk ?? 0) * 1.14), fresh.atk) : eq.atk,
    hit: fresh.hit ? Math.max(Math.round((eq.hit ?? 0) * 1.14), fresh.hit) : eq.hit,
    def: fresh.def ? Math.max(Math.round((eq.def ?? 0) * 1.14), fresh.def) : eq.def,
    hp: fresh.hp ? Math.max(Math.round((eq.hp ?? 0) * 1.16), fresh.hp) : eq.hp,
    spd: fresh.spd ? Math.max(Math.round((eq.spd ?? 0) * 1.16), fresh.spd) : eq.spd,
    spirit: fresh.spirit ? Math.max(Math.round((eq.spirit ?? 0) * 1.14), fresh.spirit) : eq.spirit,
    bonusStats: eq.bonusStats ?? fresh.bonusStats,
    trait160,
    // Strictly preserve gems, double-blue effects/stunts, enchant set, smelting bonus & equipped hero!
    gemType: eq.gemType,
    gemLevel: eq.gemLevel,
    specialEffect: eq.specialEffect,
    stunt: eq.stunt,
    enchantSet: eq.enchantSet,
    smeltBonus: eq.smeltBonus,
    equippedBy: eq.equippedBy,
  };

  state.equipments[idx] = updated;
  const cbgAfter = appraiseEquipmentCBG(updated);
  return {
    updated,
    oldName,
    oldLevel,
    traitDef: EQUIP_160_TRAITS[trait160],
    cost,
    cbgBefore,
    cbgAfter,
    powerAfter: computeSquadPower(state),
  };
}

export function transcendSquadFiveEquippedTo160(state: GameState): {
  upgradedCount: number;
  items: EquipmentItem[];
  cost: number;
  total160Equipped: number;
  cbgGain: number;
  powerAfter: number;
} {
  // Round-robin pick up to 5 equipped <160 items across the 5 heroes so every hero ascends symmetrically!
  const candidates: EquipmentItem[] = [];
  const slotOrder: EquipSlot[] = ['armor', 'necklace', 'helmet', 'belt', 'boots', 'weapon'];
  const pickedUids = new Set<string>();
  for (const h of state.heroes) {
    for (const sl of slotOrder) {
      const uid = h.equipment[sl];
      if (!uid || pickedUids.has(uid)) continue;
      const eq = state.equipments.find((e) => e.uid === uid && e.identified && e.level < 160);
      if (eq) {
        candidates.push(eq);
        pickedUids.add(eq.uid);
        break;
      }
    }
  }
  if (candidates.length < 5) {
    for (const h of state.heroes) {
      for (const sl of slotOrder) {
        if (candidates.length >= 5) break;
        const uid = h.equipment[sl];
        if (!uid || pickedUids.has(uid)) continue;
        const eq = state.equipments.find((e) => e.uid === uid && e.identified && e.level < 160);
        if (eq) {
          candidates.push(eq);
          pickedUids.add(eq.uid);
        }
      }
    }
  }

  if (candidates.length === 0) {
    return {
      upgradedCount: 0,
      items: [],
      cost: 0,
      total160Equipped: getEquipped160Count(state),
      cbgGain: 0,
      powerAfter: computeSquadPower(state),
    };
  }

  const unitDiscountCost = 300000; // 8折批量元身升阶优惠 (30万/件 vs 单件38万!)
  const totalCost = candidates.length * unitDiscountCost;
  if (state.inventory.silver < totalCost) {
    throw new Error(`银两不足（五开穿戴神装批量升160元身 ${candidates.length} 件需 ${Math.round(totalCost / 10000)} 万银两）`);
  }

  let cbgGain = 0;
  const upgraded: EquipmentItem[] = [];
  for (const cand of candidates) {
    const res = transcendEquipmentTo160(state, cand.uid, unitDiscountCost);
    cbgGain += Math.max(0, res.cbgAfter - res.cbgBefore);
    upgraded.push(res.updated);
  }

  return {
    upgradedCount: upgraded.length,
    items: upgraded,
    cost: totalCost,
    total160Equipped: getEquipped160Count(state),
    cbgGain,
    powerAfter: computeSquadPower(state),
  };
}

// ============================================================
// Sprint 58: Tang Gourmet Cooking Hearth (盛唐百味坊 · 佛跳墙/烤鸭/珍露酒/长寿面/蛇胆酒/桂花丸)
// ============================================================

export function getCookingCBGValue(state: GameState): number {
  const unlocked = state.cooking?.unlockedDishes ?? [];
  return unlocked.reduce((sum, id) => {
    const def = COOKING_DISHES.find((d) => d.id === id);
    return sum + (def?.cbgValue ?? 0);
  }, 0); // Full 6/6 dishes = +¥15,000!
}

function grantDishCookYield(state: GameState, dishId: CookingDishId): void {
  if (dishId === 'fotiaoqiang') {
    state.inventory.hpPills += 4;
    for (const h of state.heroes) h.exp += 80000;
  } else if (dishId === 'kaoya') {
    state.inventory.enhanceStones += 6;
    state.inventory.hpPills += 2;
  } else if (dishId === 'zhenlujiu') {
    state.inventory.mpPills += 6;
    state.inventory.enhanceStones += 4;
  } else if (dishId === 'changshoumian') {
    state.inventory.revivePills += 4;
    state.inventory.hpPills += 2;
  } else if (dishId === 'shedanjiu') {
    state.inventory.cleansePills += 4;
    state.inventory.mpPills += 3;
  } else {
    state.inventory.c66 += 2;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
  }
}

export function cookTangDish(
  state: GameState,
  targetDishId?: CookingDishId
): {
  dish: CookingDishDef;
  isNewRecipe: boolean;
  completedCodex: boolean;
  cost: number;
  powerAfter: number;
  summary: string;
} {
  state.cooking = state.cooking ?? { unlockedDishes: [], totalCooked: 0, banquetsHosted: 0 };
  const isTargeted = Boolean(targetDishId);
  const cost = isTargeted ? 100000 : 120000;
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（开火烹制盛唐名菜需 ${Math.round(cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= cost;

  let dish: CookingDishDef;
  if (targetDishId) {
    dish = COOKING_DISHES.find((d) => d.id === targetDishId) ?? COOKING_DISHES[0];
  } else {
    const missing = COOKING_DISHES.filter((d) => !state.cooking!.unlockedDishes.includes(d.id));
    dish = missing.length > 0 && Math.random() < 0.72 ? pick(missing) : pick(COOKING_DISHES);
  }

  const isNewRecipe = !state.cooking.unlockedDishes.includes(dish.id);
  if (isNewRecipe) state.cooking.unlockedDishes.push(dish.id);
  state.cooking.totalCooked += 1;
  grantDishCookYield(state, dish.id);
  addDailyActivity(state, 10);

  const completedCodex = state.cooking.unlockedDishes.length >= COOKING_DISHES.length;
  const powerAfter = computeSquadPower(state);
  const summary = `${dish.icon} 出锅啦！【${dish.name}】${isNewRecipe ? `（🆕点亮名菜图鉴 · ${dish.permBonusLabel} +¥${dish.cbgValue.toLocaleString()}！）` : ''} 收获：${dish.craftYieldLabel}！`;
  return { dish, isNewRecipe, completedCodex, cost, powerAfter, summary };
}

export function hostGrandBanquet(state: GameState): {
  newlyUnlocked: number;
  cost: number;
  cbgValue: number;
  powerAfter: number;
  summary: string;
} {
  state.cooking = state.cooking ?? { unlockedDishes: [], totalCooked: 0, banquetsHosted: 0 };
  const cost = 580000;
  if (state.inventory.silver < cost) {
    throw new Error('银两不足（开办五开满汉全席需 58 万银两）');
  }
  state.inventory.silver -= cost;
  let newlyUnlocked = 0;
  for (const d of COOKING_DISHES) {
    if (!state.cooking.unlockedDishes.includes(d.id)) {
      state.cooking.unlockedDishes.push(d.id);
      newlyUnlocked += 1;
    }
    grantDishCookYield(state, d.id);
    state.cooking.totalCooked += 1;
  }
  state.cooking.banquetsHosted += 1;
  addDailyActivity(state, 20);
  const cbgValue = getCookingCBGValue(state);
  const powerAfter = computeSquadPower(state);
  const summary = `👑 【五开满汉全席开席！】6 道盛唐御膳齐齐出锅！收获 金香玉×8 + 蓝药×9 + 九转×4 + 五龙×4 + 强化石×10 + C66×2 + 五宝×1！全队永久百味图鉴圆满（估价 +¥${cbgValue.toLocaleString()}）！`;
  return { newlyUnlocked, cost, cbgValue, powerAfter, summary };
}

// ============================================================
// Sprint 59: 12 Chinese Zodiac Star Spirits (十二生肖天降星宿)
// ============================================================

export function getZodiacCBGValue(state: GameState): number {
  return clamp(state.stats.zodiacCleared?.length ?? 0, 0, 12) * 2000; // Full 12/12 = +¥24,000!
}

export function summonZodiacSpiritOnWorld(state: GameState, preferredIndex?: number): ZodiacSpiritDef {
  const cleared = new Set(state.stats.zodiacCleared ?? []);
  let def: ZodiacSpiritDef | undefined;
  if (preferredIndex && preferredIndex >= 1 && preferredIndex <= 12) {
    def = ZODIAC_SPIRITS.find((z) => z.index === preferredIndex);
  }
  if (!def) {
    def = ZODIAC_SPIRITS.find((z) => !cleared.has(z.index)) ?? pick(ZODIAC_SPIRITS);
  }
  state.activeZodiacIndex = def.index;
  return def;
}

export function resolveZodiacVictory(
  state: GameState,
  zodiacIndex: number
): {
  zodiac: ZodiacSpiritDef;
  firstClear: boolean;
  clearedCount: number;
  completedAll12: boolean;
  bonusText: string;
} {
  const zodiac = ZODIAC_SPIRITS.find((z) => z.index === zodiacIndex) ?? ZODIAC_SPIRITS[0];
  state.stats.zodiacCleared = state.stats.zodiacCleared ?? [];
  const firstClear = !state.stats.zodiacCleared.includes(zodiac.index);
  if (firstClear) state.stats.zodiacCleared.push(zodiac.index);
  state.activeZodiacIndex = null;

  state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 5;
  let bonusText = '🎁 五宝×2 + 🐉神兜兜×5';

  if (zodiac.index % 3 === 0) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    bonusText += ` + 140灵饰【${ls.name}】 + 高兽决【${PET_SKILLS[bk].name}】！`;
  }
  const clearedCount = state.stats.zodiacCleared.length;
  const completedAll12 = clearedCount >= 12;
  if (completedAll12 && firstClear) {
    const w150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '十二生肖星主')).item);
    state.equipments.unshift(w150);
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 2;
    state.equippedTitle = '🌟 十二生肖星宿之主';
    bonusText += ` + 👑【十二生肖圆满大赏】150附魔神兵【${w150.name}】 + 高图×2！`;
  }

  return { zodiac, firstClear, clearedCount, completedAll12, bonusText };
}

// ============================================================
// Sprint 63: Tang Imperial Antique & Curio Appraisal Hall (盛唐长安古玩鉴宝阁)
// ============================================================

const ANTIQUE_PROVENANCE_POOL = [
  '西市波斯胡商旧藏',
  '大明宫御窑秘匣',
  '曲江池古宅出土',
  '终南山道观镇山旧器',
  '玄武门禁苑遗匣',
  '东市古玩行压箱宝',
  '长安剑冢秘匣重见',
  '弘文馆密室珍藏',
];

export function rollAntiqueStallCrates(): AntiqueCrateOffer[] {
  const shuffled = [...ANTIQUE_PROVENANCE_POOL].sort(() => Math.random() - 0.5);
  return ([0, 1, 2] as const).map((crateIndex) => ({
    crateIndex,
    provenance: shuffled[crateIndex],
    price: 160000,
    opened: false,
  }));
}

export function ensureAntiqueState(state: GameState) {
  if (!state.antiques || !Array.isArray(state.antiques.crates) || state.antiques.crates.length !== 3) {
    state.antiques = {
      ownedIds: state.antiques?.ownedIds ?? [],
      totalAppraised: state.antiques?.totalAppraised ?? 0,
      authenticHits: state.antiques?.authenticHits ?? 0,
      pityCounter: state.antiques?.pityCounter ?? 0,
      crates: rollAntiqueStallCrates(),
    };
  }
  return state.antiques;
}

export function getAntiquesCBGValue(state: GameState): number {
  const owned = new Set(state.antiques?.ownedIds ?? []);
  return TANG_ANTIQUES.reduce((sum, a) => sum + (owned.has(a.id) ? a.cbgValue : 0), 0); // 8/8 = +¥32,000!
}

export function getAntiqueSilverBonusMult(state: GameState): number {
  return (state.antiques?.ownedIds ?? []).includes('heirloom_scroll') ? 1.08 : 1;
}

export function refreshAntiqueStall(state: GameState): AntiqueCrateOffer[] {
  const ant = ensureAntiqueState(state);
  ant.crates = rollAntiqueStallCrates();
  return ant.crates;
}

export function appraiseAntiqueCrate(
  state: GameState,
  crateIndex: 0 | 1 | 2,
  discountedCost?: number
): {
  isAuthentic: boolean;
  isNewRelic: boolean;
  antique?: AntiqueDef;
  completedMuseum: boolean;
  refundOrAuctionSilver: number;
  powerAfter: number;
  summary: string;
} {
  const ant = ensureAntiqueState(state);
  const crate = ant.crates[crateIndex];
  if (!crate) throw new Error('无效古玩秘匣');
  if (crate.opened) throw new Error('该古玩秘匣已开启，请切换新匣或刷新货摊');
  const cost = discountedCost ?? crate.price;
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（开启古玩秘匣需 ${Math.round(cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= cost;
  ant.totalAppraised += 1;
  crate.opened = true;

  const missing = TANG_ANTIQUES.filter((a) => !ant.ownedIds.includes(a.id));
  const hitPity = ant.pityCounter >= 2;
  const isAuthentic = hitPity || Math.random() < 0.62;

  if (!isAuthentic) {
    ant.pityCounter += 1;
    const refund = 85000;
    state.inventory.silver += refund;
    state.inventory.enhanceStones += 4;
    crate.isAuthentic = false;
    crate.resultText = '高仿赝品 · 退赃返还 8.5万银 + 强化石×4';
    addDailyActivity(state, 5);
    return {
      isAuthentic: false,
      isNewRelic: false,
      completedMuseum: false,
      refundOrAuctionSilver: refund,
      powerAfter: computeSquadPower(state),
      summary: `🔍 琉璃镜鉴伪：此匣为高仿赝品，当场退赃返还 8.5万银 + 强化石×4！（鉴宝保底 ${ant.pityCounter}/2，下匣必出真品！）`,
    };
  }

  ant.pityCounter = 0;
  ant.authenticHits += 1;
  const pickNew = missing.length > 0 && (hitPity || Math.random() < 0.78);
  const relic = pickNew ? pick(missing) : pick(TANG_ANTIQUES);
  const isNewRelic = !ant.ownedIds.includes(relic.id);
  crate.isAuthentic = true;
  crate.antiqueId = relic.id;
  addDailyActivity(state, 10);

  let refundOrAuctionSilver = 0;
  let completedMuseum = false;

  if (isNewRelic) {
    ant.ownedIds.push(relic.id);
    crate.resultText = `真品入藏【${relic.name}】· ${relic.bonusLabel}`;
    if (ant.ownedIds.length >= TANG_ANTIQUES.length) {
      completedMuseum = true;
      const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(ls);
      state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 5;
      state.equippedTitle = '🏺 大唐博物鉴宝宗师';
    }
    const powerAfter = computeSquadPower(state);
    return {
      isAuthentic: true,
      isNewRelic: true,
      antique: relic,
      completedMuseum,
      refundOrAuctionSilver: 0,
      powerAfter,
      summary: `🏺 【稀世真品入藏！】鉴得【${relic.name}】（${relic.bonusLabel} · 藏宝阁 +¥${relic.cbgValue.toLocaleString()}）！${completedMuseum ? '👑 八件国宝大满贯！荣膺【大唐博物鉴宝宗师】+3%双攻血 + 140灵饰 + 5神兜兜！' : ''}`,
    };
  }

  // Duplicate Authentic -> Imperial Auction Jackpot!
  refundOrAuctionSilver = randInt(340000, 560000);
  state.inventory.silver += refundOrAuctionSilver;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 2;
  crate.resultText = `真品拍出 ${(refundOrAuctionSilver / 10000).toFixed(1)}万银 + 2神兜兜!`;
  const powerAfter = computeSquadPower(state);
  return {
    isAuthentic: true,
    isNewRelic: false,
    antique: relic,
    completedMuseum: false,
    refundOrAuctionSilver,
    powerAfter,
    summary: `💰 【真品重宝高价拍出！】鉴得【${relic.name}】转手长安拍卖行大赚 +${(refundOrAuctionSilver / 10000).toFixed(1)}万银两 + 🐉神兜兜×2！`,
  };
}

export function appraiseAllThreeAntiqueCrates(state: GameState): {
  openedCount: number;
  authenticCount: number;
  newRelics: AntiqueDef[];
  completedMuseum: boolean;
  totalCost: number;
  totalReturnedSilver: number;
  powerAfter: number;
  summary: string;
} {
  const ant = ensureAntiqueState(state);
  if (ant.crates.every((c) => c.opened)) {
    ant.crates = rollAntiqueStallCrates();
  }
  const unopened = ant.crates.filter((c) => !c.opened);
  const perCrateDiscount = 140000;
  const totalCost = unopened.length * perCrateDiscount;
  if (state.inventory.silver < totalCost) {
    throw new Error(`银两不足（三匣齐鉴优惠价需 ${Math.round(totalCost / 10000)} 万银两）`);
  }
  let authenticCount = 0;
  let totalReturnedSilver = 0;
  let completedMuseum = false;
  const newRelics: AntiqueDef[] = [];
  for (const c of unopened) {
    const res = appraiseAntiqueCrate(state, c.crateIndex, perCrateDiscount);
    if (res.isAuthentic) authenticCount += 1;
    if (res.isNewRelic && res.antique) newRelics.push(res.antique);
    if (res.completedMuseum) completedMuseum = true;
    totalReturnedSilver += res.refundOrAuctionSilver;
  }
  const powerAfter = computeSquadPower(state);
  const summary =
    newRelics.length > 0
      ? `🏺 【三匣齐鉴大丰收！】开出 ${authenticCount}/${unopened.length} 件真品，新入藏【${newRelics.map((r) => r.name).join(' / ')}】${totalReturnedSilver > 0 ? `，另获拍卖/退赃 ${(totalReturnedSilver / 10000).toFixed(1)}万银` : ''}！`
      : `🔍 三匣齐鉴完成：${authenticCount} 件真品拍卖 + 退赃共收回 ${(totalReturnedSilver / 10000).toFixed(1)}万银两！`;
  return {
    openedCount: unopened.length,
    authenticCount,
    newRelics,
    completedMuseum,
    totalCost,
    totalReturnedSilver,
    powerAfter,
    summary,
  };
}

// ============================================================
// Sprint 64: Chang'an Imperial Biwu 8-Team Knockout Tournament (长安英雄比武大会)
// ============================================================

export function rollBiwuBracketTeams(): string[] {
  return [...BIWU_BRACKET_RIVALS].sort(() => Math.random() - 0.5).slice(0, 7);
}

export function ensureBiwuState(state: GameState): BiwuTournamentState {
  if (!state.biwu || !Array.isArray(state.biwu.bracketTeams) || state.biwu.bracketTeams.length !== 7) {
    state.biwu = {
      season: state.biwu?.season ?? 1,
      currentRound: state.biwu?.currentRound ?? 1,
      championships: state.biwu?.championships ?? 0,
      matchesWon: state.biwu?.matchesWon ?? 0,
      bracketTeams: rollBiwuBracketTeams(),
    };
  }
  return state.biwu;
}

export function getBiwuCBGValue(state: GameState): number {
  return clamp(state.biwu?.championships ?? 0, 0, 5) * 4000; // Up to 5 crowns = +¥20,000 CBG!
}

export function getBiwuRivalNameForRound(state: GameState, round: 1 | 2 | 3): string {
  const bw = ensureBiwuState(state);
  if (round === 1) return bw.bracketTeams[0] ?? BIWU_ROUNDS[0].rivalName;
  if (round === 2) return bw.bracketTeams[2] ?? BIWU_ROUNDS[1].rivalName;
  return bw.bracketTeams[5] ?? BIWU_ROUNDS[2].rivalName;
}

export function resolveBiwuVictory(
  state: GameState,
  round: 1 | 2 | 3
): {
  roundDef: BiwuRoundDef;
  rivalName: string;
  wonChampionship: boolean;
  seasonCompleted: number;
  championships: number;
  nextRound: 1 | 2 | 3;
  bonusText: string;
} {
  const bw = ensureBiwuState(state);
  const roundDef = BIWU_ROUNDS.find((r) => r.round === round) ?? BIWU_ROUNDS[0];
  const rivalName = getBiwuRivalNameForRound(state, round);
  bw.matchesWon += 1;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + roundDef.rewardShenDouDou;
  addDailyActivity(state, 15);

  let wonChampionship = false;
  const seasonCompleted = bw.season;
  let bonusText = `🐉 神兜兜×${roundDef.rewardShenDouDou}`;

  if (round === 1) {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    bw.currentRound = 2;
    bonusText = `🥉 【${roundDef.rankRewardTitle}】五宝×2 + 🐉神兜兜×4（已晋级四强半决赛！）`;
  } else if (round === 2) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    bw.currentRound = 3;
    bonusText = `🥈 【${roundDef.rankRewardTitle}】140灵饰【${ls.name}】+ 高红书【${PET_SKILLS[bk].name}】+ 🐉神兜兜×6（挺进武状元总决赛！）`;
  } else {
    wonChampionship = true;
    bw.championships += 1;
    bw.season += 1;
    bw.currentRound = 1;
    bw.bracketTeams = rollBiwuBracketTeams();
    const w150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '武状元金匾御赐')).item);
    state.equipments.unshift(w150);
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    state.equippedTitle = bw.championships >= 5 ? '👑 五连冠大唐武圣' : '🏆 长安比武武状元';
    bonusText = `🏆 【第${seasonCompleted}届武状元登顶！】御赐 150附魔神兵【${w150.name}】+ 高图×1 + 🐉神兜兜×12！（累计 ${bw.championships} 冠 · 永久双攻+${(Math.min(5, bw.championships) * 0.8).toFixed(1)}% · 速+${Math.min(5, bw.championships) * 12}）`;
  }

  return {
    roundDef,
    rivalName,
    wonChampionship,
    seasonCompleted,
    championships: bw.championships,
    nextRound: bw.currentRound,
    bonusText,
  };
}

// ============================================================
// Sprint 65: Taoist Pill Alchemy Apothecary (太上老君八卦丹房 · 六味仙丹)
// ============================================================

export function getPillAlchemyCBGValue(state: GameState): number {
  const unlocked = new Set(state.pillAlchemy?.unlockedElixirs ?? []);
  return TANG_ELIXIRS.reduce((sum, e) => sum + (unlocked.has(e.id) ? e.cbgValue : 0), 0); // 6/6 = +¥19,000!
}

function grantElixirYield(state: GameState, elixirId: ElixirId): void {
  if (elixirId === 'jinxingyu') {
    state.inventory.hpPills += 5;
  } else if (elixirId === 'jiuzhuan') {
    state.inventory.revivePills += 5;
  } else if (elixirId === 'wulongdan') {
    state.inventory.cleansePills += 5;
  } else if (elixirId === 'dingxiang') {
    state.inventory.mpPills += 6;
    state.inventory.enhanceStones += 5;
  } else if (elixirId === 'huxindan') {
    state.inventory.hpPills += 3;
    state.inventory.revivePills += 3;
  } else {
    for (const h of state.heroes) h.exp += 180000;
    state.inventory.c66 += 2;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 2;
  }
}

export function brewTangElixir(
  state: GameState,
  targetElixirId?: ElixirId
): {
  elixir: ElixirDef;
  isNewFormula: boolean;
  completedApothecary: boolean;
  cost: number;
  powerAfter: number;
  summary: string;
} {
  state.pillAlchemy = state.pillAlchemy ?? { unlockedElixirs: [], totalBrewed: 0, grandBatches: 0 };
  const cost = targetElixirId ? 110000 : 120000;
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（开炉炼制盛唐三药仙丹需 ${Math.round(cost / 10000)} 万银两）`);
  }
  state.inventory.silver -= cost;

  let elixir: ElixirDef;
  if (targetElixirId) {
    elixir = TANG_ELIXIRS.find((e) => e.id === targetElixirId) ?? TANG_ELIXIRS[0];
  } else {
    const missing = TANG_ELIXIRS.filter((e) => !state.pillAlchemy!.unlockedElixirs.includes(e.id));
    elixir = missing.length > 0 && Math.random() < 0.78 ? pick(missing) : pick(TANG_ELIXIRS);
  }

  const isNewFormula = !state.pillAlchemy.unlockedElixirs.includes(elixir.id);
  if (isNewFormula) state.pillAlchemy.unlockedElixirs.push(elixir.id);
  state.pillAlchemy.totalBrewed += 1;
  grantElixirYield(state, elixir.id);
  addDailyActivity(state, 10);

  const completedApothecary = state.pillAlchemy.unlockedElixirs.length >= TANG_ELIXIRS.length;
  const powerAfter = computeSquadPower(state);
  const summary = `🌿 丹成出炉！【${elixir.name}】${isNewFormula ? `（🆕点亮丹方 · ${elixir.permBonusLabel} +¥${elixir.cbgValue.toLocaleString()}！）` : ''} 收获：${elixir.yieldLabel}！`;
  return { elixir, isNewFormula, completedApothecary, cost, powerAfter, summary };
}

export function brewGrandElixirCauldron(state: GameState): {
  newlyUnlocked: number;
  cost: number;
  cbgValue: number;
  powerAfter: number;
  summary: string;
} {
  state.pillAlchemy = state.pillAlchemy ?? { unlockedElixirs: [], totalBrewed: 0, grandBatches: 0 };
  const cost = 540000;
  if (state.inventory.silver < cost) {
    throw new Error('银两不足（太上八卦炉六味齐炼需 54 万银两）');
  }
  state.inventory.silver -= cost;
  let newlyUnlocked = 0;
  for (const e of TANG_ELIXIRS) {
    if (!state.pillAlchemy.unlockedElixirs.includes(e.id)) {
      state.pillAlchemy.unlockedElixirs.push(e.id);
      newlyUnlocked += 1;
    }
    grantElixirYield(state, e.id);
    state.pillAlchemy.totalBrewed += 1;
  }
  state.pillAlchemy.grandBatches += 1;
  addDailyActivity(state, 20);
  const cbgValue = getPillAlchemyCBGValue(state);
  const powerAfter = computeSquadPower(state);
  const summary = `🌿 【太上八卦丹炉六味齐成！】金香玉×8 + 九转×8 + 五龙丹×5 + 蓝药×6 + 强化石×5 + C66×2 + 神兜兜×2！已激活【药王丹韵】每回合全队回春 +4% 气血（估价 +¥${cbgValue.toLocaleString()}）！`;
  return { newlyUnlocked, cost, cbgValue, powerAfter, summary };
}

// ============================================================
// Sprint 66: Tang Imperial Hall of Fame & Grandmaster Seal (凌烟阁功勋殿)
// ============================================================

export function getHonorHallCBGValue(state: GameState): number {
  const r = clamp(state.honorHall?.claimedRank ?? 0, 0, 8);
  return r > 0 ? TANG_HONOR_RANKS[r - 1].cbgValue : 0; // Up to +¥28,000!
}

export function computeHonorBreakdown(state: GameState): {
  totalPoints: number;
  eligibleRank: number;
  claimedRank: number;
  pendingPromotions: number;
  currentRankDef: HonorRankDef | null;
  nextRankDef: HonorRankDef | null;
  pillars: Array<{ label: string; pts: number; maxPts: number; detail: string }>;
} {
  const activePets = state.heroes.map((h) => state.pets.find((p) => p.uid === h.activePetUid)).filter((p): p is PetInstance => Boolean(p));
  const fourBless = activePets.filter((p) => (p.superBlessings ?? []).filter((id) => p.skills.includes(id)).length >= Math.min(4, p.skills.length)).length;
  const petSpeciesCnt = new Set(state.pets.map((p) => p.speciesId)).size;
  const pPets = Math.min(240, petSpeciesCnt * 10 + fourBless * 20);

  const eq160 = getEquipped160Count(state);
  const srPieces = state.heroes.reduce((s, h) => s + (h.spiritRing?.pieces ?? 0), 0);
  const wsLayers = getWeaponSoulTotalLayers(state);
  const pGear = Math.min(240, eq160 * 5 + srPieces * 2 + Math.floor(wsLayers * 0.8));

  const hsLv = clamp(state.huashengLevel ?? 0, 0, 9);
  const ssj = clamp(Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0), 0, 9);
  const dm = clamp(state.stats.damingCleared ?? 0, 0, 12);
  const pAscend = Math.min(240, hsLv * 14 + ssj * 9 + dm * 5);

  const t4Lv = (Object.keys(TIER4_FABAOS) as Tier4FabaoId[]).reduce((s, id) => s + clamp(state.tier4Fabaos?.[id] ?? 0, 0, 9), 0);
  const chArts = getChildTotalArts(state);
  const pTreasure = Math.min(240, t4Lv * 3 + Math.round(chArts * 1.75));

  const tx = clamp(state.stats.tianxingCleared?.length ?? 0, 0, 12);
  const zd = clamp(state.stats.zodiacCleared?.length ?? 0, 0, 12);
  const ds = clamp(state.stats.dishaStarsCleared?.length ?? 0, 0, 7);
  const pStars = Math.min(240, tx * 8 + zd * 8 + ds * 10);

  const ar = clamp(state.stats.arenaTierCleared ?? 0, 0, 5);
  const bw = clamp(state.biwu?.championships ?? 0, 0, 5);
  const chf = clamp(state.stats.schoolChiefsClaimed?.length ?? 0, 0, 5);
  const jhWins = state.jianhui?.wins ?? 0;
  const pPvp = Math.min(240, ar * 18 + bw * 20 + chf * 12 + Math.min(40, jhWins * 5));

  const ant = clamp(state.antiques?.ownedIds.length ?? 0, 0, 8);
  const ck = clamp(state.cooking?.unlockedDishes.length ?? 0, 0, 6);
  const el = clamp(state.pillAlchemy?.unlockedElixirs.length ?? 0, 0, 6);
  const ccStars = getCardCodexTotalStars(state);
  const cvLv = clamp(state.caravan?.guildLevel ?? 0, 0, 10);
  const pCulture = Math.min(240, ant * 13 + ck * 8 + el * 8 + Math.floor(ccStars * 0.35) + cvLv * 2);

  const achPts = state.achievements.reduce((s, a) => s + a.points, 0);
  const pAch = Math.min(200, achPts * 3);

  const pillars = [
    { label: '神兽炼妖与赐福', pts: pPets, maxPts: 240, detail: `${petSpeciesCnt}种图鉴 · ${fourBless}/5四赐福` },
    { label: '160元身/器灵/铸魂', pts: pGear, maxPts: 240, detail: `160装${eq160}/30 · 器灵${srPieces}/30 · 铸魂${wsLayers}/50` },
    { label: '化圣/生死劫/大明宫', pts: pAscend, maxPts: 240, detail: `化圣${hsLv}/9 · 生死劫${ssj}/9 · 大明宫${dm}/12` },
    { label: '四级法宝与仙童', pts: pTreasure, maxPts: 240, detail: `四级法宝${t4Lv}/45层 · 六艺${chArts}/60` },
    { label: '天罡/地煞/生肖', pts: pStars, maxPts: 240, detail: `天罡${tx}/12 · 地煞${ds}/7★ · 生肖${zd}/12` },
    { label: '武神/比武/首席', pts: pPvp, maxPts: 240, detail: `武神${ar}/5 · 比武${bw}冠 · 首席${chf}/5` },
    { label: '古玩/御膳/幻化', pts: pCulture, maxPts: 240, detail: `古玩${ant}/8 · 丹膳${ck + el}/12 · 变身${ccStars}★` },
    { label: '三界盛唐成就', pts: pAch, maxPts: 200, detail: `已获 ${achPts} 点成就` },
  ];

  const totalPoints = pillars.reduce((s, p) => s + p.pts, 0);
  let eligibleRank = 0;
  for (const r of TANG_HONOR_RANKS) {
    if (totalPoints >= r.minPoints) eligibleRank = r.rank;
  }
  const claimedRank = clamp(state.honorHall?.claimedRank ?? 0, 0, 8);
  const pendingPromotions = Math.max(0, eligibleRank - claimedRank);
  const currentRankDef = claimedRank > 0 ? TANG_HONOR_RANKS[claimedRank - 1] : null;
  const nextRankDef = claimedRank < 8 ? TANG_HONOR_RANKS[claimedRank] : null;

  return { totalPoints, eligibleRank, claimedRank, pendingPromotions, currentRankDef, nextRankDef, pillars };
}

export function promoteAllEligibleHonorRanks(state: GameState): {
  promotedCount: number;
  newRank: number;
  newRankDef: HonorRankDef;
  totalSilver: number;
  totalShenDouDou: number;
  powerAfter: number;
  summary: string;
} {
  const bd = computeHonorBreakdown(state);
  if (bd.pendingPromotions <= 0) {
    throw new Error('当前功勋点尚未达到下一敕封品阶，继续收集国宝/化圣/比武即可升阶！');
  }
  state.honorHall = state.honorHall ?? { claimedRank: 0, totalPromotions: 0 };
  let totalSilver = 0;
  let totalShenDouDou = 0;
  let promotedCount = 0;
  let latestDef = TANG_HONOR_RANKS[0];

  for (let r = bd.claimedRank + 1; r <= bd.eligibleRank; r++) {
    const def = TANG_HONOR_RANKS[r - 1];
    state.inventory.silver += def.rewardSilver;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + def.rewardShenDouDou;
    totalSilver += def.rewardSilver;
    totalShenDouDou += def.rewardShenDouDou;
    if (r === 3 || r === 5) {
      const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(ls);
    }
    if (r === 4 || r === 6 || r === 8) {
      state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + (r === 4 ? 1 : 2);
    }
    if (r === 7 || r === 8) {
      const w150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '凌烟阁敕封神兵')).item);
      state.equipments.unshift(w150);
    }
    state.honorHall.claimedRank = r;
    state.honorHall.totalPromotions += 1;
    latestDef = def;
    promotedCount += 1;
  }
  state.equippedTitle = `👑 ${latestDef.name}`;
  const powerAfter = computeSquadPower(state);
  const summary = `👑 【凌烟阁敕封晋阶！】连升 ${promotedCount} 阶荣膺【${latestDef.name}】！赏赐 +${(totalSilver / 10000).toFixed(0)}万银 + 🐉神兜兜×${totalShenDouDou}！永久全队双攻+${(latestDef.atkPct * 100).toFixed(1)}% · 血+${(latestDef.hpPct * 100).toFixed(1)}% · 速+${latestDef.spdFlat}（估值 +¥${latestDef.cbgValue.toLocaleString()}）！`;
  return { promotedCount, newRank: latestDef.rank, newRankDef: latestDef, totalSilver, totalShenDouDou, powerAfter, summary };
}

// ============================================================
// Sprint 67: Divine Pet Ornament & Nine-Sky Armor Workshop (神兽天罡饰品工坊)
// ============================================================

export type PetOrnamentSlot = 'collar' | 'bracer' | 'armor';

export function getPetOrnamentTotal(pet: PetInstance): number {
  if (!pet.ornaments) return 0;
  return (
    clamp(pet.ornaments.collar ?? 0, 0, 10) +
    clamp(pet.ornaments.bracer ?? 0, 0, 10) +
    clamp(pet.ornaments.armor ?? 0, 0, 10)
  );
}

export function forgePetOrnament(
  state: GameState,
  petUid: string,
  slot: PetOrnamentSlot
): {
  petName: string;
  slot: PetOrnamentSlot;
  newLevel: number;
  reachedFull30: boolean;
  costSilver: number;
  costStones: number;
  powerAfter: number;
  summary: string;
} {
  const pet = state.pets.find((p) => p.uid === petUid);
  if (!pet) throw new Error('未找到目标召唤兽');
  pet.ornaments = pet.ornaments ?? { collar: 0, bracer: 0, armor: 0 };
  const cur = clamp(pet.ornaments[slot] ?? 0, 0, 10);
  if (cur >= 10) throw new Error('该件天罡灵兽饰品已达满 10 锻！');
  const costSilver = 160000;
  const costStones = 3;
  if (state.inventory.silver < costSilver) throw new Error('银两不足（精魄灵石淬炼需 16 万银两）');
  if (state.inventory.enhanceStones < costStones) throw new Error('强化石不足（需 3 颗强化石）');

  state.inventory.silver -= costSilver;
  state.inventory.enhanceStones -= costStones;
  pet.ornaments[slot] = cur + 1;
  const tot = getPetOrnamentTotal(pet);
  const reachedFull30 = tot >= 30;
  const label = slot === 'collar' ? '天罡赤金项圈' : slot === 'bracer' ? '龙鳞噬魂护腕' : '玄武镇岳战铠';
  const powerAfter = computeSquadPower(state);
  const summary = `🛡️ 【${pet.name}】的【${label}】淬炼至 ${cur + 1}/10 锻！${reachedFull30 ? '👑 30/30 天罡满饰共振激活（+8%攻血 · 估价+¥5,000）！' : ''}`;
  return { petName: pet.name, slot, newLevel: cur + 1, reachedFull30, costSilver, costStones, powerAfter, summary };
}

export function bulkForgeActivePetsOrnaments(state: GameState): {
  upgradedPieces: number;
  maxedPetsCount: number;
  costSilver: number;
  costStones: number;
  powerAfter: number;
  summary: string;
} {
  const activePets: PetInstance[] = [];
  const seen = new Set<string>();
  for (const h of state.heroes) {
    if (!h.activePetUid || seen.has(h.activePetUid)) continue;
    const p = state.pets.find((x) => x.uid === h.activePetUid);
    if (p) {
      seen.add(p.uid);
      activePets.push(p);
    }
  }
  const tasks: Array<{ pet: PetInstance; slot: PetOrnamentSlot }> = [];
  const slots: PetOrnamentSlot[] = ['collar', 'bracer', 'armor'];
  for (const p of activePets) {
    p.ornaments = p.ornaments ?? { collar: 0, bracer: 0, armor: 0 };
    for (const sl of slots) {
      if (clamp(p.ornaments[sl] ?? 0, 0, 10) < 10) tasks.push({ pet: p, slot: sl });
    }
  }
  if (tasks.length === 0) {
    return {
      upgradedPieces: 0,
      maxedPetsCount: activePets.filter((p) => getPetOrnamentTotal(p) >= 30).length,
      costSilver: 0,
      costStones: 0,
      powerAfter: computeSquadPower(state),
      summary: '五只出战神兽的天罡饰品已全部淬满 10 锻！',
    };
  }
  const costSilver = tasks.length * 128000; // 8折五宠齐锻！
  const costStones = tasks.length * 2;
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（五宠齐锻 ${tasks.length} 件饰品需 ${Math.round(costSilver / 10000)} 万银两）`);
  }
  if (state.inventory.enhanceStones < costStones) {
    throw new Error(`强化石不足（需 ${costStones} 颗强化石）`);
  }
  state.inventory.silver -= costSilver;
  state.inventory.enhanceStones -= costStones;
  for (const t of tasks) {
    t.pet.ornaments![t.slot] = clamp((t.pet.ornaments![t.slot] ?? 0) + 1, 1, 10);
  }
  const maxedPetsCount = activePets.filter((p) => getPetOrnamentTotal(p) >= 30).length;
  const powerAfter = computeSquadPower(state);
  const summary = `🛡️ 【五宠天罡饰品齐锻！】一键淬炼 ${tasks.length} 件精魄灵石饰品（8折耗 ${Math.round(costSilver / 10000)}万银）！全队战力跃升至 ${powerAfter.toLocaleString()}${maxedPetsCount > 0 ? ` · 满饰神兽 ${maxedPetsCount}/5！` : '！'}`;
  return { upgradedPieces: tasks.length, maxedPetsCount, costSilver, costStones, powerAfter, summary };
}

// ============================================================
// Sprint 68: 7-Star Disha Constellation Trials (七星地煞试炼殿)
// ============================================================

export function getDishaCBGValue(state: GameState): number {
  return clamp(state.stats.dishaStarsCleared?.length ?? 0, 0, 7) * 3000; // Full 7/7★ = +¥21,000!
}

export function resolveDishaStarVictory(
  state: GameState,
  star: number
): {
  def: DishaStarDef;
  firstClear: boolean;
  clearedCount: number;
  completedAll7: boolean;
  bonusText: string;
} {
  const def = DISHA_STAR_TIERS.find((d) => d.star === star) ?? DISHA_STAR_TIERS[0];
  state.stats.dishaStarsCleared = state.stats.dishaStarsCleared ?? [];
  const firstClear = !state.stats.dishaStarsCleared.includes(def.star);
  if (firstClear) state.stats.dishaStarsCleared.push(def.star);
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + def.rewardShenDouDou;
  addDailyActivity(state, 15);

  let bonusText = `🐉 神兜兜×${def.rewardShenDouDou}`;
  if (def.star === 1) {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    bonusText = `五宝×2 + 🐉神兜兜×3`;
  } else if (def.star === 2) {
    const w130 = identifyEquipment(craftUnidentifiedEquipment('weapon', 130, true, '二星地煞宝库')).item;
    state.equipments.unshift(w130);
    bonusText = `130强化神兵【${w130.name}】 + 🐉神兜兜×4`;
  } else if (def.star === 3) {
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    bonusText = `高级魔兽要诀【${PET_SKILLS[bk].name}】 + 🐉神兜兜×5`;
  } else if (def.star === 4) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    bonusText = `140级未鉴定灵饰【${ls.name}】 + 🐉神兜兜×6`;
  } else if (def.star === 5) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    bonusText = `140灵饰【${ls.name}】 + 高红书【${PET_SKILLS[bk].name}】 + 🐉神兜兜×8`;
  } else if (def.star === 6) {
    const w150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '六星贪狼地煞')).item);
    state.equipments.unshift(w150);
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    bonusText = `150附魔神兵【${w150.name}】 + 高图×1 + 🐉神兜兜×10`;
  } else {
    const w160 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 160, true, '七星天孤地煞')).item);
    w160.trait160 = w160.trait160 ?? 'phys_crit';
    state.equipments.unshift(w160);
    state.equippedTitle = '☄️ 七星地煞灭世尊';
    bonusText = `👑 【七星天孤首破！】160元身龙魂神兵【${w160.name}】 + 🐉神兜兜×15！`;
  }

  const clearedCount = state.stats.dishaStarsCleared.length;
  const completedAll7 = clearedCount >= 7;
  return { def, firstClear, clearedCount, completedAll7, bonusText };
}

// ============================================================
// Sprint 69: 72-Transformations Card Mastery Gallery (七十二变 · 十二变身玉符殿)
// ============================================================

export function getCardCodexTotalStars(state: GameState): number {
  const map = state.cardCodex ?? {};
  let sum = 0;
  for (const def of CARD_CODEX_LIST) {
    sum += clamp(map[def.id] ?? 0, 0, 5);
  }
  return sum;
}

export function getCardCodexCBGValue(state: GameState): number {
  return getCardCodexTotalStars(state) * 500; // Full 60/60★ = +¥30,000!
}

export function refineTransformCardCodex(
  state: GameState,
  cardId: CardCodexId
): {
  def: CardCodexDef;
  newStars: number;
  totalStars: number;
  reachedMax60: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  const def = CARD_CODEX_LIST.find((c) => c.id === cardId);
  if (!def) throw new Error('未知的变身玉符');
  state.cardCodex = state.cardCodex ?? {};
  const cur = clamp(state.cardCodex[cardId] ?? 0, 0, 5);
  if (cur >= 5) throw new Error(`【${def.name}】已炼至满阶 5★！`);
  const costSilver = 120000;
  if (state.inventory.silver < costSilver) {
    throw new Error('银两不足（炼化变身玉符需 12 万银两）');
  }
  state.inventory.silver -= costSilver;
  state.cardCodex[cardId] = cur + 1;
  addDailyActivity(state, 5);
  const totalStars = getCardCodexTotalStars(state);
  const reachedMax60 = totalStars >= 60;
  if (reachedMax60) state.equippedTitle = '🎭 七十二变幻化宗师';
  const powerAfter = computeSquadPower(state);
  const summary = `🎭 炼化【${def.name}】升至 ${cur + 1}/5★（总图鉴 ${totalStars}/60★）！${reachedMax60 ? '👑 满 60★【七十二变幻化宗师】全队血攻+6.0% · 双暴+2.5%！' : `全队战力跃升至 ${powerAfter.toLocaleString()}！`}`;
  return { def, newStars: cur + 1, totalStars, reachedMax60, costSilver, powerAfter, summary };
}

export function bulkRefineAllTransformCards(state: GameState): {
  refinedCount: number;
  totalStars: number;
  reachedMax60: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  state.cardCodex = state.cardCodex ?? {};
  const targets = CARD_CODEX_LIST.filter((c) => clamp(state.cardCodex![c.id] ?? 0, 0, 5) < 5);
  if (targets.length === 0) {
    return {
      refinedCount: 0,
      totalStars: 60,
      reachedMax60: true,
      costSilver: 0,
      powerAfter: computeSquadPower(state),
      summary: '十二枚盛唐变身玉符已全部炼至满 5★（60/60★大圆满）！',
    };
  }
  const costSilver = targets.length * 96000; // 8折齐炼!
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（齐炼 ${targets.length} 枚变身玉符需 ${(costSilver / 10000).toFixed(1)} 万银两）`);
  }
  state.inventory.silver -= costSilver;
  for (const t of targets) {
    state.cardCodex[t.id] = clamp((state.cardCodex[t.id] ?? 0) + 1, 1, 5);
  }
  addDailyActivity(state, 12);
  const totalStars = getCardCodexTotalStars(state);
  const reachedMax60 = totalStars >= 60;
  if (reachedMax60) state.equippedTitle = '🎭 七十二变幻化宗师';
  const powerAfter = computeSquadPower(state);
  const summary = `🎭 【十二变身玉符齐炼！】一键升星 ${targets.length} 枚玉符（8折耗 ${(costSilver / 10000).toFixed(1)}万银，总星级 ${totalStars}/60★）！全队战力跃升至 ${powerAfter.toLocaleString()}${reachedMax60 ? ' · 👑 荣膺【七十二变幻化宗师】！' : '！'}`;
  return { refinedCount: targets.length, totalStars, reachedMax60, costSilver, powerAfter, summary };
}

// ============================================================
// PLATINUM SPRINT 70: 5-School Weapon Soul Awakening & Imperial Fireworks Gala
// ============================================================

export function getWeaponSoulTotalLayers(state: GameState): number {
  return state.heroes.reduce((s, h) => s + clamp(h.weaponSoul ?? 0, 0, 10), 0);
}

export function getWeaponSoulCBGValue(state: GameState): number {
  let val = 0;
  for (const h of state.heroes) {
    const lv = clamp(h.weaponSoul ?? 0, 0, 10);
    val += lv * 600 + (lv >= 10 ? 1000 : 0);
  }
  return val; // Full 50/50 = 30,000 + 5,000 = +¥35,000 CBG!
}

export function awakenHeroWeaponSoul(
  state: GameState,
  heroId: string
): {
  heroName: string;
  soulDef: WeaponSoulDef;
  newLayer: number;
  totalLayers: number;
  allMaxed50: boolean;
  costSilver: number;
  costStones: number;
  powerAfter: number;
  summary: string;
} {
  const hero = state.heroes.find((h) => h.id === heroId);
  if (!hero) throw new Error('未找到目标角色');
  const soulDef = WEAPON_SOUL_DEFS[hero.school];
  const cur = clamp(hero.weaponSoul ?? 0, 0, 10);
  if (cur >= 10) throw new Error(`【${hero.name}】的【${soulDef.soulName}】已达满 10 重觉醒！`);
  const costSilver = 180000;
  const costStones = 4;
  if (state.inventory.silver < costSilver) throw new Error('银两不足（神兵铸魂需 18 万银两）');
  if (state.inventory.enhanceStones < costStones) throw new Error('强化石不足（需 4 颗强化石）');

  state.inventory.silver -= costSilver;
  state.inventory.enhanceStones -= costStones;
  hero.weaponSoul = cur + 1;
  addDailyActivity(state, 8);
  const totalLayers = getWeaponSoulTotalLayers(state);
  const allMaxed50 = totalLayers >= 50;
  if (allMaxed50) state.equippedTitle = '🐉 五门神兵铸魂至尊';
  const powerAfter = computeSquadPower(state);
  const summary = `🐉 【${hero.name}】的【${soulDef.soulName}】淬炼至 ${cur + 1}/10 重！${cur + 1 >= 10 ? `👑 满10重器魂觉醒（${soulDef.maxResonanceNote}）！` : ''}${allMaxed50 ? ' 五门 50/50 重铸魂大圆满！' : ''}`;
  return { heroName: hero.name, soulDef, newLayer: cur + 1, totalLayers, allMaxed50, costSilver, costStones, powerAfter, summary };
}

export function bulkAwakenSquadWeaponSouls(state: GameState): {
  upgradedHeroes: number;
  totalLayers: number;
  allMaxed50: boolean;
  costSilver: number;
  costStones: number;
  powerAfter: number;
  summary: string;
} {
  const targets = state.heroes.filter((h) => clamp(h.weaponSoul ?? 0, 0, 10) < 10);
  if (targets.length === 0) {
    return {
      upgradedHeroes: 0,
      totalLayers: 50,
      allMaxed50: true,
      costSilver: 0,
      costStones: 0,
      powerAfter: computeSquadPower(state),
      summary: '五门神兵铸魂已全部达成 50/50 重器魂觉醒大圆满！',
    };
  }
  const costSilver = targets.length * 144000; // 8折五门齐铸!
  const costStones = targets.length * 3;
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（五门齐铸魂 ${targets.length} 位角色需 ${(costSilver / 10000).toFixed(1)} 万银两）`);
  }
  if (state.inventory.enhanceStones < costStones) {
    throw new Error(`强化石不足（需 ${costStones} 颗强化石）`);
  }
  state.inventory.silver -= costSilver;
  state.inventory.enhanceStones -= costStones;
  for (const h of targets) {
    h.weaponSoul = clamp((h.weaponSoul ?? 0) + 1, 1, 10);
  }
  addDailyActivity(state, 15);
  const totalLayers = getWeaponSoulTotalLayers(state);
  const allMaxed50 = totalLayers >= 50;
  if (allMaxed50) state.equippedTitle = '🐉 五门神兵铸魂至尊';
  const powerAfter = computeSquadPower(state);
  const summary = `🐉 【五门神兵齐铸魂！】一键淬炼 ${targets.length} 柄本命神兵 +1重（8折耗 ${(costSilver / 10000).toFixed(1)}万银，总重数 ${totalLayers}/50重）！全队战力飙至 ${powerAfter.toLocaleString()}${allMaxed50 ? ' · 👑 荣膺【五门神兵铸魂至尊】！' : '！'}`;
  return { upgradedHeroes: targets.length, totalLayers, allMaxed50, costSilver, costStones, powerAfter, summary };
}

export function launchImperialLanternGala(state: GameState): {
  costSilver: number;
  blessingSilver: number;
  shenDouDouGain: number;
  refreshedTalismans: boolean;
  summary: string;
} {
  const costSilver = 100000;
  if (state.inventory.silver < costSilver) {
    throw new Error('银两不足（开启长安盛世灯会烟花大典需 10 万银两）');
  }
  state.inventory.silver -= costSilver;
  const blessingSilver = randInt(180000, 340000);
  const shenDouDouGain = randInt(3, 6);
  state.inventory.silver += blessingSilver;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + shenDouDouGain;
  let refreshedTalismans = false;
  if (!state.tempBuffs || state.tempBuffs.tier < 186 || state.tempBuffs.battlesLeft < 10) {
    state.tempBuffs = { tier: 186, battlesLeft: 10 };
    refreshedTalismans = true;
  }
  addDailyActivity(state, 15);
  const summary = `🏮 【长安盛世花灯烟花大典！】全城漫天流萤烟火绽放！御赐庆典红利 +${(blessingSilver / 10000).toFixed(1)}万银 + 🐉神兜兜×${shenDouDouGain}${refreshedTalismans ? ' + 免费补满 186 级皇宫临时符(10场)' : ''}！`;
  return { costSilver, blessingSilver, shenDouDouGain, refreshedTalismans, summary };
}

// ============================================================
// Sprint 71: 5-School Chief Disciple Championship (五门首席弟子争夺战)
// ============================================================

export function getSchoolChiefCBGValue(state: GameState): number {
  return clamp(state.stats.schoolChiefsClaimed?.length ?? 0, 0, 5) * 5000; // Full 5/5 = +¥25,000!
}

export function resolveSchoolChiefVictory(
  state: GameState,
  school: SchoolId
): {
  def: SchoolChiefDef;
  firstClaim: boolean;
  claimedCount: number;
  allFiveUnified: boolean;
  bonusText: string;
} {
  const def = SCHOOL_CHIEF_DEFS.find((c) => c.school === school) ?? SCHOOL_CHIEF_DEFS[0];
  state.stats.schoolChiefsClaimed = state.stats.schoolChiefsClaimed ?? [];
  const firstClaim = !state.stats.schoolChiefsClaimed.includes(def.school);
  if (firstClaim) state.stats.schoolChiefsClaimed.push(def.school);
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + def.rewardShenDouDou;
  addDailyActivity(state, 15);

  let bonusText = `🐉 神兜兜×${def.rewardShenDouDou}`;
  if (def.school === 'datang') {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    bonusText = `140未鉴定灵饰【${ls.name}】 + 🐉神兜兜×5`;
  } else if (def.school === 'longgong') {
    const bk = pick(['h_moxin', 'h_fabao', 'h_falian', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    bonusText = `高级魔兽要诀【${PET_SKILLS[bk].name}】 + 🐉神兜兜×6`;
  } else if (def.school === 'fangcun') {
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
    bonusText = `五宝×3 + 🐉神兜兜×6`;
  } else if (def.school === 'huasheng') {
    const w150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '化生首席宝库')).item);
    state.equipments.unshift(w150);
    bonusText = `150附魔神兵【${w150.name}】 + 🐉神兜兜×7`;
  } else {
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    bonusText = `高级藏宝图×1 + 🐉神兜兜×8`;
  }

  const claimedCount = state.stats.schoolChiefsClaimed.length;
  const allFiveUnified = claimedCount >= 5;
  if (allFiveUnified) {
    if (firstClaim) {
      const w160 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 160, true, '五门大首席御赐')).item);
      w160.trait160 = w160.trait160 ?? 'phys_crit';
      state.equipments.unshift(w160);
      bonusText = `👑 【五门一统御赐！】160元身龙魂神兵【${w160.name}】 + ${bonusText}`;
    }
    state.equippedTitle = '👑 五门大首席 · 盛唐盟主';
  }
  return { def, firstClaim, claimedCount, allFiveUnified, bonusText };
}

// ============================================================
// Sprint 72: Tang Silk Road Guild Caravan Trade (盛唐丝路帮派跑商)
// ============================================================

export const CARAVAN_MAX_CARGO = 20;

export function rollCaravanMarketPrices(): Record<TradeCityId, Record<TradeGoodId, number>> {
  const out = {} as Record<TradeCityId, Record<TradeGoodId, number>>;
  for (const city of TRADE_CITIES) {
    const row = {} as Record<TradeGoodId, number>;
    for (const g of TRADE_GOODS) {
      let mult = randFloat(0.9, 1.18);
      if (g.originCity === city.id || city.specialty === g.id) {
        mult = randFloat(0.56, 0.72); // Local specialty: bargain buy!
      } else if (city.hotDemand === g.id) {
        mult = randFloat(1.52, 1.88); // High-demand far hub: huge sell profit!
      } else if (g.originCity !== city.id) {
        mult = randFloat(1.12, 1.44);
      }
      row[g.id] = Math.round((g.basePrice * mult) / 100) * 100;
    }
    out[city.id] = row;
  }
  return out;
}

export function ensureCaravanState(state: GameState): CaravanState {
  if (!state.caravan || !state.caravan.prices || !state.caravan.prices.changan) {
    state.caravan = {
      currentCity: 'changan',
      ticketSilver: 50000,
      targetSilver: 150000,
      cargo: {},
      cargoAvgCost: {},
      prices: rollCaravanMarketPrices(),
      guildLevel: 0,
      ticketsCompleted: 0,
      totalProfitSilver: 0,
    };
  }
  return state.caravan;
}

export function getCaravanCargoCount(cv: CaravanState): number {
  return Object.values(cv.cargo).reduce((s, n) => s + (n ?? 0), 0);
}

export function getCaravanCBGValue(state: GameState): number {
  return clamp(state.caravan?.guildLevel ?? 0, 0, 10) * 2400; // Full Lv.10 = +¥24,000!
}

export function getCaravanSilverBonusMult(state: GameState): number {
  return 1 + clamp(state.caravan?.guildLevel ?? 0, 0, 10) * 0.02; // Full Lv.10 = 1.20x!
}

export function buyCaravanGood(
  state: GameState,
  goodId: TradeGoodId
): { bought: number; unitPrice: number; spent: number; summary: string } {
  const cv = ensureCaravanState(state);
  const good = TRADE_GOODS.find((g) => g.id === goodId);
  if (!good) throw new Error('未知商货');
  const space = CARAVAN_MAX_CARGO - getCaravanCargoCount(cv);
  if (space <= 0) throw new Error(`商队货箱已满 (${CARAVAN_MAX_CARGO}/${CARAVAN_MAX_CARGO})，请先前往异城售出！`);
  const unitPrice = cv.prices[cv.currentCity][goodId];
  const affordable = Math.floor(cv.ticketSilver / unitPrice);
  const qty = Math.min(space, affordable);
  if (qty <= 0) throw new Error(`银票余额不足（${good.name} 单价 ${unitPrice.toLocaleString()} 两）`);
  const spent = qty * unitPrice;
  const prevQty = cv.cargo[goodId] ?? 0;
  const prevAvg = cv.cargoAvgCost[goodId] ?? unitPrice;
  cv.ticketSilver -= spent;
  cv.cargo[goodId] = prevQty + qty;
  cv.cargoAvgCost[goodId] = Math.round((prevQty * prevAvg + spent) / (prevQty + qty));
  const cityName = TRADE_CITIES.find((c) => c.id === cv.currentCity)?.name ?? cv.currentCity;
  return {
    bought: qty,
    unitPrice,
    spent,
    summary: `📦 在【${cityName}】购入 ${qty} 箱【${good.name}】（单价 ${unitPrice.toLocaleString()} 两，余票 ${(cv.ticketSilver / 10000).toFixed(2)}万）！`,
  };
}

export function sellCaravanGood(
  state: GameState,
  goodId: TradeGoodId
): { sold: number; unitPrice: number; revenue: number; profit: number; readyToTurnIn: boolean; summary: string } {
  const cv = ensureCaravanState(state);
  const good = TRADE_GOODS.find((g) => g.id === goodId);
  if (!good) throw new Error('未知商货');
  const held = cv.cargo[goodId] ?? 0;
  if (held <= 0) throw new Error(`货箱中暂未装载【${good.name}】`);
  const unitPrice = cv.prices[cv.currentCity][goodId];
  const revenue = held * unitPrice;
  const costBasis = held * (cv.cargoAvgCost[goodId] ?? unitPrice);
  const profit = revenue - costBasis;
  cv.ticketSilver += revenue;
  cv.totalProfitSilver += Math.max(0, profit);
  delete cv.cargo[goodId];
  delete cv.cargoAvgCost[goodId];
  const cityName = TRADE_CITIES.find((c) => c.id === cv.currentCity)?.name ?? cv.currentCity;
  const readyToTurnIn = cv.ticketSilver >= cv.targetSilver;
  return {
    sold: held,
    unitPrice,
    revenue,
    profit,
    readyToTurnIn,
    summary: `💰 在【${cityName}】售出 ${held} 箱【${good.name}】回笼 ${(revenue / 10000).toFixed(2)}万银票（${profit >= 0 ? `净赚 +${(profit / 10000).toFixed(2)}万` : `折价 ${(profit / 10000).toFixed(2)}万`}）${readyToTurnIn ? ' · 🎉 已达 15万交票满额！' : ''}`,
  };
}

export function travelCaravanToCity(
  state: GameState,
  targetCity: TradeCityId
): { cityName: string; windfall: number; summary: string } {
  const cv = ensureCaravanState(state);
  if (cv.currentCity === targetCity) throw new Error('商队当前已驻扎在此城');
  cv.currentCity = targetCity;
  cv.prices = rollCaravanMarketPrices();
  const city = TRADE_CITIES.find((c) => c.id === targetCity)!;
  const windfall = Math.random() < 0.35 ? randInt(6000, 12000) : 0;
  if (windfall > 0) cv.ticketSilver += windfall;
  return {
    cityName: city.name,
    windfall,
    summary: `🐫 商队驼铃抵至【${city.name}】，四城最新物价已刷新！${windfall > 0 ? `✨ 沿途偶遇丝路富商顺路护镖，额外赠银票 +${windfall.toLocaleString()} 两！` : ''}`,
  };
}

export function turnInCaravanTicket(state: GameState): {
  newGuildLevel: number;
  reachedMax10: boolean;
  rewardSilver: number;
  shenDouDouGain: number;
  powerAfter: number;
  summary: string;
} {
  const cv = ensureCaravanState(state);
  if (cv.ticketSilver < cv.targetSilver) {
    throw new Error(`银票尚未满额（当前 ${(cv.ticketSilver / 10000).toFixed(2)}万 / 需 15.00万银票方可交票！）`);
  }
  const surplusBonus = Math.round((cv.ticketSilver - cv.targetSilver) * 2.2);
  cv.ticketsCompleted += 1;
  cv.guildLevel = clamp(cv.guildLevel + 1, 1, 10);
  const reachedMax10 = cv.guildLevel >= 10;
  const rewardSilver = 680000 + cv.guildLevel * 45000 + Math.min(350000, surplusBonus);
  const shenDouDouGain = 5 + Math.floor(cv.guildLevel / 3);
  state.inventory.silver += rewardSilver;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + shenDouDouGain;
  if (reachedMax10) state.equippedTitle = '🐫 盛唐丝路第一巨贾';
  addDailyActivity(state, 15);

  // Reset caravan for next profitable ticket run
  cv.currentCity = 'changan';
  cv.ticketSilver = 50000;
  cv.cargo = {};
  cv.cargoAvgCost = {};
  cv.prices = rollCaravanMarketPrices();
  const powerAfter = computeSquadPower(state);
  const summary = `🎉 【白虎堂交票大捷！】商号晋升至 Lv.${cv.guildLevel}/10！御赐分红 +${(rewardSilver / 10000).toFixed(1)}万银 + 🐉神兜兜×${shenDouDouGain}！永久全队血攻+${(cv.guildLevel * 0.4).toFixed(1)}% · 战银+${cv.guildLevel * 2}%（战力 ${powerAfter.toLocaleString()}）！`;
  return { newGuildLevel: cv.guildLevel, reachedMax10, rewardSilver, shenDouDouGain, powerAfter, summary };
}

export function executeAutoCaravanArbitrageStep(state: GameState): {
  action: 'turn_in' | 'sell' | 'buy' | 'travel';
  turnedIn: boolean;
  summary: string;
} {
  const cv = ensureCaravanState(state);
  if (cv.ticketSilver >= cv.targetSilver) {
    const res = turnInCaravanTicket(state);
    return { action: 'turn_in', turnedIn: true, summary: res.summary };
  }
  // 1) If holding cargo that sells at a strong profit (>1.18x cost) here, sell immediately!
  const heldIds = (Object.keys(cv.cargo) as TradeGoodId[]).filter((id) => (cv.cargo[id] ?? 0) > 0);
  for (const gid of heldIds) {
    const curP = cv.prices[cv.currentCity][gid];
    const avg = cv.cargoAvgCost[gid] ?? curP;
    if (curP >= avg * 1.15) {
      const sRes = sellCaravanGood(state, gid);
      if (cv.ticketSilver >= cv.targetSilver) {
        const tRes = turnInCaravanTicket(state);
        return { action: 'turn_in', turnedIn: true, summary: `${sRes.summary} → ${tRes.summary}` };
      }
      return { action: 'sell', turnedIn: false, summary: sRes.summary };
    }
  }
  // 2) If holding cargo, travel straight to the city paying the highest price for our cargo!
  if (heldIds.length > 0) {
    const mainGood = heldIds[0];
    let bestCity: TradeCityId = cv.currentCity;
    let bestPrice = -1;
    for (const c of TRADE_CITIES) {
      if (c.id === cv.currentCity) continue;
      const p = cv.prices[c.id][mainGood];
      if (p > bestPrice) {
        bestPrice = p;
        bestCity = c.id;
      }
    }
    const tr = travelCaravanToCity(state, bestCity);
    return { action: 'travel', turnedIn: false, summary: tr.summary };
  }
  // 3) Empty cargo: find the cheapest specialty in the current city compared to best remote city!
  let bestGood: TradeGoodId | null = null;
  let bestRatio = 0;
  for (const g of TRADE_GOODS) {
    const buyP = cv.prices[cv.currentCity][g.id];
    if (buyP > cv.ticketSilver) continue;
    const maxRemote = Math.max(
      ...TRADE_CITIES.filter((c) => c.id !== cv.currentCity).map((c) => cv.prices[c.id][g.id])
    );
    const ratio = maxRemote / Math.max(1, buyP);
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestGood = g.id;
    }
  }
  if (bestGood && bestRatio >= 1.35) {
    const bRes = buyCaravanGood(state, bestGood);
    return { action: 'buy', turnedIn: false, summary: bRes.summary };
  }
  // Otherwise move to Chang'an or Beiju to pick up bargain specialty
  const dest: TradeCityId = cv.currentCity === 'changan' ? 'beiju' : 'changan';
  const tr = travelCaravanToCity(state, dest);
  return { action: 'travel', turnedIn: false, summary: tr.summary };
}

// ============================================================
// Sprint 73: Divine Pet Five-Element Bloodline Matrix (五行圣兽血脉觉醒谱)
// ============================================================

export function getPetBloodlineTotalLevels(state: GameState): number {
  const map = state.petBloodlines ?? {};
  return PET_BLOODLINE_DEFS.reduce((s, d) => s + clamp(map[d.id] ?? 0, 0, 10), 0);
}

export function getPetBloodlineCBGValue(state: GameState): number {
  return getPetBloodlineTotalLevels(state) * 600; // Full 50/50 = +¥30,000!
}

export function awakenPetBloodline(
  state: GameState,
  bloodlineId: PetBloodlineId
): {
  def: PetBloodlineDef;
  newLevel: number;
  totalLevels: number;
  allMaxed50: boolean;
  costSilver: number;
  costC66: number;
  powerAfter: number;
  summary: string;
} {
  const def = PET_BLOODLINE_DEFS.find((b) => b.id === bloodlineId);
  if (!def) throw new Error('未知圣兽血脉');
  state.petBloodlines = state.petBloodlines ?? {};
  const cur = clamp(state.petBloodlines[bloodlineId] ?? 0, 0, 10);
  if (cur >= 10) throw new Error(`【${def.name}】已觉醒至满阶 10 重！`);
  const costSilver = 160000;
  const costC66 = 2;
  if (state.inventory.silver < costSilver) throw new Error('银两不足（圣兽血脉觉醒需 16 万银两）');
  if (state.inventory.c66 < costC66) throw new Error('超级金柳露不足（需 2 瓶超级金柳露）');

  state.inventory.silver -= costSilver;
  state.inventory.c66 -= costC66;
  state.petBloodlines[bloodlineId] = cur + 1;
  addDailyActivity(state, 8);
  const totalLevels = getPetBloodlineTotalLevels(state);
  const allMaxed50 = totalLevels >= 50;
  if (allMaxed50) state.equippedTitle = '🐉 五行圣兽血脉之主';
  const powerAfter = computeSquadPower(state);
  const summary = `🐉 【${def.name}】血脉觉醒至 ${cur + 1}/10 重（五脉总重 ${totalLevels}/50）！${allMaxed50 ? '👑 五行归元大圆满（全宠额外+5%全属性 · 估价+¥30,000）！' : `五开战力跃升至 ${powerAfter.toLocaleString()}！`}`;
  return { def, newLevel: cur + 1, totalLevels, allMaxed50, costSilver, costC66, powerAfter, summary };
}

export function bulkAwakenAllPetBloodlines(state: GameState): {
  upgradedCount: number;
  totalLevels: number;
  allMaxed50: boolean;
  costSilver: number;
  costC66: number;
  powerAfter: number;
  summary: string;
} {
  state.petBloodlines = state.petBloodlines ?? {};
  const targets = PET_BLOODLINE_DEFS.filter((d) => clamp(state.petBloodlines![d.id] ?? 0, 0, 10) < 10);
  if (targets.length === 0) {
    return {
      upgradedCount: 0,
      totalLevels: 50,
      allMaxed50: true,
      costSilver: 0,
      costC66: 0,
      powerAfter: computeSquadPower(state),
      summary: '五行圣兽血脉已全部达成 50/50 重归元大圆满！',
    };
  }
  const costSilver = targets.length * 128000; // 8折五脉齐醒!
  const costC66 = targets.length;
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（五脉齐觉醒需 ${(costSilver / 10000).toFixed(1)} 万银两）`);
  }
  if (state.inventory.c66 < costC66) {
    throw new Error(`超级金柳露不足（需 ${costC66} 瓶超级金柳露）`);
  }
  state.inventory.silver -= costSilver;
  state.inventory.c66 -= costC66;
  for (const t of targets) {
    state.petBloodlines[t.id] = clamp((state.petBloodlines[t.id] ?? 0) + 1, 1, 10);
  }
  addDailyActivity(state, 15);
  const totalLevels = getPetBloodlineTotalLevels(state);
  const allMaxed50 = totalLevels >= 50;
  if (allMaxed50) state.equippedTitle = '🐉 五行圣兽血脉之主';
  const powerAfter = computeSquadPower(state);
  const summary = `🐉 【五行圣兽血脉齐觉醒！】一键点亮 ${targets.length} 条圣兽血脉 +1重（8折耗 ${(costSilver / 10000).toFixed(1)}万银 + ${costC66}露，总重 ${totalLevels}/50）！全队战力飙至 ${powerAfter.toLocaleString()}${allMaxed50 ? ' · 👑 荣膺【五行圣兽血脉之主】！' : '！'}`;
  return { upgradedCount: targets.length, totalLevels, allMaxed50, costSilver, costC66, powerAfter, summary };
}

// ============================================================
// Sprint 74: Daming Palace 12-Tier Imperial Tower (盛唐大明宫十二重玉阶)
// ============================================================

export function getDamingPalaceCBGValue(state: GameState): number {
  return clamp(state.stats.damingCleared ?? 0, 0, 12) * 3000; // Full 12/12 = +¥36,000!
}

export function resolveDamingFloorVictory(
  state: GameState,
  floor: number
): {
  def: DamingFloorDef;
  firstClear: boolean;
  clearedBest: number;
  completedAll12: boolean;
  bonusText: string;
} {
  const def = DAMING_PALACE_FLOORS.find((d) => d.floor === floor) ?? DAMING_PALACE_FLOORS[0];
  const prev = clamp(state.stats.damingCleared ?? 0, 0, 12);
  const firstClear = def.floor > prev;
  if (firstClear) state.stats.damingCleared = def.floor;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + def.rewardShenDouDou;
  addDailyActivity(state, 15);

  let bonusText = `🐉 神兜兜×${def.rewardShenDouDou}`;
  if (def.floor === 3) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    bonusText = `140未鉴定灵饰【${ls.name}】 + 🐉神兜兜×5`;
  } else if (def.floor === 6) {
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    bonusText = `高红书【${PET_SKILLS[bk].name}】 + 高级藏宝图×1 + 🐉神兜兜×7`;
  } else if (def.floor === 9) {
    const w150 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '大明宫栖凤阁')).item);
    state.equipments.unshift(w150);
    bonusText = `150附魔神兵【${w150.name}】 + 🐉神兜兜×10`;
  } else if (def.floor === 12) {
    const w160 = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 160, true, '大明凌霄顶')).item);
    w160.trait160 = w160.trait160 ?? 'phys_crit';
    state.equipments.unshift(w160);
    state.equippedTitle = '🏛️ 大明宫十二重凌霄天尊';
    bonusText = `👑 【大明凌霄登顶！】160元身龙魂神兵【${w160.name}】 + 🐉神兜兜×20！`;
  }

  const clearedBest = clamp(state.stats.damingCleared ?? 0, 0, 12);
  const completedAll12 = clearedBest >= 12;
  return { def, firstClear, clearedBest, completedAll12, bonusText };
}

// ============================================================
// DIAMOND MILESTONE Sprint 75: Cixin Dugu 4x4 Go-Stone Board (盛唐周六慈心渡鬼棋盘)
// ============================================================

export function toggleCixinCross(stones: boolean[], idx: number): void {
  const r = Math.floor(idx / 4);
  const c = idx % 4;
  const dirs = [
    [0, 0],
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (const [dr, dc] of dirs) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4) {
      const ni = nr * 4 + nc;
      stones[ni] = !stones[ni];
    }
  }
}

export function createCixinBoard(meritLevel = 0, boardsCleared = 0): CixinBoardState {
  const stones = Array.from({ length: 16 }, () => true);
  const pool = Array.from({ length: 16 }, (_, i) => i);
  const steps = meritLevel >= 6 ? 4 : 3;
  const solutionQueue: number[] = [];
  for (let i = 0; i < steps; i++) {
    const pickIdx = randInt(0, pool.length - 1);
    const cell = pool.splice(pickIdx, 1)[0];
    toggleCixinCross(stones, cell);
    solutionQueue.push(cell);
  }
  return { stones, solutionQueue, moves: 0, meritLevel, boardsCleared };
}

export function ensureCixinBoard(state: GameState): CixinBoardState {
  if (!state.cixinBoard || state.cixinBoard.stones.length !== 16) {
    state.cixinBoard = createCixinBoard(0, 0);
  }
  return state.cixinBoard;
}

export function getCixinCBGValue(state: GameState): number {
  return clamp(state.cixinBoard?.meritLevel ?? 0, 0, 12) * 2500; // Full 12/12 = +¥30,000!
}

function finalizeCixinBoardClear(state: GameState): {
  meritLevel: number;
  reachedMax12: boolean;
  rewardSilver: number;
  powerAfter: number;
  summary: string;
} {
  const cb = ensureCixinBoard(state);
  cb.boardsCleared += 1;
  cb.meritLevel = clamp(cb.meritLevel + 1, 1, 12);
  const reachedMax12 = cb.meritLevel >= 12;
  const rewardSilver = randInt(580000, 840000);
  state.inventory.silver += rewardSilver;
  state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 4;
  if (reachedMax12) state.equippedTitle = '🪷 慈心渡鬼 · 功德无量尊';
  addDailyActivity(state, 15);
  state.cixinBoard = createCixinBoard(cb.meritLevel, cb.boardsCleared);
  const powerAfter = computeSquadPower(state);
  const summary = `🪷 【慈心全盘白莲渡化！】功德莲台升至 ${cb.meritLevel}/12 层！赐 +${(rewardSilver / 10000).toFixed(1)}万银 + 五宝×2 + 🐉神兜兜×4！永久全队血防+${(cb.meritLevel * 0.4).toFixed(1)}% · 双暴+${(cb.meritLevel * 0.3).toFixed(1)}%（战力 ${powerAfter.toLocaleString()}）！`;
  return { meritLevel: cb.meritLevel, reachedMax12, rewardSilver, powerAfter, summary };
}

export function flipCixinStone(
  state: GameState,
  idx: number
): {
  cleared: boolean;
  whiteCount: number;
  meritLevel: number;
  reachedMax12: boolean;
  summary: string;
} {
  const cb = ensureCixinBoard(state);
  if (idx < 0 || idx >= 16) throw new Error('无效棋位');
  toggleCixinCross(cb.stones, idx);
  cb.moves += 1;
  const qIdx = cb.solutionQueue.indexOf(idx);
  if (qIdx >= 0) cb.solutionQueue.splice(qIdx, 1);
  else cb.solutionQueue.push(idx);

  const whiteCount = cb.stones.filter(Boolean).length;
  if (whiteCount === 16) {
    const fin = finalizeCixinBoardClear(state);
    return { cleared: true, whiteCount: 16, meritLevel: fin.meritLevel, reachedMax12: fin.reachedMax12, summary: fin.summary };
  }
  return {
    cleared: false,
    whiteCount,
    meritLevel: cb.meritLevel,
    reachedMax12: false,
    summary: `🪷 十字渡化落子成功！当前白莲慈心子 ${whiteCount}/16（跟随金环「天眼指路」仅余 ${cb.solutionQueue.length} 步即可全盘渡化！）`,
  };
}

export function autoEnlightenCixinBoard(state: GameState): {
  meritLevel: number;
  reachedMax12: boolean;
  rewardSilver: number;
  powerAfter: number;
  summary: string;
} {
  const cb = ensureCixinBoard(state);
  const cost = 80000;
  if (state.inventory.silver < cost) throw new Error('银两不足（佛光普照一键渡化需 8 万香火银）');
  state.inventory.silver -= cost;
  for (const idx of [...cb.solutionQueue]) {
    toggleCixinCross(cb.stones, idx);
  }
  cb.solutionQueue = [];
  return finalizeCixinBoardClear(state);
}

// ============================================================
// Sprint 76: Tang Tactical Formation Mastery Sandbox (盛唐奇门兵法 · 五大阵法精研殿)
// ============================================================

export function getFormationMasteryTotal(state: GameState): number {
  const fIds = Object.keys(FORMATIONS) as FormationId[];
  return fIds.reduce((s, id) => s + clamp(state.formationLevels?.[id] ?? 1, 1, 5), 0);
}

export function getFormationMasteryCBGValue(state: GameState): number {
  const extra = Math.max(0, getFormationMasteryTotal(state) - 5);
  return extra * 1400; // Full 25/25 (extra=20) = +¥28,000!
}

export function bulkUpgradeAllFormationsOneStep(state: GameState): {
  upgradedCount: number;
  totalLevel: number;
  allMaxed25: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  state.formationLevels = state.formationLevels ?? {};
  const fIds = Object.keys(FORMATIONS) as FormationId[];
  const targets = fIds.filter((id) => clamp(state.formationLevels![id] ?? 1, 1, 5) < 5);
  if (targets.length === 0) {
    return {
      upgradedCount: 0,
      totalLevel: 25,
      allMaxed25: true,
      costSilver: 0,
      powerAfter: computeSquadPower(state),
      summary: '五大奇门阵法已全部研习至满阶 Lv.5（25/25 大圆满）！',
    };
  }
  const costSilver = targets.reduce((s, id) => {
    const lv = clamp(state.formationLevels![id] ?? 1, 1, 5);
    return s + Math.round(lv * 220000 * 0.8); // 8折五阵齐研!
  }, 0);
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（五阵齐研 ${targets.length} 部阵法需 ${(costSilver / 10000).toFixed(1)} 万银两）`);
  }
  state.inventory.silver -= costSilver;
  for (const id of targets) {
    state.formationLevels[id] = clamp((state.formationLevels[id] ?? 1) + 1, 1, 5);
  }
  addDailyActivity(state, 15);
  const totalLevel = getFormationMasteryTotal(state);
  const allMaxed25 = totalLevel >= 25;
  if (allMaxed25) state.equippedTitle = '🧭 奇门遁甲 · 五阵兵法宗师';
  const powerAfter = computeSquadPower(state);
  const summary = `🧭 【五阵奇门齐研！】同步研习 ${targets.length} 部兵法阵图 +1 级（8折耗 ${(costSilver / 10000).toFixed(1)}万银，总重 ${totalLevel}/25）！全队战力飙至 ${powerAfter.toLocaleString()}${allMaxed25 ? ' · 👑 荣膺【奇门遁甲 · 五阵兵法宗师】！' : '！'}`;
  return { upgradedCount: targets.length, totalLevel, allMaxed25, costSilver, powerAfter, summary };
}

// ============================================================
// Sprint 77: Nine Qianyuan Meridian Orbs (奇经九丹 · 盛唐乾元丹脉周天殿)
// ============================================================

export function getQianyuanCBGValue(state: GameState): number {
  return clamp(state.qianyuanOrbs ?? 0, 0, 9) * 3500; // Full 9/9 = +¥31,500!
}

export function condenseNextQianyuanOrb(state: GameState): {
  def: QianyuanOrbDef;
  newCount: number;
  reachedMax9: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  const cur = clamp(state.qianyuanOrbs ?? 0, 0, 9);
  if (cur >= 9) throw new Error('奇经九颗乾元丹已周天圆满！');
  const def = QIANYUAN_ORBS[cur];
  if (state.inventory.silver < def.costSilver) {
    throw new Error(`银两不足（凝炼【${def.name}】需 ${(def.costSilver / 10000).toFixed(0)} 万银两）`);
  }
  state.inventory.silver -= def.costSilver;
  state.qianyuanOrbs = cur + 1;
  addDailyActivity(state, 12);
  const reachedMax9 = state.qianyuanOrbs >= 9;
  if (reachedMax9) state.equippedTitle = '☯️ 九丹归元 · 飞升大天尊';
  const powerAfter = computeSquadPower(state);
  const summary = `☯️ 【乾元凝丹大成！】成功凝炼【${def.name}】(${state.qianyuanOrbs}/9丹)！全队战力飙至 ${powerAfter.toLocaleString()}${reachedMax9 ? ' · 👑 激活【九丹开局满怒 +25 怒气】，荣膺【九丹归元 · 飞升大天尊】！' : '！'}`;
  return { def, newCount: state.qianyuanOrbs, reachedMax9, costSilver: def.costSilver, powerAfter, summary };
}

// ============================================================
// Sprint 78: Tang Noble Clan Ancestral Hall (盛唐名门世家 · 宗族祠堂与六大家风)
// ============================================================

export function ensureNobleClan(state: GameState): NobleClanState {
  if (!state.nobleClan || !state.nobleClan.houseId) {
    state.nobleClan = { houseId: 'changan_jianxia', virtues: {} };
  }
  state.nobleClan.virtues = state.nobleClan.virtues ?? {};
  return state.nobleClan;
}

export function switchNobleClanHouse(state: GameState, houseId: ClanHouseId): string {
  const clan = ensureNobleClan(state);
  const def = CLAN_HOUSES.find((h) => h.id === houseId) ?? CLAN_HOUSES[0];
  clan.houseId = def.id;
  return `🏯 宗族御匾已更易为【${def.name} · ${def.motto}】！`;
}

export function getClanTotalVirtueLevels(state: GameState): number {
  const v = state.nobleClan?.virtues ?? {};
  return CLAN_VIRTUES.reduce((s, d) => s + clamp(v[d.id] ?? 0, 0, 5), 0);
}

export function getClanCBGValue(state: GameState): number {
  return getClanTotalVirtueLevels(state) * 1000; // Full 30/30 = +¥30,000!
}

export function getClanSilverBonusMult(state: GameState): number {
  return 1 + clamp(state.nobleClan?.virtues?.commerce ?? 0, 0, 5) * 0.02; // Lv.5 = 1.10x!
}

export function cultivateClanVirtue(
  state: GameState,
  virtueId: ClanVirtueId
): {
  def: ClanVirtueDef;
  newLevel: number;
  totalLevels: number;
  allMaxed30: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  const clan = ensureNobleClan(state);
  const def = CLAN_VIRTUES.find((v) => v.id === virtueId);
  if (!def) throw new Error('未知世家家风');
  const cur = clamp(clan.virtues[virtueId] ?? 0, 0, 5);
  if (cur >= 5) throw new Error(`【${def.name}】已修至满阶 5 重！`);
  const costSilver = 150000;
  if (state.inventory.silver < costSilver) throw new Error('银两不足（修习世家家风需 15 万银两）');
  state.inventory.silver -= costSilver;
  clan.virtues[virtueId] = cur + 1;
  addDailyActivity(state, 8);
  const totalLevels = getClanTotalVirtueLevels(state);
  const allMaxed30 = totalLevels >= 30;
  if (allMaxed30) state.equippedTitle = '🏯 盛唐第一名门世家';
  const powerAfter = computeSquadPower(state);
  const summary = `🏯 宗族修习【${def.name}】升至 ${cur + 1}/5 重（总家风 ${totalLevels}/30）！${allMaxed30 ? '👑 荣膺【盛唐第一名门世家】，全队额外血攻 +3.0%！' : `全队战力跃升至 ${powerAfter.toLocaleString()}！`}`;
  return { def, newLevel: cur + 1, totalLevels, allMaxed30, costSilver, powerAfter, summary };
}

export function bulkCultivateAllClanVirtues(state: GameState): {
  upgradedCount: number;
  totalLevels: number;
  allMaxed30: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  const clan = ensureNobleClan(state);
  const targets = CLAN_VIRTUES.filter((v) => clamp(clan.virtues[v.id] ?? 0, 0, 5) < 5);
  if (targets.length === 0) {
    return {
      upgradedCount: 0,
      totalLevels: 30,
      allMaxed30: true,
      costSilver: 0,
      powerAfter: computeSquadPower(state),
      summary: '六大名门家风已全部修至满阶 30/30 重！',
    };
  }
  const costSilver = targets.length * 120000; // 8折六风齐修!
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（六风齐修 ${targets.length} 项家风需 ${(costSilver / 10000).toFixed(1)} 万银两）`);
  }
  state.inventory.silver -= costSilver;
  for (const t of targets) {
    clan.virtues[t.id] = clamp((clan.virtues[t.id] ?? 0) + 1, 1, 5);
  }
  addDailyActivity(state, 15);
  const totalLevels = getClanTotalVirtueLevels(state);
  const allMaxed30 = totalLevels >= 30;
  if (allMaxed30) state.equippedTitle = '🏯 盛唐第一名门世家';
  const powerAfter = computeSquadPower(state);
  const summary = `🏯 【名门六风齐修！】一键修习 ${targets.length} 项传世家风 +1 重（8折耗 ${(costSilver / 10000).toFixed(1)}万银，总重 ${totalLevels}/30）！全队战力飙至 ${powerAfter.toLocaleString()}${allMaxed30 ? ' · 👑 荣膺【盛唐第一名门世家】！' : '！'}`;
  return { upgradedCount: targets.length, totalLevels, allMaxed30, costSilver, powerAfter, summary };
}

// ============================================================
// Sprint 79: Penglai Spirit-Vein Mining Board (盛唐蓬莱灵脉 · 玄矿寻灵殿)
// ============================================================

export function createPenglaiMiningBoard(miningLevel = 0, veinsCleared = 0, panguFound = 0): PenglaiMiningState {
  const pool: OreVeinTier[] = [
    'pangu',
    'jade_core', 'jade_core',
    'stardust', 'stardust', 'stardust',
    'mithril', 'mithril', 'mithril',
    'iron', 'iron', 'iron',
  ];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const veins: OreVeinNode[] = pool.map((tier, index) => ({ index, tier, mined: false }));
  return { veins, miningLevel, veinsCleared, panguFound };
}

export function ensurePenglaiMining(state: GameState): PenglaiMiningState {
  if (!state.penglaiMining || state.penglaiMining.veins.length !== 12) {
    state.penglaiMining = createPenglaiMiningBoard(0, 0, 0);
  }
  return state.penglaiMining;
}

export function getPenglaiMiningCBGValue(state: GameState): number {
  return clamp(state.penglaiMining?.miningLevel ?? 0, 0, 10) * 2400; // Full Lv.10 = +¥24,000!
}

export function minePenglaiVein(
  state: GameState,
  index: number,
  freeCost = false
): {
  tier: OreVeinTier;
  silverGain: number;
  stonesGain: number;
  boardCleared: boolean;
  newLevel: number;
  reachedMax10: boolean;
  summary: string;
} {
  const pm = ensurePenglaiMining(state);
  const node = pm.veins[index];
  if (!node || node.mined) throw new Error('该处仙矿已开采完毕');
  if (!freeCost) {
    if (state.inventory.silver < 60000) throw new Error('银两不足（开采单处仙矿需 6 万银两）');
    state.inventory.silver -= 60000;
  }

  node.mined = true;
  let silverGain = 0;
  let stonesGain = 0;
  let note = '';
  if (node.tier === 'pangu') {
    pm.panguFound += 1;
    silverGain = 950000;
    stonesGain = 25;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 6;
    note = '盘古神矿 +95万 · 25石 · 6兜';
  } else if (node.tier === 'jade_core') {
    silverGain = 320000;
    stonesGain = 12;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
    note = '五彩补天玉 +32万 · 12石 · 五宝';
  } else if (node.tier === 'stardust') {
    silverGain = 180000;
    stonesGain = 8;
    state.inventory.c66 += 2;
    note = '紫金星砂 +18万 · 8石 · 2露';
  } else if (node.tier === 'mithril') {
    silverGain = 120000;
    stonesGain = 6;
    note = '寒渊秘银 +12万 · 6石';
  } else {
    silverGain = 90000;
    stonesGain = 4;
    note = '昆仑玄铁 +9万 · 4石';
  }
  state.inventory.silver += silverGain;
  state.inventory.enhanceStones += stonesGain;
  node.note = note;

  const boardCleared = pm.veins.every((v) => v.mined);
  let reachedMax10 = false;
  if (boardCleared) {
    pm.veinsCleared += 1;
    pm.miningLevel = clamp(pm.miningLevel + 1, 1, 10);
    reachedMax10 = pm.miningLevel >= 10;
    state.inventory.silver += 450000;
    state.inventory.enhanceStones += 15;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 3;
    if (reachedMax10) state.equippedTitle = '⛏️ 蓬莱神矿 · 天工寻脉宗师';
    addDailyActivity(state, 15);
  }
  const summary = boardCleared
    ? `⛏️ 【蓬莱整脉采尽！】掘出【${note}】并完成整脉清矿！额外赏 +45万银 + 15石 + 3兜兜，寻脉升至 Lv.${pm.miningLevel}/10（全队血防+${(pm.miningLevel * 0.4).toFixed(1)}% · 速+${pm.miningLevel * 4}）！`
    : `⛏️ 开采仙矿喜获【${note}】！`;
  return { tier: node.tier, silverGain, stonesGain, boardCleared, newLevel: pm.miningLevel, reachedMax10, summary };
}

export function mineAllRemainingPenglaiVeins(state: GameState): {
  minedCount: number;
  totalSilverGain: number;
  totalStonesGain: number;
  newLevel: number;
  reachedMax10: boolean;
  powerAfter: number;
  summary: string;
} {
  let pm = ensurePenglaiMining(state);
  let remaining = pm.veins.filter((v) => !v.mined);
  if (remaining.length === 0) {
    state.penglaiMining = createPenglaiMiningBoard(pm.miningLevel, pm.veinsCleared, pm.panguFound);
    pm = state.penglaiMining;
    remaining = pm.veins;
  }
  const cost = remaining.length * 48000; // 8折齐采!
  if (state.inventory.silver < cost) {
    throw new Error(`银两不足（五开齐采 ${remaining.length} 处灵矿需 ${(cost / 10000).toFixed(1)} 万银两）`);
  }
  state.inventory.silver -= cost;
  let totalSilverGain = 0;
  let totalStonesGain = 0;
  let reachedMax10 = false;
  for (const v of remaining) {
    const r = minePenglaiVein(state, v.index, true);
    totalSilverGain += r.silverGain;
    totalStonesGain += r.stonesGain;
    if (r.boardCleared) {
      totalSilverGain += 450000;
      totalStonesGain += 15;
    }
    if (r.reachedMax10) reachedMax10 = true;
  }
  const powerAfter = computeSquadPower(state);
  const netSilver = totalSilverGain - cost;
  const summary = `⛏️ 【五开蓬莱齐采大丰收！】连采 ${remaining.length} 处玄矿（含盘古神矿！）净赚 +${(netSilver / 10000).toFixed(1)}万银 + 强化石×${totalStonesGain} + 🐉神兜兜×9！寻脉升至 Lv.${pm.miningLevel}/10（战力 ${powerAfter.toLocaleString()}）！`;
  return { minedCount: remaining.length, totalSilverGain, totalStonesGain, newLevel: pm.miningLevel, reachedMax10, powerAfter, summary };
}

// ============================================================
// IMPERIAL MILESTONE Sprint 80: Nine Sacred Tang Tomes (盛唐天书九卷藏经阁)
// ============================================================

export function getSacredTomesTotalChapters(state: GameState): number {
  const m = state.sacredTomes ?? {};
  return SACRED_TOME_DEFS.reduce((s, d) => s + clamp(m[d.id] ?? 0, 0, 5), 0);
}

export function getSacredTomesCBGValue(state: GameState): number {
  return getSacredTomesTotalChapters(state) * 800; // Full 45/45 = +¥36,000!
}

export function getSacredTomesSilverMult(state: GameState): number {
  return 1 + clamp(state.sacredTomes?.zhenguan ?? 0, 0, 5) * 0.02; // Lv.5 = 1.10x!
}

export function studySacredTome(
  state: GameState,
  tomeId: SacredTomeId
): {
  def: SacredTomeDef;
  newChapters: number;
  totalChapters: number;
  allMaxed45: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  const def = SACRED_TOME_DEFS.find((t) => t.id === tomeId);
  if (!def) throw new Error('未知盛唐天书');
  state.sacredTomes = state.sacredTomes ?? {};
  const cur = clamp(state.sacredTomes[tomeId] ?? 0, 0, 5);
  if (cur >= 5) throw new Error(`${def.name} 已研读至满 5 章！`);
  const costSilver = 160000;
  if (state.inventory.silver < costSilver) throw new Error('银两不足（研读盛唐天书需 16 万银两）');
  state.inventory.silver -= costSilver;
  state.sacredTomes[tomeId] = cur + 1;
  addDailyActivity(state, 8);
  const totalChapters = getSacredTomesTotalChapters(state);
  const allMaxed45 = totalChapters >= 45;
  if (allMaxed45) state.equippedTitle = '📜 天书九卷 · 盛唐文武大圣';
  const powerAfter = computeSquadPower(state);
  const summary = `📜 研读${def.name}至第 ${cur + 1}/5 章（藏经阁 ${totalChapters}/45章）！${allMaxed45 ? '👑 九卷大圆满唤醒【盛唐文武大圣】全队血攻+3.5%·双暴+1.5%！' : `全队战力飙至 ${powerAfter.toLocaleString()}！`}`;
  return { def, newChapters: cur + 1, totalChapters, allMaxed45, costSilver, powerAfter, summary };
}

export function bulkStudyAllSacredTomes(state: GameState): {
  studiedCount: number;
  totalChapters: number;
  allMaxed45: boolean;
  costSilver: number;
  powerAfter: number;
  summary: string;
} {
  state.sacredTomes = state.sacredTomes ?? {};
  const targets = SACRED_TOME_DEFS.filter((t) => clamp(state.sacredTomes![t.id] ?? 0, 0, 5) < 5);
  if (targets.length === 0) {
    return {
      studiedCount: 0,
      totalChapters: 45,
      allMaxed45: true,
      costSilver: 0,
      powerAfter: computeSquadPower(state),
      summary: '盛唐天书九卷 45/45 章已全部通读大圆满！',
    };
  }
  const costSilver = targets.length * 128000; // 8折九卷齐读!
  if (state.inventory.silver < costSilver) {
    throw new Error(`银两不足（九卷齐读 ${targets.length} 卷需 ${(costSilver / 10000).toFixed(1)} 万银两）`);
  }
  state.inventory.silver -= costSilver;
  for (const t of targets) {
    state.sacredTomes[t.id] = clamp((state.sacredTomes[t.id] ?? 0) + 1, 1, 5);
  }
  addDailyActivity(state, 15);
  const totalChapters = getSacredTomesTotalChapters(state);
  const allMaxed45 = totalChapters >= 45;
  if (allMaxed45) state.equippedTitle = '📜 天书九卷 · 盛唐文武大圣';
  const powerAfter = computeSquadPower(state);
  const summary = `📜 【天书九卷齐读！】一键精研 ${targets.length} 卷盛唐典籍 +1 章（8折耗 ${(costSilver / 10000).toFixed(1)}万银，总章 ${totalChapters}/45）！全队战力飙至 ${powerAfter.toLocaleString()}${allMaxed45 ? ' · 👑 荣膺【天书九卷 · 盛唐文武大圣】！' : '！'}`;
  return { studiedCount: targets.length, totalChapters, allMaxed45, costSilver, powerAfter, summary };
}
