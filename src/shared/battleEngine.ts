import {
  BattleEncounterDef,
  BattleUnit,
  BattleVfxEvent,
  FormationId,
  GameState,
  GuildWarNodeId,
  PetInstance,
  SchoolId,
  UnitOrder,
  ZhuaguiTask,
} from './types.js';
import {
  ARENA_TIERS,
  BIWU_ROUNDS,
  CELESTIAL_STARS,
  CHILD_PATHS,
  CHUANGGUAN_WAVES,
  CLASSIC_DUNGEONS,
  ClassicDungeonId,
  DAMING_PALACE_FLOORS,
  DISHA_STAR_TIERS,
  ENCOUNTERS,
  FORMATIONS,
  GUILD_WAR_NODES,
  getFormationCounter,
  HERO_SKILLS,
  JIANHUI_RIVAL_SERVERS,
  LIMITED_COSTUMES,
  PET_ARENA_TIERS,
  PET_SKILLS,
  PET_SPECIES,
  SCHOOLS,
  SCHOOL_CHIEF_DEFS,
  SCHOOL_SKILL_IDS,
  SHENGSIJIE_FLOORS,
  SPIRIT_RING_SETS,
  STUNTS,
  ZODIAC_SPIRITS,
} from './gameData.js';
import {
  clamp,
  computeHeroStats,
  computePetStats,
  getCardCodexTotalStars,
  getFormationMasteryTotal,
  createPet,
  getBiwuRivalNameForRound,
  getEffectivePetSkills,
  getHeroWeaponGlow,
  getPetArenaLineupPets,
  pick,
  randFloat,
  randInt,
} from './engine.js';

export interface BattleUnitMetric {
  battleId: string;
  name: string;
  spriteKey: string;
  side: 'ally' | 'enemy';
  kind: 'hero' | 'pet' | 'monster';
  dmg: number;
  heal: number;
  seals: number;
}

export interface BattleSession {
  encounterId: BattleEncounterDef['id'];
  encounterName: string;
  arenaTier?: number;
  chuangguanWave?: number;
  celestialStarIndex?: number;
  dungeonId?: ClassicDungeonId;
  dungeonStage?: 1 | 2 | 3;
  isMazeGuardian?: boolean;
  mazeFloor?: number;
  isJianhuiRanked?: boolean;
  jianhuiRivalName?: string;
  isEscortBandits?: boolean;
  isBanditRaider?: boolean;
  guildWarNodeId?: GuildWarNodeId;
  shengsijieFloor?: number;
  zodiacIndex?: number;
  biwuRound?: 1 | 2 | 3;
  biwuRivalName?: string;
  dishaStar?: number;
  chiefSchool?: SchoolId;
  damingFloor?: number;
  petArenaTier?: number;
  isWorldBoss?: boolean;
  worldBossMaxTurns?: number;
  worldBossTotalDmg?: number;
  formation: FormationId;
  enemyFormation: FormationId;
  formationCounterMod: number;
  formationCounterText: string;
  zhuaguiRing?: number;
  turn: number;
  units: BattleUnit[];
  combatMetrics: Record<string, BattleUnitMetric>;
  finished: boolean;
  victory: boolean;
  capturedPets: PetInstance[];
  log: string[];
}

export function createBattleSession(
  state: GameState,
  encounterId: BattleEncounterDef['id'],
  zhuaguiTask?: ZhuaguiTask | null
): BattleSession {
  const arenaTierDef = ARENA_TIERS.find((a) => a.id === encounterId);
  const cgWaveDef = CHUANGGUAN_WAVES.find((c) => c.id === encounterId);
  const starDef = CELESTIAL_STARS.find((s) => s.id === encounterId);
  const isWorldBoss = encounterId === 'world_boss_chiyou';
  const isMazeGuardian = encounterId === 'maze_guardian';
  const isJianhuiRanked = encounterId === 'jianhui_ranked';
  const isEscortBandits = encounterId === 'escort_bandits';
  const isBanditRaider = encounterId === 'bandit_raider';
  const gwNodeDef = GUILD_WAR_NODES.find((g) => g.id === encounterId);
  const ssjFloorDef = SHENGSIJIE_FLOORS.find((f) => f.id === encounterId);
  const isZodiacSpirit = encounterId === 'zodiac_spirit';
  const zodiacDef = isZodiacSpirit
    ? ZODIAC_SPIRITS.find((z) => z.index === (state.activeZodiacIndex ?? 1)) ?? ZODIAC_SPIRITS[0]
    : undefined;
  const biwuRoundDef = BIWU_ROUNDS.find((b) => b.id === encounterId);
  const biwuRivalName = biwuRoundDef ? getBiwuRivalNameForRound(state, biwuRoundDef.round) : undefined;
  const dishaStarDef = DISHA_STAR_TIERS.find((d) => d.id === encounterId);
  const chiefDef = SCHOOL_CHIEF_DEFS.find((c) => c.id === encounterId);
  const damingDef = DAMING_PALACE_FLOORS.find((d) => d.id === encounterId);
  const petArenaDef = PET_ARENA_TIERS.find((p) => p.id === encounterId);
  const jianhuiRivalName = isJianhuiRanked ? pick(JIANHUI_RIVAL_SERVERS) : undefined;
  let dungeonMatch: { dungeon: (typeof CLASSIC_DUNGEONS)[number]; stageDef: (typeof CLASSIC_DUNGEONS)[number]['stages'][number] } | null = null;
  for (const d of CLASSIC_DUNGEONS) {
    const st = d.stages.find((x) => x.encounterId === encounterId);
    if (st) {
      dungeonMatch = { dungeon: d, stageDef: st };
      break;
    }
  }
  const enc = ENCOUNTERS.find((e) => e.id === encounterId) ?? ENCOUNTERS[0];
  const form = FORMATIONS[state.formation] ?? FORMATIONS.tianfu;
  const formLv = clamp(state.formationLevels?.[state.formation] ?? 1, 1, 5);
  const formLvBonus = (formLv - 1) * 0.025; // 每升级1级阵法额外 +2.5% 核心阵法加成！
  const enemyFormId = pick<FormationId>(['tianfu', 'fengyang', 'niaoxiang', 'huyi', 'leijue']);
  const enemyForm = FORMATIONS[enemyFormId];
  const counter = getFormationCounter(state.formation, enemyFormId);
  const units: BattleUnit[] = [];

  const hasFofaMeridian = state.heroes.some((h) => (h.meridians ?? []).includes('hs_fofa'));

  // 1) Ally Units — Either 3v3 Pet Beast Arena Lineup OR Full 5 Heroes + 5 Active Pets!
  const fbLevels = state.fabaoLevels ?? {};
  const gSkills = state.guildSkills ?? {};
  const activeCostume = state.activeCostume ?? 'none';
  const swornLevel = state.sworn?.formed ? state.sworn.level : 0;
  const tbTier: 0 | 150 | 186 = state.tempBuffs && state.tempBuffs.battlesLeft > 0 ? state.tempBuffs.tier : 0;
  const costumeAuraHex = activeCostume !== 'none' ? LIMITED_COSTUMES[activeCostume]?.auraHex : undefined;

  if (petArenaDef) {
    const lineup = getPetArenaLineupPets(state);
    const activeMount = state.activeMount ?? 'xiangyun';
    const mountLv = state.mountLevels?.[activeMount] ?? 1;
    lineup.forEach((pet, idx) => {
      const slot = idx + 1; // Center 3 slots: 1, 2, 3
      const sp = PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai;
      const pStatsRaw = computePetStats(pet, { id: activeMount, level: mountLv }, state.petBloodlines);
      const pStats = {
        ...pStatsRaw,
        atk: Math.round(pStatsRaw.atk * (1 + form.dmgBonus * 0.8 + formLvBonus)),
        matk: Math.round(pStatsRaw.matk * (1 + form.dmgBonus * 0.8 + formLvBonus)),
        spd: Math.round(pStatsRaw.spd * (1 + form.spdBonus * 0.7)),
      };
      const effPetSkills = getEffectivePetSkills(pet);
      units.push({
        battleId: `ally_pet_${slot}`,
        side: 'ally',
        kind: 'pet',
        row: 'front',
        slotIndex: slot,
        sourceId: pet.uid,
        name: pet.name,
        subtitle: `🐾斗兽首发 · ${pet.advanced ? '✨进阶 ' : ''}${effPetSkills.length}技`,
        spriteKey: pet.speciesId === 'diting' && pet.name.includes('超级') ? 'pet_super_diting' : sp.spriteKey,
        dye: pet.dye,
        level: pet.level,
        speciesId: pet.speciesId,
        stats: pStats,
        hp: pStats.maxHp,
        mp: pStats.maxMp,
        rage: 0,
        alive: true,
        skills: effPetSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: effPetSkills,
        innerCore: pet.innerCore ? { ...pet.innerCore } : undefined,
        trait: pet.advanced ? pet.trait : undefined,
        superBlessings: pet.superBlessings ? [...pet.superBlessings] : undefined,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else {
  for (const hero of state.heroes) {
    const computed = computeHeroStats(hero, state.equipments, state.lingshis ?? [], fbLevels, gSkills, activeCostume, swornLevel, tbTier, state.huashengLevel ?? 0, Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0), state.unlockedDyeThemes?.length ?? 0, state.child?.adopted ? state.child.arts : undefined, state.tier4Fabaos, state.cooking?.unlockedDishes, state.stats.zodiacCleared?.length ?? 0, state.antiques?.ownedIds, state.biwu?.championships ?? 0, state.pillAlchemy?.unlockedElixirs, state.honorHall?.claimedRank ?? 0, state.stats.dishaStarsCleared?.length ?? 0, getCardCodexTotalStars(state), state.stats.schoolChiefsClaimed, state.caravan?.guildLevel ?? 0, state.stats.damingCleared ?? 0, state.cixinBoard?.meritLevel ?? 0, getFormationMasteryTotal(state) - 5, state.qianyuanOrbs ?? 0, state.nobleClan?.virtues, state.penglaiMining?.miningLevel ?? 0, state.sacredTomes);
    const stats = {
      ...computed.combat,
      atk: Math.round(computed.combat.atk * (1 + form.dmgBonus + formLvBonus)),
      matk: Math.round(computed.combat.matk * (1 + form.dmgBonus + formLvBonus)),
      def: Math.round(computed.combat.def * (1 + form.defBonus + formLvBonus * 0.8)),
      mdef: Math.round(computed.combat.mdef * (1 + form.defBonus + formLvBonus * 0.8)),
      spd: Math.round(computed.combat.spd * (1 + form.spdBonus + (state.formation === 'niaoxiang' ? formLvBonus : formLvBonus * 0.3))),
      sealRes: computed.combat.sealRes + (state.formation === 'leijue' ? 0.12 + formLvBonus : 0),
    };

    const heroBattleId = `ally_hero_${hero.slotIndex}`;
    const spiritRingAuraHex =
      hero.spiritRing && hero.spiritRing.setId !== 'none' && hero.spiritRing.pieces >= 4
        ? SPIRIT_RING_SETS[hero.spiritRing.setId]?.auraHex
        : undefined;
    units.push({
      battleId: heroBattleId,
      side: 'ally',
      kind: 'hero',
      row: 'back',
      slotIndex: hero.slotIndex,
      sourceId: hero.id,
      name: hero.name,
      subtitle: `${hero.schoolName} Lv.${hero.level}`,
      spriteKey: hero.spriteKey,
      dye: hero.dye,
      weaponGlow: getHeroWeaponGlow(hero, state.equipments),
      costumeAuraHex,
      spiritRingAuraHex,
      level: hero.level,
      school: hero.school,
      stats,
      hp: stats.maxHp,
      mp: stats.maxMp,
      rage: clamp(65 + (hasFofaMeridian ? 35 : 0) + (state.cooking?.unlockedDishes?.includes('shedanjiu') ? 10 : 0) + ((state.qianyuanOrbs ?? 0) >= 9 ? 25 : 0), 0, 150),
      alive: true,
      skills: Object.values(HERO_SKILLS)
        .filter((s) => s.school === hero.school)
        .map((s) => s.id),
      petSkills: [],
      meridians: [...(hero.meridians ?? [])],
      fabao: [...(hero.fabao ?? [])],
      hasPanlongYubi: (state.tier4Fabaos?.panlongyubi ?? 0) > 0,
      runestoneCombo: hero.runestones ? { ...hero.runestones } : undefined,
      zhongling: hero.zhongling ? { ...hero.zhongling } : undefined,
      stunts: computed.stunts,
      hasFennu: computed.hasFennu,
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });

    if (hero.activePetUid) {
      const pet = state.pets.find((p) => p.uid === hero.activePetUid);
      if (pet) {
        const sp = PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai;
        const activeMount = state.activeMount ?? 'xiangyun';
        const mountLv = state.mountLevels?.[activeMount] ?? 1;
        const pStatsRaw = computePetStats(pet, { id: activeMount, level: mountLv }, state.petBloodlines);
        const heroFabaos = hero.fabao ?? [];
        const drumBonus = heroFabaos.includes('jiulizhangu') ? 0.12 + ((fbLevels.jiulizhangu ?? 1) - 1) * 0.0075 : 0;
        const lampBonus = heroFabaos.includes('huilingzhan') ? 0.12 + ((fbLevels.huilingzhan ?? 1) - 1) * 0.0075 : 0;
        const pStats = {
          ...pStatsRaw,
          atk: Math.round(pStatsRaw.atk * (1 + form.dmgBonus * 0.7 + drumBonus)),
          matk: Math.round(pStatsRaw.matk * (1 + form.dmgBonus * 0.7 + lampBonus)),
          spd: Math.round(pStatsRaw.spd * (1 + form.spdBonus * 0.6)),
        };
        const effPetSkills = getEffectivePetSkills(pet);
        units.push({
          battleId: `ally_pet_${hero.slotIndex}`,
          side: 'ally',
          kind: 'pet',
          row: 'front',
          slotIndex: hero.slotIndex,
          sourceId: pet.uid,
          name: pet.name,
          subtitle: `${pet.advanced ? '✨进阶 ' : ''}${effPetSkills.length}技 ${sp.name}`,
          spriteKey: pet.speciesId === 'diting' && pet.name.includes('超级') ? 'pet_super_diting' : sp.spriteKey,
          dye: pet.dye,
          level: pet.level,
          speciesId: pet.speciesId,
          stats: pStats,
          hp: pStats.maxHp,
          mp: pStats.maxMp,
          rage: 0,
          alive: true,
          skills: effPetSkills.filter((id) => PET_SKILLS[id]?.active),
          petSkills: effPetSkills,
          innerCore: pet.innerCore ? { ...pet.innerCore } : undefined,
          trait: pet.advanced ? pet.trait : undefined,
          superBlessings: pet.superBlessings ? [...pet.superBlessings] : undefined,
          stunts: [],
          sealedTurns: 0,
          restingTurns: 0,
          defending: false,
          luohanTurns: 0,
          atkBuffTurns: 0,
          matkBuffTurns: 0,
          ownerBattleId: heroBattleId,
        });
      }
    }
  }
  }

  // 2) Enemy Units — 3v3 Pet Arena, World Boss Chiyou, Celestial Star Boss, Martial God 5v5, Chuangguan Wave, OR PvE Encounter!
  if (petArenaDef) {
    petArenaDef.rivals.forEach((rv, idx) => {
      const slot = idx + 1;
      const sp = PET_SPECIES[rv.speciesId] ?? PET_SPECIES.paopao;
      const baseHp = Math.round((1500 + petArenaDef.level * 56) * petArenaDef.hpMult * (rv.isBoss ? 1.28 : 1.0));
      const baseAtk = Math.round((220 + petArenaDef.level * 9.5) * petArenaDef.atkMult * (rv.isBoss ? 1.12 : 1.0));
      const baseMatk = Math.round((215 + petArenaDef.level * 9.8) * petArenaDef.atkMult * (rv.isBoss ? 1.12 : 1.0));
      units.push({
        battleId: `enemy_pet_${slot}`,
        side: 'enemy',
        kind: 'pet',
        row: 'front',
        slotIndex: slot,
        sourceId: rv.speciesId,
        name: rv.name,
        subtitle: `第${petArenaDef.tier}阶斗兽 · Lv.${petArenaDef.level}`,
        spriteKey: sp.spriteKey,
        level: petArenaDef.level,
        speciesId: rv.speciesId,
        isBoss: Boolean(rv.isBoss),
        stats: {
          maxHp: baseHp,
          maxMp: 2400,
          atk: baseAtk,
          matk: baseMatk,
          def: Math.round((125 + petArenaDef.level * 4.5) * petArenaDef.hpMult),
          mdef: Math.round((120 + petArenaDef.level * 4.3) * petArenaDef.hpMult),
          spd: Math.round(135 + petArenaDef.level * 2.4 + (rv.isBoss ? 22 : 0)),
          critRate: rv.skills.includes('h_bisha') ? 0.24 : 0.12,
          mcritRate: rv.skills.includes('h_fabao') ? 0.24 : 0.12,
          sealHit: 0.05,
          sealRes: 0.14,
        },
        hp: baseHp,
        mp: 2400,
        rage: 0,
        alive: true,
        skills: rv.skills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: rv.skills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (isWorldBoss) {
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: 'guiwang',
      name: '蚩尤魔尊 · 上古战神',
      subtitle: '世界首领 · 5回合极限轰伤试炼',
      spriteKey: 'pet_boss_guiwang',
      traitHint: '999,999 血量无限试炼木桩魔尊！全力爆发冲 18 万伤 SSS 绝世武神！',
      level: 150,
      speciesId: 'guiwang',
      isBoss: true,
      stats: {
        maxHp: 999999,
        maxMp: 9999,
        atk: 1050,
        matk: 1020,
        def: 680,
        mdef: 640,
        spd: 380,
        critRate: 0.12,
        mcritRate: 0.12,
        sealHit: 0.05,
        sealRes: 0.65,
      },
      hp: 999999,
      mp: 9999,
      rage: 0,
      alive: true,
      skills: ['taishan', 'lipi'],
      petSkills: ['taishan', 'lipi', 'h_bisha'],
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    const guardSpecies = ['sunwukong', 'jiuweihu', 'qilin', 'diting'];
    guardSpecies.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.vampy;
      units.push({
        battleId: `enemy_${idx + 1}`,
        side: 'enemy',
        kind: 'monster',
        row: idx < 2 ? 'back' : 'front',
        slotIndex: idx < 2 ? idx + 1 : idx - 2,
        sourceId: sp.id,
        name: `蚩尤魔将 · ${sp.name}`,
        subtitle: '魔尊护法 (AOE蹭伤飙总伤!)',
        spriteKey: sp.spriteKey,
        level: 130,
        speciesId: sp.id,
        stats: {
          maxHp: 220000,
          maxMp: 5000,
          atk: 780,
          matk: 780,
          def: 520,
          mdef: 500,
          spd: 320,
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.25,
        },
        hp: 220000,
        mp: 5000,
        rage: 0,
        alive: true,
        skills: ['liehuo', 'shuiman'],
        petSkills: ['liehuo', 'shuiman'],
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (isMazeGuardian) {
    const floor = state.guildMaze?.floor ?? 1;
    const bossPool = ['chiguo', 'diting', 'baize', 'sunwukong', 'qilin'];
    const bossSp = PET_SPECIES[bossPool[(floor - 1) % bossPool.length]] ?? PET_SPECIES.chiguo;
    const lv = Math.min(155, 96 + (floor - 1) * 8);
    const mult = 1 + (floor - 1) * 0.22;
    const bossHp = Math.round((3600 + lv * 105) * mult);
    const bossSkills = Array.from(new Set([...bossSp.innateSkills, ...bossSp.poolSkills.slice(0, 3)]));
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: bossSp.id,
      name: `第${floor}层迷宫尊 · ${bossSp.name}`,
      subtitle: `帮派秘境守护首领 Lv.${lv}`,
      spriteKey: bossSp.spriteKey,
      traitHint: `击败斩获第 ${floor} 层帮派秘境通关终极大宝箱！`,
      level: lv,
      speciesId: bossSp.id,
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 2600,
        atk: Math.round((220 + lv * 9.5) * mult),
        matk: Math.round((220 + lv * 9.5) * mult),
        def: Math.round(145 + lv * 5.2),
        mdef: Math.round(140 + lv * 4.8),
        spd: Math.round(115 + lv * 3.1),
        critRate: 0.15,
        mcritRate: 0.15,
        sealHit: 0.08,
        sealRes: 0.2,
      },
      hp: bossHp,
      mp: 2600,
      rage: 0,
      alive: true,
      skills: bossSkills.filter((id) => PET_SKILLS[id]?.active),
      petSkills: bossSkills,
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    const guardSpIds = ['longgui', 'fenghuang', 'jiuweihu', 'jiguanniao'];
    guardSpIds.forEach((spId, idx) => {
      const gsp = PET_SPECIES[spId] ?? PET_SPECIES.huayao;
      const gHp = Math.round((1300 + lv * 48) * mult * 0.72);
      const gSkills = [...gsp.innateSkills, ...gsp.poolSkills.slice(0, 2)];
      units.push({
        battleId: `enemy_${idx + 1}`,
        side: 'enemy',
        kind: 'monster',
        row: idx < 2 ? 'back' : 'front',
        slotIndex: idx < 2 ? idx + 1 : idx - 2,
        sourceId: gsp.id,
        name: `迷宫殿卫 · ${gsp.name}`,
        subtitle: `Lv.${lv - 4}`,
        spriteKey: gsp.spriteKey,
        level: lv - 4,
        speciesId: gsp.id,
        stats: {
          maxHp: gHp,
          maxMp: 1200,
          atk: Math.round((145 + lv * 6.8) * mult),
          matk: Math.round((145 + lv * 6.8) * mult),
          def: Math.round(108 + lv * 4.0),
          mdef: Math.round(102 + lv * 3.8),
          spd: Math.round(92 + lv * 2.4),
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.08,
        },
        hp: gHp,
        mp: 1200,
        rage: 0,
        alive: true,
        skills: gSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: gSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (dungeonMatch) {
    const { dungeon, stageDef } = dungeonMatch;
    const bossSp = PET_SPECIES[stageDef.speciesId] ?? PET_SPECIES.guiwang;
    const minSp = PET_SPECIES[stageDef.minionSpecies] ?? PET_SPECIES.huayao;
    const lv = stageDef.level;
    const bossHp = Math.round((2700 + lv * 95) * stageDef.hpMult);
    const bossSkills = Array.from(new Set([...bossSp.innateSkills, ...bossSp.poolSkills.slice(0, 3)]));
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: bossSp.id,
      name: stageDef.bossName,
      subtitle: `${dungeon.name} 第${stageDef.stage}/3关 Lv.${lv}`,
      spriteKey: bossSp.spriteKey,
      traitHint: `${dungeon.name}第${stageDef.stage}关首领 · 击败直通下一关！`,
      level: lv,
      speciesId: bossSp.id,
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 2200,
        atk: Math.round((205 + lv * 9.5) * stageDef.atkMult),
        matk: Math.round((205 + lv * 9.5) * stageDef.atkMult),
        def: Math.round(135 + lv * 5.2),
        mdef: Math.round(130 + lv * 4.8),
        spd: Math.round(110 + lv * 3.1),
        critRate: 0.14,
        mcritRate: 0.14,
        sealHit: 0.08,
        sealRes: stageDef.stage === 3 ? 0.25 : 0.1,
      },
      hp: bossHp,
      mp: 2200,
      rage: 0,
      alive: true,
      skills: bossSkills.filter((id) => PET_SKILLS[id]?.active),
      petSkills: bossSkills,
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    for (let i = 1; i <= 4; i++) {
      const mHp = Math.round((1150 + lv * 48) * (stageDef.hpMult * 0.62));
      const mSkills = [...minSp.innateSkills, ...minSp.poolSkills.slice(0, 2)];
      units.push({
        battleId: `enemy_${i}`,
        side: 'enemy',
        kind: 'monster',
        row: i <= 2 ? 'back' : 'front',
        slotIndex: i <= 2 ? i : i - 3,
        sourceId: minSp.id,
        name: `副本妖卫 · ${minSp.name}`,
        subtitle: `Lv.${lv - 4}`,
        spriteKey: minSp.spriteKey,
        level: lv - 4,
        speciesId: minSp.id,
        stats: {
          maxHp: mHp,
          maxMp: 1100,
          atk: Math.round((140 + lv * 6.8) * stageDef.atkMult),
          matk: Math.round((140 + lv * 6.8) * stageDef.atkMult),
          def: Math.round(105 + lv * 4.0),
          mdef: Math.round(100 + lv * 3.8),
          spd: Math.round(90 + lv * 2.4),
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.05,
        },
        hp: mHp,
        mp: 1100,
        rage: 0,
        alive: true,
        skills: mSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: mSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    }
  } else if (ssjFloorDef) {
    const bossSp = PET_SPECIES[ssjFloorDef.speciesId] ?? PET_SPECIES.baize;
    const minSp = PET_SPECIES[ssjFloorDef.minionSpecies] ?? PET_SPECIES.diting;
    const lv = ssjFloorDef.level;
    const bossHp = Math.round((3100 + lv * 110) * ssjFloorDef.hpMult);
    const bossSkills = Array.from(new Set([...bossSp.innateSkills, ...bossSp.poolSkills.slice(0, 3)]));
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: bossSp.id,
      name: ssjFloorDef.bossName,
      subtitle: `🗼生死劫第${ssjFloorDef.floor}关 Lv.${lv}`,
      spriteKey: bossSp.spriteKey,
      traitHint: `${ssjFloorDef.name} · ${ssjFloorDef.rewardNote}`,
      level: lv,
      speciesId: bossSp.id,
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 2800,
        atk: Math.round((220 + lv * 10.4) * ssjFloorDef.atkMult),
        matk: Math.round((220 + lv * 10.4) * ssjFloorDef.atkMult),
        def: Math.round(145 + lv * 5.8),
        mdef: Math.round(140 + lv * 5.4),
        spd: Math.round(115 + lv * 3.4),
        critRate: 0.16,
        mcritRate: 0.16,
        sealHit: 0.1,
        sealRes: ssjFloorDef.floor >= 7 ? 0.28 : 0.12,
      },
      hp: bossHp,
      mp: 2800,
      rage: 0,
      alive: true,
      skills: bossSkills.filter((id) => PET_SKILLS[id]?.active),
      petSkills: bossSkills,
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    for (let i = 1; i <= 4; i++) {
      const mHp = Math.round((1300 + lv * 54) * (ssjFloorDef.hpMult * 0.62));
      const mSkills = [...minSp.innateSkills, ...minSp.poolSkills.slice(0, 2)];
      units.push({
        battleId: `enemy_${i}`,
        side: 'enemy',
        kind: 'monster',
        row: i <= 2 ? 'back' : 'front',
        slotIndex: i <= 2 ? i : i - 3,
        sourceId: minSp.id,
        name: `渡劫护法 · ${minSp.name}`,
        subtitle: `Lv.${lv - 4}`,
        spriteKey: minSp.spriteKey,
        level: lv - 4,
        speciesId: minSp.id,
        stats: {
          maxHp: mHp,
          maxMp: 1400,
          atk: Math.round((152 + lv * 7.2) * ssjFloorDef.atkMult),
          matk: Math.round((152 + lv * 7.2) * ssjFloorDef.atkMult),
          def: Math.round(112 + lv * 4.4),
          mdef: Math.round(108 + lv * 4.2),
          spd: Math.round(96 + lv * 2.6),
          critRate: 0.09,
          mcritRate: 0.09,
          sealHit: 0.02,
          sealRes: 0.08,
        },
        hp: mHp,
        mp: 1400,
        rage: 0,
        alive: true,
        skills: mSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: mSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    }
  } else if (starDef) {
    const bossSp = PET_SPECIES[starDef.speciesId] ?? PET_SPECIES.guiwang;
    const minSp = PET_SPECIES[starDef.minionSpecies] ?? PET_SPECIES.huayao;
    const lv = starDef.level;
    const bossHp = Math.round((2900 + lv * 105) * starDef.hpMult);
    const bossSkills = Array.from(new Set([...bossSp.innateSkills, ...bossSp.poolSkills.slice(0, 3)]));
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: bossSp.id,
      name: `${starDef.name} · ${bossSp.name}`,
      subtitle: `${starDef.title} Lv.${lv}`,
      spriteKey: bossSp.spriteKey,
      traitHint: starDef.trait,
      level: lv,
      speciesId: bossSp.id,
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 2400,
        atk: Math.round((220 + lv * 10.2) * starDef.atkMult),
        matk: Math.round((220 + lv * 10.2) * starDef.atkMult),
        def: Math.round(145 + lv * 5.8),
        mdef: Math.round(140 + lv * 5.4),
        spd: Math.round(115 + lv * 3.4),
        critRate: 0.16,
        mcritRate: 0.16,
        sealHit: 0.1,
        sealRes: starDef.index >= 10 ? 0.35 : 0.12,
      },
      hp: bossHp,
      mp: 2400,
      rage: 0,
      alive: true,
      skills: bossSkills.filter((id) => PET_SKILLS[id]?.active),
      petSkills: bossSkills,
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    for (let i = 1; i <= 4; i++) {
      const mHp = Math.round((1250 + lv * 52) * (starDef.hpMult * 0.62));
      const mSkills = [...minSp.innateSkills, ...minSp.poolSkills.slice(0, 2)];
      units.push({
        battleId: `enemy_${i}`,
        side: 'enemy',
        kind: 'monster',
        row: i <= 2 ? 'back' : 'front',
        slotIndex: i <= 2 ? i : i - 3,
        sourceId: minSp.id,
        name: `星宿护卫 · ${minSp.name}`,
        subtitle: `Lv.${lv - 5}`,
        spriteKey: minSp.spriteKey,
        level: lv - 5,
        speciesId: minSp.id,
        stats: {
          maxHp: mHp,
          maxMp: 1200,
          atk: Math.round((150 + lv * 7.2) * starDef.atkMult),
          matk: Math.round((150 + lv * 7.2) * starDef.atkMult),
          def: Math.round(110 + lv * 4.2),
          mdef: Math.round(105 + lv * 4.0),
          spd: Math.round(95 + lv * 2.6),
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.06,
        },
        hp: mHp,
        mp: 1200,
        rage: 0,
        alive: true,
        skills: mSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: mSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    }
  } else if (cgWaveDef) {
    const sc = SCHOOLS[cgWaveDef.school];
    const lv = cgWaveDef.level;
    // Chief Hero Boss (slot 0)
    const chiefHp = Math.round((2200 + lv * 82) * cgWaveDef.hpMult);
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'hero',
      row: 'back',
      slotIndex: 0,
      sourceId: `chief_${cgWaveDef.school}`,
      name: cgWaveDef.chiefName,
      subtitle: `闯关第${cgWaveDef.wave}关首席 Lv.${lv}`,
      spriteKey: sc.spriteKey,
      traitHint: cgWaveDef.subtitle,
      level: lv,
      school: cgWaveDef.school,
      isBoss: true,
      stats: {
        maxHp: chiefHp,
        maxMp: 900,
        atk: Math.round((195 + lv * 9.0) * cgWaveDef.atkMult),
        matk: Math.round((195 + lv * 9.0) * cgWaveDef.atkMult),
        def: Math.round(135 + lv * 5.2),
        mdef: Math.round(130 + lv * 4.8),
        spd: Math.round(110 + lv * 3.1),
        critRate: 0.14,
        mcritRate: 0.14,
        sealHit: cgWaveDef.school === 'fangcun' ? 0.2 : 0.04,
        sealRes: 0.1,
      },
      hp: chiefHp,
      mp: 900,
      rage: 60,
      alive: true,
      skills: [...SCHOOL_SKILL_IDS[cgWaveDef.school]],
      petSkills: [],
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    // 4 Themed School Guardians
    const mSp = PET_SPECIES[cgWaveDef.minionSpecies] ?? PET_SPECIES.huayao;
    for (let i = 1; i <= 4; i++) {
      const mHp = Math.round((1050 + lv * 46) * (cgWaveDef.hpMult * 0.82));
      const pSkills = [...mSp.innateSkills, ...mSp.poolSkills.slice(0, 2)];
      units.push({
        battleId: `enemy_${i}`,
        side: 'enemy',
        kind: 'monster',
        row: i <= 2 ? 'back' : 'front',
        slotIndex: i <= 2 ? i : i - 3,
        sourceId: mSp.id,
        name: `${mSp.name}护法`,
        subtitle: `Lv.${lv - 4}`,
        spriteKey: mSp.spriteKey,
        level: lv - 4,
        speciesId: mSp.id,
        stats: {
          maxHp: mHp,
          maxMp: 500,
          atk: Math.round((165 + lv * 7.5) * cgWaveDef.atkMult),
          matk: Math.round((165 + lv * 7.8) * cgWaveDef.atkMult),
          def: Math.round(115 + lv * 4.5),
          mdef: Math.round(110 + lv * 4.2),
          spd: Math.round(95 + lv * 2.7),
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.05,
        },
        hp: mHp,
        mp: 500,
        rage: 0,
        alive: true,
        skills: pSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    }
  } else if (gwNodeDef) {
    const bossSp = PET_SPECIES[gwNodeDef.speciesId] ?? PET_SPECIES.diting;
    const bossHp = Math.round((3200 + gwNodeDef.level * 95) * gwNodeDef.hpMult);
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: gwNodeDef.speciesId,
      name: `🚩 ${gwNodeDef.bossName}`,
      subtitle: `帮派联赛·${gwNodeDef.name} Lv.${gwNodeDef.level}`,
      spriteKey: bossSp.spriteKey,
      traitHint: `攻破${gwNodeDef.name}即可插上我帮龙旗！`,
      level: gwNodeDef.level,
      speciesId: gwNodeDef.speciesId,
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 2600,
        atk: Math.round((240 + gwNodeDef.level * 9.5) * gwNodeDef.atkMult),
        matk: Math.round((235 + gwNodeDef.level * 9.5) * gwNodeDef.atkMult),
        def: Math.round((135 + gwNodeDef.level * 4.8) * gwNodeDef.hpMult),
        mdef: Math.round((130 + gwNodeDef.level * 4.5) * gwNodeDef.hpMult),
        spd: Math.round(125 + gwNodeDef.level * 2.5),
        critRate: 0.16,
        mcritRate: 0.16,
        sealHit: 0.08,
        sealRes: 0.16,
      },
      hp: bossHp,
      mp: 2600,
      rage: 0,
      alive: true,
      skills: gwNodeDef.id === 'guildwar_flag' ? ['guanzhao', 'taishan', 'liehuo', 'shuiman'] : gwNodeDef.id === 'guildwar_depot' ? ['liehuo', 'shuiman'] : ['dangtou', 'lipi'],
      petSkills: ['h_bisha', 'h_moxin', 'h_fabao', 'h_shenyou'],
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    const guards = ['chiguo', 'qilin', 'baize', 'fenghuang'];
    guards.forEach((spId, idx) => {
      const gSp = PET_SPECIES[spId] ?? PET_SPECIES.qilin;
      const gHp = Math.round((1600 + gwNodeDef.level * 45) * gwNodeDef.hpMult);
      units.push({
        battleId: `enemy_${idx + 1}`,
        side: 'enemy',
        kind: 'monster',
        row: idx < 2 ? 'back' : 'front',
        slotIndex: idx < 2 ? idx + 1 : idx - 2,
        sourceId: gSp.id,
        name: `帮战精锐·${gSp.name}`,
        subtitle: `${gwNodeDef.name}守军 Lv.${gwNodeDef.level - 5}`,
        spriteKey: gSp.spriteKey,
        level: gwNodeDef.level - 5,
        speciesId: gSp.id,
        stats: {
          maxHp: gHp,
          maxMp: 1400,
          atk: Math.round((175 + gwNodeDef.level * 6.8) * gwNodeDef.atkMult),
          matk: Math.round((170 + gwNodeDef.level * 6.6) * gwNodeDef.atkMult),
          def: Math.round(115 + gwNodeDef.level * 3.8),
          mdef: Math.round(110 + gwNodeDef.level * 3.6),
          spd: Math.round(105 + gwNodeDef.level * 2.1),
          critRate: 0.1,
          mcritRate: 0.1,
          sealHit: 0.04,
          sealRes: 0.08,
        },
        hp: gHp,
        mp: 1400,
        rage: 0,
        alive: true,
        skills: ['taishan', 'lipi'],
        petSkills: ['taishan', 'h_bisha'],
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (zodiacDef) {
    const bossSp = PET_SPECIES[zodiacDef.speciesId] ?? PET_SPECIES.qilin;
    const minSp = PET_SPECIES[zodiacDef.minionSpecies] ?? PET_SPECIES.huayao;
    const lv = zodiacDef.level;
    const bossHp = Math.round((3100 + lv * 92) * zodiacDef.hpMult);
    const bossSkills = Array.from(new Set([...bossSp.innateSkills, ...bossSp.poolSkills.slice(0, 3)]));
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: bossSp.id,
      name: `${zodiacDef.icon} ${zodiacDef.name}`,
      subtitle: `${zodiacDef.title} Lv.${lv}`,
      spriteKey: bossSp.spriteKey,
      traitHint: `天降十二生肖星宿 · 击破永久+0.4%双攻/+0.5%气血/+¥2,000！`,
      level: lv,
      speciesId: bossSp.id,
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 2400,
        atk: Math.round((205 + lv * 9.0) * zodiacDef.atkMult),
        matk: Math.round((205 + lv * 9.0) * zodiacDef.atkMult),
        def: Math.round(140 + lv * 5.0),
        mdef: Math.round(135 + lv * 4.8),
        spd: Math.round(115 + lv * 3.0),
        critRate: 0.14,
        mcritRate: 0.14,
        sealHit: 0.08,
        sealRes: 0.18,
      },
      hp: bossHp,
      mp: 2400,
      rage: 0,
      alive: true,
      skills: bossSkills.filter((id) => PET_SKILLS[id]?.active),
      petSkills: bossSkills,
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    for (let i = 1; i <= 4; i++) {
      const mHp = Math.round((1350 + lv * 48) * zodiacDef.hpMult * 0.72);
      const mSkills = [...minSp.innateSkills, ...minSp.poolSkills.slice(0, 2)];
      units.push({
        battleId: `enemy_${i}`,
        side: 'enemy',
        kind: 'monster',
        row: i <= 2 ? 'back' : 'front',
        slotIndex: i <= 2 ? i : i - 3,
        sourceId: minSp.id,
        name: `${zodiacDef.zodiacChar}宫护星 · ${minSp.name}`,
        subtitle: `Lv.${lv - 4}`,
        spriteKey: minSp.spriteKey,
        level: lv - 4,
        speciesId: minSp.id,
        stats: {
          maxHp: mHp,
          maxMp: 1200,
          atk: Math.round((155 + lv * 7.2) * zodiacDef.atkMult),
          matk: Math.round((155 + lv * 7.2) * zodiacDef.atkMult),
          def: Math.round(112 + lv * 4.2),
          mdef: Math.round(108 + lv * 4.0),
          spd: Math.round(98 + lv * 2.6),
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.08,
        },
        hp: mHp,
        mp: 1200,
        rage: 0,
        alive: true,
        skills: mSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: mSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    }
  } else if (isEscortBandits || isBanditRaider) {
    const avgLv = clamp(Math.round(state.heroes.reduce((s, h) => s + h.level, 0) / Math.max(1, state.heroes.length)), 75, 140);
    const bossSp = PET_SPECIES.guiwang;
    const bossHp = Math.round(2800 + avgLv * 85);
    units.push({
      battleId: 'enemy_0',
      side: 'enemy',
      kind: 'monster',
      row: 'back',
      slotIndex: 0,
      sourceId: 'guiwang',
      name: isBanditRaider ? '🚨 帮派强盗头领' : '👹 劫镖山贼大当家',
      subtitle: isBanditRaider ? `长安城入侵贼首 Lv.${avgLv}` : `拦路劫镖头目 Lv.${avgLv}`,
      spriteKey: bossSp.spriteKey,
      traitHint: isBanditRaider ? '清剿全部 3 伙强盗立领长安守城终极大赏！' : '击退劫镖强盗团，立即享受双倍黄金镖重赏！',
      level: avgLv,
      speciesId: 'guiwang',
      isBoss: true,
      stats: {
        maxHp: bossHp,
        maxMp: 1600,
        atk: Math.round(185 + avgLv * 8.2),
        matk: Math.round(175 + avgLv * 7.8),
        def: Math.round(120 + avgLv * 4.2),
        mdef: Math.round(115 + avgLv * 4.0),
        spd: Math.round(95 + avgLv * 2.5),
        critRate: 0.12,
        mcritRate: 0.1,
        sealHit: 0.05,
        sealRes: 0.1,
      },
      hp: bossHp,
      mp: 1600,
      rage: 0,
      alive: true,
      skills: ['lipi'],
      petSkills: ['lipi', 'h_bisha'],
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
    ['vampy', 'leiniaoren', 'jiguanniao', 'tongzi'].forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.vampy;
      const mHp = Math.round(1100 + avgLv * 38);
      units.push({
        battleId: `enemy_${idx + 1}`,
        side: 'enemy',
        kind: 'monster',
        row: idx < 2 ? 'back' : 'front',
        slotIndex: idx < 2 ? idx + 1 : idx - 2,
        sourceId: sp.id,
        name: `劫镖喽啰 · ${sp.name}`,
        subtitle: `Lv.${avgLv - 5}`,
        spriteKey: sp.spriteKey,
        level: avgLv - 5,
        speciesId: sp.id,
        stats: {
          maxHp: mHp,
          maxMp: 800,
          atk: Math.round(135 + avgLv * 6.0),
          matk: Math.round(135 + avgLv * 6.0),
          def: Math.round(95 + avgLv * 3.4),
          mdef: Math.round(90 + avgLv * 3.2),
          spd: Math.round(85 + avgLv * 2.1),
          critRate: 0.08,
          mcritRate: 0.08,
          sealHit: 0,
          sealRes: 0.05,
        },
        hp: mHp,
        mp: 800,
        rage: 0,
        alive: true,
        skills: sp.innateSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: [...sp.innateSkills],
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (damingDef) {
    const lv = damingDef.level;
    const scOrder: SchoolId[] = ['datang', 'longgong', 'fangcun', 'huasheng', 'mowang'];
    scOrder.forEach((scId, idx) => {
      const sc = SCHOOLS[scId];
      const isCmd = idx === 0;
      const maxHp = Math.round((1760 + lv * 78) * damingDef.hpMult * (isCmd ? 1.28 : 0.94));
      const maxMp = Math.round(600 + lv * 22);
      const atk = Math.round((202 + lv * 9.6) * damingDef.atkMult * (isCmd ? 1.12 : 1.0));
      const matk = Math.round((198 + lv * 9.4) * damingDef.atkMult * (isCmd ? 1.12 : 1.0));
      const def = Math.round((148 + lv * 5.8) * (1 + (damingDef.floor - 1) * 0.05));
      const mdef = Math.round((142 + lv * 5.6) * (1 + (damingDef.floor - 1) * 0.05));
      const spd = Math.round(122 + lv * 3.1 + (scId === 'fangcun' ? 110 : scId === 'huasheng' ? 48 : isCmd ? 38 : 0));
      units.push({
        battleId: `enemy_${idx}`,
        side: 'enemy',
        kind: 'hero',
        row: 'back',
        slotIndex: idx,
        sourceId: `daming_${damingDef.floor}_${scId}`,
        name: isCmd ? damingDef.guardianName : `御前${sc.name}·${sc.defaultName}`,
        subtitle: `大明宫${damingDef.floor}重 Lv.${lv}`,
        spriteKey: sc.spriteKey,
        traitHint: `盛唐大明宫 · 第${damingDef.floor}重 ${damingDef.palaceName}`,
        level: lv,
        school: scId,
        isBoss: isCmd,
        stats: {
          maxHp,
          maxMp,
          atk,
          matk,
          def,
          mdef,
          spd,
          critRate: scId === 'datang' ? 0.2 : 0.09,
          mcritRate: scId === 'mowang' ? 0.22 : 0.11,
          sealHit: scId === 'fangcun' ? 0.22 : 0.04,
          sealRes: 0.14 + (damingDef.floor - 1) * 0.02,
        },
        hp: maxHp,
        mp: maxMp,
        rage: 90,
        alive: true,
        skills: [...SCHOOL_SKILL_IDS[scId]],
        petSkills: [],
        stunts: isCmd ? ['poxue', 'luohan'] : scId === 'huasheng' ? ['jingqing', 'luohan'] : [],
        hasFennu: damingDef.floor >= 6,
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
    damingDef.petSpecies.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.diting;
      const maxHp = Math.round((1360 + lv * 54) * damingDef.hpMult * 0.8);
      const atk = Math.round((186 + lv * 8.4) * damingDef.atkMult);
      const matk = Math.round((192 + lv * 8.8) * damingDef.atkMult);
      const pSkills = [...sp.innateSkills, ...sp.poolSkills.slice(0, 3)];
      units.push({
        battleId: `enemy_${5 + idx}`,
        side: 'enemy',
        kind: 'monster',
        row: 'front',
        slotIndex: idx,
        sourceId: sp.id,
        name: `禁军${sp.name}`,
        subtitle: `大明宫御兽 Lv.${lv}`,
        spriteKey: sp.spriteKey,
        level: lv,
        speciesId: sp.id,
        stats: {
          maxHp,
          maxMp: 660,
          atk,
          matk,
          def: Math.round(118 + lv * 4.2),
          mdef: Math.round(114 + lv * 4.0),
          spd: Math.round(104 + lv * 2.9),
          critRate: 0.15,
          mcritRate: 0.15,
          sealHit: 0,
          sealRes: 0.12,
        },
        hp: maxHp,
        mp: 660,
        rage: 0,
        alive: true,
        skills: pSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (chiefDef) {
    const lv = chiefDef.level;
    const allSchools: SchoolId[] = ['datang', 'longgong', 'fangcun', 'huasheng', 'mowang'];
    const lineup: SchoolId[] = [chiefDef.school, ...allSchools.filter((s) => s !== chiefDef.school)];
    lineup.forEach((scId, idx) => {
      const sc = SCHOOLS[scId];
      const isLeader = idx === 0;
      const maxHp = Math.round((1720 + lv * 78) * chiefDef.hpMult * (isLeader ? 1.25 : 0.92));
      const maxMp = Math.round(580 + lv * 22);
      const atk = Math.round((198 + lv * 9.6) * chiefDef.atkMult * (isLeader ? 1.12 : 1.0));
      const matk = Math.round((194 + lv * 9.4) * chiefDef.atkMult * (isLeader ? 1.12 : 1.0));
      const def = Math.round(145 + lv * 5.8);
      const mdef = Math.round(140 + lv * 5.6);
      const spd = Math.round(118 + lv * 3.1 + (scId === 'fangcun' ? 105 : scId === 'huasheng' ? 42 : isLeader ? 36 : 0));
      units.push({
        battleId: `enemy_${idx}`,
        side: 'enemy',
        kind: 'hero',
        row: 'back',
        slotIndex: idx,
        sourceId: `chief_${chiefDef.school}_${idx}`,
        name: isLeader ? chiefDef.rivalChiefName : `${sc.name}护法·${sc.defaultName}`,
        subtitle: isLeader ? `${chiefDef.titleReward} Lv.${lv}` : `门派精锐 Lv.${lv}`,
        spriteKey: sc.spriteKey,
        traitHint: `${chiefDef.hallName} · 师尊${chiefDef.masterName}亲鉴`,
        level: lv,
        school: scId,
        isBoss: isLeader,
        stats: {
          maxHp,
          maxMp,
          atk,
          matk,
          def,
          mdef,
          spd,
          critRate: scId === 'datang' ? 0.18 : 0.08,
          mcritRate: scId === 'mowang' ? 0.2 : 0.1,
          sealHit: scId === 'fangcun' ? 0.2 : 0.04,
          sealRes: 0.14,
        },
        hp: maxHp,
        mp: maxMp,
        rage: 85,
        alive: true,
        skills: [...SCHOOL_SKILL_IDS[scId]],
        petSkills: [],
        stunts: isLeader ? ['poxue', 'luohan'] : scId === 'huasheng' ? ['jingqing'] : [],
        hasFennu: isLeader,
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
    chiefDef.petSpecies.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.huayao;
      const maxHp = Math.round((1320 + lv * 52) * chiefDef.hpMult * 0.78);
      const atk = Math.round((182 + lv * 8.4) * chiefDef.atkMult);
      const matk = Math.round((188 + lv * 8.8) * chiefDef.atkMult);
      const pSkills = [...sp.innateSkills, ...sp.poolSkills.slice(0, 3)];
      units.push({
        battleId: `enemy_${5 + idx}`,
        side: 'enemy',
        kind: 'monster',
        row: 'front',
        slotIndex: idx,
        sourceId: sp.id,
        name: `护殿${sp.name}`,
        subtitle: `首席战宠 Lv.${lv}`,
        spriteKey: sp.spriteKey,
        level: lv,
        speciesId: sp.id,
        stats: {
          maxHp,
          maxMp: 640,
          atk,
          matk,
          def: Math.round(114 + lv * 4.0),
          mdef: Math.round(110 + lv * 3.8),
          spd: Math.round(102 + lv * 2.8),
          critRate: 0.14,
          mcritRate: 0.14,
          sealHit: 0,
          sealRes: 0.1,
        },
        hp: maxHp,
        mp: 640,
        rage: 0,
        alive: true,
        skills: pSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (dishaStarDef) {
    const lv = dishaStarDef.level;
    const roleSpecs: Array<{ sc: 'datang' | 'longgong' | 'fangcun' | 'huasheng' | 'mowang'; prefix: string }> = [
      { sc: 'datang', prefix: '铁血' },
      { sc: 'longgong', prefix: '玄法' },
      { sc: 'fangcun', prefix: '神封' },
      { sc: 'huasheng', prefix: '长生' },
      { sc: 'mowang', prefix: '狂攻' },
    ];
    roleSpecs.forEach(({ sc: scId, prefix }, idx) => {
      const sc = SCHOOLS[scId];
      const maxHp = Math.round((1680 + lv * 76) * dishaStarDef.hpMult);
      const maxMp = Math.round(540 + lv * 22);
      const atk = Math.round((196 + lv * 9.5) * dishaStarDef.atkMult);
      const matk = Math.round((192 + lv * 9.3) * dishaStarDef.atkMult);
      const def = Math.round((142 + lv * 5.8) * (1 + (dishaStarDef.star - 1) * 0.08));
      const mdef = Math.round((138 + lv * 5.5) * (1 + (dishaStarDef.star - 1) * 0.08));
      const spd = Math.round(115 + lv * 3.1 + (scId === 'fangcun' ? 110 : scId === 'huasheng' ? 45 : scId === 'datang' ? 28 : 0));
      units.push({
        battleId: `enemy_${idx}`,
        side: 'enemy',
        kind: 'hero',
        row: 'back',
        slotIndex: idx,
        sourceId: `disha_${dishaStarDef.star}_${scId}`,
        name: `${prefix}·${sc.defaultName}`,
        subtitle: `${dishaStarDef.star}★地煞 Lv.${lv}`,
        spriteKey: sc.spriteKey,
        traitHint: `${dishaStarDef.name} · ${dishaStarDef.arrayTag}`,
        level: lv,
        school: scId,
        isBoss: idx === 0,
        stats: {
          maxHp,
          maxMp,
          atk,
          matk,
          def,
          mdef,
          spd,
          critRate: scId === 'datang' ? 0.18 : 0.08,
          mcritRate: scId === 'mowang' ? 0.2 : 0.1,
          sealHit: scId === 'fangcun' ? 0.2 : 0.04,
          sealRes: 0.12 + (dishaStarDef.star - 1) * 0.03,
        },
        hp: maxHp,
        mp: maxMp,
        rage: 80,
        alive: true,
        skills: [...SCHOOL_SKILL_IDS[scId]],
        petSkills: [],
        stunts: scId === 'huasheng' ? ['jingqing', 'luohan'] : scId === 'datang' ? ['poxue'] : [],
        hasFennu: dishaStarDef.star >= 4,
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
    dishaStarDef.petSpecies.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.huayao;
      const maxHp = Math.round((1300 + lv * 52) * dishaStarDef.hpMult * 0.78);
      const atk = Math.round((180 + lv * 8.2) * dishaStarDef.atkMult);
      const matk = Math.round((186 + lv * 8.6) * dishaStarDef.atkMult);
      const pSkills = [...sp.innateSkills, ...sp.poolSkills.slice(0, 3)];
      units.push({
        battleId: `enemy_${5 + idx}`,
        side: 'enemy',
        kind: 'monster',
        row: 'front',
        slotIndex: idx,
        sourceId: sp.id,
        name: `煞星${sp.name}`,
        subtitle: `${dishaStarDef.star}★前排 Lv.${lv}`,
        spriteKey: sp.spriteKey,
        level: lv,
        speciesId: sp.id,
        stats: {
          maxHp,
          maxMp: 620,
          atk,
          matk,
          def: Math.round(112 + lv * 4.0),
          mdef: Math.round(108 + lv * 3.8),
          spd: Math.round(100 + lv * 2.8),
          critRate: 0.14,
          mcritRate: 0.14,
          sealHit: 0,
          sealRes: 0.1,
        },
        hp: maxHp,
        mp: 620,
        rage: 0,
        alive: true,
        skills: pSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (biwuRoundDef) {
    const lv = biwuRoundDef.level;
    const schoolList: Array<'datang' | 'longgong' | 'fangcun' | 'huasheng' | 'mowang'> = [
      'datang',
      'longgong',
      'fangcun',
      'huasheng',
      'mowang',
    ];
    schoolList.forEach((scId, idx) => {
      const sc = SCHOOLS[scId];
      const maxHp = Math.round((1750 + lv * 78) * biwuRoundDef.hpMult);
      const maxMp = Math.round(560 + lv * 24);
      const atk = Math.round((200 + lv * 9.6) * biwuRoundDef.atkMult);
      const matk = Math.round((196 + lv * 9.4) * biwuRoundDef.atkMult);
      const def = Math.round((145 + lv * 6.0) * (1 + (biwuRoundDef.round - 1) * 0.12));
      const mdef = Math.round((140 + lv * 5.6) * (1 + (biwuRoundDef.round - 1) * 0.12));
      const spd = Math.round(120 + lv * 3.2 + (scId === 'fangcun' ? 115 : scId === 'huasheng' ? 48 : scId === 'datang' ? 32 : 0));
      units.push({
        battleId: `enemy_${idx}`,
        side: 'enemy',
        kind: 'hero',
        row: 'back',
        slotIndex: idx,
        sourceId: `biwu_${scId}`,
        name: `比武·${sc.defaultName}`,
        subtitle: `${biwuRivalName ?? biwuRoundDef.rivalName} Lv.${lv}`,
        spriteKey: sc.spriteKey,
        traitHint: `长安比武大会 · ${biwuRoundDef.stageName}`,
        level: lv,
        school: scId,
        isBoss: idx === 0,
        stats: {
          maxHp,
          maxMp,
          atk,
          matk,
          def,
          mdef,
          spd,
          critRate: scId === 'datang' ? 0.18 : 0.08,
          mcritRate: scId === 'mowang' ? 0.2 : 0.1,
          sealHit: scId === 'fangcun' ? 0.22 : 0.04,
          sealRes: 0.14 + (biwuRoundDef.round - 1) * 0.05,
        },
        hp: maxHp,
        mp: maxMp,
        rage: 80,
        alive: true,
        skills: [...SCHOOL_SKILL_IDS[scId]],
        petSkills: [],
        stunts: scId === 'huasheng' ? ['jingqing', 'luohan'] : scId === 'datang' ? ['poxue'] : [],
        hasFennu: biwuRoundDef.round >= 2,
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
    biwuRoundDef.petSpecies.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.huayao;
      const maxHp = Math.round((1350 + lv * 54) * biwuRoundDef.hpMult * 0.8);
      const atk = Math.round((185 + lv * 8.4) * biwuRoundDef.atkMult);
      const matk = Math.round((190 + lv * 8.8) * biwuRoundDef.atkMult);
      const pSkills = [...sp.innateSkills, ...sp.poolSkills.slice(0, 3)];
      units.push({
        battleId: `enemy_${5 + idx}`,
        side: 'enemy',
        kind: 'monster',
        row: 'front',
        slotIndex: idx,
        sourceId: sp.id,
        name: `擂台${sp.name}`,
        subtitle: `战宠 Lv.${lv}`,
        spriteKey: sp.spriteKey,
        level: lv,
        speciesId: sp.id,
        stats: {
          maxHp,
          maxMp: 640,
          atk,
          matk,
          def: Math.round(115 + lv * 4.2),
          mdef: Math.round(110 + lv * 4.0),
          spd: Math.round(105 + lv * 2.9),
          critRate: 0.14,
          mcritRate: 0.14,
          sealHit: 0,
          sealRes: 0.12,
        },
        hp: maxHp,
        mp: 640,
        rage: 0,
        alive: true,
        skills: pSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (isJianhuiRanked) {
    const rating = state.jianhui?.rating ?? 1000;
    const tierScale = Math.max(0, (rating - 1000) / 400);
    const lv = clamp(Math.round(98 + tierScale * 12), 98, 155);
    const hpMult = 1.25 + tierScale * 0.32;
    const atkMult = 0.96 + tierScale * 0.14;
    const schoolList: Array<'datang' | 'longgong' | 'fangcun' | 'huasheng' | 'mowang'> = [
      'datang',
      'longgong',
      'fangcun',
      'huasheng',
      'mowang',
    ];
    schoolList.forEach((scId, idx) => {
      const sc = SCHOOLS[scId];
      const maxHp = Math.round((1650 + lv * 76) * hpMult);
      const maxMp = Math.round(520 + lv * 22);
      const atk = Math.round((195 + lv * 9.5) * atkMult);
      const matk = Math.round((190 + lv * 9.2) * atkMult);
      const def = Math.round((140 + lv * 6.0) * (1 + tierScale * 0.08));
      const mdef = Math.round((135 + lv * 5.6) * (1 + tierScale * 0.08));
      const spd = Math.round(115 + lv * 3.3 + (scId === 'fangcun' ? 110 : scId === 'huasheng' ? 45 : scId === 'datang' ? 30 : 0));
      units.push({
        battleId: `enemy_${idx}`,
        side: 'enemy',
        kind: 'hero',
        row: 'back',
        slotIndex: idx,
        sourceId: `jh_${scId}`,
        name: `剑会·${sc.defaultName}`,
        subtitle: `${jianhuiRivalName} Lv.${lv}`,
        spriteKey: sc.spriteKey,
        traitHint: `跨服剑会排位劲旅（${rating}分段）`,
        level: lv,
        school: scId,
        isBoss: idx === 0,
        stats: {
          maxHp,
          maxMp,
          atk,
          matk,
          def,
          mdef,
          spd,
          critRate: scId === 'datang' ? 0.17 : 0.08,
          mcritRate: scId === 'mowang' ? 0.19 : 0.1,
          sealHit: scId === 'fangcun' ? 0.2 : 0.04,
          sealRes: 0.12 + tierScale * 0.03,
        },
        hp: maxHp,
        mp: maxMp,
        rage: 75,
        alive: true,
        skills: [...SCHOOL_SKILL_IDS[scId]],
        petSkills: [],
        stunts: scId === 'huasheng' ? ['jingqing', 'luohan'] : scId === 'datang' ? ['poxue'] : [],
        hasFennu: rating >= 1600,
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
    const petPool = ['diting', 'sunwukong', 'jiuweihu', 'baize', 'qilin'];
    petPool.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.huayao;
      const maxHp = Math.round((1300 + lv * 52) * hpMult * 0.82);
      const atk = Math.round((185 + lv * 8.4) * atkMult);
      const matk = Math.round((190 + lv * 8.8) * atkMult);
      const pSkills = [...sp.innateSkills, ...sp.poolSkills.slice(0, 3)];
      units.push({
        battleId: `enemy_${5 + idx}`,
        side: 'enemy',
        kind: 'monster',
        row: 'front',
        slotIndex: idx,
        sourceId: sp.id,
        name: `跨服${sp.name}`,
        subtitle: `战宠 Lv.${lv}`,
        spriteKey: sp.spriteKey,
        level: lv,
        speciesId: sp.id,
        stats: {
          maxHp,
          maxMp: 600,
          atk,
          matk,
          def: Math.round(125 + lv * 5.0),
          mdef: Math.round(120 + lv * 4.6),
          spd: Math.round(110 + lv * 3.0),
          critRate: 0.12,
          mcritRate: 0.12,
          sealHit: 0,
          sealRes: 0.08,
        },
        hp: maxHp,
        mp: 600,
        rage: 0,
        alive: true,
        skills: pSkills.filter((id) => PET_SKILLS[id]?.active),
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else if (arenaTierDef) {
    const schoolList: Array<'datang' | 'longgong' | 'fangcun' | 'huasheng' | 'mowang'> = [
      'datang',
      'longgong',
      'fangcun',
      'huasheng',
      'mowang',
    ];
    const lv = arenaTierDef.level;
    // 5 Enemy Rival Heroes (Back Row)
    schoolList.forEach((scId, idx) => {
      const sc = SCHOOLS[scId];
      const maxHp = Math.round((1650 + lv * 78) * arenaTierDef.hpMult);
      const maxMp = Math.round(520 + lv * 22);
      const atk = Math.round((200 + lv * 9.8) * arenaTierDef.atkMult);
      const matk = Math.round((195 + lv * 9.4) * arenaTierDef.atkMult);
      const def = Math.round((145 + lv * 6.5) * (1 + arenaTierDef.tier * 0.08));
      const mdef = Math.round((140 + lv * 6.0) * (1 + arenaTierDef.tier * 0.08));
      const spd = Math.round(
        115 + lv * 3.4 + (scId === 'fangcun' ? 120 : scId === 'huasheng' ? 50 : scId === 'datang' ? 35 : 0)
      );
      units.push({
        battleId: `enemy_${idx}`,
        side: 'enemy',
        kind: 'hero',
        row: 'back',
        slotIndex: idx,
        sourceId: `rival_${scId}`,
        name: `服战·${sc.defaultName}`,
        subtitle: `${sc.name} Lv.${lv}`,
        spriteKey: sc.spriteKey,
        traitHint: `${arenaTierDef.teamName} · ${sc.role}${arenaTierDef.tier >= 3 ? '（携带罗汉/晶清/破血）' : ''}`,
        level: lv,
        school: scId,
        isBoss: idx === 0,
        stats: {
          maxHp,
          maxMp,
          atk,
          matk,
          def,
          mdef,
          spd,
          critRate: scId === 'datang' ? 0.18 : 0.08,
          mcritRate: scId === 'mowang' ? 0.2 : 0.1,
          sealHit: scId === 'fangcun' ? 0.22 : 0.04,
          sealRes: 0.12 + arenaTierDef.tier * 0.03,
        },
        hp: maxHp,
        mp: maxMp,
        rage: 80,
        alive: true,
        skills: [...SCHOOL_SKILL_IDS[scId]],
        petSkills: [],
        stunts: scId === 'huasheng' ? ['jingqing', 'luohan'] : scId === 'datang' ? ['poxue'] : scId === 'fangcun' ? ['luohan'] : [],
        hasFennu: arenaTierDef.tier >= 3,
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });

    // 5 Enemy Rival Mythic Pets (Front Row)
    arenaTierDef.petSpecies.forEach((spId, idx) => {
      const sp = PET_SPECIES[spId] ?? PET_SPECIES.huayao;
      const maxHp = Math.round((1350 + lv * 55) * (arenaTierDef.hpMult * 0.85));
      const atk = Math.round((190 + lv * 8.6) * arenaTierDef.atkMult);
      const matk = Math.round((195 + lv * 9.0) * arenaTierDef.atkMult);
      const pSkills = [...sp.innateSkills, ...sp.poolSkills.slice(0, 3)];
      const activeSkills = pSkills.filter((id) => PET_SKILLS[id]?.active);
      units.push({
        battleId: `enemy_${5 + idx}`,
        side: 'enemy',
        kind: 'monster',
        row: 'front',
        slotIndex: idx,
        sourceId: sp.id,
        name: `全红${sp.name}`,
        subtitle: `战宠 Lv.${lv}`,
        spriteKey: sp.spriteKey,
        traitHint: `服战全红召唤兽（${pSkills.slice(0, 4).map((s) => PET_SKILLS[s]?.name).join('/')}）`,
        level: lv,
        speciesId: sp.id,
        stats: {
          maxHp,
          maxMp: 600,
          atk,
          matk,
          def: Math.round(130 + lv * 5.2),
          mdef: Math.round(125 + lv * 4.8),
          spd: Math.round(105 + lv * 3.2),
          critRate: pSkills.includes('h_bisha') ? 0.24 : 0.08,
          mcritRate: pSkills.includes('h_fabao') ? 0.2 : 0.08,
          sealHit: 0,
          sealRes: 0.1,
        },
        hp: maxHp,
        mp: 600,
        rage: 0,
        alive: true,
        skills: activeSkills,
        petSkills: pSkills,
        stunts: [],
        sealedTurns: 0,
        restingTurns: 0,
        defending: false,
        luohanTurns: 0,
        atkBuffTurns: 0,
        matkBuffTurns: 0,
      });
    });
  } else {
    enc.enemies.forEach((eDef, idx) => {
    const sp = PET_SPECIES[eDef.speciesId] ?? PET_SPECIES.dahai;
    const isFront = idx >= 5;
    const slotIndex = isFront ? idx - 5 : idx;
    const lv = eDef.level;
    const hpMult = eDef.hpMult ?? 1.0;
    const atkMult = eDef.atkMult ?? 1.0;

    const isZhuaguiBoss = Boolean(zhuaguiTask && idx === 0);
    const ringScale = zhuaguiTask ? 1 + (zhuaguiTask.ring - 1) * 0.08 : 1;
    const maxHp = Math.round((1350 + lv * 72) * hpMult * (isZhuaguiBoss ? ringScale : 1));
    const maxMp = Math.round(400 + lv * 18);
    const atk = Math.round((175 + lv * 9.2) * atkMult * (isZhuaguiBoss ? ringScale : 1));
    const matk = Math.round((165 + lv * 8.6) * atkMult * (isZhuaguiBoss ? ringScale : 1));
    const def = Math.round((130 + lv * 6.2) * (eDef.isBoss ? 1.18 : 1));
    const mdef = Math.round((125 + lv * 5.8) * (eDef.isBoss ? 1.18 : 1));
    const spd = Math.round(
      (90 + lv * 3.1 + (eDef.school === 'fangcun' ? 85 : eDef.isBoss ? 35 : randInt(-18, 25))) *
        (isZhuaguiBoss && zhuaguiTask?.ghostTrait === 'speedy' ? 1.32 : 1)
    );

    const rawSkills = eDef.skills ?? [];
    const heroSkillList = rawSkills.filter((id) => Boolean(HERO_SKILLS[id]));
    const petSkillList = rawSkills.filter((id) => Boolean(PET_SKILLS[id]));

    const physResMult = isZhuaguiBoss && zhuaguiTask?.ghostTrait === 'phys_res' ? 0.52 : isZhuaguiBoss && zhuaguiTask?.ghostTrait === 'mag_res' ? 1.38 : 1;
    const magResMult = isZhuaguiBoss && zhuaguiTask?.ghostTrait === 'mag_res' ? 0.52 : isZhuaguiBoss && zhuaguiTask?.ghostTrait === 'phys_res' ? 1.38 : 1;
    const traitHint = isZhuaguiBoss
      ? zhuaguiTask?.ghostTraitLabel
      : eDef.capturable
      ? '可捕捉胚子 · 压低血线捕捉率最高 92%'
      : eDef.isBoss
      ? '本关首领'
      : undefined;

    units.push({
      battleId: `enemy_${idx}`,
      side: 'enemy',
      kind: 'monster',
      row: isFront ? 'front' : 'back',
      slotIndex,
      sourceId: isZhuaguiBoss && zhuaguiTask ? zhuaguiTask.speciesId : eDef.speciesId,
      name: isZhuaguiBoss && zhuaguiTask ? `${zhuaguiTask.ghostName}` : eDef.name,
      subtitle: eDef.isBoss ? `首领 Lv.${lv}` : eDef.capturable ? `可捕捉 Lv.${lv}` : `Lv.${lv}`,
      spriteKey: isZhuaguiBoss && zhuaguiTask ? (PET_SPECIES[zhuaguiTask.speciesId]?.spriteKey ?? sp.spriteKey) : sp.spriteKey,
      traitHint,
      physResMult,
      magResMult,
      level: lv,
      school: eDef.school,
      speciesId: eDef.speciesId,
      capturable: eDef.capturable,
      isBoss: eDef.isBoss,
      stats: {
        maxHp,
        maxMp,
        atk,
        matk,
        def,
        mdef,
        spd,
        critRate: eDef.isBoss ? 0.12 : 0.06,
        mcritRate: eDef.isBoss ? 0.12 : 0.06,
        sealHit: eDef.school === 'fangcun' ? 0.14 : 0.02,
        sealRes: eDef.isBoss ? 0.2 : 0.05,
      },
      hp: maxHp,
      mp: maxMp,
      rage: 0,
      alive: true,
      skills: [...heroSkillList, ...petSkillList.filter((id) => PET_SKILLS[id]?.active)],
      petSkills: petSkillList,
      stunts: [],
      sealedTurns: 0,
      restingTurns: 0,
      defending: false,
      luohanTurns: 0,
      atkBuffTurns: 0,
      matkBuffTurns: 0,
    });
  });
  }

  const encounterName = petArenaDef
    ? `🐾 宠王斗兽台第${petArenaDef.tier}阶 · ${petArenaDef.name} (3v3)`
    : gwNodeDef
    ? `🚩 帮派联赛夺旗 · ${gwNodeDef.lane}·${gwNodeDef.name}`
    : ssjFloorDef
    ? `🗼 生死劫第${ssjFloorDef.floor}关 · ${ssjFloorDef.bossName}`
    : zodiacDef
    ? `${zodiacDef.icon} 十二生肖 · ${zodiacDef.name} (${zodiacDef.index}/12)`
    : biwuRoundDef
    ? `🏆 长安比武 · ${biwuRoundDef.stageName} vs ${biwuRivalName ?? biwuRoundDef.rivalName}`
    : dishaStarDef
    ? `☄️ 七星地煞 · ${dishaStarDef.name} (${dishaStarDef.arrayTag})`
    : chiefDef
    ? `👑 五门首席争夺 · ${chiefDef.hallName} vs ${chiefDef.rivalChiefName}`
    : damingDef
    ? `🏛️ 大明宫第${damingDef.floor}重 · ${damingDef.palaceName} vs ${damingDef.guardianName}`
    : isWorldBoss
    ? `🔥 世界首领 · 蚩尤魔尊 (5回合冲榜)`
    : isBanditRaider
    ? `🚨 长安守城保卫战 · 清剿帮派强盗团！`
    : isEscortBandits
    ? `🚚 运镖伏击战 · 击退劫镖山贼团！(双倍镖银)`
    : isJianhuiRanked
    ? `⚔️ 跨服剑会天下 · ${jianhuiRivalName}`
    : isMazeGuardian
    ? `🗺️ 帮派迷宫第 ${state.guildMaze?.floor ?? 1} 层 · 秘境守护尊`
    : dungeonMatch
    ? `${dungeonMatch.dungeon.icon} ${dungeonMatch.dungeon.name} (${dungeonMatch.stageDef.stage}/3) · ${dungeonMatch.stageDef.bossName}`
    : starDef
    ? `🌟 十二天罡 · ${starDef.name} (${starDef.index}/12)`
    : cgWaveDef
    ? `门派闯关(${cgWaveDef.wave}/5) · ${cgWaveDef.chiefName}`
    : arenaTierDef
    ? `武神坛第${arenaTierDef.tier}阶 · ${arenaTierDef.teamName}`
    : zhuaguiTask
    ? `抓鬼 第${zhuaguiTask.ring}/10环 · ${zhuaguiTask.ghostName}`
    : enc.name;
  const formationCounterText = `我方${form.name}${formLv > 1 ? `Lv.${formLv}` : ''} vs ${enemyForm.name} · ${counter.label}`;

  const combatMetrics: Record<string, BattleUnitMetric> = {};
  for (const u of units) {
    combatMetrics[u.battleId] = {
      battleId: u.battleId,
      name: u.name,
      spriteKey: u.spriteKey,
      side: u.side,
      kind: u.kind,
      dmg: 0,
      heal: 0,
      seals: 0,
    };
  }

  return {
    encounterId: petArenaDef
      ? petArenaDef.id
      : gwNodeDef
      ? gwNodeDef.id
      : ssjFloorDef
      ? ssjFloorDef.id
      : zodiacDef
      ? 'zodiac_spirit'
      : biwuRoundDef
      ? biwuRoundDef.id
      : dishaStarDef
      ? dishaStarDef.id
      : chiefDef
      ? chiefDef.id
      : damingDef
      ? damingDef.id
      : isWorldBoss
      ? 'world_boss_chiyou'
      : isBanditRaider
      ? 'bandit_raider'
      : isEscortBandits
      ? 'escort_bandits'
      : isJianhuiRanked
      ? 'jianhui_ranked'
      : isMazeGuardian
      ? 'maze_guardian'
      : dungeonMatch
      ? dungeonMatch.stageDef.encounterId
      : starDef
      ? starDef.id
      : cgWaveDef
      ? cgWaveDef.id
      : arenaTierDef
      ? arenaTierDef.id
      : enc.id,
    encounterName,
    arenaTier: arenaTierDef?.tier,
    chuangguanWave: cgWaveDef?.wave,
    celestialStarIndex: starDef?.index,
    dungeonId: dungeonMatch?.dungeon.id,
    dungeonStage: dungeonMatch?.stageDef.stage,
    isMazeGuardian,
    mazeFloor: isMazeGuardian ? state.guildMaze?.floor ?? 1 : undefined,
    isJianhuiRanked,
    jianhuiRivalName,
    isEscortBandits,
    isBanditRaider,
    guildWarNodeId: gwNodeDef?.id,
    shengsijieFloor: ssjFloorDef?.floor,
    zodiacIndex: zodiacDef?.index,
    biwuRound: biwuRoundDef?.round,
    biwuRivalName,
    dishaStar: dishaStarDef?.star,
    chiefSchool: chiefDef?.school,
    damingFloor: damingDef?.floor,
    petArenaTier: petArenaDef?.tier,
    isWorldBoss,
    worldBossMaxTurns: isWorldBoss ? 5 : undefined,
    worldBossTotalDmg: isWorldBoss ? 0 : undefined,
    formation: state.formation,
    enemyFormation: enemyFormId,
    formationCounterMod: counter.modifier,
    formationCounterText,
    zhuaguiRing: zhuaguiTask?.ring,
    turn: 1,
    units,
    combatMetrics,
    finished: false,
    victory: false,
    capturedPets: [],
    log: [`【战斗开始】${encounterName} ｜ ${formationCounterText}`],
  };
}

// ============================================================
// Smart Auto-Order Generator (for AI & 5-Account Auto Mode)
// ============================================================

export function chooseDefaultOrder(
  unit: BattleUnit,
  session: BattleSession,
  state?: GameState
): UnitOrder {
  const foes = session.units.filter((u) => u.side !== unit.side && u.alive);
  const allies = session.units.filter((u) => u.side === unit.side && u.alive);
  const deadAllies = session.units.filter((u) => u.side === unit.side && !u.alive);

  if (foes.length === 0) {
    return { actorId: unit.battleId, type: 'defend' };
  }

  const lowestFoe = [...foes].sort((a, b) => a.hp / a.stats.maxHp - b.hp / b.stats.maxHp)[0];
  const bossOrStrongest = foes.find((f) => f.isBoss) ?? foes[0];

  // Ally Hero Auto Logic
  if (unit.side === 'ally' && unit.kind === 'hero') {
    const heroCfg = state?.heroes.find((h) => h.id === unit.sourceId);

    // Sprint 52: Wushentan Smart Stunt Casting (罗汉/晶清/慈航/四海/破血!)
    if (state?.autoCastStunts !== false && unit.stunts.length > 0) {
      const costMult = unit.hasFennu ? 0.8 : 1;
      const canStunt = (sid: string) => {
        const def = STUNTS[sid];
        return Boolean(def && unit.stunts.includes(sid) && unit.rage >= Math.round(def.rageCost * costMult));
      };
      if (canStunt('cihang') && deadAllies.length >= 2) {
        return { actorId: unit.battleId, type: 'stunt', skillId: 'cihang', targetId: unit.battleId };
      }
      const anySealedAlly = allies.some((a) => a.sealedTurns > 0);
      const hurtTwo = allies.filter((a) => a.hp < a.stats.maxHp * 0.74).length >= 2;
      if (canStunt('jingqing') && (anySealedAlly || hurtTwo)) {
        return { actorId: unit.battleId, type: 'stunt', skillId: 'jingqing', targetId: unit.battleId };
      }
      if (canStunt('luohan') && allies.every((a) => a.luohanTurns === 0)) {
        return { actorId: unit.battleId, type: 'stunt', skillId: 'luohan', targetId: unit.battleId };
      }
      if (canStunt('sihai') && hurtTwo) {
        return { actorId: unit.battleId, type: 'stunt', skillId: 'sihai', targetId: unit.battleId };
      }
      if (canStunt('poxue') && unit.school === 'datang') {
        return { actorId: unit.battleId, type: 'stunt', skillId: 'poxue', targetId: bossOrStrongest.battleId };
      }
    }

    // Huasheng smart heal/revive
    if (unit.school === 'huasheng') {
      const deadHero = deadAllies.find((a) => a.kind === 'hero');
      if (deadHero && unit.mp >= 85) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'wofo', targetId: deadHero.battleId };
      }
      const hurtCount = allies.filter((a) => a.hp < a.stats.maxHp * 0.82).length;
      if (hurtCount >= 1 && unit.mp >= 60) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'tuiqi', targetId: allies[0].battleId };
      }
      if (unit.mp >= 50) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'jingang', targetId: allies[0].battleId };
      }
    }

    // Fangcun smart seal or thunder
    if (unit.school === 'fangcun') {
      const unsealedBoss = foes.find((f) => f.sealedTurns === 0 && (f.isBoss || f.school));
      if (unsealedBoss && unit.mp >= 45 && Math.random() < 0.72) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'shixin', targetId: unsealedBoss.battleId };
      }
      if (unit.mp >= 45) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'wulei', targetId: lowestFoe.battleId };
      }
    }

    // Datang smart Hengsao or Pofu
    if (unit.school === 'datang') {
      const preferred = heroCfg?.autoAction.skillId ?? 'hengsao';
      if (preferred === 'hengsao' && unit.hp >= unit.stats.maxHp * 0.5) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'hengsao', targetId: bossOrStrongest.battleId };
      }
      if (unit.mp >= 45) {
        return { actorId: unit.battleId, type: 'skill', skillId: 'pofu', targetId: lowestFoe.battleId };
      }
      return { actorId: unit.battleId, type: 'attack', targetId: lowestFoe.battleId };
    }

    // Longgong & Mowang
    const autoSkill = heroCfg?.autoAction.skillId ?? unit.skills[0];
    if (autoSkill && HERO_SKILLS[autoSkill] && unit.mp >= HERO_SKILLS[autoSkill].mpCost) {
      return { actorId: unit.battleId, type: 'skill', skillId: autoSkill, targetId: bossOrStrongest.battleId };
    }
    return { actorId: unit.battleId, type: 'attack', targetId: lowestFoe.battleId };
  }

  // Pet Auto Logic (Allies)
  if (unit.kind === 'pet') {
    const activeMagic = unit.skills.find((s) => PET_SKILLS[s]?.skillType === 'magic' && unit.mp >= (PET_SKILLS[s].mpCost ?? 0));
    if (activeMagic && (unit.petSkills.includes('xumi') || unit.stats.matk >= unit.stats.atk * 0.9)) {
      return { actorId: unit.battleId, type: 'skill', skillId: activeMagic, targetId: bossOrStrongest.battleId };
    }
    const activePhys = unit.skills.find((s) => PET_SKILLS[s]?.skillType === 'physical' && unit.mp >= (PET_SKILLS[s].mpCost ?? 0));
    if (activePhys) {
      return { actorId: unit.battleId, type: 'skill', skillId: activePhys, targetId: lowestFoe.battleId };
    }
    return { actorId: unit.battleId, type: 'attack', targetId: lowestFoe.battleId };
  }

  // Enemy AI Logic (supports PvP Rival Hero Stunts like 罗汉金钟 & 晶清诀 & 破血!)
  if (unit.side === 'enemy' && unit.kind === 'hero' && unit.stunts.length > 0) {
    const costMult = unit.hasFennu ? 0.8 : 1;
    if (unit.stunts.includes('luohan') && unit.rage >= Math.round(150 * costMult) && allies.every((a) => a.luohanTurns === 0)) {
      return { actorId: unit.battleId, type: 'stunt', skillId: 'luohan', targetId: unit.battleId };
    }
    if (unit.stunts.includes('jingqing') && unit.rage >= Math.round(150 * costMult) && allies.some((a) => a.sealedTurns > 0)) {
      return { actorId: unit.battleId, type: 'stunt', skillId: 'jingqing', targetId: unit.battleId };
    }
    if (unit.stunts.includes('poxue') && unit.rage >= Math.round(80 * costMult) && Math.random() < 0.45) {
      return { actorId: unit.battleId, type: 'stunt', skillId: 'poxue', targetId: lowestFoe.battleId };
    }
  }
  if (unit.school === 'huasheng') {
    if (deadAllies.length > 0 && unit.mp >= 85 && Math.random() < 0.65) {
      return { actorId: unit.battleId, type: 'skill', skillId: 'wofo', targetId: deadAllies[0].battleId };
    }
    if (allies.some((a) => a.hp < a.stats.maxHp * 0.78) && unit.mp >= 60) {
      return { actorId: unit.battleId, type: 'skill', skillId: 'tuiqi', targetId: allies[0].battleId };
    }
  }
  if (unit.school === 'fangcun') {
    const unsealedHero = foes.find((f) => f.kind === 'hero' && f.sealedTurns === 0);
    if (unsealedHero && unit.mp >= 45 && Math.random() < 0.55) {
      return { actorId: unit.battleId, type: 'skill', skillId: 'shixin', targetId: unsealedHero.battleId };
    }
  }
  const usableEnemySkills = unit.skills.filter((sid) => {
    const hs = HERO_SKILLS[sid];
    const ps = PET_SKILLS[sid];
    if (hs) {
      if (hs.id === 'hengsao' && unit.hp < unit.stats.maxHp * 0.5) return false;
      return unit.mp >= hs.mpCost && hs.targetSide === 'enemy';
    }
    if (ps) return unit.mp >= (ps.mpCost ?? 0);
    return false;
  });

  if (usableEnemySkills.length > 0 && Math.random() < 0.78) {
    const chosen = pick(usableEnemySkills);
    return { actorId: unit.battleId, type: 'skill', skillId: chosen, targetId: pick(foes).battleId };
  }
  return { actorId: unit.battleId, type: 'attack', targetId: pick(foes).battleId };
}

// ============================================================
// Core Turn Resolver (Produces Ordered VFX Timeline)
// ============================================================

function pickMultiTargets(
  primaryId: string | undefined,
  pool: BattleUnit[],
  count: number,
  sortByLowHp = false
): BattleUnit[] {
  if (pool.length === 0) return [];
  const chosen: BattleUnit[] = [];
  if (primaryId) {
    const first = pool.find((u) => u.battleId === primaryId);
    if (first) chosen.push(first);
  }
  const rest = pool.filter((u) => !chosen.includes(u));
  if (sortByLowHp) {
    rest.sort((a, b) => a.hp / a.stats.maxHp - b.hp / b.stats.maxHp);
  } else {
    // Classic speed-ordered spread with slight randomness
    rest.sort((a, b) => b.stats.spd - a.stats.spd + randInt(-40, 40));
  }
  for (const r of rest) {
    if (chosen.length >= count) break;
    chosen.push(r);
  }
  return chosen;
}

function applyDamage(
  attacker: BattleUnit,
  target: BattleUnit,
  rawDamage: number,
  opts: { isMagic: boolean; crit?: boolean; lifestealRatio?: number; formationMod?: number }
): {
  damage: number;
  lifesteal: number;
  killed: boolean;
  godBless: boolean;
  triggerLabel?: string;
} {
  let dmg = Math.max(18, Math.round(rawDamage));
  let triggerLabel: string | undefined;
  if (opts.formationMod) {
    const dir = attacker.side === 'ally' ? 1 : -1;
    dmg = Math.round(dmg * (1 + opts.formationMod * dir));
  }
  if (!opts.isMagic && target.physResMult && target.physResMult !== 1) {
    dmg = Math.round(dmg * target.physResMult);
  }
  if (opts.isMagic && target.magResMult && target.magResMult !== 1) {
    dmg = Math.round(dmg * target.magResMult);
  }
  if (opts.isMagic && target.petSkills.includes('fashufangyu')) {
    dmg = Math.round(dmg * 0.62); // 玄武龙龟【法术防御】减免38%法伤！
    triggerLabel = '🐢法防减伤!';
  }
  if ((target.meridians ?? []).includes('fc_fenshen')) {
    dmg = Math.round(dmg * 0.84); // 方寸经脉【太极分身】减伤16%
  }
  if (target.defending && !opts.isMagic) {
    dmg = Math.round(dmg * 0.52);
  }
  if (opts.isMagic && target.luohanTurns > 0) {
    dmg = Math.round(dmg * 0.5);
  }
  if (!opts.isMagic && (target.fabao ?? []).includes('jinjiaxianyi') && Math.random() < 0.22) {
    dmg = Math.round(dmg * 0.55); // 法宝【金甲仙衣】护体减伤45%！
    triggerLabel = '🛡️金甲护体!';
  }
  if (opts.isMagic && (target.fabao ?? []).includes('jiangmodoupeng') && Math.random() < 0.22) {
    dmg = Math.round(dmg * 0.55); // 法宝【降魔斗篷】护体减伤45%！
    triggerLabel = '🌀降魔斗篷!';
  }
  if (target.hasPanlongYubi && Math.random() < 0.18) {
    dmg = Math.round(dmg * 0.65); // 四级法宝【蟠龙玉璧】减免35%物理与法术伤害！
    if (!triggerLabel) triggerLabel = '🛡️蟠龙玉璧减伤!';
  }
  if (target.innerCore?.id === 'tengnuojin') {
    const blockChance = 0.22 + (target.innerCore.level - 1) * 0.04;
    if (Math.random() < blockChance) {
      dmg = Math.round(dmg * 0.5); // 高级内丹【腾挪劲】触发格挡减伤50%！
      triggerLabel = '💫腾挪格挡!';
    }
  }
  if (!triggerLabel && attacker.trait && attacker.trait !== 'none') {
    if (attacker.trait === 'shunfa' && opts.isMagic) triggerLabel = '⚡瞬法爆发!';
    else if (attacker.trait === 'lingren' && !opts.isMagic && opts.crit) triggerLabel = '🗡️灵刃破甲!';
    else if (attacker.trait === 'zhengfeng' && (target.kind === 'pet' || target.isBoss)) triggerLabel = '⚔️争锋克制!';
  }
  if (!opts.isMagic && attacker.runestoneCombo?.comboId === 'baibuchuanyang' && attacker.runestoneCombo.level > 0 && Math.random() < 0.24) {
    dmg = Math.round(dmg * (1 + 0.12 + attacker.runestoneCombo.level * 0.03));
    if (!triggerLabel) triggerLabel = '🗡️百步穿杨!';
  }
  if (opts.isMagic && attacker.runestoneCombo?.comboId === 'geshandaniu' && attacker.runestoneCombo.level > 0 && Math.random() < 0.26) {
    dmg = Math.round(dmg * (1 + 0.12 + attacker.runestoneCombo.level * 0.03));
    if (!triggerLabel) triggerLabel = '⚡隔山打牛!';
  }
  if (attacker.zhongling?.setId === 'zl_xinyuan' && attacker.zhongling.level > 0 && Math.random() < 0.24) {
    dmg = Math.round(dmg * (1 + 0.22 + attacker.zhongling.level * 0.015));
    if (!triggerLabel) triggerLabel = '⚡心源爆发!';
  }
  if (attacker.kind === 'pet' && attacker.superBlessings && attacker.superBlessings.length > 0) {
    const bCnt = Math.min(4, attacker.superBlessings.length);
    if (Math.random() < 0.14 + bCnt * 0.06) {
      dmg = Math.round(dmg * (1 + 0.18 + bCnt * 0.04));
      if (!triggerLabel) triggerLabel = bCnt >= 4 ? '🌟四赐福神威!' : '🌟超级赐福!';
    }
  }
  if (target.sealedTurns > 0) {
    dmg = Math.round(dmg * 1.15); // 失心符降防增伤
  }

  target.hp = Math.max(0, target.hp - dmg);

  // Rage gain on taking damage (heroes)
  if (target.kind === 'hero' && target.hp > 0) {
    const hpPct = dmg / Math.max(1, target.stats.maxHp);
    const rageGain = Math.round(clamp(hpPct * 88, 6, 48));
    target.rage = clamp(target.rage + rageGain, 0, 150);
  }

  let lifesteal = 0;
  if (opts.lifestealRatio && opts.lifestealRatio > 0 && attacker.alive) {
    lifesteal = Math.max(1, Math.round(dmg * opts.lifestealRatio));
    attacker.hp = Math.min(attacker.stats.maxHp, attacker.hp + lifesteal);
  }

  let killed = false;
  let godBless = false;
  if (target.hp <= 0) {
    const hasHighGodBless = target.petSkills.includes('h_shenyou');
    const zl163Lv = target.zhongling?.setId === 'zl_163' ? target.zhongling.level : 0;
    if (hasHighGodBless && Math.random() < 0.3) {
      // 高级神佑复生！
      target.hp = target.stats.maxHp;
      target.alive = true;
      godBless = true;
    } else if (zl163Lv > 0 && Math.random() < 0.18 + zl163Lv * 0.04) {
      // 💫 163钟灵石宿命神佑保命！
      target.hp = 163 + zl163Lv * 80;
      target.alive = true;
      godBless = true;
      triggerLabel = '💫163神佑保命!';
    } else {
      target.alive = false;
      target.sealedTurns = 0;
      target.restingTurns = 0;
      killed = true;
    }
  }

  return { damage: dmg, lifesteal, killed, godBless, triggerLabel };
}

function calcPhysDamage(
  attacker: BattleUnit,
  target: BattleUnit,
  mult = 1.0,
  ignoreDefRatio = 0,
  extraCrit = 0
): { dmg: number; crit: boolean } {
  const effAtk = attacker.stats.atk * (attacker.atkBuffTurns > 0 ? 1.2 : 1.0);
  const suijiaIgnore = attacker.innerCore?.id === 'suijiaren' ? 0.18 + (attacker.innerCore.level - 1) * 0.03 : 0;
  const lingrenIgnore = attacker.trait === 'lingren' ? 0.1 : 0;
  const effDef = target.stats.def * Math.max(0.2, 1 - ignoreDefRatio - suijiaIgnore - lingrenIgnore);
  let base = Math.max(effAtk * 0.24, effAtk - effDef * 0.72) * 1.38 * mult;
  if (attacker.innerCore?.id === 'sheshenji') {
    base *= 1 + 0.08 + (attacker.innerCore.level - 1) * 0.025; // 高级内丹【舍身击】爆发增伤！
  }
  if (attacker.trait === 'zhengfeng' && (target.kind === 'pet' || target.isBoss)) {
    base *= 1.16; // 110灵性进阶特性【争锋】对敌宠/首领增伤+16%！
  }

  if (attacker.petSkills.includes('h_touxi')) base *= 1.1;
  else if (attacker.petSkills.includes('l_touxi')) base *= 1.05;
  if (attacker.petSkills.includes('h_yezhan')) base *= 1.08;
  else if (isNightBattle && attacker.kind === 'pet') base *= 0.9; // 经典梦幻子夜规则：无夜战物攻 -10%！
  if (attacker.petSkills.includes('l_qugui') && target.petSkills.includes('l_guihun')) base *= 1.8;

  const critChance = clamp(attacker.stats.critRate + extraCrit, 0, 0.85);
  const crit = Math.random() < critChance;
  if (crit) base *= attacker.trait === 'lingren' ? 2.07 : 1.85; // 【灵刃】暴击倍率飙至 2.07×！

  return { dmg: Math.round(base * randFloat(0.93, 1.07)), crit };
}

function calcMagicDamage(
  attacker: BattleUnit,
  target: BattleUnit,
  mult = 1.0,
  targetCount = 1,
  extraCrit = 0
): { dmg: number; crit: boolean } {
  const effMatk = attacker.stats.matk * (attacker.matkBuffTurns > 0 ? 1.22 : 1.0);
  const spreadFactor = targetCount <= 1 ? 1.0 : clamp(1.04 - (targetCount - 1) * 0.085, 0.62, 1.0);
  let base = Math.max(effMatk * 0.28, effMatk - target.stats.mdef * 0.64) * 1.34 * mult * spreadFactor;

  if (attacker.petSkills.includes('h_moxin')) base *= 1.2;
  else if (attacker.petSkills.includes('l_moxin')) base *= 1.1;
  if (attacker.innerCore?.id === 'cuixinlang') {
    base *= 1 + 0.08 + (attacker.innerCore.level - 1) * 0.025; // 高级内丹【催心浪】法伤增幅！
  }
  if (attacker.trait === 'shunfa') {
    base *= 1.14; // 110灵性进阶特性【瞬法】实战法伤再增幅 +14%！
  }
  if (attacker.trait === 'zhengfeng' && (target.kind === 'pet' || target.isBoss)) {
    base *= 1.16; // 110灵性进阶特性【争锋】对敌宠/首领增伤 +16%！
  }

  const critChance = clamp(
    attacker.stats.mcritRate + extraCrit + (attacker.matkBuffTurns > 0 ? 0.12 : 0),
    0,
    0.85
  );
  const crit = Math.random() < critChance;
  if (crit) base *= 1.82;

  return { dmg: Math.round(base * randFloat(0.93, 1.07)), crit };
}

let isNightBattle = false;

export function resolveBattleTurn(
  session: BattleSession,
  playerOrders: Record<string, UnitOrder>,
  state: GameState
): BattleVfxEvent[] {
  isNightBattle = state.timeOfDay === 'night';
  const rawEvents: BattleVfxEvent[] = [];
  const pendingTriggers = new Map<string, string>();
  const events = {
    push(ev: BattleVfxEvent) {
      if (ev.damages && pendingTriggers.size > 0) {
        for (const d of ev.damages) {
          const lbl = pendingTriggers.get(d.targetId);
          if (lbl && !d.triggerLabel) {
            d.triggerLabel = lbl;
            pendingTriggers.delete(d.targetId);
          }
        }
      }
      rawEvents.push(ev);
    },
  };
  if (session.finished) return rawEvents;

  events.push({
    type: 'turn_start',
    logText: `━━━━━━ 第 ${session.turn} 回合 ━━━━━━`,
  });

  // Reset per-turn defend flags & apply defending orders upfront so speed doesn't break defend
  for (const u of session.units) {
    u.defending = false;
  }

  const finalOrders: Record<string, UnitOrder> = {};
  for (const u of session.units) {
    if (!u.alive) continue;
    if (u.side === 'ally' && !state.autoBattle && playerOrders[u.battleId]) {
      finalOrders[u.battleId] = playerOrders[u.battleId];
    } else {
      finalOrders[u.battleId] = chooseDefaultOrder(u, session, state);
    }
    if (finalOrders[u.battleId].type === 'defend') {
      u.defending = true;
    }
  }

  // Speed queue with classic ±5% 乱敏
  const queue = session.units
    .filter((u) => u.alive)
    .map((u) => ({ unit: u, rollSpd: u.stats.spd * randFloat(0.95, 1.05) }))
    .sort((a, b) => b.rollSpd - a.rollSpd);

  const ensureMetric = (u: BattleUnit): BattleUnitMetric => {
    if (!session.combatMetrics) session.combatMetrics = {};
    if (!session.combatMetrics[u.battleId]) {
      session.combatMetrics[u.battleId] = {
        battleId: u.battleId,
        name: u.name,
        spriteKey: u.spriteKey,
        side: u.side,
        kind: u.kind,
        dmg: 0,
        heal: 0,
        seals: 0,
      };
    }
    return session.combatMetrics[u.battleId];
  };

  let lastActionSignature = '';
  let currentActionChuqibuyi = false;
  const allyLingtaiAura = session.units.some((u) => u.side === 'ally' && u.alive && u.petSkills.includes('lingtai'));
  const enemyLingtaiAura = session.units.some((u) => u.side === 'enemy' && u.alive && u.petSkills.includes('lingtai'));

  const hitApply = (
    attacker: BattleUnit,
    target: BattleUnit,
    rawDamage: number,
    opts: { isMagic: boolean; crit?: boolean; lifestealRatio?: number }
  ) => {
    const lingtaiCritBonus =
      attacker.kind === 'pet' &&
      ((attacker.side === 'ally' && allyLingtaiAura) || (attacker.side === 'enemy' && enemyLingtaiAura)) &&
      !opts.crit &&
      Math.random() < 0.12;
    const boostedRaw = Math.round(rawDamage * (currentActionChuqibuyi ? 1.18 : 1) * (lingtaiCritBonus ? 1.65 : 1));
    const res = applyDamage(attacker, target, boostedRaw, { ...opts, crit: opts.crit || lingtaiCritBonus, formationMod: session.formationCounterMod });
    if (res.triggerLabel) pendingTriggers.set(target.battleId, res.triggerLabel);
    ensureMetric(attacker).dmg += res.damage;
    if (session.isWorldBoss && attacker.side === 'ally') {
      session.worldBossTotalDmg = (session.worldBossTotalDmg ?? 0) + res.damage;
    }
    return res;
  };

  const checkBattleEnd = (): boolean => {
    const allyAlive = session.units.some((u) => u.side === 'ally' && u.alive);
    const enemyAlive = session.units.some((u) => u.side === 'enemy' && u.alive);
    if (session.isWorldBoss) {
      const maxTurns = session.worldBossMaxTurns ?? 5;
      if (!enemyAlive || !allyAlive || session.turn > maxTurns) {
        session.finished = true;
        session.victory = true;
        const dmg = session.worldBossTotalDmg ?? 0;
        events.push({
          type: 'battle_end',
          victory: true,
          logText: `🔥 蚩尤魔尊 5 回合轰伤试炼结算！五开累计造成 ${dmg.toLocaleString()} 毁灭总伤！`,
        });
        return true;
      }
      return false;
    }
    if (!enemyAlive || !allyAlive) {
      session.finished = true;
      session.victory = allyAlive && !enemyAlive;
      events.push({
        type: 'battle_end',
        victory: session.victory,
        logText: session.victory
          ? `🎉 战斗胜利！我方成功通关「${session.encounterName}」！`
          : `💀 全军覆没……调整配速、装备与宝宝后再战！`,
      });
      return true;
    }
    return false;
  };

  for (const { unit: actor } of queue) {
    if (!actor.alive) continue;
    if (checkBattleEnd()) break;

    // Check resting (横扫千军后休息)
    if (actor.restingTurns > 0) {
      actor.restingTurns -= 1;
      events.push({
        type: 'status_msg',
        actorId: actor.battleId,
        logText: `${actor.name} 正在调息休息，本回合无法行动`,
      });
      continue;
    }

    const order = finalOrders[actor.battleId] ?? { actorId: actor.battleId, type: 'attack' };
    const actionSig = order.type === 'skill' || order.type === 'stunt' ? `${order.type}:${order.skillId ?? ''}` : order.type;
    currentActionChuqibuyi =
      actor.petSkills.includes('chuqibuyi') &&
      Boolean(order.skillId) &&
      actionSig !== lastActionSignature;
    if (order.type === 'skill' || order.type === 'stunt' || order.type === 'attack') {
      lastActionSignature = actionSig;
    }

    // Check sealed (allows item / defend / stunt? Classic XYQ allows items & defend when sealed by 失心/定身)
    if (actor.sealedTurns > 0 && (order.type === 'attack' || order.type === 'skill')) {
      events.push({
        type: 'status_msg',
        actorId: actor.battleId,
        logText: `🔒 ${actor.name} 处于封印状态，无法施展攻击或法术！`,
      });
      continue;
    }

    const foes = session.units.filter((u) => u.side !== actor.side && u.alive);
    const allies = session.units.filter((u) => u.side === actor.side && u.alive);
    const allSameSide = session.units.filter((u) => u.side === actor.side);
    if (foes.length === 0) {
      checkBattleEnd();
      break;
    }

    // 1) Defend
    if (order.type === 'defend') {
      events.push({
        type: 'defend',
        actorId: actor.battleId,
        logText: `🛡️ ${actor.name} 采取防御姿态`,
      });
      continue;
    }

    // 1.5) Summon backup pet mid-battle!
    if (order.type === 'summon' && actor.side === 'ally' && actor.kind === 'hero' && order.summonPetUid) {
      const pet = state.pets.find((p) => p.uid === order.summonPetUid);
      if (pet) {
        const sp = PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai;
        const activeMount = state.activeMount ?? 'xiangyun';
        const mountLv = state.mountLevels?.[activeMount] ?? 1;
        const pStats = computePetStats(pet, { id: activeMount, level: mountLv }, state.petBloodlines);
        const petBattleId = `ally_pet_${actor.slotIndex}`;
        const existingIdx = session.units.findIndex((u) => u.battleId === petBattleId);
        const newUnit: BattleUnit = {
          battleId: petBattleId,
          side: 'ally',
          kind: 'pet',
          row: 'front',
          slotIndex: actor.slotIndex,
          sourceId: pet.uid,
          name: pet.name,
          subtitle: `${pet.advanced ? '✨进阶 ' : ''}${pet.skills.length}技 ${sp.name}`,
          spriteKey: pet.speciesId === 'diting' && pet.name.includes('超级') ? 'pet_super_diting' : sp.spriteKey,
          dye: pet.dye,
          level: pet.level,
          speciesId: pet.speciesId,
          stats: pStats,
          hp: pStats.maxHp,
          mp: pStats.maxMp,
          rage: 0,
          alive: true,
          skills: pet.skills.filter((id) => PET_SKILLS[id]?.active),
          petSkills: [...pet.skills],
          innerCore: pet.innerCore ? { ...pet.innerCore } : undefined,
          trait: pet.advanced ? pet.trait : undefined,
          superBlessings: pet.superBlessings ? [...pet.superBlessings] : undefined,
          stunts: [],
          sealedTurns: 0,
          restingTurns: 0,
          defending: false,
          luohanTurns: 0,
          atkBuffTurns: 0,
          matkBuffTurns: 0,
          ownerBattleId: actor.battleId,
        };
        if (existingIdx >= 0) session.units[existingIdx] = newUnit;
        else session.units.push(newUnit);
        events.push({
          type: 'summon_pet',
          actorId: actor.battleId,
          targetIds: [petBattleId],
          skillName: `召唤·${pet.name}`,
          vfxStyle: 'buff',
          logText: `🐾 ${actor.name} 召唤替补神宠【${pet.name} (${pet.skills.length}技)】登场参战！`,
        });
        continue;
      }
    }

    // 2) Capture (Player Hero only)
    if (order.type === 'capture' && actor.side === 'ally') {
      const target = foes.find((f) => f.battleId === order.targetId && f.capturable) ?? foes.find((f) => f.capturable);
      if (!target || !target.speciesId) {
        events.push({
          type: 'status_msg',
          actorId: actor.battleId,
          logText: `${actor.name} 尝试捕捉，但场上没有可捕捉的目标`,
        });
        continue;
      }
      const hpRatio = target.hp / target.stats.maxHp;
      const catchChance = clamp(0.42 + (1 - hpRatio) * 0.5, 0.35, 0.92);
      const success = Math.random() < catchChance;
      if (success) {
        target.hp = 0;
        target.alive = false;
        const captured = createPet(target.speciesId, Math.max(55, target.level - 5), '战斗捕捉', {
          guaranteedSkills: target.petSkills.slice(0, 2),
          minSkills: 3,
        });
        session.capturedPets.push(captured);
        events.push({
          type: 'capture_attempt',
          actorId: actor.battleId,
          targetIds: [target.battleId],
          captureSuccess: true,
          capturedPet: captured,
          logText: `✨ ${actor.name} 抛出收妖灵绳，成功捕获了 ${captured.skills.length} 技能「${captured.name}」！`,
        });
      } else {
        events.push({
          type: 'capture_attempt',
          actorId: actor.battleId,
          targetIds: [target.battleId],
          captureSuccess: false,
          logText: `💨 ${actor.name} 捕捉 ${target.name} 失败，目标挣脱了束缚！（压低血线可大幅提升成功率）`,
        });
      }
      continue;
    }

    // 3) Items (金香玉 / 蓝药 / 九转回魂丹 / 五龙丹)
    if (order.type === 'item' && order.itemId && actor.side === 'ally') {
      const target =
        allSameSide.find((u) => u.battleId === order.targetId) ??
        (order.itemId === 'revivePill'
          ? allSameSide.find((u) => !u.alive) ?? actor
          : [...allies].sort((a, b) => a.hp / a.stats.maxHp - b.hp / b.stats.maxHp)[0] ?? actor);

      if (order.itemId === 'hpPill' && state.inventory.hpPills > 0 && target.alive) {
        state.inventory.hpPills -= 1;
        const heal = Math.round(target.stats.maxHp * 0.45 + 650);
        target.hp = Math.min(target.stats.maxHp, target.hp + heal);
        events.push({
          type: 'heal_cast',
          actorId: actor.battleId,
          targetIds: [target.battleId],
          skillName: '金香玉',
          vfxStyle: 'heal',
          damages: [{ targetId: target.battleId, amount: -heal, hpAfter: target.hp, mpAfter: target.mp }],
          logText: `💊 ${actor.name} 使用【金香玉】为 ${target.name} 恢复 ${heal} 气血`,
        });
        continue;
      }
      if (order.itemId === 'mpPill' && state.inventory.mpPills > 0 && target.alive) {
        state.inventory.mpPills -= 1;
        const mpGain = Math.round(target.stats.maxMp * 0.55 + 320);
        target.mp = Math.min(target.stats.maxMp, target.mp + mpGain);
        if (target.kind === 'hero') target.rage = clamp(target.rage + 35, 0, 150);
        events.push({
          type: 'buff_cast',
          actorId: actor.battleId,
          targetIds: [target.battleId],
          skillName: '蛇胆酒',
          vfxStyle: 'buff',
          logText: `🍶 ${actor.name} 饮下【蛇胆酒】，${target.name} 回复 ${mpGain} 魔法与 35 愤怒！`,
        });
        continue;
      }
      if (order.itemId === 'revivePill' && state.inventory.revivePills > 0) {
        state.inventory.revivePills -= 1;
        const reviveTarget = allSameSide.find((u) => !u.alive) ?? target;
        reviveTarget.alive = true;
        const heal = Math.round(reviveTarget.stats.maxHp * 0.45);
        reviveTarget.hp = Math.min(reviveTarget.stats.maxHp, Math.max(reviveTarget.hp, heal));
        events.push({
          type: 'revive',
          actorId: actor.battleId,
          targetIds: [reviveTarget.battleId],
          skillName: '九转回魂丹',
          vfxStyle: 'heal',
          damages: [{ targetId: reviveTarget.battleId, amount: -heal, revived: true, hpAfter: reviveTarget.hp, mpAfter: reviveTarget.mp }],
          logText: `🌟 ${actor.name} 祭出【九转回魂丹】，复活 ${reviveTarget.name} 并恢复 ${heal} 气血！`,
        });
        continue;
      }
      if (order.itemId === 'cleansePill' && state.inventory.cleansePills > 0 && target.alive) {
        state.inventory.cleansePills -= 1;
        target.sealedTurns = 0;
        events.push({
          type: 'buff_cast',
          actorId: actor.battleId,
          targetIds: [target.battleId],
          skillName: '五龙丹',
          vfxStyle: 'buff',
          logText: `🐉 ${actor.name} 为 ${target.name} 服下【五龙丹】，解除所有封印！`,
        });
        continue;
      }
    }

    // 4) Equipment Stunts (特技!)
    if (order.type === 'stunt' && order.skillId && STUNTS[order.skillId]) {
      const stunt = STUNTS[order.skillId];
      const cost = actor.hasFennu ? Math.round(stunt.rageCost * 0.8) : stunt.rageCost;
      if (actor.rage < cost) {
        events.push({
          type: 'status_msg',
          actorId: actor.battleId,
          logText: `⚠️ ${actor.name} 愤怒不足（需 ${cost}，当前 ${actor.rage}），改为普通攻击`,
        });
      } else {
        actor.rage -= cost;
        if (stunt.id === 'poxue') {
          const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
          const hits = [];
          for (let h = 0; h < 2; h++) {
            if (!target.alive) break;
            const { dmg, crit } = calcPhysDamage(actor, target, 1.15);
            const res = hitApply(actor, target, dmg, { isMagic: false, crit });
            hits.push({
              targetId: target.battleId,
              amount: res.damage,
              crit,
              godBless: res.godBless,
              killed: res.killed,
              hpAfter: target.hp,
              mpAfter: target.mp,
            });
          }
          events.push({
            type: 'melee_strike',
            actorId: actor.battleId,
            targetIds: [target.battleId],
            skillName: '特技·破血狂攻',
            vfxStyle: 'sweep',
            damages: hits,
            logText: `🔥 ${actor.name} 爆发【特技·破血狂攻】连斩 ${target.name}，共造成 ${hits.reduce((s, x) => s + x.amount, 0)} 伤害！`,
          });
          continue;
        }
        if (stunt.id === 'ruodian') {
          const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
          const { dmg, crit } = calcPhysDamage(actor, target, 1.38, 0.38, 0.12);
          const res = hitApply(actor, target, dmg, { isMagic: false, crit });
          events.push({
            type: 'melee_strike',
            actorId: actor.battleId,
            targetIds: [target.battleId],
            skillName: '特技·弱点击破',
            vfxStyle: 'slash',
            damages: [{ targetId: target.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: target.hp, mpAfter: target.mp }],
            logText: `⚔️ ${actor.name} 施展【弱点击破】洞穿 ${target.name} 防御，造成 ${res.damage}${crit ? ' 暴击' : ''} 伤害！`,
          });
          continue;
        }
        if (stunt.id === 'luohan') {
          for (const a of allies) a.luohanTurns = 3;
          events.push({
            type: 'buff_cast',
            actorId: actor.battleId,
            targetIds: allies.map((a) => a.battleId),
            skillName: '特技·罗汉金钟',
            vfxStyle: 'stunt',
            logText: `🔔 ${actor.name} 祭出神技【罗汉金钟】！己方全体承受法术伤害减半 3 回合！`,
          });
          continue;
        }
        if (stunt.id === 'jingqing') {
          const heals = allies.map((a) => {
            a.sealedTurns = 0;
            const h = Math.round(a.stats.maxHp * 0.2);
            a.hp = Math.min(a.stats.maxHp, a.hp + h);
            return { targetId: a.battleId, amount: -h, hpAfter: a.hp, mpAfter: a.mp };
          });
          events.push({
            type: 'heal_cast',
            actorId: actor.battleId,
            targetIds: allies.map((a) => a.battleId),
            skillName: '特技·晶清诀',
            vfxStyle: 'stunt',
            damages: heals,
            logText: `💎 ${actor.name} 施展神技【晶清诀】！己方全体解封并恢复大量气血！`,
          });
          continue;
        }
        if (stunt.id === 'sihai') {
          const heals = allies.map((a) => {
            const h = Math.round(a.stats.maxHp * 0.26);
            a.hp = Math.min(a.stats.maxHp, a.hp + h);
            return { targetId: a.battleId, amount: -h, hpAfter: a.hp, mpAfter: a.mp };
          });
          events.push({
            type: 'heal_cast',
            actorId: actor.battleId,
            targetIds: allies.map((a) => a.battleId),
            skillName: '特技·四海升平',
            vfxStyle: 'heal',
            damages: heals,
            logText: `🌊 ${actor.name} 施展【四海升平】，全体恢复 26% 气血！`,
          });
          continue;
        }
        if (stunt.id === 'shuiqing') {
          const t = allies.find((a) => a.battleId === order.targetId) ?? allies.find((a) => a.sealedTurns > 0) ?? actor;
          t.sealedTurns = 0;
          events.push({
            type: 'buff_cast',
            actorId: actor.battleId,
            targetIds: [t.battleId],
            skillName: '特技·水清诀',
            vfxStyle: 'buff',
            logText: `💧 ${actor.name} 对 ${t.name} 施展【水清诀】，清除了封印状态！`,
          });
          continue;
        }
        if (stunt.id === 'yeshou') {
          const t = allies.find((a) => a.battleId === order.targetId) ?? allies.find((a) => a.school === 'datang') ?? actor;
          t.atkBuffTurns = 4;
          events.push({
            type: 'buff_cast',
            actorId: actor.battleId,
            targetIds: [t.battleId],
            skillName: '特技·野兽之力',
            vfxStyle: 'buff',
            logText: `🦁 ${actor.name} 对 ${t.name} 施展【野兽之力】，物理伤害 +20%！`,
          });
          continue;
        }
        if (stunt.id === 'cihang') {
          const healed = [];
          for (const a of allSameSide) {
            if (a.battleId === actor.battleId) continue;
            const wasDead = !a.alive;
            a.alive = true;
            a.hp = a.stats.maxHp;
            healed.push({ targetId: a.battleId, amount: -a.stats.maxHp, revived: wasDead, hpAfter: a.hp, mpAfter: a.mp });
          }
          actor.hp = Math.max(1, Math.round(actor.stats.maxHp * 0.1));
          events.push({
            type: 'revive',
            actorId: actor.battleId,
            targetIds: healed.map((x) => x.targetId),
            skillName: '特技·慈航普度',
            vfxStyle: 'stunt',
            damages: healed,
            logText: `✨ ${actor.name} 舍身施展【慈航普度】，逆转战局满血复活全部队友！`,
          });
          continue;
        }
      }
    }

    // 5) Hero & Pet Skills
    if (order.type === 'skill' && order.skillId) {
      const hs = HERO_SKILLS[order.skillId];
      const ps = PET_SKILLS[order.skillId];

      // --- Hero School Skills ---
      if (hs) {
        if (actor.mp < hs.mpCost) {
          events.push({
            type: 'status_msg',
            actorId: actor.battleId,
            logText: `💧 ${actor.name} 法力不足，无法施放【${hs.name}】`,
          });
          continue;
        }

        // 大唐：横扫千军
        if (hs.id === 'hengsao') {
          if (actor.hp < actor.stats.maxHp * 0.5) {
            // Fallback to normal attack if HP < 50%
            const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
            const { dmg, crit } = calcPhysDamage(actor, target, 1.0);
            const res = hitApply(actor, target, dmg, { isMagic: false, crit });
            events.push({
              type: 'melee_strike',
              actorId: actor.battleId,
              targetIds: [target.battleId],
              skillName: '普通攻击',
              vfxStyle: 'slash',
              damages: [{ targetId: target.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: target.hp, mpAfter: target.mp }],
              logText: `${actor.name} 气血不足50%无法横扫，改为平砍 ${target.name} 造成 ${res.damage} 伤害`,
            });
            continue;
          }
          const hpCost = Math.round(actor.stats.maxHp * 0.1);
          actor.hp = Math.max(1, actor.hp - hpCost);
          actor.restingTurns = 1;
          const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
          const mults = [0.86, 1.08, 1.32];
          const hasGanjiang = (actor.meridians ?? []).includes('dt_ganjiang');
          const hits = [];
          for (let i = 0; i < mults.length; i++) {
            const m = mults[i];
            if (!target.alive) break;
            const { dmg, crit } = calcPhysDamage(actor, target, m, 0, i === 2 && hasGanjiang ? 1.0 : 0.05);
            const res = hitApply(actor, target, dmg, { isMagic: false, crit });
            if (res.killed && (actor.meridians ?? []).includes('dt_shixue')) {
              actor.hp = Math.min(actor.stats.maxHp, actor.hp + Math.round(actor.stats.maxHp * 0.15));
              actor.rage = clamp(actor.rage + 20, 0, 150);
            }
            hits.push({
              targetId: target.battleId,
              amount: res.damage,
              crit,
              godBless: res.godBless,
              killed: res.killed,
              hpAfter: target.hp,
              mpAfter: target.mp,
            });
          }
          events.push({
            type: 'melee_strike',
            actorId: actor.battleId,
            targetIds: [target.battleId],
            skillName: '横扫千军',
            vfxStyle: 'sweep',
            damages: hits,
            logText: `⚔️ ${actor.name} 祭出【横扫千军】三连斩 ${target.name}，打出 [${hits.map((h) => h.amount + (h.crit ? '暴!' : '')).join(' / ')}] 爆炸伤害！`,
          });
          continue;
        }

        actor.mp = Math.max(0, actor.mp - hs.mpCost);

        // 大唐：破釜沉舟 / 后发制人
        if (hs.id === 'pofu' || hs.id === 'houfa') {
          const pofuTargets = hs.id === 'pofu' && (actor.meridians ?? []).includes('dt_wushuang') ? 4 : hs.targets;
          const targets = pickMultiTargets(order.targetId, foes, pofuTargets);
          const dmgs = targets.map((t) => {
            const { dmg, crit } = calcPhysDamage(actor, t, hs.id === 'houfa' ? 1.42 : 0.96, 0, hs.id === 'houfa' ? 0.2 : 0);
            const res = hitApply(actor, t, dmg, { isMagic: false, crit });
            return { targetId: t.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: t.hp, mpAfter: t.mp };
          });
          if (hs.id === 'houfa') actor.defending = true;
          events.push({
            type: 'melee_strike',
            actorId: actor.battleId,
            targetIds: targets.map((t) => t.battleId),
            skillName: hs.name,
            vfxStyle: 'slash',
            damages: dmgs,
            logText: `💥 ${actor.name} 施展【${hs.name}】攻击 ${targets.length} 个目标，总伤 ${dmgs.reduce((s, d) => s + d.amount, 0)}！`,
          });
          continue;
        }

        // 龙宫 / 魔王 / 方寸五雷咒
        if (hs.category === 'magic') {
          const meds = actor.meridians ?? [];
          let tCount = hs.targets;
          if (hs.id === 'longjuan' && meds.includes('lg_longhun')) tCount = 6;
          if (hs.id === 'feisha' && meds.includes('mw_feisha')) tCount = 5;
          if (hs.id === 'wulei' && meds.includes('fc_leidong')) tCount = 3;

          const targets = pickMultiTargets(order.targetId, foes, tCount);
          const extraCrit =
            (hs.id === 'feisha' ? 0.12 + (meds.includes('mw_feisha') ? 0.1 : 0) : hs.id === 'sanmei' ? 0.18 : 0);
          const mult =
            hs.id === 'longteng' || hs.id === 'sanmei'
              ? 1.38
              : hs.id === 'longyin'
              ? 0.62
              : hs.id === 'wulei'
              ? 1.2 * (meds.includes('fc_leidong') ? 1.25 : 1)
              : 1.05;
          const vfxStyle =
            hs.school === 'longgong'
              ? 'water'
              : hs.school === 'mowang'
              ? 'fire'
              : 'thunder';

          const dmgs = targets.map((t) => {
            const { dmg, crit } = calcMagicDamage(actor, t, mult, targets.length, extraCrit);
            const res = hitApply(actor, t, dmg, { isMagic: true, crit });
            if (hs.id === 'longyin') {
              t.mp = Math.max(0, t.mp - Math.round(90 + actor.level * 1.8));
            }
            return { targetId: t.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: t.hp, mpAfter: t.mp };
          });
          if (meds.includes('mw_lieyan') && dmgs.length > 0 && actor.alive) {
            const healSelf = Math.round(Math.max(...dmgs.map((d) => d.amount)) * 0.15);
            actor.hp = Math.min(actor.stats.maxHp, actor.hp + healSelf);
          }
          events.push({
            type: 'magic_cast',
            actorId: actor.battleId,
            targetIds: targets.map((t) => t.battleId),
            skillName: hs.name,
            vfxStyle,
            damages: dmgs,
            logText: `${hs.icon} ${actor.name} 施放【${hs.name}】轰击 ${targets.length} 个目标，最高 ${Math.max(...dmgs.map((d) => d.amount))} 伤${dmgs.some((d) => d.crit) ? '（法暴！）' : ''}！`,
          });
          continue;
        }

        // 方寸山：失心符 / 定身符
        if (hs.category === 'seal') {
          const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
          const baseHit = hs.id === 'dingshen' ? 0.78 : 0.7;
          const hitProb = clamp(baseHit + actor.stats.sealHit - target.stats.sealRes, 0.2, 0.92);
          const landed = !target.petSkills.includes('l_guihun') && !target.petSkills.includes('lingtai') && Math.random() < hitProb;
          if (landed) {
            target.sealedTurns = hs.id === 'shixin' ? 3 : 2;
            ensureMetric(actor).seals += 1;
          }
          events.push({
            type: 'seal_cast',
            actorId: actor.battleId,
            targetIds: [target.battleId],
            skillName: hs.name,
            vfxStyle: 'seal',
            damages: [{ targetId: target.battleId, amount: 0, sealed: landed, miss: !landed, hpAfter: target.hp, mpAfter: target.mp }],
            logText: landed
              ? `📜 ${actor.name} 祭出【${hs.name}】精准封印了 ${target.name}（${target.sealedTurns} 回合）！`
              : `💨 ${actor.name} 对 ${target.name} 施展【${hs.name}】，可惜被对手抵抗了！`,
          });
          continue;
        }

        // 化生寺：推气过宫 / 我佛慈悲
        if (hs.category === 'heal') {
          if (hs.id === 'wofo') {
            const deadTarget = allSameSide.find((u) => u.battleId === order.targetId && !u.alive) ?? allSameSide.find((u) => !u.alive);
            const target = deadTarget ?? allSameSide.find((u) => u.battleId === order.targetId) ?? allies[0];
            const wasDead = !target.alive;
            target.alive = true;
            const reviveRatio = (actor.meridians ?? []).includes('hs_renxin') ? 0.8 : 0.48;
            const heal = Math.round(target.stats.maxHp * (wasDead ? reviveRatio : 0.35) + actor.stats.matk * 0.45);
            target.hp = Math.min(target.stats.maxHp, (wasDead ? 0 : target.hp) + heal);
            ensureMetric(actor).heal += heal;
            events.push({
              type: wasDead ? 'revive' : 'heal_cast',
              actorId: actor.battleId,
              targetIds: [target.battleId],
              skillName: '我佛慈悲',
              vfxStyle: 'heal',
              damages: [{ targetId: target.battleId, amount: -heal, revived: wasDead, hpAfter: target.hp, mpAfter: target.mp }],
              logText: wasDead
                ? `🙏 ${actor.name} 念诵【我佛慈悲】，渡化复活 ${target.name} 并恢复 ${heal} 气血！`
                : `🪷 ${actor.name} 对 ${target.name} 施展【我佛慈悲】，恢复 ${heal} 气血`,
            });
            continue;
          }
          const targets = pickMultiTargets(order.targetId, allies, hs.targets, true);
          const hasCibei = (actor.meridians ?? []).includes('hs_cibei');
          const heals = targets.map((t) => {
            const baseHeal = Math.round(320 + actor.level * 7.5 + actor.stats.matk * 0.45);
            const critHeal = hasCibei && Math.random() < 0.38;
            const heal = critHeal ? Math.round(baseHeal * 1.8) : baseHeal;
            t.hp = Math.min(t.stats.maxHp, t.hp + heal);
            ensureMetric(actor).heal += heal;
            return { targetId: t.battleId, amount: -heal, crit: critHeal, hpAfter: t.hp, mpAfter: t.mp };
          });
          events.push({
            type: 'heal_cast',
            actorId: actor.battleId,
            targetIds: targets.map((t) => t.battleId),
            skillName: '推气过宫',
            vfxStyle: 'heal',
            damages: heals,
            logText: `🪷 ${actor.name} 施放【推气过宫】，为 ${targets.length} 名队友各回复约 ${Math.abs(heals[0]?.amount ?? 0)} 气血！`,
          });
          continue;
        }

        // Buffs: 金刚护法 / 牛劲
        if (hs.category === 'buff') {
          if (hs.id === 'niujin') {
            actor.matkBuffTurns = 4;
            events.push({
              type: 'buff_cast',
              actorId: actor.battleId,
              targetIds: [actor.battleId],
              skillName: '牛劲',
              vfxStyle: 'buff',
              logText: `🐂 ${actor.name} 运起【牛劲】，法伤+22%、法暴+12%，持续 4 回合！`,
            });
          } else {
            const targets = pickMultiTargets(order.targetId, allies, hs.targets);
            for (const t of targets) t.atkBuffTurns = 4;
            events.push({
              type: 'buff_cast',
              actorId: actor.battleId,
              targetIds: targets.map((t) => t.battleId),
              skillName: '金刚护法',
              vfxStyle: 'buff',
              logText: `🛡️ ${actor.name} 为 ${targets.length} 名队友加持【金刚护法】，物理伤害 +20%！`,
            });
          }
          continue;
        }
      }

      // --- Pet Active Skills (泰山压顶 / 地狱烈火 / 善恶有报 / 力劈华山 / 落岩) ---
      if (ps && ps.active) {
        const mpCost = actor.petSkills.includes('l_huigen') ? Math.round((ps.mpCost ?? 30) * 0.75) : ps.mpCost ?? 30;
        if (actor.mp >= mpCost) {
          actor.mp -= mpCost;

          if (ps.id === 'shane') {
            const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
            const isEvil = Math.random() < 0.75;
            if (isEvil) {
              const { dmg, crit } = calcPhysDamage(actor, target, 1.92);
              const ls = actor.petSkills.includes('h_xixue') ? 0.3 : actor.petSkills.includes('l_xixue') ? 0.2 : 0;
              const res = hitApply(actor, target, dmg, { isMagic: false, crit, lifestealRatio: ls });
              events.push({
                type: 'melee_strike',
                actorId: actor.battleId,
                targetIds: [target.battleId],
                skillName: '善恶有报·恶报',
                vfxStyle: 'sweep',
                damages: [{ targetId: target.battleId, amount: res.damage, crit, lifesteal: res.lifesteal, godBless: res.godBless, killed: res.killed, hpAfter: target.hp, mpAfter: target.mp }],
                logText: `😈 ${actor.name} 触发【善恶有报·恶报】暴击斩杀 ${target.name}，打出 ${res.damage}${crit ? ' 必杀' : ''} 巨伤！`,
              });
            } else {
              const heal = Math.round(target.stats.maxHp * 0.12 + 220);
              target.hp = Math.min(target.stats.maxHp, target.hp + heal);
              events.push({
                type: 'heal_cast',
                actorId: actor.battleId,
                targetIds: [target.battleId],
                skillName: '善恶有报·善报',
                vfxStyle: 'heal',
                damages: [{ targetId: target.battleId, amount: -heal, hpAfter: target.hp, mpAfter: target.mp }],
                logText: `😅 ${actor.name} 触发【善恶有报·善报】，反手给 ${target.name} 奶了 ${heal} 气血！`,
              });
            }
            continue;
          }

          if (ps.id === 'lipi') {
            const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
            const atkGap = Math.max(0, actor.stats.atk - target.stats.atk * 0.75);
            const bonusMult = clamp(1.25 + atkGap / Math.max(400, actor.stats.atk), 1.25, 2.15);
            const { dmg, crit } = calcPhysDamage(actor, target, bonusMult);
            const ls = actor.petSkills.includes('h_xixue') ? 0.3 : actor.petSkills.includes('l_xixue') ? 0.2 : 0;
            const res = hitApply(actor, target, dmg, { isMagic: false, crit, lifestealRatio: ls });
            events.push({
              type: 'melee_strike',
              actorId: actor.battleId,
              targetIds: [target.battleId],
              skillName: '力劈华山',
              vfxStyle: 'sweep',
              damages: [{ targetId: target.battleId, amount: res.damage, crit, lifesteal: res.lifesteal, godBless: res.godBless, killed: res.killed, hpAfter: target.hp, mpAfter: target.mp }],
              logText: `🪓 ${actor.name} 劈出【力劈华山】重创 ${target.name}，造成 ${res.damage}${crit ? ' 暴击' : ''} 毁灭伤害！`,
            });
            continue;
          }

          if (ps.id === 'dangtou') {
            const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
            const hpPct = target.hp / Math.max(1, target.stats.maxHp);
            const sweetSpot = hpPct >= 0.35 && hpPct <= 0.75;
            const { dmg, crit } = calcPhysDamage(actor, target, sweetSpot ? 2.35 : 1.72, 0.15, sweetSpot ? 0.25 : 0.08);
            const ls = actor.petSkills.includes('h_xixue') ? 0.3 : actor.petSkills.includes('l_xixue') ? 0.2 : 0;
            const res = hitApply(actor, target, dmg, { isMagic: false, crit, lifestealRatio: ls });
            events.push({
              type: 'melee_strike',
              actorId: actor.battleId,
              targetIds: [target.battleId],
              skillName: sweetSpot ? '当头一棒·绝杀' : '当头一棒',
              vfxStyle: 'sweep',
              damages: [{ targetId: target.battleId, amount: res.damage, crit, lifesteal: res.lifesteal, godBless: res.godBless, killed: res.killed, hpAfter: target.hp, mpAfter: target.mp }],
              logText: `🐵 ${actor.name} 抡起金箍棒祭出【当头一棒】${sweetSpot ? '（血线触发双倍绝杀！）' : ''}重砸 ${target.name}，打出 ${res.damage}${crit ? ' 暴击' : ''} 巨伤！`,
            });
            continue;
          }

          // 核武谛听神技【观照万象】：单回合连续轰出泰山压顶 + 地狱烈火 + 水漫金山 + 奔雷咒四轮群法风暴！
          if (ps.id === 'guanzhao') {
            const wheels: Array<{ label: string; style: 'rock' | 'fire' | 'water' | 'thunder' }> = [
              { label: '观照万象·泰山压顶', style: 'rock' },
              { label: '观照万象·地狱烈火', style: 'fire' },
              { label: '观照万象·水漫金山', style: 'water' },
              { label: '观照万象·奔雷咒', style: 'thunder' },
            ];
            for (const w of wheels) {
              const curFoes = session.units.filter((u) => u.side !== actor.side && u.alive);
              if (curFoes.length === 0) break;
              const wheelTargets = pickMultiTargets(order.targetId, curFoes, 3);
              const dmgs = wheelTargets.map((t) => {
                const { dmg, crit } = calcMagicDamage(actor, t, 0.78, wheelTargets.length, 0.08);
                const res = hitApply(actor, t, dmg, { isMagic: true, crit });
                return { targetId: t.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: t.hp, mpAfter: t.mp };
              });
              events.push({
                type: 'magic_cast',
                actorId: actor.battleId,
                targetIds: wheelTargets.map((t) => t.battleId),
                skillName: w.label,
                vfxStyle: w.style,
                damages: dmgs,
                logText: `👁️ ${actor.name} 引爆【${w.label}】${actor.petSkills.includes('xumi') ? '(须弥)' : ''}${currentActionChuqibuyi ? '(出其!)' : ''}，最高轰出 ${Math.max(...dmgs.map((d) => d.amount))} 巨伤！`,
              });
            }
            continue;
          }

          // 超级神龙神技【龙魂啸天】：4 目标九天金龙啸击 + 25%暴击 + 20%吸血续航！
          if (ps.id === 'longhun_xiao') {
            const targets = pickMultiTargets(order.targetId, foes, 4);
            let sumDmg = 0;
            const dmgs = targets.map((t) => {
              const { dmg, crit } = calcMagicDamage(actor, t, 1.18, targets.length, 0.25);
              const res = hitApply(actor, t, dmg, { isMagic: true, crit });
              sumDmg += res.damage;
              return { targetId: t.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: t.hp, mpAfter: t.mp };
            });
            const healSelf = Math.round(sumDmg * 0.2);
            if (actor.alive && healSelf > 0) {
              actor.hp = Math.min(actor.stats.maxHp, actor.hp + healSelf);
              ensureMetric(actor).heal += healSelf;
            }
            events.push({
              type: 'magic_cast',
              actorId: actor.battleId,
              targetIds: targets.map((t) => t.battleId),
              skillName: '龙魂啸天',
              vfxStyle: 'fire',
              damages: dmgs,
              logText: `🐉 ${actor.name} 啸出【龙魂啸天】轰击 ${targets.length} 个目标（最高 ${Math.max(...dmgs.map((d) => d.amount))} 伤，龙魂回血 +${healSelf}）！`,
            });
            continue;
          }

          // Group/Single Pet Magic (泰山压顶 / 地狱烈火 / 水漫金山 / 奔雷咒 / 落岩) + 高级法术连击!
          const targets = pickMultiTargets(order.targetId, foes, ps.targets ?? 3);
          const vfxStyle =
            ps.id === 'taishan'
              ? 'rock'
              : ps.id === 'liehuo'
              ? 'fire'
              : ps.id === 'shuiman'
              ? 'water'
              : ps.id === 'benlei'
              ? 'thunder'
              : 'rock';
          const castOnce = (powerMult: number, label: string) => {
            const aliveTargets = targets.filter((t) => t.alive);
            if (aliveTargets.length === 0) return;
            const dmgs = aliveTargets.map((t) => {
              const { dmg, crit } = calcMagicDamage(actor, t, powerMult, aliveTargets.length);
              const res = hitApply(actor, t, dmg, { isMagic: true, crit });
              return { targetId: t.battleId, amount: res.damage, crit, godBless: res.godBless, killed: res.killed, hpAfter: t.hp, mpAfter: t.mp };
            });
            events.push({
              type: 'magic_cast',
              actorId: actor.battleId,
              targetIds: aliveTargets.map((t) => t.battleId),
              skillName: label,
              vfxStyle,
              damages: dmgs,
              logText: `🪨 ${actor.name} 施放【${label}】${actor.petSkills.includes('xumi') ? '(须弥)' : ''}${currentActionChuqibuyi ? '(出其不意+18%!)' : ''} 轰击 ${aliveTargets.length} 目标，最高 ${Math.max(...dmgs.map((d) => d.amount))} 伤！`,
            });
          };

          castOnce(1.06, ps.name);
          if (actor.petSkills.includes('h_falian') && Math.random() < 0.32 && targets.some((t) => t.alive)) {
            castOnce(0.58, `${ps.name}·法连`);
          }
          continue;
        }
      }
    }

    // 6) Basic Melee Attack (with 高级连击 / 高级吸血 / 高级必杀!)
    const target = foes.find((f) => f.battleId === order.targetId) ?? foes[0];
    const hasHighCombo = actor.petSkills.includes('h_lianji');
    const hasLowCombo = actor.petSkills.includes('l_lianji');
    const comboTriggered = (hasHighCombo && Math.random() < 0.55) || (hasLowCombo && Math.random() < 0.45);
    const hitCount = comboTriggered ? 2 : 1;
    const hitMult = hasHighCombo ? 0.88 : hasLowCombo ? 0.8 : 1.0;
    const lifestealRatio = actor.petSkills.includes('h_xixue') ? 0.3 : actor.petSkills.includes('l_xixue') ? 0.2 : 0;

    const hits = [];
    for (let h = 0; h < hitCount; h++) {
      if (!target.alive) break;
      const { dmg, crit } = calcPhysDamage(actor, target, hitMult);
      const res = hitApply(actor, target, dmg, { isMagic: false, crit, lifestealRatio });
      hits.push({
        targetId: target.battleId,
        amount: res.damage,
        crit,
        lifesteal: res.lifesteal,
        godBless: res.godBless,
        killed: res.killed,
        hpAfter: target.hp,
        mpAfter: target.mp,
      });
    }
    const hasShixuefan = (actor.fabao ?? []).includes('shixuefan');
    const shixueProc = hasShixuefan && target.alive && Math.random() < 0.24;
    if (shixueProc) {
      const { dmg, crit } = calcPhysDamage(actor, target, 0.85);
      const res = hitApply(actor, target, dmg, { isMagic: false, crit, lifestealRatio });
      hits.push({
        targetId: target.battleId,
        amount: res.damage,
        crit,
        lifesteal: res.lifesteal,
        godBless: res.godBless,
        killed: res.killed,
        hpAfter: target.hp,
        mpAfter: target.mp,
      });
    }
    events.push({
      type: 'melee_strike',
      actorId: actor.battleId,
      targetIds: [target.battleId],
      skillName: shixueProc ? '嗜血幡·追击' : comboTriggered ? '连击' : '攻击',
      vfxStyle: 'slash',
      damages: hits,
      logText: `🗡️ ${actor.name} 攻击 ${target.name}${shixueProc ? '（触发法宝【嗜血幡】追击！）' : comboTriggered ? '（触发连击！）' : ''}，造成 ${hits.map((h) => h.amount + (h.crit ? '暴!' : '')).join(' + ')} 伤害`,
    });
  }

  // Sprint 54: Immortal Child Live Companion Aid Proc (六艺神童助阵特效!)
  if (!session.finished && state?.child?.adopted) {
    const totalArts = Object.values(state.child.arts ?? {}).reduce((s, v) => s + (v ?? 0), 0);
    if (totalArts >= 24 && Math.random() < 0.3) {
      const chDef = CHILD_PATHS[state.child.pathId];
      const aliveAllies = session.units.filter((u) => u.side === 'ally' && u.alive);
      const aliveFoes = session.units.filter((u) => u.side === 'enemy' && u.alive);
      const anchor = aliveAllies[0];
      if (anchor && aliveFoes.length > 0) {
        if (state.child.pathId === 'huangdi') {
          const hurt = [...aliveAllies].sort((a, b) => a.hp / a.stats.maxHp - b.hp / b.stats.maxHp)[0];
          if (hurt) {
            const healAmt = Math.round(hurt.stats.maxHp * (0.14 + (totalArts / 60) * 0.08));
            hurt.hp = Math.min(hurt.stats.maxHp, hurt.hp + healAmt);
            ensureMetric(anchor).heal += healAmt;
            events.push({
              type: 'heal_cast',
              actorId: anchor.battleId,
              targetIds: [hurt.battleId],
              skillName: chDef.combatSkill,
              vfxStyle: 'heal',
              damages: [{ targetId: hurt.battleId, amount: -healAmt, triggerLabel: '👶皇帝内经!', hpAfter: hurt.hp, mpAfter: hurt.mp }],
              logText: `✨ 五开神童【${state.child.name}】灵光助阵施展【皇帝内经】，为 ${hurt.name} 回复 +${healAmt} 气血！`,
            });
          }
        } else {
          const foe = aliveFoes.find((f) => f.isBoss) ?? aliveFoes[0];
          const rawDmg = Math.round((anchor.stats.atk + anchor.stats.matk) * (0.38 + (totalArts / 60) * 0.25));
          const res = hitApply(anchor, foe, rawDmg, { isMagic: state.child.pathId === 'mojin', crit: Math.random() < 0.32 });
          events.push({
            type: 'magic_cast',
            actorId: anchor.battleId,
            targetIds: [foe.battleId],
            skillName: chDef.combatSkill,
            vfxStyle: state.child.pathId === 'mojin' ? 'fire' : 'rock',
            damages: [{ targetId: foe.battleId, amount: res.damage, crit: true, triggerLabel: chDef.combatSkill + '!', godBless: res.godBless, killed: res.killed, hpAfter: foe.hp, mpAfter: foe.mp }],
            logText: `${chDef.icon} 五开神童【${state.child.name}】飞身助阵祭出【${chDef.combatSkill}】，重创 ${foe.name} 打出 ${res.damage} 伤害！`,
          });
        }
      }
    }
  }

  // End-of-turn status ticks
  if (!session.finished) {
    for (const u of session.units) {
      if (!u.alive) continue;
      if (u.sealedTurns > 0) u.sealedTurns -= 1;
      if (u.luohanTurns > 0) u.luohanTurns -= 1;
      if (u.atkBuffTurns > 0) u.atkBuffTurns -= 1;
      if (u.matkBuffTurns > 0) u.matkBuffTurns -= 1;
      if (u.petSkills.includes('l_mingxiang')) {
        u.mp = Math.min(u.stats.maxMp, u.mp + 35);
      }
      if ((u.meridians ?? []).includes('lg_longxiao')) {
        u.mp = Math.min(u.stats.maxMp, u.mp + Math.round(u.stats.maxMp * 0.08));
      }
      if (u.kind === 'hero') {
        const towerBonus = (u.fabao ?? []).includes('xuanhuota') ? 14 : 0;
        const luoyuLv = u.side === 'ally' ? (state?.tier4Fabaos?.luoyujinqian ?? 0) : 0;
        const luoyuBonus = luoyuLv > 0 ? 4 + Math.floor(luoyuLv / 2) : 0;
        u.rage = clamp(u.rage + 5 + towerBonus + luoyuBonus, 0, 150);
        if (u.side === 'ally' && (state?.pillAlchemy?.unlockedElixirs?.length ?? 0) >= 6 && u.hp < u.stats.maxHp) {
          u.hp = Math.min(u.stats.maxHp, u.hp + Math.round(u.stats.maxHp * 0.04));
        }
      }
    }
    session.turn += 1;
    checkBattleEnd();
  }

  for (const ev of rawEvents) {
    session.log.push(ev.logText);
  }
  if (session.log.length > 80) {
    session.log = session.log.slice(-80);
  }

  return rawEvents;
}

export function getSchoolBadge(school?: BattleUnit['school']): { name: string; color: string } {
  if (!school) return { name: '召唤兽', color: '#94a3b8' };
  const s = SCHOOLS[school];
  return { name: s.name, color: s.color };
}
