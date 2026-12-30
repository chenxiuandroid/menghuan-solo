import {
  AchievementMilestoneDef,
  AntiqueDef,
  BattleEncounterDef,
  BiwuRoundDef,
  CardCodexDef,
  CelestialStarDef,
  ChildPathDef,
  ChildPathId,
  ClanHouseDef,
  ClanVirtueDef,
  CookingDishDef,
  CookingDishId,
  CostumeDef,
  CostumeId,
  DailyActivityChestDef,
  DamingFloorDef,
  DishaStarDef,
  ElixirDef,
  EmoteId,
  Equip160TraitDef,
  Equip160TraitId,
  EquipSetDef,
  EquipSetId,
  EquipSlot,
  FabaoDef,
  FabaoId,
  FormationId,
  GemType,
  GuildSkillDef,
  GuildSkillId,
  GuildWarNodeDef,
  HeroSkillDef,
  HonorRankDef,
  HuashengTierDef,
  JianhuiRankDef,
  LingShiSlot,
  LingShiStatKey,
  LingxiJadeType,
  MeridianNodeDef,
  MountDef,
  MountId,
  PetArenaTierDef,
  PetBloodlineDef,
  PetDyeId,
  PetGearSetId,
  PetInnerCoreDef,
  PetInnerCoreId,
  PetSkillDef,
  PetSpeciesDef,
  PetTraitDef,
  PetTraitId,
  QianyuanOrbDef,
  RunestoneComboDef,
  RunestoneComboId,
  SacredTomeDef,
  SchoolArtifactDef,
  SchoolChiefDef,
  SchoolId,
  ShengSiJieFloorDef,
  ZodiacSpiritDef,
  SixArtDef,
  SpecialEffectDef,
  SpiritRingSetDef,
  SpiritRingSetId,
  SquadDyeThemeDef,
  StuntDef,
  SwornPresetDef,
  Tier4FabaoDef,
  Tier4FabaoId,
  TempTalismanDef,
  TradeCityDef,
  TradeGoodDef,
  TransformCardId,
  WeaponSoulDef,
  WorldMapId,
  ZhonglingSetDef,
  ZhonglingSetId,
} from './types.js';

export const SCHOOLS: Record<
  SchoolId,
  {
    id: SchoolId;
    name: string;
    role: string;
    color: string;
    spriteKey: string;
    defaultName: string;
    defaultBuild: { vit: number; mag: number; str: number; end: number; agi: number };
    growthFactor: {
      hpPerVit: number;
      mpPerMag: number;
      atkPerStr: number;
      matkPerMag: number;
      defPerEnd: number;
      spdPerAgi: number;
    };
  }
> = {
  datang: {
    id: 'datang',
    name: '大唐官府',
    role: '物理点杀',
    color: '#e8b959',
    spriteKey: 'hero_jianxia',
    defaultName: '剑侠客',
    defaultBuild: { vit: 15, mag: 10, str: 45, end: 15, agi: 15 },
    growthFactor: { hpPerVit: 5.4, mpPerMag: 2.5, atkPerStr: 0.78, matkPerMag: 0.65, defPerEnd: 1.5, spdPerAgi: 0.72 },
  },
  longgong: {
    id: 'longgong',
    name: '东海龙宫',
    role: '群法面伤',
    color: '#4ea8f0',
    spriteKey: 'hero_longtai',
    defaultName: '龙太子',
    defaultBuild: { vit: 15, mag: 50, str: 10, end: 15, agi: 10 },
    growthFactor: { hpPerVit: 4.9, mpPerMag: 3.4, atkPerStr: 0.62, matkPerMag: 0.82, defPerEnd: 1.6, spdPerAgi: 0.7 },
  },
  fangcun: {
    id: 'fangcun',
    name: '方寸山',
    role: '高速封控',
    color: '#b47bf5',
    spriteKey: 'hero_fangcun',
    defaultName: '逍遥生',
    defaultBuild: { vit: 22, mag: 12, str: 10, end: 22, agi: 34 },
    growthFactor: { hpPerVit: 5.2, mpPerMag: 2.8, atkPerStr: 0.65, matkPerMag: 0.7, defPerEnd: 1.5, spdPerAgi: 0.78 },
  },
  huasheng: {
    id: 'huasheng',
    name: '化生寺',
    role: '群疗复活',
    color: '#52d18c',
    spriteKey: 'hero_huasheng',
    defaultName: '玄彩僧',
    defaultBuild: { vit: 28, mag: 15, str: 10, end: 27, agi: 20 },
    growthFactor: { hpPerVit: 5.6, mpPerMag: 3.0, atkPerStr: 0.62, matkPerMag: 0.68, defPerEnd: 1.65, spdPerAgi: 0.72 },
  },
  mowang: {
    id: 'mowang',
    name: '魔王寨',
    role: '烈焰法暴',
    color: '#f26444',
    spriteKey: 'hero_mowang',
    defaultName: '巨魔王',
    defaultBuild: { vit: 20, mag: 46, str: 10, end: 14, agi: 10 },
    growthFactor: { hpPerVit: 6.0, mpPerMag: 2.8, atkPerStr: 0.72, matkPerMag: 0.8, defPerEnd: 1.4, spdPerAgi: 0.68 },
  },
};

export const HERO_SKILLS: Record<string, HeroSkillDef> = {
  // 大唐官府
  hengsao: {
    id: 'hengsao',
    school: 'datang',
    name: '横扫千军',
    category: 'physical',
    mpCost: 0,
    hpCostRatio: 0.1,
    targets: 1,
    targetSide: 'enemy',
    desc: '气血≥50%时连续3刀重斩单体，伤害逐刀递增，下回合休息',
    icon: '⚔️',
  },
  pofu: {
    id: 'pofu',
    school: 'datang',
    name: '破釜沉舟',
    category: 'physical',
    mpCost: 45,
    targets: 3,
    targetSide: 'enemy',
    desc: '对3个敌方目标发动强力物理连击',
    icon: '💥',
  },
  houfa: {
    id: 'houfa',
    school: 'datang',
    name: '后发制人',
    category: 'physical',
    mpCost: 30,
    targets: 1,
    targetSide: 'enemy',
    desc: '凝神重劈单体并临时提升暴击率与防御',
    icon: '🗡️',
  },
  // 东海龙宫
  longjuan: {
    id: 'longjuan',
    school: 'longgong',
    name: '龙卷雨击',
    category: 'magic',
    mpCost: 65,
    targets: 5,
    targetSide: 'enemy',
    desc: '召唤东海暴雨，对最多5个敌方目标造成群体法术伤害',
    icon: '🌊',
  },
  longteng: {
    id: 'longteng',
    school: 'longgong',
    name: '龙腾',
    category: 'magic',
    mpCost: 45,
    targets: 1,
    targetSide: 'enemy',
    desc: '汇聚神龙水柱重击单体目标，高法术爆发',
    icon: '🐉',
  },
  longyin: {
    id: 'longyin',
    school: 'longgong',
    name: '龙吟',
    category: 'magic',
    mpCost: 55,
    targets: 6,
    targetSide: 'enemy',
    desc: '神龙长啸震慑全体敌人，造成固定法伤并削减敌方法力',
    icon: '🔔',
  },
  // 方寸山
  shixin: {
    id: 'shixin',
    school: 'fangcun',
    name: '失心符',
    category: 'seal',
    mpCost: 45,
    targets: 1,
    targetSide: 'enemy',
    desc: '封印目标物理与法术行动3回合，并令其承受伤害增加15%',
    icon: '📜',
  },
  dingshen: {
    id: 'dingshen',
    school: 'fangcun',
    name: '定身符',
    category: 'seal',
    mpCost: 40,
    targets: 1,
    targetSide: 'enemy',
    desc: '高命中灵符定身目标2回合，使其无法发动攻击与法术',
    icon: '✨',
  },
  wulei: {
    id: 'wulei',
    school: 'fangcun',
    name: '五雷咒',
    category: 'magic',
    mpCost: 45,
    targets: 2,
    targetSide: 'enemy',
    desc: '引动天雷劈击2个敌方目标，附带高额法术爆发',
    icon: '⚡',
  },
  // 化生寺
  tuiqi: {
    id: 'tuiqi',
    school: 'huasheng',
    name: '推气过宫',
    category: 'heal',
    mpCost: 60,
    targets: 4,
    targetSide: 'ally',
    desc: '佛光普照，为最多4名己方受伤单位恢复大量气血',
    icon: '🪷',
  },
  jingang: {
    id: 'jingang',
    school: 'huasheng',
    name: '金刚护法',
    category: 'buff',
    mpCost: 50,
    targets: 4,
    targetSide: 'ally',
    desc: '为4名己方单位加持金刚之力，物理伤害提升20%，持续4回合',
    icon: '🛡️',
  },
  wofo: {
    id: 'wofo',
    school: 'huasheng',
    name: '我佛慈悲',
    category: 'heal',
    mpCost: 85,
    targets: 1,
    targetSide: 'ally',
    desc: '复活一名倒地的己方单位并恢复45%气血（对存活单位则大幅治疗）',
    icon: '🙏',
  },
  // 魔王寨
  feisha: {
    id: 'feisha',
    school: 'mowang',
    name: '飞砂走石',
    category: 'magic',
    mpCost: 65,
    targets: 4,
    targetSide: 'enemy',
    desc: '卷起烈焰狂沙轰击4名敌人，自带额外12%法术暴击率',
    icon: '🔥',
  },
  sanmei: {
    id: 'sanmei',
    school: 'mowang',
    name: '三昧真火',
    category: 'magic',
    mpCost: 50,
    targets: 1,
    targetSide: 'enemy',
    desc: '焚天真火单点爆烧，自带18%额外法暴几率',
    icon: '☄️',
  },
  niujin: {
    id: 'niujin',
    school: 'mowang',
    name: '牛劲',
    category: 'buff',
    mpCost: 40,
    targets: 1,
    targetSide: 'ally',
    desc: '激荡魔族血脉，自身法术伤害+22%、法术暴击+12%，持续4回合',
    icon: '🐂',
  },
};

export const SCHOOL_SKILL_IDS: Record<SchoolId, string[]> = {
  datang: ['hengsao', 'pofu', 'houfa'],
  longgong: ['longjuan', 'longteng', 'longyin'],
  fangcun: ['shixin', 'dingshen', 'wulei'],
  huasheng: ['tuiqi', 'jingang', 'wofo'],
  mowang: ['feisha', 'sanmei', 'niujin'],
};

// ---------- 门派奇经八脉 (3 Iconic Meridian Talents per School!) ----------

export const MERIDIANS: Record<string, MeridianNodeDef> = {
  // 大唐官府
  dt_ganjiang: { id: 'dt_ganjiang', school: 'datang', name: '干将莫邪', desc: '横扫千军第 3 刀必定触发暴击，伤害毁天灭地！', costSilver: 280000, icon: '⚔️' },
  dt_wushuang: { id: 'dt_wushuang', school: 'datang', name: '无双战意', desc: '永久物理伤害 +10%，且破釜沉舟目标数增至 4 个', costSilver: 360000, icon: '💥' },
  dt_shixue: { id: 'dt_shixue', school: 'datang', name: '嗜血狂剑', desc: '物理击杀敌方单位时恢复 15% 气血并额外增加 20 愤怒', costSilver: 420000, icon: '🩸' },
  // 东海龙宫
  lg_longhun: { id: 'lg_longhun', school: 'longgong', name: '真龙之魂', desc: '龙卷雨击群法目标数提升至 6 个（全屏覆盖！）', costSilver: 280000, icon: '🌊' },
  lg_kanglong: { id: 'lg_kanglong', school: 'longgong', name: '亢龙有悔', desc: '永久法术伤害 +14%，法术暴击 +5%', costSilver: 360000, icon: '🐉' },
  lg_longxiao: { id: 'lg_longxiao', school: 'longgong', name: '碧海龙啸', desc: '每回合结束自动回复 8% 最大魔法，永动机挂机！', costSilver: 420000, icon: '💧' },
  // 方寸山
  fc_cuimian: { id: 'fc_cuimian', school: 'fangcun', name: '催眠神符', desc: '所有封印技能基础命中率永久提升 +14%！', costSilver: 280000, icon: '📜' },
  fc_leidong: { id: 'fc_leidong', school: 'fangcun', name: '雷动九天', desc: '五雷咒目标增至 3 个且法术伤害额外提升 25%', costSilver: 360000, icon: '⚡' },
  fc_fenshen: { id: 'fc_fenshen', school: 'fangcun', name: '太极分身', desc: '战斗中所受一切物法伤害永久减免 16%', costSilver: 420000, icon: '☯️' },
  // 化生寺
  hs_cibei: { id: 'hs_cibei', school: 'huasheng', name: '大慈大悲', desc: '推气过宫有 38% 几率触发治疗暴击（1.8倍回血！）', costSilver: 280000, icon: '🪷' },
  hs_renxin: { id: 'hs_renxin', school: 'huasheng', name: '医者仁心', desc: '我佛慈悲复活队友时气血恢复比例提升至 80%', costSilver: 360000, icon: '🙏' },
  hs_fofa: { id: 'hs_fofa', school: 'huasheng', name: '佛法无边', desc: '进入战斗时我方全队 5 位角色额外获得 +35 愤怒（首回合秒放特技！）', costSilver: 450000, icon: '🔔' },
  // 魔王寨
  mw_feisha: { id: 'mw_feisha', school: 'mowang', name: '秘传飞砂', desc: '飞砂走石目标增至 5 个且法术暴击率额外 +10%！', costSilver: 280000, icon: '🔥' },
  mw_fentian: { id: 'mw_fentian', school: 'mowang', name: '焚天烈焰', desc: '永久法术伤害 +14%，法术暴击 +6%', costSilver: 360000, icon: '☄️' },
  mw_lieyan: { id: 'mw_lieyan', school: 'mowang', name: '烈焰印记', desc: '施放法术造成伤害时自动吸取最高伤害的 15% 气血', costSilver: 420000, icon: '🐂' },
};

export const SCHOOL_MERIDIAN_IDS: Record<SchoolId, string[]> = {
  datang: ['dt_ganjiang', 'dt_wushuang', 'dt_shixue'],
  longgong: ['lg_longhun', 'lg_kanglong', 'lg_longxiao'],
  fangcun: ['fc_cuimian', 'fc_leidong', 'fc_fenshen'],
  huasheng: ['hs_cibei', 'hs_renxin', 'hs_fofa'],
  mowang: ['mw_feisha', 'mw_fentian', 'mw_lieyan'],
};

// ---------- 召唤兽三件套（护腕/项圈/铠甲套装） ----------

export const PET_GEAR_SETS: Record<
  PetGearSetId,
  {
    id: PetGearSetId;
    name: string;
    desc: string;
    grantSkill?: string;
    bonusAtk?: number;
    bonusMatk?: number;
    bonusHp?: number;
    bonusDef?: number;
    bonusSpd?: number;
    price: number;
    color: string;
  }
> = {
  none: { id: 'none', name: '未穿套装', desc: '无召唤兽装备套装', price: 0, color: '#64748b' },
  set_gaobi: {
    id: 'set_gaobi',
    name: '高必三件套',
    desc: '物伤+65 速度+32，附带【高级必杀】套装效果！',
    grantSkill: 'h_bisha',
    bonusAtk: 65,
    bonusSpd: 32,
    price: 260000,
    color: '#ef4444',
  },
  set_shane: {
    id: 'set_shane',
    name: '善恶三件套',
    desc: '物伤+72 气血+320，直接赋予【善恶有报】主动神技！',
    grantSkill: 'shane',
    bonusAtk: 72,
    bonusHp: 320,
    price: 380000,
    color: '#fb7185',
  },
  set_xumi: {
    id: 'set_xumi',
    name: '法爆三件套',
    desc: '法伤+75 速度+36，附带【高级法术暴击】套装效果！',
    grantSkill: 'h_fabao',
    bonusMatk: 75,
    bonusSpd: 36,
    price: 280000,
    color: '#38bdf8',
  },
  set_shenyou: {
    id: 'set_shenyou',
    name: '神佑三件套',
    desc: '气血+480 物防+65，附带【高级神佑复生】套装效果！',
    grantSkill: 'h_shenyou',
    bonusHp: 480,
    bonusDef: 65,
    price: 320000,
    color: '#fde047',
  },
  set_minjie: {
    id: 'set_minjie',
    name: '神速配速套',
    desc: '速度+95 气血+360，附带【高级敏捷】套装效果！',
    grantSkill: 'h_minjie',
    bonusSpd: 95,
    bonusHp: 360,
    price: 250000,
    color: '#4ade80',
  },
};

// ---------- 经典法宝殿 (8 Core Classic Fabao Treasures!) ----------

export const FABAOS: Record<FabaoId, FabaoDef> = {
  fengdai: {
    id: 'fengdai',
    name: '风袋',
    desc: '大幅提升人物速度（每层 +8 速，满层 +98 速度），抢一速必备！',
    roleTag: '辅助/封系首选',
    color: '#38bdf8',
    unlockPrice: 120000,
    upgradeBasePrice: 55000,
  },
  shixuefan: {
    id: 'shixuefan',
    name: '嗜血幡',
    desc: '增加人物物理伤害，物理攻击后 24% 概率触发【嗜血追击】再斩一刀！',
    roleTag: '大唐物理神器',
    color: '#f87171',
    unlockPrice: 150000,
    upgradeBasePrice: 65000,
  },
  fulingyu: {
    id: 'fulingyu',
    name: '附灵玉',
    desc: '大幅提升人物法术伤害（每层 +12 法伤，满层 +143 法伤），龙宫魔王核心！',
    roleTag: '龙宫/魔王必备',
    color: '#c084fc',
    unlockPrice: 150000,
    upgradeBasePrice: 65000,
  },
  jiulizhangu: {
    id: 'jiulizhangu',
    name: '九黎战鼓',
    desc: '激励战宠斗志：出战召唤兽物理伤害额外提升 12%（满层 18%）！',
    roleTag: '攻宠增伤',
    color: '#fb923c',
    unlockPrice: 130000,
    upgradeBasePrice: 55000,
  },
  huilingzhan: {
    id: 'huilingzhan',
    name: '汇灵盏',
    desc: '凝聚天地灵气：出战须弥/谛听法宠法术伤害额外提升 12%（满层 18%）！',
    roleTag: '须弥/谛听神器',
    color: '#f472b6',
    unlockPrice: 130000,
    upgradeBasePrice: 55000,
  },
  jinjiaxianyi: {
    id: 'jinjiaxianyi',
    name: '金甲仙衣',
    desc: '增加物理防御，受物攻时 22% 概率触发【金甲护体】减免 45% 伤害！',
    roleTag: '防点杀神宝',
    color: '#fde047',
    unlockPrice: 140000,
    upgradeBasePrice: 60000,
  },
  jiangmodoupeng: {
    id: 'jiangmodoupeng',
    name: '降魔斗篷',
    desc: '增加法术防御，受法术攻击时 22% 概率触发【斗篷护体】减免 45% 伤害！',
    roleTag: '抗法系神宝',
    color: '#818cf8',
    unlockPrice: 140000,
    upgradeBasePrice: 60000,
  },
  xuanhuota: {
    id: 'xuanhuota',
    name: '乾坤玄火塔',
    desc: '每回合自动恢复额外 +14 点愤怒，助化生/方寸高频释放罗汉金钟与晶清诀！',
    roleTag: '特技永动机',
    color: '#4ade80',
    unlockPrice: 160000,
    upgradeBasePrice: 70000,
  },
};

// ---------- 附魔宝珠 · 五大经典装备套装 (1 / 3 / 5 件梯级激活!) ----------

export const EQUIP_SETS: Record<Exclude<EquipSetId, 'none'>, EquipSetDef> = {
  set_mantian: {
    id: 'set_mantian',
    name: '漫天花雨套',
    roleTag: '大唐物理终极套',
    color: '#f87171',
    desc: '1/3/5件：物伤 +45/+125/+240，物暴 +3%/+6%/+12%！',
    bonuses: {
      1: { atk: 45, crit: 0.03 },
      3: { atk: 125, crit: 0.06 },
      5: { atk: 240, crit: 0.12 },
    },
  },
  set_dingxin: {
    id: 'set_dingxin',
    name: '定心术套',
    roleTag: '龙宫/魔王核爆套',
    color: '#38bdf8',
    desc: '1/3/5件：法伤 +55/+155/+290，法暴 +3%/+7%/+12%！',
    bonuses: {
      1: { matk: 55, mcrit: 0.03 },
      3: { matk: 155, mcrit: 0.07 },
      5: { matk: 290, mcrit: 0.12 },
    },
  },
  set_hundun: {
    id: 'set_hundun',
    name: '混沌兽套',
    roleTag: '顶级法系全能套',
    color: '#c084fc',
    desc: '1/3/5件：法伤 +48/+135/+255，气血 +220/+620/+1250！',
    bonuses: {
      1: { matk: 48, hp: 220 },
      3: { matk: 135, hp: 620 },
      5: { matk: 255, hp: 1250 },
    },
  },
  set_huahun: {
    id: 'set_huahun',
    name: '画魂神速套',
    roleTag: '方寸一速封控套',
    color: '#fde047',
    desc: '1/3/5件：速度 +28/+78/+155，封印命中 +4%/+8%/+14%！',
    bonuses: {
      1: { spd: 28, sealHit: 0.04 },
      3: { spd: 78, sealHit: 0.08 },
      5: { spd: 155, sealHit: 0.14 },
    },
  },
  set_linghou: {
    id: 'set_linghou',
    name: '长眉灵猴套',
    roleTag: '化生钢板抗压套',
    color: '#4ade80',
    desc: '1/3/5件：气血 +320/+920/+1800，物防 +45/+120/+220！',
    bonuses: {
      1: { hp: 320, def: 45 },
      3: { hp: 920, def: 120 },
      5: { hp: 1800, def: 220 },
    },
  },
};

// ---------- 全服十大豪门战力天梯榜 (经典梦幻传奇服务器!) ----------

export const SERVER_LEADERBOARD: Array<{ rankTag: string; server: string; squadName: string; power: number; title: string }> = [
  { rankTag: '👑 传奇霸主', server: '珍宝阁', squadName: '文哥·天元八连冠战队', power: 248000, title: '武神坛神话缔造者' },
  { rankTag: '🔥 全服亚军', server: '紫禁城', squadName: '爆总·冥想无级别天团', power: 215000, title: '紫禁之巅卫冕王者' },
  { rankTag: '⚔️ 豪门三甲', server: '曲阜孔庙', squadName: '银河阿七·铁桶五门', power: 186000, title: '齐鲁第一服战队' },
  { rankTag: '🌊 顶级劲旅', server: '钓鱼岛', squadName: '丝叔·神威核武谛听队', power: 158000, title: '渔岛巅峰战神' },
  { rankTag: '📜 战术大师', server: '西栅老街', squadName: '封狼居胥·鸟阵国标队', power: 132000, title: '三界国标指挥官' },
  { rankTag: '💎 精锐翘楚', server: '生日快乐', squadName: '长安十环竞速五开', power: 108000, title: '十八门派竞速霸主' },
  { rankTag: '🌟 勇武名门', server: '2008', squadName: '朱雀街无级别少侠队', power: 88000, title: '勇武比武状元' },
  { rankTag: '🛡️ 江湖新锐', server: '兰亭序', squadName: '大雁塔伏魔五人组', power: 68000, title: '长安抓鬼能手' },
  { rankTag: '🌱 东海侠客', server: '建邺城', squadName: '东海湾大海龟战队', power: 45000, title: '初入三界少侠' },
];

export const FORMATIONS: Record<
  FormationId,
  { id: FormationId; name: string; desc: string; dmgBonus: number; defBonus: number; spdBonus: number }
> = {
  tianfu: { id: 'tianfu', name: '天覆阵', desc: '全队物法伤害 +15%，速度 -8%（日常抓鬼/五开挂机神阵）', dmgBonus: 0.15, defBonus: 0, spdBonus: -0.08 },
  fengyang: { id: 'fengyang', name: '风扬阵', desc: '全队伤害 +10%，速度 +6%（攻速均衡）', dmgBonus: 0.1, defBonus: 0, spdBonus: 0.06 },
  niaoxiang: { id: 'niaoxiang', name: '鸟翔阵', desc: '全队速度 +16%（抢一速封控神阵）', dmgBonus: 0.02, defBonus: 0, spdBonus: 0.16 },
  huyi: { id: 'huyi', name: '虎翼阵', desc: '全队伤害 +12%，防御 +8%', dmgBonus: 0.12, defBonus: 0.08, spdBonus: 0 },
  leijue: { id: 'leijue', name: '雷绝阵', desc: '全队抗封 +12%，双防 +10%，伤害 +5%（地煞开荒阵）', dmgBonus: 0.05, defBonus: 0.1, spdBonus: 0.02 },
};

// Classic XYQ Formation Counter Matrix (+0.10 大克 / +0.05 小克 / -0.05 被小克 / -0.10 被大克)
export function getFormationCounter(ally: FormationId, enemy: FormationId): { modifier: number; label: string } {
  if (ally === enemy) return { modifier: 0, label: '阵法相平' };
  const bigBeats: Record<FormationId, FormationId[]> = {
    tianfu: ['fengyang'],
    fengyang: ['huyi'],
    huyi: ['niaoxiang'],
    niaoxiang: ['leijue'],
    leijue: ['tianfu'],
  };
  const smallBeats: Record<FormationId, FormationId[]> = {
    tianfu: ['huyi'],
    fengyang: ['niaoxiang'],
    huyi: ['leijue'],
    niaoxiang: ['tianfu'],
    leijue: ['fengyang'],
  };
  if (bigBeats[ally].includes(enemy)) return { modifier: 0.1, label: `大克对手 (+10% 伤害)` };
  if (smallBeats[ally].includes(enemy)) return { modifier: 0.05, label: `小克对手 (+5% 伤害)` };
  if (bigBeats[enemy].includes(ally)) return { modifier: -0.1, label: `被对手大克 (-10% 伤害)` };
  if (smallBeats[enemy].includes(ally)) return { modifier: -0.05, label: `被对手小克 (-5% 伤害)` };
  return { modifier: 0, label: '阵法相平' };
}

export const PET_DYES: Record<PetDyeId, { id: PetDyeId; name: string; tintHex: number; cssColor: string; price: number }> = {
  none: { id: 'none', name: '原色', tintHex: 0xffffff, cssColor: '#e2e8f0', price: 0 },
  gold: { id: 'gold', name: '琉璃金', tintHex: 0xffe48f, cssColor: '#fde047', price: 80000 },
  crimson: { id: 'crimson', name: '朱砂红', tintHex: 0xff9e9e, cssColor: '#f87171', price: 80000 },
  ice: { id: 'ice', name: '寒冰蓝', tintHex: 0x99e2ff, cssColor: '#38bdf8', price: 80000 },
  violet: { id: 'violet', name: '幽冥紫', tintHex: 0xdcb4ff, cssColor: '#c084fc', price: 80000 },
  jade: { id: 'jade', name: '翡翠绿', tintHex: 0xa6f7c8, cssColor: '#4ade80', price: 80000 },
};

export const TRANSFORM_CARDS: Record<
  TransformCardId,
  {
    id: TransformCardId;
    name: string;
    desc: string;
    spriteKey: string;
    badgeColor: string;
    price: number;
    atkPct?: number;
    matkPct?: number;
    spdPct?: number;
    hpPct?: number;
    critBonus?: number;
    mcritBonus?: number;
  }
> = {
  none: { id: 'none', name: '未变身', desc: '无变身卡加成', spriteKey: 'pet_dahai', badgeColor: '#64748b', price: 0 },
  guiwang_card: {
    id: 'guiwang_card',
    name: '鬼将卡·高偷',
    desc: '物理伤害 +12%，物暴 +6%（大唐物理首选）',
    spriteKey: 'pet_boss_guiwang',
    badgeColor: '#f87171',
    price: 90000,
    atkPct: 0.12,
    critBonus: 0.06,
  },
  huayao_card: {
    id: 'huayao_card',
    name: '画魂卡·魔心',
    desc: '法术伤害 +14%，法暴 +6%（龙宫/魔王神卡）',
    spriteKey: 'pet_huayao',
    badgeColor: '#38bdf8',
    price: 90000,
    matkPct: 0.14,
    mcritBonus: 0.06,
  },
  fenghuang_card: {
    id: 'fenghuang_card',
    name: '凤凰卡·神速',
    desc: '速度 +16%，气血 +8%（方寸抢一速神卡）',
    spriteKey: 'pet_fenghuang',
    badgeColor: '#fb923c',
    price: 90000,
    spdPct: 0.16,
    hpPct: 0.08,
  },
  tongzi_card: {
    id: 'tongzi_card',
    name: '童子卡·狂攻',
    desc: '气血 +10%，物理伤害 +10%，速度 +5%',
    spriteKey: 'pet_tongzi',
    badgeColor: '#fde047',
    price: 110000,
    hpPct: 0.1,
    atkPct: 0.1,
    spdPct: 0.05,
  },
  longgui_card: {
    id: 'longgui_card',
    name: '龙龟卡·玄武',
    desc: '气血 +18%，速度 +6%（化生/辅助抗压神卡）',
    spriteKey: 'pet_longgui',
    badgeColor: '#4ade80',
    price: 90000,
    hpPct: 0.18,
    spdPct: 0.06,
  },
};

export const WORLD_MAPS: Record<
  WorldMapId,
  { id: WorldMapId; name: string; subtitle: string; bgKey: string; safeZone: boolean; recommendedLv: string }
> = {
  changan: { id: 'changan', name: '长安城', subtitle: '繁华主城 · 抓鬼 / 打铁 / 炼妖 / 挖宝', bgKey: 'map_changan', safeZone: true, recommendedLv: '安全区' },
  donghai: { id: 'donghai', name: '东海湾', subtitle: '阳光海岸 · 大海龟 / 泡泡 / 初级抓鬼', bgKey: 'map_donghai', safeZone: false, recommendedLv: 'Lv.50+' },
  dayanta: { id: 'dayanta', name: '大雁塔', subtitle: '镇魔古塔 · 妖王试炼 / 高级兽决 / 130军火', bgKey: 'map_dayanta', safeZone: false, recommendedLv: 'Lv.80+' },
  difu: { id: 'difu', name: '幽冥地府', subtitle: '奈何桥畔 · 多技胚子圣地 / 鬼将 / 地煞星', bgKey: 'map_difu', safeZone: false, recommendedLv: 'Lv.90+' },
  tiangong: { id: 'tiangong', name: '天宫仙境', subtitle: '凌霄云殿 · 太白金星赐福 / 涂山灵狐 / 齐天试炼', bgKey: 'map_tiangong', safeZone: false, recommendedLv: 'Lv.105+' },
  longgong: { id: 'longgong', name: '东海龙宫', subtitle: '水晶仙殿 · 东海龙王赐五宝 / 核武谛听 / 持国巡守', bgKey: 'map_longgong', safeZone: false, recommendedLv: 'Lv.115+' },
  huaguoshan: { id: 'huaguoshan', name: '花果山', subtitle: '水帘洞仙境 · 超级神龙 / 齐天灵猴 / 仙桃秘宝', bgKey: 'map_huaguoshan', safeZone: false, recommendedLv: 'Lv.120+' },
};

// ---------- Equipment Special Effects & Stunts ----------

export const SPECIAL_EFFECTS: Record<string, SpecialEffectDef> = {
  wujibie: {
    id: 'wujibie',
    name: '无级别限制',
    desc: '穿戴无等级限制，宝石锻数无上限，全属性额外 +12%！',
    rarity: 'mythic',
  },
  fennu: {
    id: 'fennu',
    name: '愤怒',
    desc: '战斗中释放所有特技消耗愤怒值减少 20%（腰带神特效）',
    rarity: 'gold',
    slotRestriction: ['belt'],
  },
  yongbumosun: {
    id: 'yongbumosun',
    name: '永不磨损',
    desc: '武器装备永不损毁，附带全队气势 +3% 伤害',
    rarity: 'purple',
  },
  jingzhi: {
    id: 'jingzhi',
    name: '精致',
    desc: '可多镶嵌1段宝石，宝石效果提升 12%',
    rarity: 'purple',
  },
  jianyi: {
    id: 'jianyi',
    name: '简易',
    desc: '穿戴等级降低5级，全基础属性微幅增强 5%',
    rarity: 'blue',
  },
  shenyou: {
    id: 'shenyou',
    name: '神佑',
    desc: '战斗死亡时 15% 概率神佑复活并恢复 30% 气血',
    rarity: 'gold',
    slotRestriction: ['weapon'],
  },
  baonu: {
    id: 'baonu',
    name: '暴怒',
    desc: '受到伤害时获得的愤怒值额外增加 20%',
    rarity: 'blue',
    slotRestriction: ['belt'],
  },
};

export const STUNTS: Record<string, StuntDef> = {
  poxue: {
    id: 'poxue',
    name: '破血狂攻',
    rageCost: 80,
    desc: '消耗80愤怒，对敌方单体发动2次强力物理攻击',
    category: 'physical',
    targetType: 'enemy',
    power: 1.15,
  },
  luohan: {
    id: 'luohan',
    name: '罗汉金钟',
    rageCost: 150,
    desc: '消耗150愤怒，令己方全体承受法术伤害减半，持续3回合！',
    category: 'buff',
    targetType: 'all_allies',
  },
  jingqing: {
    id: 'jingqing',
    name: '晶清诀',
    rageCost: 150,
    desc: '消耗150愤怒，解除己方全体异常/封印状态并回复 18% 气血！',
    category: 'heal',
    targetType: 'all_allies',
  },
  shuiqing: {
    id: 'shuiqing',
    name: '水清诀',
    rageCost: 50,
    desc: '消耗50愤怒，解除己方单体所有封印状态',
    category: 'heal',
    targetType: 'ally',
  },
  yeshou: {
    id: 'yeshou',
    name: '野兽之力',
    rageCost: 40,
    desc: '消耗40愤怒，提升己方单体物理伤害 20%，持续4回合',
    category: 'buff',
    targetType: 'ally',
  },
  sihai: {
    id: 'sihai',
    name: '四海升平',
    rageCost: 135,
    desc: '消耗135愤怒，回复己方全体 25% 气血',
    category: 'heal',
    targetType: 'all_allies',
  },
  ruodian: {
    id: 'ruodian',
    name: '弱点击破',
    rageCost: 50,
    desc: '消耗50愤怒，无视目标35%物理防御发动致命一击',
    category: 'physical',
    targetType: 'enemy',
    power: 1.35,
  },
  cihang: {
    id: 'cihang',
    name: '慈航普度',
    rageCost: 150,
    desc: '消耗150愤怒，复活全部倒地队友并回满气血（自身气血降至10%）',
    category: 'heal',
    targetType: 'all_allies',
  },
};

export const EQUIP_SLOTS: Record<
  EquipSlot,
  { slot: EquipSlot; label: string; validGems: GemType[]; namesByLevel: Record<number, string> }
> = {
  weapon: {
    slot: 'weapon',
    label: '武器',
    validGems: ['sun', 'agate'],
    namesByLevel: {
      60: '游龙剑',
      80: '碧玉剑',
      100: '湛卢宝剑',
      130: '霜冷九州',
      150: '千丈青锋',
      160: '擎天龙魂剑',
    },
  },
  helmet: {
    slot: 'helmet',
    label: '头盔',
    validGems: ['agate', 'moon', 'sun'],
    namesByLevel: {
      60: '水晶帽',
      80: '黑魔冠',
      100: '红玉冠',
      130: '紫金磐龙冠',
      150: '九霄云龙盔',
      160: '紫微帝君冠',
    },
  },
  armor: {
    slot: 'armor',
    label: '铠甲',
    validGems: ['moon', 'radiance', 'sarira'],
    namesByLevel: {
      60: '夜魔披风',
      80: '龙骨甲',
      100: '明光宝铠',
      130: '金丝鱼鳞甲',
      150: '混元玄天铠',
      160: '太古龙鳞战甲',
    },
  },
  belt: {
    slot: 'belt',
    label: '腰带',
    validGems: ['black', 'radiance'],
    namesByLevel: {
      60: '双魂引',
      80: '八卦坠',
      100: '琥珀腰链',
      130: '七宝天衣带',
      150: '乾坤盘龙带',
      160: '九天玄龙玉带',
    },
  },
  boots: {
    slot: 'boots',
    label: '靴子',
    validGems: ['black'],
    namesByLevel: {
      60: '追星踏月',
      80: '万里追云履',
      100: '平步青云',
      130: '混元降魔靴',
      150: '踏雪无痕履',
      160: '凌霄踏云神靴',
    },
  },
  necklace: {
    slot: 'necklace',
    label: '项链',
    validGems: ['sarira'],
    namesByLevel: {
      60: '风月宝链',
      80: '万里卷云',
      100: '碧水青龙',
      130: '七彩罗刹链',
      150: '太虚神光链',
      160: '鸿蒙混沌神链',
    },
  },
};

export const EQUIP_160_TRAITS: Record<Equip160TraitId, Equip160TraitDef> = {
  pierce: { id: 'pierce', name: '穿刺效果 +1.8%', shortLabel: '穿刺+1.8%', icon: '⚡', color: '#fb923c', cbgValue: 4800 },
  phys_crit: { id: 'phys_crit', name: '物理暴击几率 +2.4%', shortLabel: '物暴+2.4%', icon: '💥', color: '#f87171', cbgValue: 5200 },
  mag_crit: { id: 'mag_crit', name: '法术暴击几率 +2.4%', shortLabel: '法暴+2.4%', icon: '🌀', color: '#38bdf8', cbgValue: 5200 },
  seal_hit: { id: 'seal_hit', name: '封印命中率 +2.5%', shortLabel: '封中+2.5%', icon: '🎯', color: '#c084fc', cbgValue: 4600 },
  heal_power: { id: 'heal_power', name: '慈悲气血治疗 +280', shortLabel: '治疗+280', icon: '💚', color: '#4ade80', cbgValue: 4200 },
};

export const GEMS: Record<GemType, { id: GemType; name: string; color: string; effectDesc: string; price: number }> = {
  sun: { id: 'sun', name: '太阳石', color: '#f59e0b', effectDesc: '每锻 +8 物理伤害（法伤+2）', price: 25000 },
  agate: { id: 'agate', name: '红玛瑙', color: '#ef4444', effectDesc: '每锻 +25 命中（约 +8.3 物伤）', price: 25000 },
  sarira: { id: 'sarira', name: '舍利子', color: '#a855f7', effectDesc: '每锻 +6 灵力（法伤+6 / 法防+6）', price: 28000 },
  black: { id: 'black', name: '黑宝石', color: '#64748b', effectDesc: '每锻 +8 速度', price: 32000 },
  radiance: { id: 'radiance', name: '光芒石', color: '#22c55e', effectDesc: '每锻 +40 气血', price: 22000 },
  moon: { id: 'moon', name: '月亮石', color: '#38bdf8', effectDesc: '每锻 +12 物理防御', price: 24000 },
};

export const CRAFT_COSTS: Record<number, { bookIronSilver: number; reinforceStones: number }> = {
  60: { bookIronSilver: 35000, reinforceStones: 2 },
  80: { bookIronSilver: 75000, reinforceStones: 4 },
  100: { bookIronSilver: 150000, reinforceStones: 6 },
  130: { bookIronSilver: 320000, reinforceStones: 10 },
  150: { bookIronSilver: 600000, reinforceStones: 16 },
  160: { bookIronSilver: 950000, reinforceStones: 22 },
};

// ---------- Spirit Accessories (四件经典灵饰) ----------

export const LINGSHI_STAT_META: Record<
  LingShiStatKey,
  { key: LingShiStatKey; label: string; isPct?: boolean; basePer100: [number, number]; perStar: number }
> = {
  atk: { key: 'atk', label: '伤害', basePer100: [12, 22], perStar: 4 },
  matk: { key: 'matk', label: '法术伤害', basePer100: [12, 22], perStar: 4 },
  crit: { key: 'crit', label: '物理暴击', isPct: true, basePer100: [2, 4], perStar: 0.7 },
  mcrit: { key: 'mcrit', label: '法术暴击', isPct: true, basePer100: [2, 4], perStar: 0.7 },
  spd: { key: 'spd', label: '速度', basePer100: [10, 18], perStar: 3 },
  sealHit: { key: 'sealHit', label: '封印命中', isPct: true, basePer100: [2, 4], perStar: 0.6 },
  hp: { key: 'hp', label: '气血', basePer100: [85, 145], perStar: 28 },
  def: { key: 'def', label: '防御', basePer100: [20, 36], perStar: 8 },
  mdef: { key: 'mdef', label: '法术防御', basePer100: [20, 36], perStar: 8 },
  sealRes: { key: 'sealRes', label: '抗封等级', isPct: true, basePer100: [2, 4], perStar: 0.6 },
};

export const LINGSHI_SLOTS: Record<
  LingShiSlot,
  {
    slot: LingShiSlot;
    label: string;
    namesByLevel: Record<number, string>;
    mainPool: LingShiStatKey[];
    subPool: LingShiStatKey[];
  }
> = {
  ring: {
    slot: 'ring',
    label: '戒指',
    namesByLevel: { 80: '芙蓉戒', 100: '九曜光华', 120: '凌云御风', 140: '九天玄龙戒' },
    mainPool: ['atk', 'def'],
    subPool: ['atk', 'matk', 'crit', 'mcrit', 'spd', 'sealHit'],
  },
  earring: {
    slot: 'earring',
    label: '耳饰',
    namesByLevel: { 80: '明月珰', 100: '翠叶玲珑', 120: '点翠惊鸿', 140: '凤羽九霄珰' },
    mainPool: ['matk', 'mdef'],
    subPool: ['atk', 'matk', 'crit', 'mcrit', 'spd', 'sealHit'],
  },
  bracelet: {
    slot: 'bracelet',
    label: '手镯',
    namesByLevel: { 80: '羊脂玉镯', 100: '碧海流云', 120: '蟠龙紫金镯', 140: '混元太虚镯' },
    mainPool: ['sealRes', 'sealHit'],
    subPool: ['hp', 'def', 'mdef', 'sealRes'],
  },
  pendant: {
    slot: 'pendant',
    label: '佩饰',
    namesByLevel: { 80: '八卦灵佩', 100: '玄灵玉佩', 120: '乾坤星辰佩', 140: '天尊神光佩' },
    mainPool: ['spd'],
    subPool: ['hp', 'def', 'mdef', 'sealRes'],
  },
};

export const LINGSHI_CRAFT_COST: Record<number, number> = {
  80: 95000,
  100: 190000,
  120: 360000,
  140: 620000,
};

// ---------- Pet Skills & Species ----------

export const PET_SKILLS: Record<string, PetSkillDef> = {
  // 特殊技能 (Special - Mythic Purple/Gold)
  xumi: {
    id: 'xumi',
    name: '须弥真言',
    tier: 'special',
    color: '#e879f9',
    desc: '【法宠核心】将魔力点数 × 0.42 额外转化为巨额法术伤害！',
    bookPrice: 0, // 仅靠炼妖继承，不可直接买书！
  },
  shane: {
    id: 'shane',
    name: '善恶有报',
    tier: 'special',
    color: '#fb7185',
    active: true,
    mpCost: 40,
    targets: 1,
    skillType: 'physical',
    desc: '【攻宠特殊】75% 恶报造成双倍物理重伤，25% 善报为目标回血',
    bookPrice: 0,
  },
  lipi: {
    id: 'lipi',
    name: '力劈华山',
    tier: 'special',
    color: '#f97316',
    active: true,
    mpCost: 35,
    targets: 1,
    skillType: 'physical',
    desc: '【攻宠特殊】对比自身与目标物伤差值，对法系/脆皮造成毁灭打击！',
    bookPrice: 0,
  },
  fashufangyu: {
    id: 'fashufangyu',
    name: '法术防御',
    tier: 'special',
    color: '#38bdf8',
    desc: '【龙龟特殊】常驻减免 38% 所受法术伤害，血敏钢板宠神技！',
    bookPrice: 0,
  },
  dangtou: {
    id: 'dangtou',
    name: '当头一棒',
    tier: 'special',
    color: '#facc15',
    active: true,
    mpCost: 40,
    targets: 1,
    skillType: 'physical',
    desc: '【灵猴特殊】挥动金箍棒痛击敌方单体（目标血量处于 35%~75% 时触发 2.35 倍绝杀暴击！）',
    bookPrice: 0,
  },
  chuqibuyi: {
    id: 'chuqibuyi',
    name: '出其不意',
    tier: 'special',
    color: '#f472b6',
    desc: '【涂山特殊】若施放的技能与本回合前一位出手者不同，则总伤害结果暴涨 18%！（出其须弥双特殊神技！）',
    bookPrice: 0,
  },
  guanzhao: {
    id: 'guanzhao',
    name: '观照万象',
    tier: 'special',
    color: '#fde047',
    active: true,
    mpCost: 75,
    targets: 3,
    skillType: 'magic',
    desc: '【核武谛听神技】单回合连续引爆泰山压顶 + 地狱烈火 + 水漫金山 + 奔雷咒四轮毁天灭地群法连轰！',
    bookPrice: 0,
  },
  lingtai: {
    id: 'lingtai',
    name: '灵台清明',
    tier: 'special',
    color: '#5eead4',
    desc: '【神兽白泽专属】永久免疫一切封印控制，在场时为我方全体战宠提供 +12% 物理与法术暴击率！',
    bookPrice: 0,
  },
  longhun_xiao: {
    id: 'longhun_xiao',
    name: '龙魂啸天',
    tier: 'high',
    color: '#f59e0b',
    active: true,
    mpCost: 55,
    targets: 4,
    skillType: 'magic',
    desc: '【稀世神诀】呼唤九天金龙啸击 4 个敌方目标，自带 +25% 暴击率并将总伤害 20% 转化为自身气血！',
    bookPrice: 280000,
  },

  // 高级魔兽要诀 (High - Red Books!)
  h_bisha: {
    id: 'h_bisha',
    name: '高级必杀',
    tier: 'high',
    color: '#ef4444',
    desc: '物理攻击时暴击几率提升 20%',
    bookPrice: 180000,
  },
  h_touxi: {
    id: 'h_touxi',
    name: '高级偷袭',
    tier: 'high',
    color: '#ef4444',
    desc: '物理伤害结果提升 10%，且不受反震影响',
    bookPrice: 170000,
  },
  h_lianji: {
    id: 'h_lianji',
    name: '高级连击',
    tier: 'high',
    color: '#ef4444',
    desc: '普通物攻有 55% 几率连续攻击 2 次（伤害微降 12%）',
    bookPrice: 165000,
  },
  h_xixue: {
    id: 'h_xixue',
    name: '高级吸血',
    tier: 'high',
    color: '#ef4444',
    desc: '物理攻击吸取造成伤害的 30% 转化为自身气血',
    bookPrice: 160000,
  },
  h_shenyou: {
    id: 'h_shenyou',
    name: '高级神佑复生',
    tier: 'high',
    color: '#f43f5e',
    desc: '战斗死亡时有 30% 几率满血复活！',
    bookPrice: 195000,
  },
  h_yezhan: {
    id: 'h_yezhan',
    name: '高级夜战',
    tier: 'high',
    color: '#ef4444',
    desc: '提升 8% 物理伤害与躲避能力，无视昼夜减益',
    bookPrice: 140000,
  },
  h_moxin: {
    id: 'h_moxin',
    name: '高级魔之心',
    tier: 'high',
    color: '#ef4444',
    desc: '法术伤害结果提升 20%（法宠必打）',
    bookPrice: 185000,
  },
  h_fabao: {
    id: 'h_fabao',
    name: '高级法术暴击',
    tier: 'high',
    color: '#ef4444',
    desc: '法术攻击时暴击几率提升 16%',
    bookPrice: 175000,
  },
  h_falian: {
    id: 'h_falian',
    name: '高级法术连击',
    tier: 'high',
    color: '#ef4444',
    desc: '施放法术有 32% 几率追加一次 55% 威力的二次施法',
    bookPrice: 150000,
  },
  h_minjie: {
    id: 'h_minjie',
    name: '高级敏捷',
    tier: 'high',
    color: '#ef4444',
    desc: '自身速度提升 20%',
    bookPrice: 120000,
  },
  h_fangyu: {
    id: 'h_fangyu',
    name: '高级防御',
    tier: 'high',
    color: '#ef4444',
    desc: '大幅提升自身物理防御（等级 × 1.1）',
    bookPrice: 115000,
  },
  taishan: {
    id: 'taishan',
    name: '泰山压顶',
    tier: 'high',
    color: '#f59e0b',
    active: true,
    mpCost: 45,
    targets: 3,
    skillType: 'magic',
    desc: '【群法大法】召唤巨石砸击 3 个敌方目标，施法迅捷！',
    bookPrice: 95000,
  },
  liehuo: {
    id: 'liehuo',
    name: '地狱烈火',
    tier: 'high',
    color: '#f59e0b',
    active: true,
    mpCost: 45,
    targets: 3,
    skillType: 'magic',
    desc: '【群法大法】引动冥火灼烧 3 个敌方目标',
    bookPrice: 90000,
  },
  shuiman: {
    id: 'shuiman',
    name: '水漫金山',
    tier: 'high',
    color: '#38bdf8',
    active: true,
    mpCost: 45,
    targets: 3,
    skillType: 'magic',
    desc: '【群法大法】召来滔天巨浪席卷 3 个敌方目标',
    bookPrice: 90000,
  },
  benlei: {
    id: 'benlei',
    name: '奔雷咒',
    tier: 'high',
    color: '#a855f7',
    active: true,
    mpCost: 45,
    targets: 3,
    skillType: 'magic',
    desc: '【群法大法】呼唤九天紫雷连劈 3 个敌方目标',
    bookPrice: 95000,
  },

  // 低级蓝书 (Low - Blue Books, great for 垫书!)
  l_bisha: {
    id: 'l_bisha',
    name: '必杀',
    tier: 'low',
    color: '#60a5fa',
    desc: '物理暴击率提升 10%',
    bookPrice: 22000,
  },
  l_lianji: {
    id: 'l_lianji',
    name: '连击',
    tier: 'low',
    color: '#60a5fa',
    desc: '45% 几率连击 2 次（伤害降 20%）',
    bookPrice: 20000,
  },
  l_xixue: {
    id: 'l_xixue',
    name: '吸血',
    tier: 'low',
    color: '#60a5fa',
    desc: '物理攻击吸取 20% 伤害化作气血',
    bookPrice: 20000,
  },
  l_touxi: {
    id: 'l_touxi',
    name: '偷袭',
    tier: 'low',
    color: '#60a5fa',
    desc: '物理伤害提升 5%',
    bookPrice: 18000,
  },
  l_moxin: {
    id: 'l_moxin',
    name: '魔之心',
    tier: 'low',
    color: '#60a5fa',
    desc: '法术伤害提升 10%',
    bookPrice: 22000,
  },
  l_fabao: {
    id: 'l_fabao',
    name: '法术暴击',
    tier: 'low',
    color: '#60a5fa',
    desc: '法术暴击率提升 8%',
    bookPrice: 20000,
  },
  l_guihun: {
    id: 'l_guihun',
    name: '鬼魂术',
    tier: 'low',
    color: '#94a3b8',
    desc: '免疫封印，死亡后持续蓄魂（炼妖常见必带垫书技能）',
    bookPrice: 12000,
  },
  l_fanzhen: {
    id: 'l_fanzhen',
    name: '反震',
    tier: 'low',
    color: '#60a5fa',
    desc: '受近战攻击时有概率震伤对手',
    bookPrice: 12000,
  },
  l_fashu: {
    id: 'l_fashu',
    name: '落岩',
    tier: 'low',
    color: '#60a5fa',
    active: true,
    mpCost: 20,
    targets: 1,
    skillType: 'magic',
    desc: '单体土系小法术攻击',
    bookPrice: 10000,
  },
  l_huigen: {
    id: 'l_huigen',
    name: '慧根',
    tier: 'low',
    color: '#60a5fa',
    desc: '施放法术耗蓝减少 25%（常用于垫掉必带技能）',
    bookPrice: 10000,
  },
  l_mingxiang: {
    id: 'l_mingxiang',
    name: '冥思',
    tier: 'low',
    color: '#60a5fa',
    desc: '每回合自动回复少量法力（便宜垫书神书）',
    bookPrice: 10000,
  },
  l_qugui: {
    id: 'l_qugui',
    name: '驱鬼',
    tier: 'low',
    color: '#60a5fa',
    desc: '对鬼魂类怪物伤害翻倍',
    bookPrice: 14000,
  },
};

export const PET_SPECIES: Record<string, PetSpeciesDef> = {
  dahai: {
    id: 'dahai',
    name: '大海龟',
    spriteKey: 'pet_dahai',
    carryLevel: 0,
    roleHint: 'tank',
    innateSkills: ['l_fanzhen'],
    poolSkills: ['l_fanzhen', 'l_fashu', 'l_mingxiang', 'l_huigen'],
    aptitudeRanges: {
      atk: [950, 1220],
      def: [1100, 1380],
      hp: [3000, 4200],
      mag: [1600, 2200],
      spd: [850, 1120],
      growth: [1.08, 1.18],
    },
    buyPrice: 25000,
  },
  vampy: {
    id: 'vampy',
    name: '吸血鬼',
    spriteKey: 'pet_vampy',
    carryLevel: 65,
    roleHint: 'phys',
    innateSkills: ['l_guihun', 'l_touxi', 'l_xixue'], // 经典3必带！炼妖出多技能神胚！
    poolSkills: ['l_guihun', 'l_touxi', 'l_xixue', 'h_yezhan', 'l_bisha', 'l_lianji'],
    aptitudeRanges: {
      atk: [1300, 1560],
      def: [1150, 1420],
      hp: [3600, 5000],
      mag: [2000, 2650],
      spd: [1180, 1460],
      growth: [1.205, 1.264],
    },
    buyPrice: 95000,
  },
  huayao: {
    id: 'huayao',
    name: '丹青画魂',
    spriteKey: 'pet_huayao',
    carryLevel: 105,
    roleHint: 'magic',
    innateSkills: ['l_moxin', 'taishan'], // 2必带 + 须弥真言法宠神胚！
    poolSkills: ['l_moxin', 'taishan', 'xumi', 'h_fabao', 'l_fabao', 'l_huigen'],
    specialSkill: 'xumi',
    aptitudeRanges: {
      atk: [1100, 1360],
      def: [1200, 1480],
      hp: [3800, 5200],
      mag: [2550, 3180],
      spd: [1200, 1480],
      growth: [1.23, 1.277],
    },
    buyPrice: 160000,
  },
  tongzi: {
    id: 'tongzi',
    name: '莲华童子',
    spriteKey: 'pet_tongzi',
    carryLevel: 125,
    roleHint: 'phys',
    innateSkills: ['l_lianji', 'h_shenyou'], // 顶级攻宠 + 善恶/力劈胚子
    poolSkills: ['l_lianji', 'h_shenyou', 'shane', 'lipi', 'h_bisha', 'l_touxi'],
    specialSkill: 'shane',
    aptitudeRanges: {
      atk: [1420, 1630],
      def: [1260, 1520],
      hp: [4200, 5600],
      mag: [2100, 2700],
      spd: [1250, 1520],
      growth: [1.255, 1.296],
    },
    buyPrice: 220000,
  },
  paopao: {
    id: 'paopao',
    name: '超级泡泡',
    spriteKey: 'pet_paopao',
    carryLevel: 0,
    roleHint: 'mythic',
    innateSkills: ['h_bisha', 'h_shenyou', 'h_xixue'],
    poolSkills: ['h_bisha', 'h_shenyou', 'h_xixue', 'h_touxi', 'h_lianji', 'lipi'],
    specialSkill: 'lipi',
    aptitudeRanges: {
      atk: [1480, 1600],
      def: [1420, 1560],
      hp: [4600, 5500],
      mag: [2500, 3000],
      spd: [1380, 1540],
      growth: [1.28, 1.3],
    },
    buyPrice: 680000,
  },
  guiwang: {
    id: 'guiwang',
    name: '鬼将',
    spriteKey: 'pet_boss_guiwang',
    carryLevel: 105,
    roleHint: 'phys',
    innateSkills: ['l_guihun', 'h_bisha'],
    poolSkills: ['l_guihun', 'h_bisha', 'lipi', 'h_touxi', 'l_qugui', 'h_yezhan'],
    specialSkill: 'lipi',
    aptitudeRanges: {
      atk: [1400, 1600],
      def: [1250, 1500],
      hp: [4100, 5400],
      mag: [1800, 2400],
      spd: [1220, 1480],
      growth: [1.245, 1.288],
    },
    buyPrice: 185000,
  },
  fenghuang: {
    id: 'fenghuang',
    name: '烈焰凤凰',
    spriteKey: 'pet_fenghuang',
    carryLevel: 75,
    roleHint: 'magic',
    innateSkills: ['h_shenyou', 'liehuo'],
    poolSkills: ['h_shenyou', 'liehuo', 'h_minjie', 'h_fabao', 'xumi', 'l_huigen'],
    specialSkill: 'xumi',
    aptitudeRanges: {
      atk: [1100, 1340],
      def: [1200, 1460],
      hp: [3900, 5100],
      mag: [2500, 3120],
      spd: [1380, 1620],
      growth: [1.24, 1.28],
    },
    buyPrice: 175000,
  },
  longgui: {
    id: 'longgui',
    name: '玄武龙龟',
    spriteKey: 'pet_longgui',
    carryLevel: 105,
    roleHint: 'tank',
    innateSkills: ['fashufangyu', 'h_fangyu'],
    poolSkills: ['fashufangyu', 'h_fangyu', 'h_shenyou', 'l_fanzhen', 'h_minjie', 'l_mingxiang'],
    specialSkill: 'fashufangyu',
    aptitudeRanges: {
      atk: [1080, 1320],
      def: [1420, 1640],
      hp: [4900, 6100],
      mag: [2200, 2800],
      spd: [1180, 1460],
      growth: [1.25, 1.29],
    },
    buyPrice: 195000,
  },
  qilin: {
    id: 'qilin',
    name: '瑞兽麒麟',
    spriteKey: 'pet_qilin',
    carryLevel: 0,
    roleHint: 'mythic',
    innateSkills: ['xumi', 'taishan', 'h_shenyou'],
    poolSkills: ['xumi', 'taishan', 'h_shenyou', 'h_moxin', 'h_fabao', 'h_falian'],
    specialSkill: 'xumi',
    aptitudeRanges: {
      atk: [1300, 1520],
      def: [1420, 1580],
      hp: [4700, 5800],
      mag: [2850, 3350],
      spd: [1360, 1580],
      growth: [1.285, 1.3],
    },
    buyPrice: 780000,
  },
  leiniaoren: {
    id: 'leiniaoren',
    name: '雷鸟人',
    spriteKey: 'pet_leiniaoren',
    carryLevel: 45,
    roleHint: 'phys',
    innateSkills: ['l_fashu', 'l_bisha', 'l_mingxiang'], // 经典69精锐3必带炼妖之王！
    poolSkills: ['l_fashu', 'l_bisha', 'l_mingxiang', 'h_minjie', 'l_lianji', 'l_touxi'],
    aptitudeRanges: {
      atk: [1360, 1580],
      def: [1150, 1420],
      hp: [3700, 4950],
      mag: [2150, 2850],
      spd: [1320, 1580],
      growth: [1.21, 1.268],
    },
    buyPrice: 110000,
  },
  jiguanniao: {
    id: 'jiguanniao',
    name: '机关鸟',
    spriteKey: 'pet_jiguanniao',
    carryLevel: 105,
    roleHint: 'phys',
    innateSkills: ['h_minjie', 'l_touxi'],
    poolSkills: ['h_minjie', 'l_touxi', 'h_bisha', 'h_lianji', 'lipi', 'l_huigen'],
    specialSkill: 'lipi',
    aptitudeRanges: {
      atk: [1410, 1610],
      def: [1220, 1480],
      hp: [3900, 5150],
      mag: [2000, 2600],
      spd: [1450, 1650],
      growth: [1.245, 1.288],
    },
    buyPrice: 185000,
  },
  sunwukong: {
    id: 'sunwukong',
    name: '齐天灵猴',
    spriteKey: 'pet_sunwukong',
    carryLevel: 0,
    roleHint: 'mythic',
    innateSkills: ['dangtou', 'h_bisha', 'h_shenyou'],
    poolSkills: ['dangtou', 'h_bisha', 'h_shenyou', 'h_touxi', 'h_xixue', 'h_yezhan'],
    specialSkill: 'dangtou',
    aptitudeRanges: {
      atk: [1520, 1680],
      def: [1380, 1560],
      hp: [4800, 5900],
      mag: [2300, 2900],
      spd: [1440, 1640],
      growth: [1.29, 1.3],
    },
    buyPrice: 880000,
  },
  jiuweihu: {
    id: 'jiuweihu',
    name: '涂山灵狐',
    spriteKey: 'pet_jiuweihu',
    carryLevel: 105,
    roleHint: 'magic',
    innateSkills: ['chuqibuyi', 'liehuo'],
    poolSkills: ['chuqibuyi', 'liehuo', 'h_moxin', 'h_fabao', 'h_falian', 'l_huigen'],
    specialSkill: 'chuqibuyi',
    aptitudeRanges: {
      atk: [1150, 1380],
      def: [1240, 1490],
      hp: [4100, 5350],
      mag: [2750, 3300],
      spd: [1360, 1600],
      growth: [1.26, 1.298],
    },
    buyPrice: 260000,
  },
  diting: {
    id: 'diting',
    name: '谛听',
    spriteKey: 'pet_diting',
    carryLevel: 155,
    roleHint: 'mythic',
    innateSkills: ['guanzhao', 'taishan', 'liehuo'],
    poolSkills: ['guanzhao', 'taishan', 'liehuo', 'shuiman', 'benlei', 'h_moxin', 'h_fabao', 'xumi'],
    specialSkill: 'guanzhao',
    aptitudeRanges: {
      atk: [1200, 1440],
      def: [1360, 1560],
      hp: [4600, 5850],
      mag: [2950, 3420],
      spd: [1480, 1680],
      growth: [1.288, 1.3],
    },
    buyPrice: 980000,
  },
  chiguo: {
    id: 'chiguo',
    name: '持国巡守',
    spriteKey: 'pet_chiguo',
    carryLevel: 155,
    roleHint: 'magic',
    innateSkills: ['xumi', 'shuiman'],
    poolSkills: ['xumi', 'shuiman', 'benlei', 'h_moxin', 'h_fabao', 'h_falian'],
    specialSkill: 'xumi',
    aptitudeRanges: {
      atk: [1180, 1420],
      def: [1320, 1540],
      hp: [4400, 5650],
      mag: [2850, 3380],
      spd: [1340, 1580],
      growth: [1.275, 1.3],
    },
    buyPrice: 320000,
  },
  baize: {
    id: 'baize',
    name: '祥瑞白泽',
    spriteKey: 'pet_baize',
    carryLevel: 0,
    roleHint: 'mythic',
    innateSkills: ['lingtai', 'h_shenyou', 'shuiman'],
    poolSkills: ['lingtai', 'h_shenyou', 'shuiman', 'xumi', 'taishan', 'h_moxin', 'h_fabao', 'h_falian'],
    specialSkill: 'lingtai',
    aptitudeRanges: {
      atk: [1280, 1500],
      def: [1460, 1650],
      hp: [5100, 6250],
      mag: [2900, 3400],
      spd: [1420, 1640],
      growth: [1.292, 1.3],
    },
    buyPrice: 950000,
  },
};

// ---------- Battle Encounters ----------

export const ENCOUNTERS: BattleEncounterDef[] = [
  {
    id: 'donghai',
    name: '东海湾巡海',
    subtitle: '轻松练级 · 适合测试五开全秒与抓宠',
    difficulty: 1,
    recommendedLevel: 50,
    rewardSilver: [55000, 80000],
    rewardExp: 4500,
    dropNote: '银两、低级兽决、超级金柳露、可捕捉大海龟/泡泡',
    enemies: [
      { speciesId: 'dahai', name: '海湾龟长老', level: 55, isBoss: true, capturable: true, hpMult: 1.5, skills: ['l_fashu'] },
      { speciesId: 'dahai', name: '大海龟', level: 50, capturable: true },
      { speciesId: 'dahai', name: '大海龟', level: 50, capturable: true },
      { speciesId: 'paopao', name: '野生泡泡(稀有)', level: 52, capturable: true, hpMult: 1.1 },
      { speciesId: 'dahai', name: '大海龟', level: 50, capturable: true },
    ],
  },
  {
    id: 'pet_hunt',
    name: '无名鬼域 · 抓胚子',
    subtitle: '炼妖圣地 · 捕获吸血鬼/画魂/童子胚子',
    difficulty: 2,
    recommendedLevel: 65,
    rewardSilver: [95000, 135000],
    rewardExp: 8000,
    dropNote: '极高概率捕捉多技能吸血鬼/画魂/童子 + C66 掉落',
    enemies: [
      { speciesId: 'vampy', name: '吸血鬼首领', level: 68, isBoss: true, capturable: true, hpMult: 1.8, skills: ['h_xixue', 'h_touxi'] },
      { speciesId: 'huayao', name: '丹青画魂宝宝', level: 66, capturable: true, skills: ['taishan', 'xumi'] },
      { speciesId: 'vampy', name: '吸血鬼宝宝', level: 65, capturable: true, skills: ['l_xixue', 'l_touxi'] },
      { speciesId: 'tongzi', name: '莲华童子宝宝', level: 68, capturable: true, skills: ['shane'] },
      { speciesId: 'huayao', name: '丹青画魂', level: 65, capturable: true, skills: ['taishan'] },
    ],
  },
  {
    id: 'zhuagui',
    name: '钟馗抓鬼任务',
    subtitle: '五开经典日常 · 双抗马面与血鬼将',
    difficulty: 3,
    recommendedLevel: 75,
    rewardSilver: [160000, 230000],
    rewardExp: 14000,
    dropNote: '丰厚银两 + 强化石 + 灵宝鉴定符 + 随机装备掉落',
    enemies: [
      { speciesId: 'guiwang', name: '千年鬼将(主怪)', level: 82, isBoss: true, hpMult: 2.8, atkMult: 1.25, skills: ['lipi', 'h_bisha', 'h_touxi'] },
      { speciesId: 'vampy', name: '幽冥小鬼', level: 75, hpMult: 1.3, skills: ['l_xixue'] },
      { speciesId: 'huayao', name: '摄魂画灵', level: 76, hpMult: 1.3, skills: ['taishan', 'h_moxin'] },
      { speciesId: 'vampy', name: '索命小鬼', level: 75, hpMult: 1.3, skills: ['h_lianji'] },
      { speciesId: 'huayao', name: '冥火妖灵', level: 76, hpMult: 1.3, skills: ['liehuo', 'h_fabao'] },
      { speciesId: 'dahai', name: '千年老龟(前排)', level: 72, hpMult: 1.4, skills: ['l_fanzhen'] },
      { speciesId: 'tongzi', name: '鬼侍童子(前排)', level: 74, hpMult: 1.2, skills: ['h_bisha'] },
    ],
  },
  {
    id: 'dayanta',
    name: '大雁塔六层试炼',
    subtitle: '妖魔群攻 · 考验化生推血与特技罗汉',
    difficulty: 4,
    recommendedLevel: 85,
    rewardSilver: [260000, 360000],
    rewardExp: 22000,
    dropNote: '大量银两 + 高级魔兽要诀 + 100/130级未鉴定军火',
    enemies: [
      { speciesId: 'guiwang', name: '镇塔妖王', level: 92, isBoss: true, school: 'mowang', hpMult: 3.4, atkMult: 1.35, skills: ['feisha', 'sanmei'] },
      { speciesId: 'tongzi', name: '红莲护法', level: 88, school: 'datang', hpMult: 2.0, atkMult: 1.2, skills: ['hengsao', 'pofu'] },
      { speciesId: 'huayao', name: '玄墨法魂', level: 88, school: 'longgong', hpMult: 1.9, atkMult: 1.18, skills: ['longjuan', 'longteng'] },
      { speciesId: 'vampy', name: '暗影封魔', level: 86, school: 'fangcun', hpMult: 1.8, skills: ['shixin', 'wulei'] },
      { speciesId: 'huayao', name: '莲音灵侍', level: 86, school: 'huasheng', hpMult: 2.0, skills: ['tuiqi', 'wofo'] },
      { speciesId: 'tongzi', name: '烈焰先锋', level: 84, hpMult: 1.5, skills: ['shane', 'h_bisha'] },
      { speciesId: 'huayao', name: '须弥法卫', level: 84, hpMult: 1.4, skills: ['taishan', 'xumi', 'h_moxin'] },
      { speciesId: 'vampy', name: '嗜血夜叉', level: 84, hpMult: 1.5, skills: ['h_lianji', 'h_xixue'] },
    ],
  },
  {
    id: 'disha',
    name: '天罡地煞 · 地魁星',
    subtitle: '顶级高难 5+5 满编 · 手动点杀与封控巅峰',
    difficulty: 5,
    recommendedLevel: 100,
    rewardSilver: [520000, 750000],
    rewardExp: 45000,
    dropNote: '必掉高级兽决 + 150级强化未鉴定装备 + 大量强化石',
    enemies: [
      { speciesId: 'guiwang', name: '地魁星主(大唐)', level: 108, isBoss: true, school: 'datang', hpMult: 4.5, atkMult: 1.45, skills: ['hengsao', 'pofu'] },
      { speciesId: 'huayao', name: '玄法星官(龙宫)', level: 104, school: 'longgong', hpMult: 2.6, atkMult: 1.32, skills: ['longjuan', 'longteng'] },
      { speciesId: 'vampy', name: '长生星官(化生)', level: 104, school: 'huasheng', hpMult: 2.8, skills: ['tuiqi', 'wofo', 'jingang'] },
      { speciesId: 'paopao', name: '神封星官(方寸)', level: 104, school: 'fangcun', hpMult: 2.5, skills: ['shixin', 'dingshen', 'wulei'] },
      { speciesId: 'tongzi', name: '赤焰星官(魔王)', level: 104, school: 'mowang', hpMult: 2.6, atkMult: 1.32, skills: ['feisha', 'sanmei'] },
      { speciesId: 'tongzi', name: '铁血童子', level: 100, hpMult: 1.9, atkMult: 1.25, skills: ['shane', 'h_bisha', 'h_shenyou'] },
      { speciesId: 'huayao', name: '玄法画魂', level: 100, hpMult: 1.8, atkMult: 1.25, skills: ['taishan', 'xumi', 'h_moxin', 'h_fabao'] },
      { speciesId: 'guiwang', name: '力劈鬼将', level: 100, hpMult: 2.0, atkMult: 1.28, skills: ['lipi', 'h_bisha', 'h_touxi'] },
      { speciesId: 'huayao', name: '烈火画魂', level: 100, hpMult: 1.8, atkMult: 1.25, skills: ['liehuo', 'xumi', 'h_falian'] },
      { speciesId: 'vampy', name: '神佑血宠', level: 100, hpMult: 2.2, skills: ['h_shenyou', 'h_fangyu', 'h_xixue'] },
    ],
  },
  {
    id: 'tiangong',
    name: '大闹天宫 · 齐天试炼',
    subtitle: '神兽云集 · 齐天灵猴 & 出其涂山灵狐巅峰试炼',
    difficulty: 5,
    recommendedLevel: 110,
    rewardSilver: [680000, 960000],
    rewardExp: 58000,
    dropNote: '必掉 140级灵饰 + 150级强化装备 + 高级兽决 + 可捕捉稀有涂山灵狐！',
    enemies: [
      { speciesId: 'sunwukong', name: '齐天灵猴(主怪)', level: 115, isBoss: true, hpMult: 4.8, atkMult: 1.52, skills: ['dangtou', 'h_bisha', 'h_touxi', 'h_shenyou'] },
      { speciesId: 'jiuweihu', name: '涂山灵狐(可抓)', level: 108, capturable: true, hpMult: 2.4, atkMult: 1.36, skills: ['chuqibuyi', 'xumi', 'liehuo', 'h_moxin', 'h_fabao'] },
      { speciesId: 'qilin', name: '祥瑞麒麟', level: 110, hpMult: 2.8, atkMult: 1.32, skills: ['taishan', 'xumi', 'h_falian', 'h_shenyou'] },
      { speciesId: 'fenghuang', name: '九天凤凰(化生)', level: 108, school: 'huasheng', hpMult: 2.7, skills: ['tuiqi', 'wofo', 'jingang'] },
      { speciesId: 'longgui', name: '镇殿龙龟(方寸)', level: 108, school: 'fangcun', hpMult: 3.1, skills: ['shixin', 'wulei', 'fashufangyu'] },
      { speciesId: 'jiguanniao', name: '天宫机关鸟', level: 105, hpMult: 2.0, atkMult: 1.28, skills: ['lipi', 'h_minjie', 'h_bisha'] },
      { speciesId: 'jiuweihu', name: '九尾狐灵(可抓)', level: 105, capturable: true, hpMult: 2.0, atkMult: 1.28, skills: ['chuqibuyi', 'liehuo', 'h_moxin'] },
      { speciesId: 'tongzi', name: '金甲童子', level: 105, hpMult: 2.1, atkMult: 1.28, skills: ['shane', 'h_bisha', 'h_shenyou'] },
    ],
  },
];

// ---------- 武神坛 · 5v5 门派竞技天梯 (Full 5-Hero + 5-Pet Rival Squads!) ----------

export interface ArenaTierDef {
  id: 'arena_1' | 'arena_2' | 'arena_3' | 'arena_4' | 'arena_5';
  tier: number;
  rankTitle: string;
  teamName: string;
  desc: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardTitle: string;
  petSpecies: [string, string, string, string, string];
}

export const ARENA_TIERS: ArenaTierDef[] = [
  {
    id: 'arena_1',
    tier: 1,
    rankTitle: '青铜新秀',
    teamName: '东海湾五侠队',
    desc: '经典精锐五门试水阵容，适合检验初次配装与五开集火',
    level: 70,
    hpMult: 1.65,
    atkMult: 1.05,
    rewardSilver: 300000,
    rewardTitle: '长安擂台新星',
    petSpecies: ['dahai', 'vampy', 'paopao', 'huayao', 'dahai'],
  },
  {
    id: 'arena_2',
    tier: 2,
    rankTitle: '白银精锐',
    teamName: '朱雀街豪门队',
    desc: '全员携带高连高必吸血鬼与须弥画魂，开始考验罗汉与封控',
    level: 84,
    hpMult: 2.25,
    atkMult: 1.22,
    rewardSilver: 550000,
    rewardTitle: '精锐比武状元',
    petSpecies: ['vampy', 'huayao', 'fenghuang', 'tongzi', 'huayao'],
  },
  {
    id: 'arena_3',
    tier: 3,
    rankTitle: '黄金勇武',
    teamName: '大雁塔伏魔战队',
    desc: '双法+大唐点杀配速体系，前排配备法防玄武龙龟与善恶童子',
    level: 98,
    hpMult: 2.9,
    atkMult: 1.38,
    rewardSilver: 900000,
    rewardTitle: '勇武天下第一',
    petSpecies: ['tongzi', 'huayao', 'longgui', 'fenghuang', 'guiwang'],
  },
  {
    id: 'arena_4',
    tier: 4,
    rankTitle: '翡翠神威',
    teamName: '珍宝阁远征军',
    desc: '全红翻页神宠与高速方寸一速强控，极度考验特技衔接与战中召唤',
    level: 114,
    hpMult: 3.7,
    atkMult: 1.54,
    rewardSilver: 1500000,
    rewardTitle: '神威无双战神',
    petSpecies: ['tongzi', 'qilin', 'longgui', 'fenghuang', 'guiwang'],
  },
  {
    id: 'arena_5',
    tier: 5,
    rankTitle: '👑 武神坛服战',
    teamName: '紫禁之巅 · 卫冕冠军队',
    desc: '全服巅峰服战五门满配 + 瑞兽麒麟/善恶童子/力劈鬼将，终极试炼！',
    level: 132,
    hpMult: 4.8,
    atkMult: 1.72,
    rewardSilver: 3000000,
    rewardTitle: '武神坛甲组总冠军',
    petSpecies: ['sunwukong', 'diting', 'longgui', 'jiuweihu', 'chiguo'],
  },
];

// ---------- 周末经典：十八门派闯关 · 五连极速竞速波次 ----------

export interface ChuangguanWaveDef {
  id: 'chuangguan_1' | 'chuangguan_2' | 'chuangguan_3' | 'chuangguan_4' | 'chuangguan_5';
  wave: number;
  school: SchoolId;
  chiefName: string;
  subtitle: string;
  level: number;
  hpMult: number;
  atkMult: number;
  minionSpecies: string;
  rewardSilver: number;
}

export const CHUANGGUAN_WAVES: ChuangguanWaveDef[] = [
  {
    id: 'chuangguan_1',
    wave: 1,
    school: 'datang',
    chiefName: '大唐官府首席 · 程咬金弟子',
    subtitle: '第 1 关 / 5 · 刚猛物攻阵（推荐一回合集火清场！）',
    level: 78,
    hpMult: 1.45,
    atkMult: 1.05,
    minionSpecies: 'vampy',
    rewardSilver: 160000,
  },
  {
    id: 'chuangguan_2',
    wave: 2,
    school: 'longgong',
    chiefName: '东海龙宫首席 · 龙卷护法',
    subtitle: '第 2 关 / 5 · 龙卷雨击法阵（速战速决抢回合数！）',
    level: 84,
    hpMult: 1.65,
    atkMult: 1.12,
    minionSpecies: 'chiguo',
    rewardSilver: 210000,
  },
  {
    id: 'chuangguan_3',
    wave: 3,
    school: 'fangcun',
    chiefName: '方寸山首席 · 菩提道童',
    subtitle: '第 3 关 / 5 · 封印五雷阵（神兽白泽【灵台清明】完克！）',
    level: 90,
    hpMult: 1.8,
    atkMult: 1.18,
    minionSpecies: 'baize',
    rewardSilver: 260000,
  },
  {
    id: 'chuangguan_4',
    wave: 4,
    school: 'huasheng',
    chiefName: '化生寺首席 · 慈悲圣僧',
    subtitle: '第 4 关 / 5 · 金刚推血续航阵（集火秒主防拉血！）',
    level: 96,
    hpMult: 2.0,
    atkMult: 1.22,
    minionSpecies: 'longgui',
    rewardSilver: 320000,
  },
  {
    id: 'chuangguan_5',
    wave: 5,
    school: 'mowang',
    chiefName: '魔王寨首席 · 平天妖尊（终关）',
    subtitle: '第 5 关 / 5 · 闯关大满贯终战！必掉高级藏宝图 + 高兽决！',
    level: 104,
    hpMult: 2.35,
    atkMult: 1.3,
    minionSpecies: 'jiuweihu',
    rewardSilver: 520000,
  },
];

export const GUILD_SKILLS: Record<GuildSkillId, GuildSkillDef> = {
  qiangshen: {
    id: 'qiangshen',
    name: '强身术',
    icon: '❤️',
    color: '#ef4444',
    costPerLevel: 85000,
    desc: '帮派镇帮之本：全队 5 位角色气血上限每级 +2%（满级 +40% 气血！）',
  },
  qiangzhuang: {
    id: 'qiangzhuang',
    name: '强壮',
    icon: '🛡️',
    color: '#f59e0b',
    costPerLevel: 110000,
    desc: '钢筋铁骨绝学：全队 5 位角色每级气血 +55、防御 +6（满级 +1100 HP / +120 防！）',
  },
  shensu: {
    id: 'shensu',
    name: '神速',
    icon: '💨',
    color: '#38bdf8',
    costPerLevel: 120000,
    desc: '五开抢速命门：全队 5 位角色每级速度 +5（满级全队 +100 速度，先手清场！）',
  },
  mingxiang: {
    id: 'mingxiang',
    name: '冥想',
    icon: '🔮',
    color: '#a855f7',
    costPerLevel: 90000,
    desc: '蓝量与灵力双修：全队 5 位角色每级魔法上限 +3%、法伤 +8（满级 +60% 蓝 / +160 法伤！）',
  },
};

export const BAOZI_EMOTES: Record<
  EmoteId,
  { id: EmoteId; code: string; name: string; caption: string; face: string; bg: string }
> = {
  e24: { id: 'e24', code: '#24', name: '翻白眼', caption: '哇！出无级别了？！', face: '🙄', bg: '#fef08a' },
  e89: { id: 'e89', code: '#89', name: '大哭求饶', caption: '高必别掉须弥啊呜呜~', face: '😭', bg: '#bae6fd' },
  e18: { id: 'e18', code: '#18', name: '霸气发怒', caption: '横扫千军给爷倒！', face: '😤', bg: '#fca5a5' },
  e28: { id: 'e28', code: '#28', name: '发财坏笑', caption: '这波炼妖赚翻咯~', face: '😏', bg: '#fde68a' },
  e99: { id: 'e99', code: '#99', name: '梦幻比心', caption: '五开快乐永不停歇♥', face: '😍', bg: '#fbcfe8' },
  e17: { id: 'e17', code: '#17', name: '得意大佬', caption: '全红核武谛听出列！', face: '😎', bg: '#bbf7d0' },
};

export const CELESTIAL_STARS: CelestialStarDef[] = [
  { id: 'tianxing_1', index: 1, name: '天魁星', title: '一星天罡 · 破军先锋', speciesId: 'vampy', minionSpecies: 'dahai', level: 86, hpMult: 1.55, atkMult: 1.05, rewardSilver: 200000, trait: '暴戾物理连击 · 推荐先集火主星', x: 64, y: 236 },
  { id: 'tianxing_2', index: 2, name: '天罡星', title: '二星天罡 · 炎凰星主', speciesId: 'fenghuang', minionSpecies: 'huayao', level: 92, hpMult: 1.7, atkMult: 1.1, rewardSilver: 240000, trait: '烈火法术齐射 · 建议开罗汉金钟', x: 132, y: 158 },
  { id: 'tianxing_3', index: 3, name: '天机星', title: '三星天罡 · 墨家机关', speciesId: 'jiguanniao', minionSpecies: 'leiniaoren', level: 98, hpMult: 1.85, atkMult: 1.15, rewardSilver: 290000, trait: '超高速度抢攻 · 风袋/鸟翔阵克制', x: 196, y: 84 },
  { id: 'tianxing_4', index: 4, name: '天闲星', title: '四星天罡 · 灵龟玄盾', speciesId: 'longgui', minionSpecies: 'huayao', level: 104, hpMult: 2.05, atkMult: 1.18, rewardSilver: 340000, trait: '高防御铁桶阵 · 法系爆发破甲！', x: 268, y: 152 },
  { id: 'tianxing_5', index: 5, name: '天勇星', title: '五星天罡 · 狂雷力劈', speciesId: 'leiniaoren', minionSpecies: 'vampy', level: 110, hpMult: 2.2, atkMult: 1.24, rewardSilver: 400000, trait: '高爆力劈点杀 · 方寸先手封印！', x: 246, y: 254 },
  { id: 'tianxing_6', index: 6, name: '天雄星', title: '六星天罡 · 持国巡天', speciesId: 'chiguo', minionSpecies: 'tongzi', level: 116, hpMult: 2.38, atkMult: 1.28, rewardSilver: 460000, trait: '须弥法波轰炸 · 必备抗法配装', x: 348, y: 204 },
  { id: 'tianxing_7', index: 7, name: '天猛星', title: '七星天罡 · 幽冥鬼帝', speciesId: 'guiwang', minionSpecies: 'vampy', level: 122, hpMult: 2.55, atkMult: 1.32, rewardSilver: 530000, trait: '嗜血狂袭强攻 · 善用化生推血', x: 374, y: 92 },
  { id: 'tianxing_8', index: 8, name: '天威星', title: '八星天罡 · 麒麟镇岳', speciesId: 'qilin', minionSpecies: 'longgui', level: 128, hpMult: 2.75, atkMult: 1.36, rewardSilver: 600000, trait: '泰山压顶震慑 · 首通必掉高兽决', x: 458, y: 146 },
  { id: 'tianxing_9', index: 9, name: '天英星', title: '九星天罡 · 涂山妖尊', speciesId: 'jiuweihu', minionSpecies: 'chiguo', level: 134, hpMult: 2.95, atkMult: 1.42, rewardSilver: 680000, trait: '出其不意双倍法爆 · 极致爆发对轰', x: 446, y: 256 },
  { id: 'tianxing_10', index: 10, name: '天贵星', title: '十星天罡 · 祥瑞白泽', speciesId: 'baize', minionSpecies: 'qilin', level: 140, hpMult: 3.15, atkMult: 1.46, rewardSilver: 780000, trait: '灵台清明抗封 · 考验硬实力输出', x: 544, y: 204 },
  { id: 'tianxing_11', index: 11, name: '天富星', title: '十一星天罡 · 齐天战圣', speciesId: 'sunwukong', minionSpecies: 'jiuweihu', level: 146, hpMult: 3.4, atkMult: 1.52, rewardSilver: 900000, trait: '当头一棒一棍秒杀 · 全队集火破之', x: 566, y: 94 },
  { id: 'tianxing_12', index: 12, name: '天满星', title: '十二星终极 · 核武谛听尊', speciesId: 'diting', minionSpecies: 'sunwukong', level: 155, hpMult: 3.8, atkMult: 1.6, rewardSilver: 1280000, trait: '观照万象四轮毁天灭地！首通赐 150 强化神兵 + 高级藏宝图×2！', x: 634, y: 162 },
];

export const PET_INNER_CORES: Record<PetInnerCoreId, PetInnerCoreDef> = {
  sheshenji: {
    id: 'sheshenji',
    name: '舍身击',
    icon: '⚔️',
    color: '#ef4444',
    roleTag: '攻宠爆发',
    baseCost: 220000,
    desc: '经典物理顶配内丹：物理结果额外 +8%（满5层 +18% 伤害与 +10% 面板物攻！）',
  },
  cuixinlang: {
    id: 'cuixinlang',
    name: '催心浪',
    icon: '🌊',
    color: '#38bdf8',
    roleTag: '须弥/谛听',
    baseCost: 260000,
    desc: '须弥法宠本命内丹：法术结果 +8%～18%，每层额外 +3% 法暴率（满5层 +15% 法暴！）',
  },
  tengnuojin: {
    id: 'tengnuojin',
    name: '腾挪劲',
    icon: '🛡️',
    color: '#4ade80',
    roleTag: '全能保命',
    baseCost: 200000,
    desc: '武神坛神丹：受击时 22%（满5层 38%）概率触发格挡，直接减免 50% 伤害！',
  },
  suijiaren: {
    id: 'suijiaren',
    name: '碎甲刃',
    icon: '💥',
    color: '#f59e0b',
    roleTag: '破防点杀',
    baseCost: 210000,
    desc: '物理破甲神丹：物理攻击无视目标 18%（满5层 30%）物理防御，专克高防地煞！',
  },
  xuanwuqu: {
    id: 'xuanwuqu',
    name: '玄武躯',
    icon: '🐢',
    color: '#a855f7',
    roleTag: '血耐神宠',
    baseCost: 190000,
    desc: '钢铁气血内丹：召唤兽气血上限永久 +12%（满5层 +24% 气血上限！）',
  },
};

export const BATCH_ALCHEMY_RECIPES: Array<{
  id: string;
  label: string;
  mainId: string;
  subId: string;
  costSilver: number;
  tag: string;
}> = [
  { id: 'diting_chiguo', label: '核武谛听 × 持国巡守', mainId: 'diting', subId: 'chiguo', costSilver: 680000, tag: '冲双特殊观照须弥！' },
  { id: 'tongzi_fox', label: '毗舍童子 × 涂山灵狐', mainId: 'tongzi', subId: 'jiuweihu', costSilver: 520000, tag: '冲10+技出其不意！' },
  { id: 'monkey_vampy', label: '齐天灵猴 × 吸血鬼', mainId: 'sunwukong', subId: 'vampy', costSilver: 460000, tag: '冲当头一棒多技攻！' },
  { id: 'baize_qilin', label: '祥瑞白泽 × 祥瑞麒麟', mainId: 'baize', subId: 'qilin', costSilver: 560000, tag: '冲灵台清明耐法！' },
];

export const QUICK_NPC_TELEPORTS: Array<{
  id: string;
  name: string;
  role: string;
  spriteKey: string;
  mapId: WorldMapId;
  x: number;
  y: number;
  modal?: 'quests' | 'forge' | 'alchemy' | 'ghostmarket' | 'treasure';
}> = [
  { id: 'tp_zhongkui', name: '地府钟馗', role: '领抓鬼十环', spriteKey: 'npc_zhongkui', mapId: 'changan', x: 640, y: 405, modal: 'quests' },
  { id: 'tp_blacksmith', name: '长安名匠', role: '打造鉴150/灵饰', spriteKey: 'npc_blacksmith', mapId: 'changan', x: 255, y: 400, modal: 'forge' },
  { id: 'tp_fairy', name: '灵兽仙子', role: '八卦炼妖/内丹', spriteKey: 'npc_fairy', mapId: 'changan', x: 1020, y: 390, modal: 'alchemy' },
  { id: 'tp_ghost', name: '鬼市阿织', role: '长安鬼市捡漏', spriteKey: 'npc_ghostmerchant', mapId: 'changan', x: 845, y: 515, modal: 'ghostmarket' },
  { id: 'tp_taibai', name: '太白金星', role: '天宫蟠桃赐福', spriteKey: 'npc_taibai', mapId: 'tiangong', x: 640, y: 430 },
  { id: 'tp_longwang', name: '东海龙王', role: '龙宫赐五宝高图', spriteKey: 'npc_longwang', mapId: 'longgong', x: 640, y: 430 },
];

export const MYTHIC_MOUNTS: Record<MountId, MountDef> = {
  xiangyun: {
    id: 'xiangyun',
    name: '筋斗祥云',
    icon: '☁️',
    color: '#fde047',
    auraHex: 0xfef08a,
    spriteKey: 'pet_paopao',
    unlockPrice: 0,
    upgradeBase: 140000,
    roleTag: '抢速先手',
    desc: '经典金光祥云坐骑：统御五开全部召唤兽速度每级 +2%（满10级 +20% 宝宝速度！）',
  },
  jinmaohou: {
    id: 'jinmaohou',
    name: '炽焰金毛吼',
    icon: '🔥',
    color: '#ef4444',
    auraHex: 0xef4444,
    spriteKey: 'pet_qilin',
    unlockPrice: 480000,
    upgradeBase: 180000,
    roleTag: '攻宠统御',
    desc: '上古凶兽祥瑞：世界地图脚踏赤焰光云，统御全队召唤兽物攻每级 +2.2%（满级 +22% 物伤！）',
  },
  bingjinghu: {
    id: 'bingjinghu',
    name: '九尾冰晶狐',
    icon: '🦊',
    color: '#38bdf8',
    auraHex: 0x38bdf8,
    spriteKey: 'pet_jiuweihu',
    unlockPrice: 550000,
    upgradeBase: 190000,
    roleTag: '须弥/谛听统御',
    desc: '冰雪灵狐祥瑞：脚踏冰蓝仙雾，统御全队须弥/谛听法伤每级 +2.2%（满级 +22% 法伤！）',
  },
  xuanwugui: {
    id: 'xuanwugui',
    name: '紫金玄武龟',
    icon: '🐢',
    color: '#4ade80',
    auraHex: 0x4ade80,
    spriteKey: 'pet_longgui',
    unlockPrice: 420000,
    upgradeBase: 165000,
    roleTag: '耐血抗压',
    desc: '玄武神盾坐骑：脚踏翡翠仙环，统御全队召唤兽气血 +2.5%/级、防御 +2%/级！',
  },
  qinglongnian: {
    id: 'qinglongnian',
    name: '九天青龙辇',
    icon: '🐉',
    color: '#c084fc',
    auraHex: 0xc084fc,
    spriteKey: 'pet_baize',
    unlockPrice: 880000,
    upgradeBase: 240000,
    roleTag: '全能神豪至尊',
    desc: '长安第一神豪祥瑞：脚踏紫金龙气，统御全队召唤兽全属性（血/攻/法/防/速）每级 +1.8%！',
  },
};

export interface WorldBossTierDef {
  grade: 'B' | 'A' | 'S' | 'SS' | 'SSS' | 'EX';
  title: string;
  minDmg: number;
  color: string;
  silver: number;
  tickets: number;
  fiveTreasures: number;
  highBook: boolean;
  highMap: boolean;
  weapon150?: boolean;
}

export const WORLD_BOSS_TIERS: WorldBossTierDef[] = [
  { grade: 'EX', title: '洪荒主宰', minDmg: 800000, color: '#e879f9', silver: 2000000, tickets: 5, fiveTreasures: 5, highBook: true, highMap: true, weapon150: true },
  { grade: 'SSS', title: '绝世武神', minDmg: 520000, color: '#f472b6', silver: 1200000, tickets: 3, fiveTreasures: 3, highBook: true, highMap: true },
  { grade: 'SS', title: '破魔至尊', minDmg: 320000, color: '#fde047', silver: 850000, tickets: 2, fiveTreasures: 3, highBook: true, highMap: false },
  { grade: 'S', title: '伏魔统帅', minDmg: 160000, color: '#fb923c', silver: 580000, tickets: 1, fiveTreasures: 2, highBook: false, highMap: false },
  { grade: 'A', title: '斩妖先锋', minDmg: 60000, color: '#38bdf8', silver: 350000, tickets: 1, fiveTreasures: 1, highBook: false, highMap: false },
  { grade: 'B', title: '试炼勇士', minDmg: 0, color: '#94a3b8', silver: 200000, tickets: 0, fiveTreasures: 1, highBook: false, highMap: false },
];

export function getWorldBossTier(totalDmg: number): WorldBossTierDef {
  return WORLD_BOSS_TIERS.find((t) => totalDmg >= t.minDmg) ?? WORLD_BOSS_TIERS[WORLD_BOSS_TIERS.length - 1];
}

export const ACHIEVEMENT_MILESTONES: AchievementMilestoneDef[] = [
  { points: 10, name: '初入三界礼盒', icon: '🎁', color: '#4ade80', desc: '50万银两 + 超级金柳露×10' },
  { points: 20, name: '五开精英宝匣', icon: '💎', color: '#38bdf8', desc: '80万银两 + 高级藏宝图×1 + 转盘券×2' },
  { points: 35, name: '珍宝阁豪门箱', icon: '💍', color: '#f59e0b', desc: '150万银两 + 140未鉴定灵饰×2 + 强化石×60' },
  { points: 50, name: '武神坛名宿箱', icon: '⚔️', color: '#f472b6', desc: '280万银两 + 150强化武器×1 + 高级兽决×2' },
  { points: 75, name: '盛唐传奇至尊箱', icon: '👑', color: '#fde047', desc: '500万银两 + 变异8技核武谛听×1 + 高图×3！' },
];

export const SCHOOL_ARTIFACTS: Record<SchoolId, SchoolArtifactDef> = {
  datang: {
    school: 'datang',
    name: '轩辕剑灵',
    color: '#f59e0b',
    roleTag: '物理神器',
    desc: '大唐镇派神兵：每星物理伤害 +60、物暴 +2%（满 5 星 +300 伤害 +10% 必杀！）',
  },
  longgong: {
    school: 'longgong',
    name: '四海龙珠',
    color: '#38bdf8',
    roleTag: '龙吟法器',
    desc: '东海定海神珠：每星法术伤害 +60、法暴 +2%（满 5 星 +300 法伤 +10% 法暴！）',
  },
  fangcun: {
    school: 'fangcun',
    name: '太极乾坤图',
    color: '#a855f7',
    roleTag: '一速神器',
    desc: '菩提老祖秘卷：每星速度 +18、封印命中 +3%（满 5 星 +90 速度稳抢一速！）',
  },
  huasheng: {
    school: 'huasheng',
    name: '慈悲紫金钵',
    color: '#4ade80',
    roleTag: '金刚法器',
    desc: '佛门护体圣器：每星气血上限 +320、双防 +28（满 5 星 +1600 血 +140 双防！）',
  },
  mowang: {
    school: 'mowang',
    name: '平天芭蕉扇',
    color: '#ef4444',
    roleTag: '焚天法器',
    desc: '牛魔王镇山宝扇：每星法术伤害 +55、法暴 +3%（满 5 星 +275 法伤 +15% 狂暴！）',
  },
};

export const LINGXI_JADES: Record<
  LingxiJadeType,
  { id: LingxiJadeType; name: string; color: string; short: string; bonusDesc: string }
> = {
  red: { id: 'red', name: '红曜灵犀玉', color: '#ef4444', short: '红·物伤', bonusDesc: '物伤 +45 · 物暴 +2%' },
  blue: { id: 'blue', name: '蓝灵灵犀玉', color: '#38bdf8', short: '蓝·法伤', bonusDesc: '法伤 +45 · 法暴 +2%' },
  gold: { id: 'gold', name: '金风灵犀玉', color: '#fde047', short: '金·速度', bonusDesc: '速度 +16 · 封印 +2%' },
  green: { id: 'green', name: '翠命灵犀玉', color: '#4ade80', short: '翠·血防', bonusDesc: '气血 +220 · 双防 +22' },
};

export interface ImperialExamQuestion {
  id: string;
  prompt: string;
  hint: string;
  correctIndex: number;
  options: Array<{
    label: string;
    iconKind: 'sprite' | 'stunt' | 'book' | 'artifact';
    iconKey: string;
  }>;
}

export const IMPERIAL_EXAM_QUESTIONS: ImperialExamQuestion[] = [
  {
    id: 'q_diting',
    prompt: '以下哪只上古神兽天生携带【观照万象】四轮毁灭法术？',
    hint: '武神坛翻盘核武器，一回合连放四系大法！',
    correctIndex: 0,
    options: [
      { label: '核武谛听', iconKind: 'sprite', iconKey: 'pet_diting' },
      { label: '祥瑞白泽', iconKind: 'sprite', iconKey: 'pet_baize' },
      { label: '齐天灵猴', iconKind: 'sprite', iconKey: 'pet_sunwukong' },
      { label: '玄武龙龟', iconKind: 'sprite', iconKey: 'pet_longgui' },
    ],
  },
  {
    id: 'q_luohan',
    prompt: '武神坛中可令我方全体 3 回合法术伤害减半的核心大特技是？',
    hint: '金钟罩体，龙宫魔王见了都头疼！',
    correctIndex: 0,
    options: [
      { label: '罗汉金钟', iconKind: 'stunt', iconKey: 'luohan' },
      { label: '晶清诀', iconKind: 'stunt', iconKey: 'jingqing' },
      { label: '破血狂攻', iconKind: 'stunt', iconKey: 'poxue' },
      { label: '慈航普度', iconKind: 'stunt', iconKey: 'cihang' },
    ],
  },
  {
    id: 'q_bisha',
    prompt: '哪本高级魔兽要诀可直接赋予物理攻击 20% 必杀暴击率？',
    hint: '全红攻宠必打第一红书！',
    correctIndex: 0,
    options: [
      { label: '高级必杀', iconKind: 'book', iconKey: 'h_bisha' },
      { label: '高级魔之心', iconKind: 'book', iconKey: 'h_moxin' },
      { label: '高级神佑复生', iconKind: 'book', iconKey: 'h_shenyou' },
      { label: '高级敏捷', iconKind: 'book', iconKey: 'h_minjie' },
    ],
  },
  {
    id: 'q_sunwukong',
    prompt: '哪只神兽携带招牌神技【当头一棒】，暴击时一棍清场？',
    hint: '花果山水帘洞主，手持金箍棒！',
    correctIndex: 1,
    options: [
      { label: '涂山灵狐', iconKind: 'sprite', iconKey: 'pet_jiuweihu' },
      { label: '齐天灵猴', iconKind: 'sprite', iconKey: 'pet_sunwukong' },
      { label: '瑞兽麒麟', iconKind: 'sprite', iconKey: 'pet_qilin' },
      { label: '持国巡守', iconKind: 'sprite', iconKey: 'pet_chiguo' },
    ],
  },
  {
    id: 'q_xuanyuan',
    prompt: '大唐官府本命神器【轩辕剑灵】对应的神器徽记是？',
    hint: '金色神剑，每星 +60 物理伤害！',
    correctIndex: 0,
    options: [
      { label: '轩辕剑灵', iconKind: 'artifact', iconKey: 'datang' },
      { label: '四海龙珠', iconKind: 'artifact', iconKey: 'longgong' },
      { label: '太极乾坤图', iconKind: 'artifact', iconKey: 'fangcun' },
      { label: '慈悲紫金钵', iconKind: 'artifact', iconKey: 'huasheng' },
    ],
  },
  {
    id: 'q_baize',
    prompt: '哪只上古瑞兽天生自带【灵台清明】光环，令全队抗封并加暴击？',
    hint: '通晓万物之情，雪白圣兽！',
    correctIndex: 2,
    options: [
      { label: '超级泡泡', iconKind: 'sprite', iconKey: 'pet_paopao' },
      { label: '烈焰凤凰', iconKind: 'sprite', iconKey: 'pet_fenghuang' },
      { label: '祥瑞白泽', iconKind: 'sprite', iconKey: 'pet_baize' },
      { label: '鬼将', iconKind: 'sprite', iconKey: 'pet_boss_guiwang' },
    ],
  },
  {
    id: 'q_moxin',
    prompt: '须弥法宠与核武谛听最核心的 +20% 法术伤害增幅红书是？',
    hint: '法系第一增伤红书！',
    correctIndex: 1,
    options: [
      { label: '高级吸血', iconKind: 'book', iconKey: 'h_xixue' },
      { label: '高级魔之心', iconKind: 'book', iconKey: 'h_moxin' },
      { label: '高级偷袭', iconKind: 'book', iconKey: 'h_touxi' },
      { label: '高级连击', iconKind: 'book', iconKey: 'h_lianji' },
    ],
  },
  {
    id: 'q_jingqing',
    prompt: '全队解除全部封印并集体恢复气血的武神坛第一解控特技是？',
    hint: '方寸山封印最怕见到的神级特技！',
    correctIndex: 2,
    options: [
      { label: '破血狂攻', iconKind: 'stunt', iconKey: 'poxue' },
      { label: '罗汉金钟', iconKind: 'stunt', iconKey: 'luohan' },
      { label: '晶清诀', iconKind: 'stunt', iconKey: 'jingqing' },
      { label: '慈航普度', iconKind: 'stunt', iconKey: 'cihang' },
    ],
  },
];

export const LIMITED_COSTUMES: Record<Exclude<CostumeId, 'none'>, CostumeDef> = {
  qinghuaci: {
    id: 'qinghuaci',
    name: '绝版·青花瓷',
    icon: '🏺',
    color: '#38bdf8',
    auraHex: 0x38bdf8,
    price: 680000,
    cbgValue: 8800,
    roleTag: '传世法系至尊',
    desc: '梦幻西游第一限量神话：全队 5 位角色脚下浮现瓷蓝仙气光环，全队法伤 +6%、藏宝阁总价 +¥8,800！',
  },
  langtaosha: {
    id: 'langtaosha',
    name: '绝版·浪淘沙',
    icon: '🌊',
    color: '#f59e0b',
    auraHex: 0xf59e0b,
    price: 680000,
    cbgValue: 8800,
    roleTag: '武神坛物攻神袍',
    desc: '鎏金碧浪江湖豪杰锦衣：脚下流转金涛光环，全队物理伤害 +6%、藏宝阁总价 +¥8,800！',
  },
  binghanxiao: {
    id: 'binghanxiao',
    name: '仙品·冰寒绡',
    icon: '❄️',
    color: '#a5f3fc',
    auraHex: 0x67e8f9,
    price: 580000,
    cbgValue: 6600,
    roleTag: '一速飘逸仙裳',
    desc: '霜雪轻纱绝美礼服：脚下绽放冰晶星阵，全队速度 +28、抗封 +5%、藏宝阁总价 +¥6,600！',
  },
  chiyanlong: {
    id: 'chiyanlong',
    name: '战神·炽焰龙甲',
    icon: '🔥',
    color: '#ef4444',
    auraHex: 0xef4444,
    price: 750000,
    cbgValue: 9600,
    roleTag: '双暴狂战神甲',
    desc: '赤金龙纹战神铠甲：脚下烈焰金轮盘旋，全队气血 +6%、双暴率 +4%、藏宝阁总价 +¥9,600！',
  },
  ziqihongmeng: {
    id: 'ziqihongmeng',
    name: '至尊·紫气鸿蒙',
    icon: '👑',
    color: '#e879f9',
    auraHex: 0xe879f9,
    price: 1280000,
    cbgValue: 18800,
    roleTag: '长安第一神豪',
    desc: '紫金至尊旋转莲台锦衣：全队气血/物伤/法伤/速度全属性 +5%、藏宝阁总价 +¥18,800！',
  },
};

export interface MonopolyTileDef {
  index: number;
  label: string;
  icon: string;
  color: string;
  kind: 'start' | 'silver' | 'fivetreasure' | 'c66' | 'highbook' | 'highmap' | 'lingshi' | 'weapon150' | 'wheel' | 'stones' | 'pet' | 'jackpot';
}

export const MONOPOLY_TILES: MonopolyTileDef[] = [
  { index: 0, label: '长安起点', icon: '🏁', color: '#fde047', kind: 'start' },
  { index: 1, label: '银库+22万', icon: '💰', color: '#f59e0b', kind: 'silver' },
  { index: 2, label: '五宝×2', icon: '🎁', color: '#38bdf8', kind: 'fivetreasure' },
  { index: 3, label: 'C66×5', icon: '🧪', color: '#4ade80', kind: 'c66' },
  { index: 4, label: '高级红书', icon: '📕', color: '#ef4444', kind: 'highbook' },
  { index: 5, label: '强化×25', icon: '💎', color: '#60a5fa', kind: 'stones' },
  { index: 6, label: '转盘券×2', icon: '🎡', color: '#c084fc', kind: 'wheel' },
  { index: 7, label: '银库+28万', icon: '🪙', color: '#fbbf24', kind: 'silver' },
  { index: 8, label: '高级宝图', icon: '🌟', color: '#f472b6', kind: 'highmap' },
  { index: 9, label: '140灵饰', icon: '💍', color: '#fb923c', kind: 'lingshi' },
  { index: 10, label: '五宝×2', icon: '🎁', color: '#38bdf8', kind: 'fivetreasure' },
  { index: 11, label: 'C66×6', icon: '🧪', color: '#4ade80', kind: 'c66' },
  { index: 12, label: '150神兵', icon: '⚔️', color: '#fde047', kind: 'weapon150' },
  { index: 13, label: '强化×30', icon: '💎', color: '#60a5fa', kind: 'stones' },
  { index: 14, label: '神兽奇遇', icon: '🐾', color: '#e879f9', kind: 'pet' },
  { index: 15, label: '百万龙库', icon: '👑', color: '#fde047', kind: 'jackpot' },
];

export type ClassicDungeonId = 'wuji' | 'shuilu' | 'mijing';

export interface ClassicDungeonDef {
  id: ClassicDungeonId;
  name: string;
  subtitle: string;
  color: string;
  icon: string;
  finalRewardDesc: string;
  stages: Array<{
    stage: 1 | 2 | 3;
    encounterId: BattleEncounterDef['id'];
    bossName: string;
    speciesId: string;
    minionSpecies: string;
    level: number;
    hpMult: number;
    atkMult: number;
    rewardSilver: number;
  }>;
}

export const CLASSIC_DUNGEONS: ClassicDungeonDef[] = [
  {
    id: 'wuji',
    name: '乌鸡国副本',
    subtitle: '经典必刷五开神本 · 惩戒假国王救真王！',
    color: '#4ade80',
    icon: '🌳',
    finalRewardDesc: '52万银 + 130附魔套装神兵 + 140灵饰 + 转盘券×1',
    stages: [
      { stage: 1, encounterId: 'dungeon_wuji_1', bossName: '荆棘树妖王', speciesId: 'huayao', minionSpecies: 'dahai', level: 92, hpMult: 1.5, atkMult: 1.05, rewardSilver: 180000 },
      { stage: 2, encounterId: 'dungeon_wuji_2', bossName: '伪装假国王', speciesId: 'guiwang', minionSpecies: 'vampy', level: 98, hpMult: 1.75, atkMult: 1.12, rewardSilver: 260000 },
      { stage: 3, encounterId: 'dungeon_wuji_3', bossName: '文殊青毛狮猁怪', speciesId: 'qilin', minionSpecies: 'fenghuang', level: 106, hpMult: 2.15, atkMult: 1.2, rewardSilver: 520000 },
    ],
  },
  {
    id: 'shuilu',
    name: '水陆大会副本',
    subtitle: '盛唐长安第一法会 · 护法镇魔爆高兽决！',
    color: '#38bdf8',
    icon: '🙏',
    finalRewardDesc: '78万银 + 高级魔兽要诀×1 + 五宝×3 + 140灵饰',
    stages: [
      { stage: 1, encounterId: 'dungeon_shuilu_1', bossName: '妖风毒虫精', speciesId: 'leiniaoren', minionSpecies: 'jiguanniao', level: 108, hpMult: 1.85, atkMult: 1.15, rewardSilver: 240000 },
      { stage: 2, encounterId: 'dungeon_shuilu_2', bossName: '黑风妖僧护法', speciesId: 'chiguo', minionSpecies: 'longgui', level: 116, hpMult: 2.15, atkMult: 1.22, rewardSilver: 360000 },
      { stage: 3, encounterId: 'dungeon_shuilu_3', bossName: '水陆护法试炼尊', speciesId: 'baize', minionSpecies: 'chiguo', level: 124, hpMult: 2.55, atkMult: 1.3, rewardSilver: 780000 },
    ],
  },
  {
    id: 'mijing',
    name: '秘境降妖副本',
    subtitle: '五开终极经验银两天堂 · 关底直爆 150 神兵与变异神胚！',
    color: '#f472b6',
    icon: '🌌',
    finalRewardDesc: '128万银 + 150强化神兵 + 高级宝图×1 + 变异5+技神胚',
    stages: [
      { stage: 1, encounterId: 'dungeon_mijing_1', bossName: '青莲秘境守卫', speciesId: 'jiuweihu', minionSpecies: 'tongzi', level: 126, hpMult: 2.35, atkMult: 1.28, rewardSilver: 340000 },
      { stage: 2, encounterId: 'dungeon_mijing_2', bossName: '齐天幻影战将', speciesId: 'sunwukong', minionSpecies: 'jiuweihu', level: 136, hpMult: 2.75, atkMult: 1.36, rewardSilver: 480000 },
      { stage: 3, encounterId: 'dungeon_mijing_3', bossName: '秘境绝世谛听尊', speciesId: 'diting', minionSpecies: 'sunwukong', level: 146, hpMult: 3.2, atkMult: 1.45, rewardSilver: 1280000 },
    ],
  },
];

export function getWinStreakMultiplier(streak: number): { mult: number; label: string } {
  if (streak >= 10) return { mult: 1.35, label: `👑 霸服 ${streak} 连胜 (+35%)` };
  if (streak >= 5) return { mult: 1.2, label: `🔥 狂热 ${streak} 连胜 (+20%)` };
  if (streak >= 3) return { mult: 1.1, label: `⚡ 顺风 ${streak} 连胜 (+10%)` };
  return { mult: 1.0, label: '' };
}

export interface FishingSpeciesDef {
  id: string;
  name: string;
  rarity: '精良' | '稀有' | '珍稀' | '传说';
  color: string;
  icon: string;
  silverRange: [number, number];
  bonusLabel: string;
  desc: string;
}

export const FISHING_SPECIES: FishingSpeciesDef[] = [
  {
    id: 'spirit_crab',
    name: '百年灵蟹',
    rarity: '精良',
    color: '#fb923c',
    icon: '🦀',
    silverRange: [120000, 190000],
    bonusLabel: '金香玉×3 + 五龙丹×2',
    desc: '傲来礁石间灵气滋养的红螯巨蟹，肉质鲜美可炼顶级疗伤药。',
  },
  {
    id: 'pearl_puffer',
    name: '珍珠河豚',
    rarity: '精良',
    color: '#38bdf8',
    icon: '🐡',
    silverRange: [140000, 220000],
    bonusLabel: '超级金柳露×2',
    desc: '腹含东海夜明珠的圆润灵豚，深受长安炼妖师追捧。',
  },
  {
    id: 'abyss_eel',
    name: '玄水灵鳗',
    rarity: '稀有',
    color: '#818cf8',
    icon: '🐍',
    silverRange: [200000, 310000],
    bonusLabel: '强化石×12',
    desc: '游曳于东海龙宫外围深海的雷纹灵鳗，鳞片可淬神兵。',
  },
  {
    id: 'koi_lucky',
    name: '锦鲤祥鱼',
    rarity: '稀有',
    color: '#f472b6',
    icon: '🐠',
    silverRange: [220000, 340000],
    bonusLabel: '鸿运转盘券×1',
    desc: '盛唐渔民奉为吉兆的红白锦鲤，钓起必带鸿运加身！',
  },
  {
    id: 'golden_arowana',
    name: '东海金龙鱼',
    rarity: '珍稀',
    color: '#fde047',
    icon: '🐉',
    silverRange: [280000, 440000],
    bonusLabel: '上古五宝×1',
    desc: '金鳞映日、须髯如龙的东海极品灵鱼，价值连城！',
  },
  {
    id: 'sunken_chest',
    name: '沉底古宝箱',
    rarity: '传说',
    color: '#e879f9',
    icon: '🧰',
    silverRange: [420000, 660000],
    bonusLabel: '高级红书 或 140未鉴定灵饰！',
    desc: '大唐商船遗落东海的龙纹秘宝匣，黄金提竿极易起获！',
  },
];

export const PET_TRAITS: Record<Exclude<PetTraitId, 'none'>, PetTraitDef> = {
  shunfa: {
    id: 'shunfa',
    name: '瞬法',
    icon: '⚡',
    color: '#38bdf8',
    cbgValue: 2800,
    shortTag: '法伤+12%·实战法伤再+14%·法暴+6%',
    desc: '经典武神坛瞬法须弥特性：面板法伤 +12%、法术暴击 +6%，战斗施法伤害再增幅 +14%！',
  },
  lingren: {
    id: 'lingren',
    name: '灵刃',
    icon: '🗡️',
    color: '#ef4444',
    cbgValue: 2800,
    shortTag: '物暴+8%·无视10%防·暴伤+22%',
    desc: '顶级点杀灵刃特性：物理暴击 +8%、无视目标 10% 物防，触发必杀时暴击倍率飙至 2.07×！',
  },
  lipo: {
    id: 'lipo',
    name: '力破',
    icon: '💥',
    color: '#f59e0b',
    cbgValue: 2400,
    shortTag: '物理伤害永久+12%',
    desc: '狂暴破甲力破特性：面板物理伤害永久暴涨 +12%，平砍与力劈善恶刀刀见血！',
  },
  zhengfeng: {
    id: 'zhengfeng',
    name: '争锋',
    icon: '⚔️',
    color: '#e879f9',
    cbgValue: 2600,
    shortTag: '对敌宠与首领增伤+16%',
    desc: '服战清宠核武特性：对敌方召唤兽与所有首领 Boss 造成的物法伤害额外 +16%！',
  },
  nijing: {
    id: 'nijing',
    name: '逆境',
    icon: '🛡️',
    color: '#4ade80',
    cbgValue: 2200,
    shortTag: '气血+14%·双防+10%·抗封+12%',
    desc: '绝境翻盘血耐特性：气血上限 +14%、物法双防 +10%、抗封 +12%，站桩神盾！',
  },
};

export const DAILY_ACTIVITY_CHESTS: DailyActivityChestDef[] = [
  { points: 20, name: '初露锋芒铜箱', icon: '📦', color: '#fb923c', desc: '+25万银 · 强化石×15' },
  { points: 40, name: '五开勤勉银箱', icon: '🎁', color: '#38bdf8', desc: '上古五宝×3 · C66×5' },
  { points: 60, name: '盛唐鸿运金箱', icon: '💎', color: '#fde047', desc: '转盘券×2 · 140灵饰×1' },
  { points: 80, name: '紫气东来玉箱', icon: '🏺', color: '#c084fc', desc: '高级红书×1 · 高级宝图×1' },
  { points: 100, name: '长安至尊龙箱', icon: '👑', color: '#f472b6', desc: '+88万银 · 150神兵 · 变异神胚' },
];

export interface SuperMythicExchangeDef {
  id: string;
  name: string;
  speciesId: string;
  spriteKey: string;
  color: string;
  roleTag: string;
  skills: string[];
  trait: Exclude<PetTraitId, 'none'>;
  innerCoreId: PetInnerCoreId;
  desc: string;
}

export const SUPER_MYTHIC_EXCHANGES: SuperMythicExchangeDef[] = [
  {
    id: 'super_paopao',
    name: '超级泡泡王',
    speciesId: 'paopao',
    spriteKey: 'pet_paopao',
    color: '#f472b6',
    roleTag: '8红善恶灵刃物王',
    skills: ['shane', 'h_bisha', 'h_lianji', 'h_touxi', 'h_xixue', 'h_yezhan', 'h_shenyou', 'h_minjie'],
    trait: 'lingren',
    innerCoreId: 'sheshenji',
    desc: '梦幻西游初代神兽至尊！1.300满成长 + 5层舍身击 + 灵刃特性 + 8红善恶全配齐！',
  },
  {
    id: 'super_wukong',
    name: '超级齐天大圣',
    speciesId: 'sunwukong',
    spriteKey: 'pet_sunwukong',
    color: '#f59e0b',
    roleTag: '8红当头力劈破甲王',
    skills: ['dangtou', 'lipi', 'h_bisha', 'h_touxi', 'h_xixue', 'h_yezhan', 'h_shenyou', 'h_fangyu'],
    trait: 'lipo',
    innerCoreId: 'suijiaren',
    desc: '大闹天宫齐天大圣降临！当头一棒+力劈华山双特殊 + 力破特性 + 5层碎甲刃！',
  },
  {
    id: 'super_diting',
    name: '超级核武谛听',
    speciesId: 'diting',
    spriteKey: 'pet_diting',
    color: '#38bdf8',
    roleTag: '9红观照须弥四轮核弹',
    skills: ['guanzhao', 'xumi', 'taishan', 'liehuo', 'shuiman', 'benlei', 'h_moxin', 'h_fabao', 'h_falian'],
    trait: 'shunfa',
    innerCoreId: 'cuixinlang',
    desc: '武神坛第一毁天灭地九红核武！观照万象+须弥+四大群法+瞬法特性+5层催心浪！',
  },
  {
    id: 'super_fox',
    name: '超级九尾天狐',
    speciesId: 'jiuweihu',
    spriteKey: 'pet_jiuweihu',
    color: '#e879f9',
    roleTag: '8红出其须弥龙魂法尊',
    skills: ['chuqibuyi', 'xumi', 'longhun_xiao', 'liehuo', 'h_moxin', 'h_fabao', 'h_falian', 'h_shenyou'],
    trait: 'zhengfeng',
    innerCoreId: 'cuixinlang',
    desc: '三特殊绝世法宠！出其不意+须弥真言+龙魂啸天 + 争锋特性 + 5层催心浪！',
  },
  {
    id: 'super_baize',
    name: '超级祥瑞白泽',
    speciesId: 'baize',
    spriteKey: 'pet_baize',
    color: '#4ade80',
    roleTag: '8红灵台须弥神盾辅核',
    skills: ['lingtai', 'xumi', 'shuiman', 'taishan', 'h_moxin', 'h_fabao', 'h_shenyou', 'fashufangyu'],
    trait: 'nijing',
    innerCoreId: 'xuanwuqu',
    desc: '上古瑞兽全队光环核！灵台清明+须弥真言+法术防御 + 逆境特性 + 5层玄武躯！',
  },
];

export const SWORN_PRESETS: SwornPresetDef[] = [
  {
    id: 'changan_5',
    groupTitle: '长安五绝',
    memberTitles: ['天策剑绝', '东海龙绝', '灵台符绝', '金山佛绝', '火焰魔绝'],
    color: '#fde047',
    motto: '剑啸长安五人同心，横扫三界所向披靡！',
  },
  {
    id: 'tang_5',
    groupTitle: '盛唐五虎将',
    memberTitles: ['虎威大唐', '蛟龙东海', '疾风方寸', '仁心化生', '烈焰魔王'],
    color: '#f97316',
    motto: '大唐盛世五虎聚首，十环抓鬼武神登顶！',
  },
  {
    id: 'xyq_5',
    groupTitle: '西游五巨头',
    memberTitles: ['大唐总瓢把', '龙宫印钞机', '方寸一速神', '化生大奶爸', '魔王暴击王'],
    color: '#38bdf8',
    motto: '经典单人五开顶配铁三角，全图刷怪如切菜！',
  },
  {
    id: 'wushen_5',
    groupTitle: '武神坛五至尊',
    memberTitles: ['武神破军', '武神龙尊', '武神天枢', '武神禅皇', '武神焚天'],
    color: '#e879f9',
    motto: '云端黄金擂台常胜将军，无级别全红制霸全服！',
  },
  {
    id: 'brick_5',
    groupTitle: '梦幻五搬砖王',
    memberTitles: ['扫塔永动机', '抓鬼秒七王', '封妖闪电手', '回血永不断', '三昧飞沙狂'],
    color: '#4ade80',
    motto: '日入千万银两的效率天花板，乌鸡水陆秘境一条龙！',
  },
  {
    id: 'tianming_5',
    groupTitle: '天命五神豪',
    memberTitles: ['天命剑尊', '天命龙帝', '天命符圣', '天命佛祖', '天命魔神'],
    color: '#fb7185',
    motto: '集无级别、全红谛听、紫气豪宅于一身的三界神豪五开！',
  },
];

export function getSmeltSlotMeta(
  slot: EquipSlot,
  level: number
): { label: string; cap: number; stepMin: number; stepMax: number } {
  const scale = Math.max(0.5, level / 150);
  if (slot === 'weapon') return { label: '物伤', cap: Math.round(42 * scale), stepMin: 3, stepMax: 6 };
  if (slot === 'necklace') return { label: '灵力', cap: Math.round(28 * scale), stepMin: 2, stepMax: 4 };
  if (slot === 'belt') return { label: '气血', cap: Math.round(96 * scale), stepMin: 7, stepMax: 14 };
  if (slot === 'boots') return { label: '速度', cap: Math.round(18 * scale), stepMin: 1, stepMax: 3 };
  if (slot === 'armor') return { label: '防御', cap: Math.round(52 * scale), stepMin: 4, stepMax: 8 };
  return { label: '防御', cap: Math.round(26 * scale), stepMin: 2, stepMax: 4 };
}

export const RUNESTONE_COMBOS: Record<Exclude<RunestoneComboId, 'none'>, RunestoneComboDef> = {
  baibuchuanyang: {
    id: 'baibuchuanyang',
    name: '百步穿杨',
    icon: '🗡️',
    color: '#ef4444',
    gemColors: ['#475569', '#a855f7', '#38bdf8', '#facc15', '#22c55e'],
    gemLabels: '黑·紫·蓝·黄·绿',
    roleTag: '大唐物理穿透神阵',
    desc: '经典大唐官府必打五孔符石！每级物伤+28、物暴+1.5%，实战 24% 触发【🗡️百步穿杨】穿透增伤！',
  },
  geshandaniu: {
    id: 'geshandaniu',
    name: '隔山打牛',
    icon: '⚡',
    color: '#38bdf8',
    gemColors: ['#f8fafc', '#ef4444', '#a855f7', '#38bdf8', '#facc15'],
    gemLabels: '白·红·紫·蓝·黄',
    roleTag: '龙宫魔王法伤核武',
    desc: '龙宫魔王法系灵魂五孔符石！每级法伤+30、法暴+1.5%，实战 26% 触发【⚡隔山打牛】灵力爆发！',
  },
  riluoxishan: {
    id: 'riluoxishan',
    name: '日落西山',
    icon: '🌪️',
    color: '#f59e0b',
    gemColors: ['#ef4444', '#a855f7', '#facc15', '#38bdf8', '#f8fafc'],
    gemLabels: '红·紫·黄·蓝·白',
    roleTag: '方寸抢一速神封阵',
    desc: '武神坛抢一速必打符石！每级永久速度+12、封印命中+2%、双防+15，先手定乾坤！',
  },
  cibeiweihuai: {
    id: 'cibeiweihuai',
    name: '慈悲为怀',
    icon: '🪷',
    color: '#4ade80',
    gemColors: ['#38bdf8', '#22c55e', '#f8fafc', '#facc15', '#a855f7'],
    gemLabels: '蓝·绿·白·黄·紫',
    roleTag: '化生寺金刚血耐阵',
    desc: '化生寺铜墙铁壁辅助符石！每级气血+160、物法双防+22、抗封+2%，稳如泰山！',
  },
  wangchuanqiushui: {
    id: 'wangchuanqiushui',
    name: '望穿秋水',
    icon: '🌈',
    color: '#e879f9',
    gemColors: ['#38bdf8', '#f8fafc', '#a855f7', '#22c55e', '#facc15'],
    gemLabels: '蓝·白·紫·绿·黄',
    roleTag: '五门全能属性增幅',
    desc: '经典全门派百搭极品符石！每级气血+95、物伤+18、法伤+22、速度+8，全面飞升！',
  },
};

export const TEMP_TALISMANS: TempTalismanDef[] = [
  { id: 'atk', name: '神兵伤害符', schoolTag: '大唐官府', color: '#ef4444', val150: '物伤+95', val186: '物伤+160' },
  { id: 'matk', name: '龙附法伤符', schoolTag: '东海龙宫', color: '#38bdf8', val150: '法伤+85', val186: '法伤+145' },
  { id: 'hp', name: '牛虱气血符', schoolTag: '魔王寨', color: '#f472b6', val150: '气血+400', val186: '气血+680' },
  { id: 'def', name: '盘丝防御符', schoolTag: '盘丝洞', color: '#f59e0b', val150: '双防+70', val186: '双防+120' },
  { id: 'spd', name: '拈花速度符', schoolTag: '化生寺', color: '#4ade80', val150: '速度+28', val186: '速度+45' },
  { id: 'seal', name: '凝神封印符', schoolTag: '方寸山', color: '#c084fc', val150: '封中+5%', val186: '封中+8%' },
];

export const JIANHUI_RANKS: JianhuiRankDef[] = [
  { minRating: 1000, name: '青铜少侠', icon: '🥉', color: '#fb923c', rewardDesc: '+30万银 · 强化石×20' },
  { minRating: 1300, name: '白银侠客', icon: '🥈', color: '#cbd5e1', rewardDesc: '五宝×3 · 神兜兜×8' },
  { minRating: 1600, name: '黄金宗师', icon: '🥇', color: '#fde047', rewardDesc: '140灵饰×1 · 转盘券×2' },
  { minRating: 2000, name: '铂金天尊', icon: '💠', color: '#38bdf8', rewardDesc: '高红书×1 · 高级宝图×1' },
  { minRating: 2400, name: '钻石武圣', icon: '💎', color: '#c084fc', rewardDesc: '150神兵 · 神兜兜×15' },
  { minRating: 2800, name: '跨服无双王者', icon: '👑', color: '#f472b6', rewardDesc: '+128万银 · 神兜兜×25' },
];

export const JIANHUI_RIVAL_SERVERS: string[] = [
  '紫禁城·服战先锋',
  '珍宝阁·连冠豪门',
  '钓鱼岛·核武谛听队',
  '曲阜孔庙·国标铁军',
  '生日快乐·暴力三攻',
  '西栅老街·封狼铁骑',
  '明秀园·双封四保一',
  '夫子庙·冲阵狂魔',
];

export function getJianhuiRankDef(rating: number): JianhuiRankDef {
  let matched = JIANHUI_RANKS[0];
  for (const r of JIANHUI_RANKS) {
    if (rating >= r.minRating) matched = r;
  }
  return matched;
}

export interface MemoryPairDef {
  id: string;
  name: string;
  spriteKey: string;
  color: string;
  rewardLabel: string;
}

export const MEMORY_PAIR_DEFS: MemoryPairDef[] = [
  { id: 'diting', name: '核武谛听', spriteKey: 'pet_diting', color: '#38bdf8', rewardLabel: '+20万银两' },
  { id: 'sunwukong', name: '齐天灵猴', spriteKey: 'pet_sunwukong', color: '#f59e0b', rewardLabel: '🐉 神兜兜×3' },
  { id: 'baize', name: '祥瑞白泽', spriteKey: 'pet_baize', color: '#4ade80', rewardLabel: '🎁 五宝×2' },
  { id: 'paopao', name: '超级泡泡', spriteKey: 'pet_paopao', color: '#f472b6', rewardLabel: '🎡 转盘券×1' },
  { id: 'jiuweihu', name: '涂山灵狐', spriteKey: 'pet_jiuweihu', color: '#e879f9', rewardLabel: '🧪 C66×4' },
  { id: 'qilin', name: '瑞兽麒麟', spriteKey: 'pet_qilin', color: '#fde047', rewardLabel: '💎 强化石×18' },
];

export const SWORN_MILESTONES: Array<{ level: number; name: string; icon: string; desc: string }> = [
  { level: 2, name: '同心协力', icon: '🤝', desc: '全队气血 +4% · 物法双伤 +3%' },
  { level: 4, name: '肝胆相照', icon: '⚡', desc: '全队速度 +25 · 物法双暴 +3%' },
  { level: 6, name: '义薄云天', icon: '🔥', desc: '全队双伤再 +5% · 抗封 +6%' },
  { level: 8, name: '生死与共', icon: '💰', desc: '全队气血再 +6% · 战斗银两产出 +15%！' },
  { level: 10, name: '义震三界', icon: '👑', desc: '全队全属性再 +8% · 藏宝阁总价 +¥12,000！' },
];

export const SPIRIT_RING_SETS: Record<Exclude<SpiritRingSetId, 'none'>, SpiritRingSetDef> = {
  fengqileiyong: {
    id: 'fengqileiyong',
    name: '风起雷涌',
    icon: '⚡',
    color: '#f59e0b',
    auraHex: 0xf59e0b,
    roleTag: '大唐六件雷霆核武',
    desc: '经典大唐物理器灵六件套！6件传说：物伤+140、物暴+6%、速度+24，战斗脚下环绕金雷法环！',
  },
  jihuogongxin: {
    id: 'jihuogongxin',
    name: '急火攻心',
    icon: '🔥',
    color: '#ef4444',
    auraHex: 0xef4444,
    roleTag: '龙宫魔王烈焰法暴',
    desc: '法系梦寐以求的六件火焰器灵！6件传说：法伤+144、法暴+7%，战斗脚下绽放炽焰星环！',
  },
  jingleisuimeng: {
    id: 'jingleisuimeng',
    name: '惊雷碎梦',
    icon: '🌌',
    color: '#a855f7',
    auraHex: 0xa855f7,
    roleTag: '方寸极速先手封环',
    desc: '服战抢一速核心六件器灵！6件传说：速度+48、封印命中+9%、双防+60，紫霄电弧护体！',
  },
  miaoshouhuichun: {
    id: 'miaoshouhuichun',
    name: '妙手回春',
    icon: '💚',
    color: '#4ade80',
    auraHex: 0x4ade80,
    roleTag: '化生佛光续航神环',
    desc: '辅助铁壁六件碧玉器灵！6件传说：气血+980、物法双防+110、抗封+6%，翠玉佛环护身！',
  },
  dudangyimian: {
    id: 'dudangyimian',
    name: '独当一面',
    icon: '🛡️',
    color: '#38bdf8',
    auraHex: 0x38bdf8,
    roleTag: '全门派铁血攻防环',
    desc: '百搭攻守兼备六件器灵！6件传说：气血+650、物伤+76、法伤+76、双防+76，苍穹冰环！',
  },
};

export const SPIRIT_RING_TIER_LABELS: Record<0 | 1 | 2 | 3, { name: string; color: string }> = {
  0: { name: '未淬炼', color: '#94a3b8' },
  1: { name: '初阶·蓝玉', color: '#38bdf8' },
  2: { name: '精良·紫霄', color: '#c084fc' },
  3: { name: '传说·天工开物', color: '#fde047' },
};

export const PET_ARENA_TIERS: PetArenaTierDef[] = [
  {
    id: 'pet_arena_1',
    tier: 1,
    name: '建邺斗兽新星',
    title: '建邺驯兽新星',
    icon: '🥉',
    color: '#fb923c',
    level: 85,
    hpMult: 0.78,
    atkMult: 0.72,
    rewardSilver: 450000,
    rewardShenDouDou: 4,
    rewardNote: '+45万银 · 🐉神兜兜×4 · 🧪C66×6',
    rivals: [
      { name: '疾风泡泡', speciesId: 'paopao', skills: ['h_bisha', 'h_lianji', 'h_xixue'] },
      { name: '黑风鬼王', speciesId: 'guiwang', isBoss: true, skills: ['lipi', 'h_bisha', 'h_touxi'] },
      { name: '炽羽凤凰', speciesId: 'fenghuang', skills: ['liehuo', 'h_moxin', 'h_fabao'] },
    ],
  },
  {
    id: 'pet_arena_2',
    tier: 2,
    name: '傲来御兽名家',
    title: '傲来御兽名家',
    icon: '🥈',
    color: '#cbd5e1',
    level: 105,
    hpMult: 0.96,
    atkMult: 0.88,
    rewardSilver: 750000,
    rewardShenDouDou: 6,
    rewardNote: '+75万银 · 🐉神兜兜×6 · 📕高兽决×1',
    rivals: [
      { name: '墨韵画魂', speciesId: 'huayao', skills: ['shuiman', 'xumi', 'h_moxin', 'h_fabao'] },
      { name: '金翼机关鸟', speciesId: 'jiguanniao', isBoss: true, skills: ['shane', 'h_bisha', 'h_touxi', 'h_lianji'] },
      { name: '紫电雷鸟人', speciesId: 'leiniaoren', skills: ['benlei', 'h_moxin', 'h_falian'] },
    ],
  },
  {
    id: 'pet_arena_3',
    tier: 3,
    name: '凌霄驯兽宗师',
    title: '凌霄驯兽宗师',
    icon: '🥇',
    color: '#fde047',
    level: 125,
    hpMult: 1.15,
    atkMult: 1.02,
    rewardSilver: 1150000,
    rewardShenDouDou: 8,
    rewardNote: '+115万银 · 🐉神兜兜×8 · 💍140灵饰×1',
    rivals: [
      { name: '须弥持国巡守', speciesId: 'chiguo', skills: ['taishan', 'xumi', 'h_moxin', 'h_fabao', 'h_shenyou'] },
      { name: '出其涂山灵狐', speciesId: 'jiuweihu', isBoss: true, skills: ['chuqibuyi', 'liehuo', 'xumi', 'h_moxin', 'h_fabao'] },
      { name: '金甲瑞兽麒麟', speciesId: 'qilin', skills: ['lipi', 'h_bisha', 'h_touxi', 'h_shenyou'] },
    ],
  },
  {
    id: 'pet_arena_4',
    tier: 4,
    name: '龙宫神兽霸主',
    title: '龙宫御兽霸主',
    icon: '💎',
    color: '#38bdf8',
    level: 140,
    hpMult: 1.32,
    atkMult: 1.16,
    rewardSilver: 1650000,
    rewardShenDouDou: 12,
    rewardNote: '+165万银 · 🐉神兜兜×12 · 📕高红书×1',
    rivals: [
      { name: '护法祥瑞白泽', speciesId: 'baize', skills: ['longhun_xiao', 'xumi', 'h_moxin', 'h_shenyou'] },
      { name: '破天齐天灵猴', speciesId: 'sunwukong', isBoss: true, skills: ['dangtou', 'h_bisha', 'h_touxi', 'h_xixue', 'h_shenyou'] },
      { name: '核武观照谛听', speciesId: 'diting', skills: ['guanzhao', 'taishan', 'liehuo', 'shuiman', 'xumi', 'h_moxin'] },
    ],
  },
  {
    id: 'pet_arena_5',
    tier: 5,
    name: '三界万兽之王',
    title: '三界斗兽之王',
    icon: '👑',
    color: '#f472b6',
    level: 155,
    hpMult: 1.52,
    atkMult: 1.32,
    rewardSilver: 2400000,
    rewardShenDouDou: 18,
    rewardNote: '+240万银 · 🐉神兜兜×18 · 🌟高图×1 · 👑称号',
    rivals: [
      { name: '超级九尾天狐', speciesId: 'jiuweihu', skills: ['chuqibuyi', 'xumi', 'liehuo', 'h_moxin', 'h_fabao', 'h_shenyou'] },
      { name: '超级齐天大圣', speciesId: 'sunwukong', isBoss: true, skills: ['dangtou', 'shane', 'h_bisha', 'h_touxi', 'h_xixue', 'h_shenyou'] },
      { name: '超级核武谛听', speciesId: 'diting', skills: ['guanzhao', 'taishan', 'liehuo', 'shuiman', 'benlei', 'xumi', 'h_moxin', 'h_fabao'] },
    ],
  },
];

export const GUILD_WAR_NODES: GuildWarNodeDef[] = [
  {
    id: 'guildwar_tower',
    name: '虎啸箭塔',
    lane: '北路要塞',
    bossName: '箭塔守将 · 齐天灵猴',
    speciesId: 'sunwukong',
    level: 118,
    hpMult: 1.05,
    atkMult: 0.92,
    rewardSilver: 520000,
    rewardNote: '+52万银 · 门贡×60 · 强化石×12',
    x: 410,
    y: 52,
    color: '#38bdf8',
    icon: '🏹',
  },
  {
    id: 'guildwar_depot',
    name: '龙骧粮仓',
    lane: '中路辎重',
    bossName: '粮仓督军 · 涂山灵狐',
    speciesId: 'jiuweihu',
    level: 126,
    hpMult: 1.18,
    atkMult: 1.02,
    rewardSilver: 680000,
    rewardNote: '+68万银 · 五宝×2 · 🐉神兜兜×5',
    x: 455,
    y: 174,
    color: '#f59e0b',
    icon: '🔥',
  },
  {
    id: 'guildwar_flag',
    name: '敌帮帅旗大营',
    lane: '决战主帅',
    bossName: '敌帮帮主 · 核武谛听统帅',
    speciesId: 'diting',
    level: 138,
    hpMult: 1.35,
    atkMult: 1.15,
    rewardSilver: 1200000,
    rewardNote: '+120万银 · 140灵饰 · 高红书 · 🐉兜兜×8',
    x: 702,
    y: 112,
    color: '#f472b6',
    icon: '👑',
  },
];

export const ZHONGLING_SETS: Record<Exclude<ZhonglingSetId, 'none'>, ZhonglingSetDef> = {
  zl_163: {
    id: 'zl_163',
    name: '163·宿命神佑',
    glyph: '163',
    icon: '💫',
    color: '#f59e0b',
    roleTag: '大唐物理致命反杀神套',
    desc: '经典武神坛 8 级 163 灵饰套！每级物伤+18、物暴+0.8%，致命一击最高 50% 触发【💫163神佑保命】锁血不倒！',
  },
  zl_xinyuan: {
    id: 'zl_xinyuan',
    name: '心源·天威爆发',
    glyph: '源',
    icon: '⚡',
    color: '#f472b6',
    roleTag: '龙宫魔王核爆法系梦想',
    desc: '三界顶级法系 8 级心源灵饰套！每级法伤+20、法暴+1%，实战 24% 触发【⚡心源爆发】当次伤害激增最高 +34%！',
  },
  zl_jianbu: {
    id: 'zl_jianbu',
    name: '健步如飞',
    glyph: '步',
    icon: '🌪️',
    color: '#38bdf8',
    roleTag: '方寸抢一速竞速必打',
    desc: '武神坛抢一速灵魂 8 级健步如飞套！每级永久速度+9、封印命中+1.2%、双防+12，稳夺全场一速！',
  },
  zl_xueqi: {
    id: 'zl_xueqi',
    name: '血气方刚',
    glyph: '血',
    icon: '💚',
    color: '#4ade80',
    roleTag: '化生铜墙铁壁续航神套',
    desc: '化生寺辅助神级 8 级血气方刚套！每级气血+145、物法双防+18、抗封+1.2%，巍然不动！',
  },
};

export const HUASHENG_TIERS: HuashengTierDef[] = [
  { level: 1, name: '化圣一层 · 玄清', glyph: '一', cost: 280000, color: '#38bdf8' },
  { level: 2, name: '化圣二层 · 玉虚', glyph: '二', cost: 360000, color: '#60a5fa' },
  { level: 3, name: '化圣三层 · 太微', glyph: '三', cost: 450000, color: '#4ade80', milestoneNote: '🎁 突破赠 🐉神兜兜×5！' },
  { level: 4, name: '化圣四层 · 紫宸', glyph: '四', cost: 550000, color: '#a855f7' },
  { level: 5, name: '化圣五层 · 凌霄', glyph: '五', cost: 660000, color: '#c084fc' },
  { level: 6, name: '化圣六层 · 玄穹', glyph: '六', cost: 780000, color: '#f472b6', milestoneNote: '🎁 突破赠 💍140灵饰 + 🐉神兜兜×8！' },
  { level: 7, name: '化圣七层 · 混元', glyph: '七', cost: 900000, color: '#fb923c' },
  { level: 8, name: '化圣八层 · 无极', glyph: '八', cost: 1020000, color: '#f59e0b' },
  { level: 9, name: '化圣九层 · 天尊', glyph: '九', cost: 1180000, color: '#fde047', milestoneNote: '👑 终极赠 高图×2 + 🐉兜兜×15 + 【三界化圣九重天】！' },
];

export const SHENGSIJIE_FLOORS: ShengSiJieFloorDef[] = [
  {
    floor: 1,
    id: 'shengsijie_1',
    name: '第一关 · 禅心劫',
    title: '初渡红尘',
    bossName: '禅心尊者 · 烈焰凤凰',
    speciesId: 'fenghuang',
    minionSpecies: 'huayao',
    level: 112,
    hpMult: 1.05,
    atkMult: 0.92,
    rewardSilver: 420000,
    rewardNote: '+42万银 · 强化石×10 · 🐉兜兜×2',
    color: '#38bdf8',
    icon: '🪷',
  },
  {
    floor: 2,
    id: 'shengsijie_2',
    name: '第二关 · 雷霆劫',
    title: '九霄雷罚',
    bossName: '雷部天将 · 雷鸟神尊',
    speciesId: 'leiniaoren',
    minionSpecies: 'jiguanniao',
    level: 118,
    hpMult: 1.15,
    atkMult: 0.98,
    rewardSilver: 520000,
    rewardNote: '+52万银 · C66×4 · 🐉兜兜×2',
    color: '#60a5fa',
    icon: '⚡',
  },
  {
    floor: 3,
    id: 'shengsijie_3',
    name: '第三关 · 孔雀明王',
    title: '百鸟朝凤',
    bossName: '孔雀大明王 · 瑞兽麒麟',
    speciesId: 'qilin',
    minionSpecies: 'fenghuang',
    level: 125,
    hpMult: 1.28,
    atkMult: 1.05,
    rewardSilver: 760000,
    rewardNote: '🎁 130强化神兵 · 五宝×2 · 🐉兜兜×4',
    color: '#4ade80',
    icon: '🦚',
    milestone: true,
  },
  {
    floor: 4,
    id: 'shengsijie_4',
    name: '第四关 · 青丘魅劫',
    title: '狐火幻境',
    bossName: '青丘圣尊 · 涂山灵狐',
    speciesId: 'jiuweihu',
    minionSpecies: 'vampy',
    level: 131,
    hpMult: 1.38,
    atkMult: 1.1,
    rewardSilver: 860000,
    rewardNote: '+86万银 · 五宝×2 · 🐉兜兜×3',
    color: '#a855f7',
    icon: '🦊',
  },
  {
    floor: 5,
    id: 'shengsijie_5',
    name: '第五关 · 齐天战劫',
    title: '金箍破天',
    bossName: '斗战胜佛 · 齐天灵猴',
    speciesId: 'sunwukong',
    minionSpecies: 'tongzi',
    level: 137,
    hpMult: 1.48,
    atkMult: 1.16,
    rewardSilver: 980000,
    rewardNote: '+98万银 · 转盘券×1 · 🐉兜兜×4',
    color: '#c084fc',
    icon: '🐵',
  },
  {
    floor: 6,
    id: 'shengsijie_6',
    name: '第六关 · 幽冥鬼尊',
    title: '轮回彼岸',
    bossName: '十殿鬼尊 · 血煞鬼将',
    speciesId: 'guiwang',
    minionSpecies: 'longgui',
    level: 143,
    hpMult: 1.62,
    atkMult: 1.22,
    rewardSilver: 1380000,
    rewardNote: '🎁 140灵饰 · 高级红书 · 🐉兜兜×8',
    color: '#f472b6',
    icon: '👹',
    milestone: true,
  },
  {
    floor: 7,
    id: 'shengsijie_7',
    name: '第七关 · 持国天王',
    title: '须弥法音',
    bossName: '东方持国天 · 持国巡守',
    speciesId: 'chiguo',
    minionSpecies: 'jiuweihu',
    level: 149,
    hpMult: 1.76,
    atkMult: 1.28,
    rewardSilver: 1520000,
    rewardNote: '+152万银 · 五宝×3 · 🐉兜兜×6',
    color: '#fb923c',
    icon: '🪕',
  },
  {
    floor: 8,
    id: 'shengsijie_8',
    name: '第八关 · 混沌谛听',
    title: '观照十方',
    bossName: '十眼混沌尊 · 核武谛听',
    speciesId: 'diting',
    minionSpecies: 'chiguo',
    level: 154,
    hpMult: 1.92,
    atkMult: 1.35,
    rewardSilver: 1780000,
    rewardNote: '+178万银 · 🌟高级宝图×1 · 🐉兜兜×8',
    color: '#f59e0b',
    icon: '👁️',
  },
  {
    floor: 9,
    id: 'shengsijie_9',
    name: '第九关 · 娑罗天尊',
    title: '九劫通天',
    bossName: '娑罗无上尊 · 祥瑞白泽',
    speciesId: 'baize',
    minionSpecies: 'diting',
    level: 160,
    hpMult: 2.15,
    atkMult: 1.44,
    rewardSilver: 2680000,
    rewardNote: '👑 150附魔神兵+高红书+高图+15兜兜+【九劫通天】!',
    color: '#fde047',
    icon: '👑',
    milestone: true,
  },
];

export const SQUAD_DYE_THEMES: SquadDyeThemeDef[] = [
  {
    id: 'golden_emperor',
    name: '黄金武神战队',
    icon: '👑',
    tagline: '全队五琉璃金甲 · 服战帝王气场拉满！',
    color: '#fde047',
    cost: 280000,
    cbgValue: 3000,
    dyes: ['gold', 'gold', 'gold', 'gold', 'gold'],
  },
  {
    id: 'violet_celestial',
    name: '紫霄天宫仙队',
    icon: '🔮',
    tagline: '全队五幽冥紫霞 · 紫气东来神仙颜值！',
    color: '#c084fc',
    cost: 280000,
    cbgValue: 3000,
    dyes: ['violet', 'violet', 'violet', 'violet', 'violet'],
  },
  {
    id: 'ice_porcelain',
    name: '寒冰青花五开',
    icon: '❄️',
    tagline: '全队五寒冰青蓝 · 梦幻经典五青花视觉！',
    color: '#38bdf8',
    cost: 280000,
    cbgValue: 3000,
    dyes: ['ice', 'ice', 'ice', 'ice', 'ice'],
  },
  {
    id: 'crimson_phoenix',
    name: '赤焰朱雀铁骑',
    icon: '🔥',
    tagline: '全队五朱砂炽焰 · 燃爆武神坛夺冠红！',
    color: '#f87171',
    cost: 280000,
    cbgValue: 3000,
    dyes: ['crimson', 'crimson', 'crimson', 'crimson', 'crimson'],
  },
  {
    id: 'jade_lotus',
    name: '碧玉青莲五仙',
    icon: '🌿',
    tagline: '全队五翡翠碧玉 · 盛唐清雅仙韵天团！',
    color: '#4ade80',
    cost: 280000,
    cbgValue: 3000,
    dyes: ['jade', 'jade', 'jade', 'jade', 'jade'],
  },
  {
    id: 'five_elements',
    name: '五行本命天团',
    icon: '🌈',
    tagline: '大唐金/龙宫蓝/方寸紫/化生绿/魔王红 · 五门绝配！',
    color: '#f472b6',
    cost: 320000,
    cbgValue: 3000,
    dyes: ['gold', 'ice', 'violet', 'jade', 'crimson'],
  },
];

export const CHILD_PATHS: Record<ChildPathId, ChildPathDef> = {
  huangdi: {
    id: 'huangdi',
    name: '皇帝内经 · 仙族神童',
    raceTag: '仙族辅助救世',
    icon: '✨',
    color: '#4ade80',
    combatSkill: '👶仙童·皇帝内经',
    desc: '经典武神坛第一龟速神童！战中每回合 30% 触发【皇帝内经】为残血队友回复 +18% 气血，稳如泰山！',
  },
  chiyou: {
    id: 'chiyou',
    name: '蚩尤武诀 · 人族战童',
    raceTag: '人族物理破甲',
    icon: '⚔️',
    color: '#fb923c',
    combatSkill: '👶战童·蚩尤武诀',
    desc: '经典大唐点杀神童！战中每回合 30% 祭出【蚩尤武诀】助阵斩击敌方主怪，附加破甲重创！',
  },
  mojin: {
    id: 'mojin',
    name: '魔劲激发 · 魔族法童',
    raceTag: '魔族烈焰群轰',
    icon: '🔥',
    color: '#f472b6',
    combatSkill: '👶法童·魔劲激发',
    desc: '经典魔王法暴神童！战中每回合 30% 施展【魔劲激发】引动天火灼烧敌阵，狂飙法系总伤！',
  },
};

export const SIX_ARTS: SixArtDef[] = [
  { id: 'li', name: '礼 · 养气固本', glyph: '礼', icon: '🪷', color: '#4ade80', statLabel: '全队气血', perLevel: 90 },
  { id: 'yue', name: '乐 · 清心御法', glyph: '乐', icon: '🎵', color: '#38bdf8', statLabel: '全队法防', perLevel: 14 },
  { id: 'she', name: '射 · 穿杨破军', glyph: '射', icon: '🏹', color: '#ef4444', statLabel: '全队物伤', perLevel: 16 },
  { id: 'yu', name: '御 · 铁壁护阵', glyph: '御', icon: '🛡️', color: '#f59e0b', statLabel: '全队物防', perLevel: 14 },
  { id: 'shu', name: '书 · 翰墨通灵', glyph: '书', icon: '📜', color: '#c084fc', statLabel: '全队法伤', perLevel: 16 },
  { id: 'shu_math', name: '数 · 奇门神速', glyph: '数', icon: '⚡', color: '#fde047', statLabel: '全队速度', perLevel: 5 },
];

export const TIER4_FABAOS: Record<Tier4FabaoId, Tier4FabaoDef> = {
  sumuxinghe: {
    id: 'sumuxinghe',
    name: '宿幕星河',
    glyph: '星',
    icon: '🌌',
    color: '#38bdf8',
    roleTag: '法系四级至尊',
    unlockCost: 380000,
    upgradeBase: 140000,
    desc: '四级至尊法系神宝！解锁全队法伤+90/法暴+4%，每层再涨法伤+18/法暴+0.6%（满9层法伤+234/法暴+8.8%！）',
  },
  lingboxianfu: {
    id: 'lingboxianfu',
    name: '凌波仙符',
    glyph: '凌',
    icon: '⚔️',
    color: '#fb923c',
    roleTag: '物理竞速至尊',
    unlockCost: 380000,
    upgradeBase: 140000,
    desc: '四级至尊物理速度神宝！解锁全队物伤+85/速度+35，每层再涨物伤+18/速度+6（满9层物伤+229/速度+83！）',
  },
  hetuluoshu: {
    id: 'hetuluoshu',
    name: '河图洛书',
    glyph: '图',
    icon: '📜',
    color: '#c084fc',
    roleTag: '封系抗封至尊',
    unlockCost: 360000,
    upgradeBase: 130000,
    desc: '上古伏羲四级天书！解锁全队封中+5%/抗封+6%/气血+420，每层再涨抗封+1%/气血+75（满9层血+1020！）',
  },
  panlongyubi: {
    id: 'panlongyubi',
    name: '蟠龙玉璧',
    glyph: '璧',
    icon: '🛡️',
    color: '#4ade80',
    roleTag: '全队减伤神宝',
    unlockCost: 400000,
    upgradeBase: 150000,
    desc: '四级双防免伤神器！全队双防+90/气血+520（每层再+15双防/+65血），战中 18% 触发【🛡️蟠龙玉璧减伤】直减 35% 伤害！',
  },
  luoyujinqian: {
    id: 'luoyujinqian',
    name: '落雨金钱',
    glyph: '金',
    icon: '💰',
    color: '#fde047',
    roleTag: '五开刷金怒气',
    unlockCost: 420000,
    upgradeBase: 150000,
    desc: '五开打金第一四级神宝！战斗银两收益永久 +20%（每层再+3%→满9层 +44%！）+ 每回合全队自动回复 +4~8 点愤怒！',
  },
};

export const COOKING_DISHES: CookingDishDef[] = [
  {
    id: 'fotiaoqiang',
    name: '佛跳墙',
    icon: '🍲',
    color: '#fb923c',
    cbgValue: 3000,
    permBonusLabel: '全队气血 +420',
    craftYieldLabel: '金香玉×4 + 全队8万经验',
    desc: '长安第一御膳珍品！文火慢煨鲍参翅肚，食之固本培元、满队血牛！',
  },
  {
    id: 'kaoya',
    name: '盛唐烤鸭',
    icon: '🦆',
    color: '#ef4444',
    cbgValue: 2500,
    permBonusLabel: '全队物伤 +75',
    craftYieldLabel: '强化石×6 + 金香玉×2',
    desc: '果木明炉炙烤金脆流油，大唐点杀前必食的经典爆发美食！',
  },
  {
    id: 'zhenlujiu',
    name: '珍露酒',
    icon: '🍶',
    color: '#38bdf8',
    cbgValue: 2500,
    permBonusLabel: '全队法伤 +75',
    craftYieldLabel: '蓝药×6 + 强化石×4',
    desc: '采天宫晨露酿成玉液，龙宫魔王连秒十回合魔力绵绵不绝！',
  },
  {
    id: 'changshoumian',
    name: '长寿面',
    icon: '🍜',
    color: '#4ade80',
    cbgValue: 2500,
    permBonusLabel: '全队双防 +60',
    craftYieldLabel: '九转回魂丹×4 + 金香玉×2',
    desc: '青花瓷碗盛银丝玉面，延年益寿、大幅稳固五开双防抗性！',
  },
  {
    id: 'shedanjiu',
    name: '蛇胆酒',
    icon: '🍷',
    color: '#c084fc',
    cbgValue: 2500,
    permBonusLabel: '全队速度+28 · 开局+10怒',
    craftYieldLabel: '五龙丹×4 + 蓝药×3',
    desc: '武神坛必带神酒！饮后耳聪目明，全员开局额外 +10 点愤怒抢发大特技！',
  },
  {
    id: 'guihuawan',
    name: '桂花丸',
    icon: '🥮',
    color: '#fde047',
    cbgValue: 2000,
    permBonusLabel: '全队双暴 +2.5%',
    craftYieldLabel: 'C66×2 + 五宝×1',
    desc: '长安中秋丹桂蜜丸，甜香盈袖，唤醒五开潜藏的物法暴击灵韵！',
  },
];

export const ZODIAC_SPIRITS: ZodiacSpiritDef[] = [
  { index: 1, zodiacChar: '子', name: '子鼠 · 天机星', title: '一阶天降生肖', speciesId: 'jiguanniao', minionSpecies: 'vampy', level: 112, hpMult: 1.9, atkMult: 1.12, rewardSilver: 460000, color: '#38bdf8', icon: '🐭' },
  { index: 2, zodiacChar: '丑', name: '丑牛 · 大力神', title: '二阶天降生肖', speciesId: 'guiwang', minionSpecies: 'tongzi', level: 116, hpMult: 2.05, atkMult: 1.16, rewardSilver: 520000, color: '#fb923c', icon: '🐮' },
  { index: 3, zodiacChar: '寅', name: '寅虎 · 白虎尊', title: '三阶生肖星君', speciesId: 'qilin', minionSpecies: 'leiniaoren', level: 120, hpMult: 2.2, atkMult: 1.2, rewardSilver: 620000, color: '#fde047', icon: '🐯' },
  { index: 4, zodiacChar: '卯', name: '卯兔 · 月宫仙', title: '四阶天降生肖', speciesId: 'jiuweihu', minionSpecies: 'huayao', level: 124, hpMult: 2.35, atkMult: 1.24, rewardSilver: 680000, color: '#f472b6', icon: '🐰' },
  { index: 5, zodiacChar: '辰', name: '辰龙 · 九霄龙', title: '五阶天降生肖', speciesId: 'longgui', minionSpecies: 'chiguo', level: 128, hpMult: 2.5, atkMult: 1.28, rewardSilver: 760000, color: '#60a5fa', icon: '🐉' },
  { index: 6, zodiacChar: '巳', name: '巳蛇 · 玄冥尊', title: '六阶生肖星君', speciesId: 'chiguo', minionSpecies: 'longgui', level: 132, hpMult: 2.65, atkMult: 1.32, rewardSilver: 860000, color: '#c084fc', icon: '🐍' },
  { index: 7, zodiacChar: '午', name: '午马 · 赤兔神', title: '七阶天降生肖', speciesId: 'fenghuang', minionSpecies: 'jiguanniao', level: 136, hpMult: 2.8, atkMult: 1.36, rewardSilver: 940000, color: '#ef4444', icon: '🐴' },
  { index: 8, zodiacChar: '未', name: '未羊 · 灵瑞仙', title: '八阶天降生肖', speciesId: 'baize', minionSpecies: 'qilin', level: 140, hpMult: 2.95, atkMult: 1.4, rewardSilver: 1040000, color: '#4ade80', icon: '🐑' },
  { index: 9, zodiacChar: '申', name: '申猴 · 齐天星', title: '九阶生肖星君', speciesId: 'sunwukong', minionSpecies: 'jiuweihu', level: 144, hpMult: 3.15, atkMult: 1.44, rewardSilver: 1180000, color: '#f59e0b', icon: '🐵' },
  { index: 10, zodiacChar: '酉', name: '酉鸡 · 金乌尊', title: '十阶天降生肖', speciesId: 'fenghuang', minionSpecies: 'chiguo', level: 148, hpMult: 3.3, atkMult: 1.48, rewardSilver: 1280000, color: '#fbbf24', icon: '🐓' },
  { index: 11, zodiacChar: '戌', name: '戌狗 · 哮天尊', title: '十一阶天降生肖', speciesId: 'diting', minionSpecies: 'sunwukong', level: 152, hpMult: 3.5, atkMult: 1.52, rewardSilver: 1420000, color: '#e879f9', icon: '🐶' },
  { index: 12, zodiacChar: '亥', name: '亥猪 · 天蓬尊', title: '十二阶生肖之主', speciesId: 'paopao', minionSpecies: 'diting', level: 155, hpMult: 3.75, atkMult: 1.58, rewardSilver: 1680000, color: '#fde047', icon: '🐷' },
];

// Sprint 63: 盛唐长安奇珍古玩图鉴 (8件传世国宝真品，全收集触发大唐博物宗师共鸣 +¥32,000 藏宝阁估值!)
export const TANG_ANTIQUES: AntiqueDef[] = [
  {
    id: 'tang_sancai',
    name: '盛唐三彩载乐骆驼',
    dynastyTag: '贞观御窑',
    provenance: '西市胡商驼队旧藏',
    cbgValue: 2500,
    bonusLabel: '全队气血 +1.5%',
    color: '#e8a848',
    desc: '长安西市丝路名珍！釉色斑斓流光溢彩，入藏博古架令五开气血如虹。',
  },
  {
    id: 'qinghua_vase',
    name: '天青釉刻花梅瓶',
    dynastyTag: '秘色官窑',
    provenance: '大明宫御库秘藏',
    cbgValue: 2800,
    bonusLabel: '全队法伤 +1.5%',
    color: '#6cb4d8',
    desc: '雨过天青云破处，胎薄如纸声如磬，镇阁聚灵增幅五开法系输出。',
  },
  {
    id: 'jade_bi',
    name: '和氏蟠螭古玉璧',
    dynastyTag: '传世和玉',
    provenance: '曲江池畔古宅出土',
    cbgValue: 3000,
    bonusLabel: '全队速度 +1.5%',
    color: '#46b28a',
    desc: '蓝田暖玉雕双螭戏珠，温润通灵、疾风掠影，助五开先手抢速！',
  },
  {
    id: 'bronze_ding',
    name: '商周饕餮纹青铜鼎',
    dynastyTag: '礼器重宝',
    provenance: '终南山道观镇山旧器',
    cbgValue: 3200,
    bonusLabel: '全队双防 +1.8%',
    color: '#b89456',
    desc: '三足双耳刻上古饕餮云雷纹，稳如泰山，为全队铸就金汤双防。',
  },
  {
    id: 'gold_dragon_seal',
    name: '大唐贞观金龙印',
    dynastyTag: '皇家敕宝',
    provenance: '玄武门禁苑遗匣',
    cbgValue: 4000,
    bonusLabel: '全队物伤 +1.8%',
    color: '#f3d58d',
    desc: '赤金蟠龙纽方印，威震四夷，点杀破甲锐不可当！',
  },
  {
    id: 'celestial_mirror',
    name: '海兽葡萄鎏金铜镜',
    dynastyTag: '盛唐绝艺',
    provenance: '东市古玩行压箱宝',
    cbgValue: 4500,
    bonusLabel: '全队双暴 +2.0%',
    color: '#d489c5',
    desc: '盛唐铸镜巅峰之作，鉴妖破妄，大幅激发全队物理与法术暴击！',
  },
  {
    id: 'imperial_sword',
    name: '越王八剑 · 湛卢神锋',
    dynastyTag: '天下名剑',
    provenance: '长安剑冢秘匣重见',
    cbgValue: 5500,
    bonusLabel: '全队双攻 +2.0%',
    color: '#d65a4f',
    desc: '欧冶子铸五金之英，仁者无敌，锋芒所指五开物法双攻齐飞！',
  },
  {
    id: 'heirloom_scroll',
    name: '贞观盛世御笔卷轴',
    dynastyTag: '镇馆国宝',
    provenance: '弘文馆密室珍藏',
    cbgValue: 6500,
    bonusLabel: '全属性 +2.0% · 战斗银两 +8%',
    color: '#f6dc96',
    desc: '绘尽大唐万国来朝盛景！镇馆之宝不仅全面增幅五开属性，更令每场战斗银两额外 +8%！',
  },
];

// Sprint 64: 盛唐长安英雄比武大会 · 八强武状元三轮淘汰争霸赛 (10v10)
export const BIWU_BRACKET_RIVALS: string[] = [
  '长安镖局铁骑',
  '大雁塔扫地僧',
  '东海龙宫太子卫',
  '花果山齐天五圣',
  '方寸斜月三星阵',
  '魔王寨炎火战堂',
  '紫禁城·御林五虎',
  '珍宝阁·盛唐状元军',
  '钓鱼岛·沧海五侠',
  '曲阜孔庙·礼乐铁军',
];

export const BIWU_ROUNDS: BiwuRoundDef[] = [
  {
    id: 'biwu_qf',
    round: 1,
    stageName: '八强突围赛',
    rankRewardTitle: '探花突围赏',
    rivalName: '长安镖局铁骑',
    rivalTag: '八强劲旅',
    level: 118,
    hpMult: 1.45,
    atkMult: 1.05,
    rewardSilver: 550000,
    rewardShenDouDou: 4,
    rewardDesc: '+55万银 · 五宝×2 · 神兜兜×4',
    petSpecies: ['tongzi', 'huayao', 'leiniaoren', 'jiguanniao', 'longgui'],
  },
  {
    id: 'biwu_sf',
    round: 2,
    stageName: '四强半决赛',
    rankRewardTitle: '榜眼及第赏',
    rivalName: '花果山齐天五圣',
    rivalTag: '四强豪门',
    level: 134,
    hpMult: 1.85,
    atkMult: 1.18,
    rewardSilver: 950000,
    rewardShenDouDou: 6,
    rewardDesc: '+95万银 · 140灵饰 · 高红书 · 神兜兜×6',
    petSpecies: ['sunwukong', 'jiuweihu', 'fenghuang', 'chiguo', 'qilin'],
  },
  {
    id: 'biwu_final',
    round: 3,
    stageName: '武状元总决赛',
    rankRewardTitle: '武状元金匾大赏',
    rivalName: '紫禁城·御林五虎',
    rivalTag: '卫冕状元军',
    level: 150,
    hpMult: 2.35,
    atkMult: 1.32,
    rewardSilver: 1800000,
    rewardShenDouDou: 12,
    rewardDesc: '+180万银 · 150附魔神兵 · 高图 · 神兜兜×12 · 永久状元金匾!',
    petSpecies: ['diting', 'baize', 'sunwukong', 'jiuweihu', 'chiguo'],
  },
];

// Sprint 65: 太上老君八卦丹房 · 盛唐六味传世仙丹图鉴 (全收集激活药王每回合+4%回春 +¥19,000 藏宝阁估值!)
export const TANG_ELIXIRS: ElixirDef[] = [
  {
    id: 'jinxingyu',
    name: '极品金香玉',
    herbFormula: '血色茶花 + 千年灵芝',
    cbgValue: 2500,
    permBonusLabel: '全队气血 +380',
    yieldLabel: '金香玉×5',
    color: '#46b28a',
    desc: '长安医馆镇店圣药！满品质金香玉入药补气血，五开持久鏖战不倒。',
  },
  {
    id: 'jiuzhuan',
    name: '九转回魂丹',
    herbFormula: '血珊瑚 + 鹿茸精魄',
    cbgValue: 3000,
    permBonusLabel: '全队双防 +65',
    yieldLabel: '九转回魂丹×5',
    color: '#e8c370',
    desc: '起死回生之武神坛必备神丹！炼就金身铁骨，大幅稳固五开双防。',
  },
  {
    id: 'wulongdan',
    name: '极品五龙丹',
    herbFormula: '龙之心屑 + 凤凰尾羽',
    cbgValue: 3000,
    permBonusLabel: '全队抗封 +5.0%',
    yieldLabel: '五龙丹×5',
    color: '#d489c5',
    desc: '五龙清心破除百封！常服可令全队灵台清明、抗封能力显著跃升。',
  },
  {
    id: 'dingxiang',
    name: '定神香 · 仙露',
    herbFormula: '天山雪莲 + 孔雀红',
    cbgValue: 2800,
    permBonusLabel: '全队法伤 +65',
    yieldLabel: '蓝药×6 + 强化石×5',
    color: '#6cb4d8',
    desc: '太上老君玉净瓶采仙露炼成，润养丹田灵力、法系秒伤步步攀升。',
  },
  {
    id: 'huxindan',
    name: '凤凰护心丹',
    herbFormula: '火凤羽 + 千年人参',
    cbgValue: 3200,
    permBonusLabel: '全队物伤 +65',
    yieldLabel: '金香玉×3 + 九转×3',
    color: '#d65a4f',
    desc: '文武火淬炼大金护心圣丹，激发周身气血锋芒，物理点杀如虎添翼！',
  },
  {
    id: 'jiuzhuantiandan',
    name: '太上九转金丹',
    herbFormula: '蟠桃仙露 + 八卦紫金砂',
    cbgValue: 4500,
    permBonusLabel: '速度+32 · 双暴+2.5%',
    yieldLabel: '全队18万经验 + C66×2 + 神兜兜×2',
    color: '#f6dc96',
    desc: '兜率宫八卦炉绝世仙丹！九转功成令五开疾如流电、物法双暴大增！',
  },
];

// Sprint 66: 盛唐凌烟阁功勋殿 · 五开宗师八阶授封印玺 (最高 +10%双攻/+10%血/+75速/+3%双暴/+¥28,000 CBG!)
export const TANG_HONOR_RANKS: HonorRankDef[] = [
  {
    rank: 1,
    name: '初入长安 · 少侠',
    sealGlyph: '侠',
    minPoints: 80,
    atkPct: 0.008,
    hpPct: 0.01,
    spdFlat: 6,
    critBonus: 0,
    cbgValue: 1500,
    rewardSilver: 300000,
    rewardShenDouDou: 3,
    rewardDesc: '+30万银 · 神兜兜×3',
  },
  {
    rank: 2,
    name: '大唐游侠 · 校尉',
    sealGlyph: '尉',
    minPoints: 220,
    atkPct: 0.018,
    hpPct: 0.02,
    spdFlat: 12,
    critBonus: 0.005,
    cbgValue: 3500,
    rewardSilver: 450000,
    rewardShenDouDou: 5,
    rewardDesc: '+45万银 · 神兜兜×5',
  },
  {
    rank: 3,
    name: '紫禁骁骑 · 都尉',
    sealGlyph: '骁',
    minPoints: 380,
    atkPct: 0.03,
    hpPct: 0.03,
    spdFlat: 20,
    critBonus: 0.008,
    cbgValue: 6500,
    rewardSilver: 650000,
    rewardShenDouDou: 6,
    rewardDesc: '+65万银 · 神兜兜×6 · 140灵饰',
  },
  {
    rank: 4,
    name: '金吾大将军',
    sealGlyph: '将',
    minPoints: 560,
    atkPct: 0.042,
    hpPct: 0.045,
    spdFlat: 30,
    critBonus: 0.012,
    cbgValue: 10000,
    rewardSilver: 880000,
    rewardShenDouDou: 8,
    rewardDesc: '+88万银 · 神兜兜×8 · 高图×1',
  },
  {
    rank: 5,
    name: '天策上将',
    sealGlyph: '策',
    minPoints: 760,
    atkPct: 0.056,
    hpPct: 0.06,
    spdFlat: 42,
    critBonus: 0.016,
    cbgValue: 14500,
    rewardSilver: 1180000,
    rewardShenDouDou: 10,
    rewardDesc: '+118万银 · 神兜兜×10 · 140灵饰',
  },
  {
    rank: 6,
    name: '凌烟阁功臣',
    sealGlyph: '阁',
    minPoints: 980,
    atkPct: 0.07,
    hpPct: 0.075,
    spdFlat: 54,
    critBonus: 0.02,
    cbgValue: 19000,
    rewardSilver: 1500000,
    rewardShenDouDou: 12,
    rewardDesc: '+150万银 · 神兜兜×12 · 高图×2',
  },
  {
    rank: 7,
    name: '三界至尊天师',
    sealGlyph: '尊',
    minPoints: 1220,
    atkPct: 0.085,
    hpPct: 0.09,
    spdFlat: 65,
    critBonus: 0.025,
    cbgValue: 23500,
    rewardSilver: 1880000,
    rewardShenDouDou: 15,
    rewardDesc: '+188万银 · 神兜兜×15 · 150附魔神兵',
  },
  {
    rank: 8,
    name: '盛唐武神大帝',
    sealGlyph: '帝',
    minPoints: 1480,
    atkPct: 0.1,
    hpPct: 0.1,
    spdFlat: 75,
    critBonus: 0.03,
    cbgValue: 28000,
    rewardSilver: 2600000,
    rewardShenDouDou: 20,
    rewardDesc: '+260万银 · 神兜兜×20 · 150神兵 · 高图×2',
  },
];

// Sprint 68: 梦幻经典 · 七星地煞试炼殿 (1★→7★ 北斗七星阵 · 铁血/玄法/神封/长生 10v10 实景挑战!)
export const DISHA_STAR_TIERS: DishaStarDef[] = [
  {
    id: 'disha_1',
    star: 1,
    dipperName: '天枢',
    name: '一星 · 镇岳地煞',
    arrayTag: '铁血玄法阵',
    level: 108,
    hpMult: 1.35,
    atkMult: 1.0,
    rewardSilver: 450000,
    rewardShenDouDou: 3,
    rewardDesc: '+45万银 · 五宝×2 · 神兜兜×3',
    petSpecies: ['tongzi', 'huayao', 'longgui', 'leiniaoren', 'vampy'],
    x: 92,
    y: 122,
  },
  {
    id: 'disha_2',
    star: 2,
    dipperName: '天璇',
    name: '二星 · 幽冥地煞',
    arrayTag: '双封长生阵',
    level: 118,
    hpMult: 1.55,
    atkMult: 1.08,
    rewardSilver: 620000,
    rewardShenDouDou: 4,
    rewardDesc: '+62万银 · 130强化神兵 · 神兜兜×4',
    petSpecies: ['jiguanniao', 'fenghuang', 'longgui', 'tongzi', 'huayao'],
    x: 204,
    y: 158,
  },
  {
    id: 'disha_3',
    star: 3,
    dipperName: '天玑',
    name: '三星 · 紫微地煞',
    arrayTag: '狂攻铁血阵',
    level: 128,
    hpMult: 1.78,
    atkMult: 1.16,
    rewardSilver: 820000,
    rewardShenDouDou: 5,
    rewardDesc: '+82万银 · 高级魔兽要诀 · 神兜兜×5',
    petSpecies: ['qilin', 'sunwukong', 'fenghuang', 'jiguanniao', 'longgui'],
    x: 322,
    y: 136,
  },
  {
    id: 'disha_4',
    star: 4,
    dipperName: '天权',
    name: '四星 · 破军地煞',
    arrayTag: '瞬法须弥阵',
    level: 138,
    hpMult: 2.05,
    atkMult: 1.24,
    rewardSilver: 1080000,
    rewardShenDouDou: 6,
    rewardDesc: '+108万银 · 140未鉴定灵饰 · 神兜兜×6',
    petSpecies: ['jiuweihu', 'chiguo', 'qilin', 'fenghuang', 'sunwukong'],
    x: 428,
    y: 86,
  },
  {
    id: 'disha_5',
    star: 5,
    dipperName: '玉衡',
    name: '五星 · 七杀地煞',
    arrayTag: '化生铁壁阵',
    level: 146,
    hpMult: 2.32,
    atkMult: 1.32,
    rewardSilver: 1420000,
    rewardShenDouDou: 8,
    rewardDesc: '+142万银 · 140灵饰 + 高红书 · 神兜兜×8',
    petSpecies: ['baize', 'diting', 'chiguo', 'jiuweihu', 'qilin'],
    x: 548,
    y: 74,
  },
  {
    id: 'disha_6',
    star: 6,
    dipperName: '开阳',
    name: '六星 · 贪狼地煞',
    arrayTag: '核武谛听阵',
    level: 154,
    hpMult: 2.65,
    atkMult: 1.4,
    rewardSilver: 1850000,
    rewardShenDouDou: 10,
    rewardDesc: '+185万银 · 150附魔神兵 + 高图 · 神兜兜×10',
    petSpecies: ['diting', 'baize', 'sunwukong', 'chiguo', 'jiuweihu'],
    x: 658,
    y: 104,
  },
  {
    id: 'disha_7',
    star: 7,
    dipperName: '摇光',
    name: '七星 · 天孤绝世煞',
    arrayTag: '盛唐终极天煞',
    level: 162,
    hpMult: 3.05,
    atkMult: 1.5,
    rewardSilver: 2600000,
    rewardShenDouDou: 15,
    rewardDesc: '+260万银 · 160龙魂神兵 · 15神兜兜 · 称号【七星地煞灭世尊】!',
    petSpecies: ['diting', 'baize', 'sunwukong', 'jiuweihu', 'chiguo'],
    x: 752,
    y: 62,
  },
];

// ============================================================
// Sprint 69: 72-Transformations Card Mastery Gallery (七十二变 · 十二变身玉符殿)
// ============================================================

export const CARD_CODEX_LIST: CardCodexDef[] = [
  { id: 'guiwang', name: '夜罗刹·鬼将符', title: '高级夜战 · 刀锋', skillTag: '高级偷袭', tierTag: '天罡卡', spriteKey: 'pet_boss_guiwang', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'huayao', name: '丹青·画魂符', title: '高级魔心 · 墨韵', skillTag: '高级魔心', tierTag: '玄法卡', spriteKey: 'pet_huayao', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'fenghuang', name: '九天·凤凰符', title: '高级敏捷 · 涅槃', skillTag: '高级敏捷', tierTag: '神速卡', spriteKey: 'pet_fenghuang', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'tongzi', name: '毗舍·童子符', title: '连善狂攻 · 金身', skillTag: '高级必杀', tierTag: '服战卡', spriteKey: 'pet_tongzi', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'longgui', name: '玄武·龙龟符', title: '法术防御 · 镇岳', skillTag: '法术防御', tierTag: '铁壁卡', spriteKey: 'pet_longgui', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'jiguanniao', name: '墨家·机关鸟符', title: '极速破空 · 飞羽', skillTag: '高级飞行', tierTag: '奇门卡', spriteKey: 'pet_jiguanniao', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'leiniaoren', name: '须弥·雷鸟人符', title: '精锐天骄 · 奔雷', skillTag: '高级法暴', tierTag: '经典卡', spriteKey: 'pet_leiniaoren', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'qilin', name: '瑞兽·墨麒麟符', title: '圣兽呈祥 · 护主', skillTag: '高级神佑', tierTag: '祥瑞卡', spriteKey: 'pet_qilin', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'jiuweihu', name: '涂山·九尾狐符', title: '出其不意 · 魅影', skillTag: '高级法连', tierTag: '绝世卡', spriteKey: 'pet_jiuweihu', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'sunwukong', name: '齐天·大圣符', title: '七十二变 · 斗战', skillTag: '当头一棒', tierTag: '至尊卡', spriteKey: 'pet_sunwukong', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'chiguo', name: '持国·天王符', title: '须弥真言 · 梵音', skillTag: '须弥真言', tierTag: '天王卡', spriteKey: 'pet_chiguo', bonusDesc: '每星 +0.1%全队双攻与气血' },
  { id: 'diting', name: '观照·谛听符', title: '四法齐发 · 镇幽', skillTag: '观照万象', tierTag: '核武卡', spriteKey: 'pet_diting', bonusDesc: '每星 +0.1%全队双攻与气血' },
];

// ============================================================
// PLATINUM SPRINT 70: 5-School Weapon Soul Awakening (五门神兵铸魂觉醒殿 1→10重)
// ============================================================

export const WEAPON_SOUL_DEFS: Record<SchoolId, WeaponSoulDef> = {
  datang: {
    school: 'datang',
    soulName: '赤霄龙吟剑魂',
    weaponTitle: '大唐·破军剑魄',
    elementTag: '金戈破甲',
    statSummary: '每重 物伤+42 · 物暴+0.6% · 速度+8',
    maxResonanceNote: '满10重觉醒：物理伤害额外 +4.0%',
  },
  longgong: {
    school: 'longgong',
    soulName: '沧海蛟龙枪魂',
    weaponTitle: '龙宫·定海龙魄',
    elementTag: '沧澜怒涛',
    statSummary: '每重 法伤+44 · 法暴+0.6% · 速度+8',
    maxResonanceNote: '满10重觉醒：法术伤害额外 +4.0%',
  },
  fangcun: {
    school: 'fangcun',
    soulName: '太清八卦符魂',
    weaponTitle: '方寸·天机道魄',
    elementTag: '太清神速',
    statSummary: '每重 速度+16 · 封中+0.8% · 气血+140',
    maxResonanceNote: '满10重觉醒：速度额外 +4.0%',
  },
  huasheng: {
    school: 'huasheng',
    soulName: '金莲罗汉禅魂',
    weaponTitle: '化生·慈航佛魄',
    elementTag: '金刚不坏',
    statSummary: '每重 气血+220 · 双防+26 · 抗封+0.8%',
    maxResonanceNote: '满10重觉醒：气血上限额外 +4.0%',
  },
  mowang: {
    school: 'mowang',
    soulName: '焚天牛魔焰魂',
    weaponTitle: '魔王·三昧火魄',
    elementTag: '焚城烈焰',
    statSummary: '每重 法伤+44 · 法暴+0.7% · 气血+120',
    maxResonanceNote: '满10重觉醒：法术伤害额外 +4.0%',
  },
};

// ============================================================
// Sprint 71: 5-School Chief Disciple Championship (五门首席弟子争夺战)
// ============================================================

export const SCHOOL_CHIEF_DEFS: SchoolChiefDef[] = [
  {
    id: 'chief_datang',
    school: 'datang',
    masterName: '程咬金',
    hallName: '大唐金銮演武台',
    rivalChiefName: '剑斩长安·秦烈',
    titleReward: '大唐首席大弟子',
    level: 126,
    hpMult: 1.55,
    atkMult: 1.12,
    rewardSilver: 780000,
    rewardShenDouDou: 5,
    rewardDesc: '+78万银 · 神兜兜×5 · 140灵饰',
    petSpecies: ['tongzi', 'sunwukong', 'guiwang', 'fenghuang', 'longgui'],
    bonusDesc: '大唐物伤+4% · 全队物暴+0.6%',
  },
  {
    id: 'chief_longgong',
    school: 'longgong',
    masterName: '东海龙王',
    hallName: '水晶宫沧海坛',
    rivalChiefName: '沧澜龙尊·敖雪',
    titleReward: '龙宫首席大弟子',
    level: 132,
    hpMult: 1.68,
    atkMult: 1.18,
    rewardSilver: 920000,
    rewardShenDouDou: 6,
    rewardDesc: '+92万银 · 神兜兜×6 · 高级红书',
    petSpecies: ['chiguo', 'huayao', 'qilin', 'longgui', 'fenghuang'],
    bonusDesc: '龙宫法伤+4% · 全队法暴+0.6%',
  },
  {
    id: 'chief_fangcun',
    school: 'fangcun',
    masterName: '菩提祖师',
    hallName: '灵台斜月三星洞',
    rivalChiefName: '太清道尊·清风',
    titleReward: '方寸首席大弟子',
    level: 138,
    hpMult: 1.82,
    atkMult: 1.24,
    rewardSilver: 1080000,
    rewardShenDouDou: 6,
    rewardDesc: '+108万银 · 神兜兜×6 · 五宝×3',
    petSpecies: ['fenghuang', 'jiguanniao', 'baize', 'longgui', 'jiuweihu'],
    bonusDesc: '方寸速度+35 · 全队抗封+1.5%',
  },
  {
    id: 'chief_huasheng',
    school: 'huasheng',
    masterName: '空度禅师',
    hallName: '大雄宝殿慈航台',
    rivalChiefName: '明心禅师·玄灯',
    titleReward: '化生首席大弟子',
    level: 144,
    hpMult: 2.0,
    atkMult: 1.28,
    rewardSilver: 1260000,
    rewardShenDouDou: 7,
    rewardDesc: '+126万银 · 神兜兜×7 · 150附魔神兵',
    petSpecies: ['baize', 'longgui', 'qilin', 'tongzi', 'fenghuang'],
    bonusDesc: '化生气血+6% · 全队气血+1.2%',
  },
  {
    id: 'chief_mowang',
    school: 'mowang',
    masterName: '牛魔王',
    hallName: '翠云山平天大殿',
    rivalChiefName: '赤焰妖皇·炎煞',
    titleReward: '魔王首席大弟子',
    level: 152,
    hpMult: 2.25,
    atkMult: 1.36,
    rewardSilver: 1580000,
    rewardShenDouDou: 8,
    rewardDesc: '+158万银 · 神兜兜×8 · 160元身神兵(集齐5门)',
    petSpecies: ['diting', 'jiuweihu', 'sunwukong', 'chiguo', 'baize'],
    bonusDesc: '魔王法伤+4% · 全队双攻+1.0%',
  },
];

// ============================================================
// Sprint 72: Tang Silk Road Guild Caravan Trade (盛唐丝路帮派跑商)
// ============================================================

export const TRADE_CITIES: TradeCityDef[] = [
  { id: 'changan', name: '长安商行', regionTag: '帝国皇都', specialty: 'silk', hotDemand: 'lotus', x: 118, y: 112 },
  { id: 'aolai', name: '傲来海港', regionTag: '东海明珠', specialty: 'pearl', hotDemand: 'porcelain', x: 336, y: 130 },
  { id: 'changshou', name: '长寿村集市', regionTag: '仙山福地', specialty: 'lumber', hotDemand: 'pearl', x: 544, y: 74 },
  { id: 'beiju', name: '北俱芦洲', regionTag: '雪域冰原', specialty: 'lotus', hotDemand: 'silk', x: 734, y: 58 },
];

export const TRADE_GOODS: TradeGoodDef[] = [
  { id: 'silk', name: '蜀锦丝绸', originCity: 'changan', basePrice: 3600 },
  { id: 'porcelain', name: '邢窑白瓷', originCity: 'changan', basePrice: 4200 },
  { id: 'pearl', name: '傲来明珠', originCity: 'aolai', basePrice: 4800 },
  { id: 'lumber', name: '长寿檀木', originCity: 'changshou', basePrice: 4400 },
  { id: 'jade', name: '昆仑美玉', originCity: 'changshou', basePrice: 5400 },
  { id: 'lotus', name: '北俱雪莲', originCity: 'beiju', basePrice: 6000 },
];

// ============================================================
// Sprint 73: Divine Pet Five-Element Bloodline Matrix (五行圣兽血脉觉醒谱)
// ============================================================

export const PET_BLOODLINE_DEFS: PetBloodlineDef[] = [
  {
    id: 'qinglong',
    name: '东青龙 · 风雷脉',
    elementChar: '青',
    title: '极速神威 · 先手御雷',
    spriteKey: 'pet_baize',
    perLevelDesc: '每重 宠速+12 · 双暴+0.5% · 双攻+0.6%',
    maxNote: '满10重激活青龙迅雷之印',
  },
  {
    id: 'baihu',
    name: '西白虎 · 破甲脉',
    elementChar: '白',
    title: '庚金杀伐 · 物理狂攻',
    spriteKey: 'pet_sunwukong',
    perLevelDesc: '每重 宠攻+38 · 物暴+0.8% · 物攻+0.8%',
    maxNote: '满10重激活白虎裂穹之印',
  },
  {
    id: 'zhuque',
    name: '南朱雀 · 焚天脉',
    elementChar: '朱',
    title: '离火法魂 · 须弥爆焰',
    spriteKey: 'pet_fenghuang',
    perLevelDesc: '每重 宠法+42 · 法暴+0.8% · 法攻+0.8%',
    maxNote: '满10重激活朱雀燎原之印',
  },
  {
    id: 'xuanwu',
    name: '北玄武 · 镇岳脉',
    elementChar: '玄',
    title: '厚土玄冰 · 金刚不坏',
    spriteKey: 'pet_longgui',
    perLevelDesc: '每重 宠血+180 · 双防+22 · 气血+0.8%',
    maxNote: '满10重激活玄武铁壁之印',
  },
  {
    id: 'qilin',
    name: '中麒麟 · 圣灵脉',
    elementChar: '麒',
    title: '瑞兽归元 · 五行同辉',
    spriteKey: 'pet_qilin',
    perLevelDesc: '每重 宠全属性 +0.9% · 抗封+0.8%',
    maxNote: '五脉满50重唤醒【全宠+5%全属性】',
  },
];

// ============================================================
// Sprint 74: Daming Palace 12-Tier Imperial Tower (盛唐大明宫十二重玉阶)
// ============================================================

export const DAMING_PALACE_FLOORS: DamingFloorDef[] = [
  { id: 'daming_1', floor: 1, palaceName: '丹凤门', guardianName: '金吾卫统领', level: 130, hpMult: 1.48, atkMult: 1.1, rewardSilver: 680000, rewardShenDouDou: 3, rewardNote: '+68万 · 3兜兜', petSpecies: ['tongzi', 'huayao', 'fenghuang', 'longgui', 'guiwang'] },
  { id: 'daming_2', floor: 2, palaceName: '含元殿', guardianName: '龙骧大将军', level: 134, hpMult: 1.6, atkMult: 1.15, rewardSilver: 760000, rewardShenDouDou: 4, rewardNote: '+76万 · 4兜兜', petSpecies: ['sunwukong', 'huayao', 'jiguanniao', 'longgui', 'tongzi'] },
  { id: 'daming_3', floor: 3, palaceName: '宣政殿', guardianName: '宣政御史尊', level: 138, hpMult: 1.72, atkMult: 1.2, rewardSilver: 920000, rewardShenDouDou: 5, rewardNote: '140未鉴灵饰 · 5兜兜', petSpecies: ['qilin', 'sunwukong', 'fenghuang', 'chiguo', 'longgui'], milestone: true },
  { id: 'daming_4', floor: 4, palaceName: '紫宸殿', guardianName: '紫宸剑阁主', level: 142, hpMult: 1.85, atkMult: 1.25, rewardSilver: 1020000, rewardShenDouDou: 5, rewardNote: '+102万 · 5兜兜', petSpecies: ['jiuweihu', 'tongzi', 'qilin', 'jiguanniao', 'baize'] },
  { id: 'daming_5', floor: 5, palaceName: '麟德殿', guardianName: '麟德镇殿神', level: 146, hpMult: 1.98, atkMult: 1.3, rewardSilver: 1140000, rewardShenDouDou: 6, rewardNote: '+114万 · 6兜兜', petSpecies: ['baize', 'chiguo', 'sunwukong', 'jiuweihu', 'fenghuang'] },
  { id: 'daming_6', floor: 6, palaceName: '太液池', guardianName: '蓬莱碧波仙', level: 150, hpMult: 2.12, atkMult: 1.34, rewardSilver: 1320000, rewardShenDouDou: 7, rewardNote: '高红书+高图 · 7兜兜', petSpecies: ['diting', 'baize', 'qilin', 'jiuweihu', 'longgui'], milestone: true },
  { id: 'daming_7', floor: 7, palaceName: '蓬莱殿', guardianName: '九天玄羽帅', level: 154, hpMult: 2.26, atkMult: 1.38, rewardSilver: 1460000, rewardShenDouDou: 8, rewardNote: '+146万 · 8兜兜', petSpecies: ['diting', 'chiguo', 'sunwukong', 'fenghuang', 'qilin'] },
  { id: 'daming_8', floor: 8, palaceName: '翔鸾阁', guardianName: '翔鸾飞天尊', level: 158, hpMult: 2.42, atkMult: 1.42, rewardSilver: 1620000, rewardShenDouDou: 9, rewardNote: '+162万 · 9兜兜', petSpecies: ['diting', 'jiuweihu', 'baize', 'chiguo', 'sunwukong'] },
  { id: 'daming_9', floor: 9, palaceName: '栖凤阁', guardianName: '栖凤金羽圣', level: 162, hpMult: 2.58, atkMult: 1.46, rewardSilver: 1850000, rewardShenDouDou: 10, rewardNote: '150附魔神兵 · 10兜兜', petSpecies: ['diting', 'baize', 'jiuweihu', 'sunwukong', 'chiguo'], milestone: true },
  { id: 'daming_10', floor: 10, palaceName: '望仙台', guardianName: '望仙太清君', level: 166, hpMult: 2.74, atkMult: 1.5, rewardSilver: 2080000, rewardShenDouDou: 12, rewardNote: '+208万 · 12兜兜', petSpecies: ['diting', 'baize', 'sunwukong', 'jiuweihu', 'chiguo'] },
  { id: 'daming_11', floor: 11, palaceName: '清思殿', guardianName: '清思天机使', level: 170, hpMult: 2.92, atkMult: 1.55, rewardSilver: 2350000, rewardShenDouDou: 14, rewardNote: '+235万 · 14兜兜', petSpecies: ['diting', 'baize', 'sunwukong', 'jiuweihu', 'chiguo'] },
  { id: 'daming_12', floor: 12, palaceName: '大明凌霄顶', guardianName: '贞观天帝魂', level: 175, hpMult: 3.18, atkMult: 1.62, rewardSilver: 3000000, rewardShenDouDou: 20, rewardNote: '160龙魂神兵 · 20兜兜!', petSpecies: ['diting', 'baize', 'sunwukong', 'jiuweihu', 'chiguo'], milestone: true },
];

// ============================================================
// Sprint 77: Nine Qianyuan Meridian Orbs (奇经九丹 · 盛唐乾元丹脉周天殿)
// ============================================================

export const QIANYUAN_ORBS: QianyuanOrbDef[] = [
  { tier: 1, name: '一丹 · 丹田气海', acupoint: '气海关元', glyph: '气', costSilver: 320000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 2, name: '二丹 · 任脉膻中', acupoint: '膻中玉堂', glyph: '任', costSilver: 400000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 3, name: '三丹 · 督脉百会', acupoint: '百会泥丸', glyph: '督', costSilver: 480000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 4, name: '四丹 · 太渊灵枢', acupoint: '太渊神门', glyph: '枢', costSilver: 560000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 5, name: '五丹 · 紫府元婴', acupoint: '紫府明堂', glyph: '婴', costSilver: 640000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 6, name: '六丹 · 太乙金丹', acupoint: '太乙玉枕', glyph: '金', costSilver: 720000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 7, name: '七丹 · 大罗天关', acupoint: '天关灵台', glyph: '罗', costSilver: 800000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 8, name: '八丹 · 混元道果', acupoint: '混元玄关', glyph: '混', costSilver: 880000, bonusDesc: '全队双攻血+0.8% · 速+8 · 双暴+0.4%' },
  { tier: 9, name: '九丹 · 九丹归元', acupoint: '周天圆满', glyph: '元', costSilver: 960000, bonusDesc: '满9丹激活【全员开局怒气+25】· 首回合大特技!' },
];

// ============================================================
// Sprint 78: Tang Noble Clan Ancestral Hall (盛唐名门世家 · 宗族祠堂与六大家风)
// ============================================================

export const CLAN_HOUSES: ClanHouseDef[] = [
  { id: 'longxi_li', name: '陇西李氏', motto: '贞观龙兴 · 威加四海', sealChar: '李' },
  { id: 'taiyuan_wang', name: '太原王氏', motto: '衣冠望族 · 诗礼传家', sealChar: '王' },
  { id: 'qinghe_cui', name: '清河崔氏', motto: '五姓七望 · 德业长青', sealChar: '崔' },
  { id: 'fanyang_lu', name: '范阳卢氏', motto: '文武兼济 · 忠孝两全', sealChar: '卢' },
  { id: 'changan_jianxia', name: '长安剑侠府', motto: '五开同心 · 剑啸盛唐', sealChar: '剑' },
];

export const CLAN_VIRTUES: ClanVirtueDef[] = [
  { id: 'loyalty', name: '忠 · 凌烟忠勇风', glyph: '忠', desc: '每重 全队气血+220 · 气血+0.3%' },
  { id: 'martial', name: '兵 · 将门虎威风', glyph: '兵', desc: '每重 全队物伤+36 · 物伤+0.3%' },
  { id: 'commerce', name: '商 · 丝路万贯风', glyph: '商', desc: '每重 战银收益+2% · 全队速度+6' },
  { id: 'medicine', name: '医 · 济世杏林风', glyph: '医', desc: '每重 全队双防+28 · 抗封+0.8%' },
  { id: 'daoism', name: '道 · 仙风道骨风', glyph: '道', desc: '每重 全队法伤+38 · 法伤+0.3%' },
  { id: 'literature', name: '文 · 贞观书香风', glyph: '文', desc: '每重 全队双暴+0.4% · 全队速度+6' },
];

// ============================================================
// IMPERIAL MILESTONE Sprint 80: Nine Sacred Tang Imperial Tomes (盛唐天书九卷)
// ============================================================

export const SACRED_TOME_DEFS: SacredTomeDef[] = [
  { id: 'tiance', name: '《天策兵法》', subtitle: '大唐军神兵略', sealChar: '兵', perChapterDesc: '每章 全队物伤+32 · 物暴+0.2%' },
  { id: 'longgong', name: '《龙宫真经》', subtitle: '四海沧澜法典', sealChar: '涛', perChapterDesc: '每章 全队法伤+34 · 法暴+0.2%' },
  { id: 'lingtai', name: '《灵台道典》', subtitle: '三星斜月奇诀', sealChar: '道', perChapterDesc: '每章 全队速度+9 · 封中+0.3%' },
  { id: 'jingang', name: '《金刚般若》', subtitle: '化生佛门圣卷', sealChar: '禅', perChapterDesc: '每章 全队气血+210 · 抗封+0.3%' },
  { id: 'pingtian', name: '《平天魔典》', subtitle: '三昧真火霸录', sealChar: '焰', perChapterDesc: '每章 全队双攻+0.25% · 暴+0.2%' },
  { id: 'shennong', name: '《神农丹经》', subtitle: '太上百草玉册', sealChar: '丹', perChapterDesc: '每章 全队气血+0.25% · 双防+24' },
  { id: 'tiangong', name: '《天工开物》', subtitle: '盛唐锻冶宝典', sealChar: '工', perChapterDesc: '每章 全队双攻+24 · 双防+24' },
  { id: 'shanhai', name: '《山海异兽》', subtitle: '三界神兽秘谱', sealChar: '兽', perChapterDesc: '每章 全队血攻+0.2% · 速度+6' },
  { id: 'zhenguan', name: '《贞观实录》', subtitle: '盛唐帝王御典', sealChar: '唐', perChapterDesc: '每章 战银+2% · 全队血攻+0.2%' },
];
