// Shared domain types for 长安幻梦 (Single-Player 5-Account Turn-Based RPG)

export type SchoolId = 'datang' | 'longgong' | 'fangcun' | 'huasheng' | 'mowang';

export type EquipSlot = 'weapon' | 'helmet' | 'armor' | 'belt' | 'boots' | 'necklace';

export type LingShiSlot = 'ring' | 'earring' | 'bracelet' | 'pendant';

export type LingShiStatKey =
  | 'atk'
  | 'matk'
  | 'crit'
  | 'mcrit'
  | 'spd'
  | 'sealHit'
  | 'hp'
  | 'def'
  | 'mdef'
  | 'sealRes';

export interface LingShiAttr {
  key: LingShiStatKey;
  value: number;
}

export interface LingShiItem {
  uid: string;
  name: string;
  slot: LingShiSlot;
  level: number; // 80 | 100 | 120 | 140
  identified: boolean;
  mainAttr?: LingShiAttr;
  subAttrs: LingShiAttr[]; // 2 or 3 sub-attributes
  isTripleSame?: boolean;  // 三同属性（一样的加成！）
  starLevel: number;       // 0..10 星辉石锻数
  equippedBy?: string;
  createdAt: number;
}

export type GemType = 'sun' | 'agate' | 'sarira' | 'black' | 'radiance' | 'moon';

export type FormationId = 'tianfu' | 'fengyang' | 'niaoxiang' | 'huyi' | 'leijue';

export type WorldMapId = 'changan' | 'donghai' | 'dayanta' | 'difu' | 'tiangong' | 'longgong' | 'huaguoshan';

export type PetDyeId = 'none' | 'gold' | 'crimson' | 'ice' | 'violet' | 'jade';

export type SquadDyeThemeId =
  | 'golden_emperor'
  | 'violet_celestial'
  | 'ice_porcelain'
  | 'crimson_phoenix'
  | 'jade_lotus'
  | 'five_elements';

export interface SquadDyeThemeDef {
  id: SquadDyeThemeId;
  name: string;
  icon: string;
  tagline: string;
  color: string;
  cost: number;
  cbgValue: number;
  dyes: [PetDyeId, PetDyeId, PetDyeId, PetDyeId, PetDyeId];
}

export type PetGearSetId = 'none' | 'set_gaobi' | 'set_shane' | 'set_xumi' | 'set_shenyou' | 'set_minjie';

export type PetInnerCoreId = 'sheshenji' | 'cuixinlang' | 'tengnuojin' | 'suijiaren' | 'xuanwuqu';

export type PetTraitId = 'none' | 'shunfa' | 'lingren' | 'lipo' | 'zhengfeng' | 'nijing';

export interface PetTraitDef {
  id: Exclude<PetTraitId, 'none'>;
  name: string;
  icon: string;
  color: string;
  cbgValue: number;
  shortTag: string;
  desc: string;
}

export type MazeTileKind = 'silver' | 'treasure' | 'shrine' | 'scroll' | 'boss';

export interface MazeTileState {
  index: number;
  kind: MazeTileKind;
  revealed: boolean;
  claimed: boolean;
  rewardNote?: string;
}

export interface GuildMazeState {
  floor: number;
  tiles: MazeTileState[];
  bossDefeated: boolean;
  totalFloorsCleared: number;
}

export interface DailyActivityState {
  points: number;          // 0..100
  claimedTiers: number[];  // [20, 40, 60, 80, 100]
  resetsCompleted: number;
}

export interface DailyActivityChestDef {
  points: number;
  name: string;
  icon: string;
  color: string;
  desc: string;
}

export interface SwornState {
  formed: boolean;
  presetId: string;
  groupTitle: string;
  memberTitles: string[];
  level: number; // 1..10 金兰义气等级
}

export type ChildPathId = 'huangdi' | 'chiyou' | 'mojin';

export type SixArtId = 'li' | 'yue' | 'she' | 'yu' | 'shu' | 'shu_math';

export interface ChildPathDef {
  id: ChildPathId;
  name: string;
  raceTag: string;
  icon: string;
  color: string;
  combatSkill: string;
  desc: string;
}

export interface SixArtDef {
  id: SixArtId;
  name: string;
  glyph: string;
  icon: string;
  color: string;
  statLabel: string;
  perLevel: number;
}

export interface ChildState {
  adopted: boolean;
  name: string;
  pathId: ChildPathId;
  arts: Record<SixArtId, number>; // 0..10 each -> 0..60 total
  graduated: boolean;
}

export interface SwornPresetDef {
  id: string;
  groupTitle: string;
  memberTitles: [string, string, string, string, string];
  color: string;
  motto: string;
}

export interface TempBuffsState {
  tier: 0 | 150 | 186;
  battlesLeft: number; // 0..10
}

export interface TempTalismanDef {
  id: 'atk' | 'matk' | 'hp' | 'def' | 'spd' | 'seal';
  name: string;
  schoolTag: string;
  color: string;
  val150: string;
  val186: string;
}

export interface JianhuiState {
  rating: number;
  peakRating: number;
  wins: number;
  losses: number;
  claimedRanks: number[];
}

export interface JianhuiRankDef {
  minRating: number;
  name: string;
  icon: string;
  color: string;
  rewardDesc: string;
}

export interface MemoryTileState {
  index: number;
  pairId: string;
  matched: boolean;
}

export interface MemoryGameState {
  tiles: MemoryTileState[];
  flips: number;
  pairsMatched: number;
  roundsCleared: number;
}

export type MountId = 'xiangyun' | 'jinmaohou' | 'bingjinghu' | 'xuanwugui' | 'qinglongnian';

export type CostumeId = 'none' | 'qinghuaci' | 'langtaosha' | 'binghanxiao' | 'chiyanlong' | 'ziqihongmeng';

export interface CostumeDef {
  id: Exclude<CostumeId, 'none'>;
  name: string;
  icon: string;
  color: string;
  auraHex: number;
  price: number;
  cbgValue: number;
  roleTag: string;
  desc: string;
}

export interface MonopolyState {
  tileIndex: number; // 0..15
  laps: number;
  totalRolls: number;
}

export type LingxiJadeType = 'red' | 'blue' | 'gold' | 'green';

export interface HeroArtifactState {
  level: number; // 1..5 星神器
  jades: [LingxiJadeType, LingxiJadeType, LingxiJadeType]; // 3 孔灵犀玉（三同色触发1.5x耀眼共鸣！）
}

export type RunestoneComboId =
  | 'none'
  | 'baibuchuanyang'
  | 'geshandaniu'
  | 'riluoxishan'
  | 'cibeiweihuai'
  | 'wangchuanqiushui';

export interface RunestoneComboDef {
  id: Exclude<RunestoneComboId, 'none'>;
  name: string;
  icon: string;
  color: string;
  gemColors: [string, string, string, string, string];
  gemLabels: string;
  roleTag: string;
  desc: string;
}

export interface HeroRunestoneState {
  comboId: RunestoneComboId;
  level: number; // 1..4 级符石组合
}

export type SpiritRingSetId =
  | 'none'
  | 'fengqileiyong'
  | 'jihuogongxin'
  | 'jingleisuimeng'
  | 'miaoshouhuichun'
  | 'dudangyimian';

export type SpiritRingTier = 0 | 1 | 2 | 3;

export interface SpiritRingSetDef {
  id: Exclude<SpiritRingSetId, 'none'>;
  name: string;
  icon: string;
  color: string;
  auraHex: number;
  roleTag: string;
  desc: string;
}

export interface HeroSpiritRingState {
  setId: SpiritRingSetId;
  pieces: number; // 0..6 件器灵
  tier: SpiritRingTier; // 1:初阶 2:精良 3:传说·天工开物
}

export type ZhonglingSetId = 'none' | 'zl_163' | 'zl_xinyuan' | 'zl_jianbu' | 'zl_xueqi';

export interface ZhonglingSetDef {
  id: Exclude<ZhonglingSetId, 'none'>;
  name: string;
  glyph: string;
  icon: string;
  color: string;
  roleTag: string;
  desc: string;
}

export interface HeroZhonglingState {
  setId: ZhonglingSetId;
  level: number; // 0..8 级钟灵石灵饰套装
}

export interface SchoolArtifactDef {
  school: SchoolId;
  name: string;
  color: string;
  roleTag: string;
  desc: string;
}

export interface MountDef {
  id: MountId;
  name: string;
  icon: string;
  color: string;
  auraHex: number;
  spriteKey: string;
  unlockPrice: number;
  upgradeBase: number;
  roleTag: string;
  desc: string;
}

export interface EstateState {
  fengshuiLevel: number; // 1:民宅 2:华宅 3:紫气东来豪宅
  treeStage: 0 | 1 | 2 | 3; // 0:空盆 1:树苗 2:盛花 3:金果满枝可摇钱!
  treesHarvested: number;
  elixirClaimedCount: number;
}

export type CookingDishId =
  | 'fotiaoqiang'
  | 'kaoya'
  | 'zhenlujiu'
  | 'changshoumian'
  | 'shedanjiu'
  | 'guihuawan';

export interface CookingDishDef {
  id: CookingDishId;
  name: string;
  icon: string;
  color: string;
  cbgValue: number;
  permBonusLabel: string;
  craftYieldLabel: string;
  desc: string;
}

export interface CookingState {
  unlockedDishes: CookingDishId[];
  totalCooked: number;
  banquetsHosted: number;
}

export interface PetInnerCoreDef {
  id: PetInnerCoreId;
  name: string;
  icon: string;
  color: string;
  roleTag: string;
  baseCost: number;
  desc: string;
}

export type WeaponGlowTier = 'none' | 'cyan130' | 'gold150' | 'dragon160' | 'mythic_wjb';

export type Equip160TraitId = 'pierce' | 'phys_crit' | 'mag_crit' | 'seal_hit' | 'heal_power';

export interface Equip160TraitDef {
  id: Equip160TraitId;
  name: string;
  shortLabel: string;
  icon: string;
  color: string;
  cbgValue: number;
}

export type TimeOfDay = 'day' | 'sunset' | 'night';

export type GuildSkillId = 'qiangshen' | 'qiangzhuang' | 'shensu' | 'mingxiang';

export type EmoteId = 'e24' | 'e89' | 'e18' | 'e28' | 'e99' | 'e17';

export interface CelestialStarDef {
  id: BattleEncounterId;
  index: number; // 1..12
  name: string;
  title: string;
  speciesId: string;
  minionSpecies: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  trait: string;
  x: number; // SVG x (0..680)
  y: number; // SVG y (0..310)
}

export interface GuildSkillDef {
  id: GuildSkillId;
  name: string;
  icon: string;
  color: string;
  desc: string;
  costPerLevel: number;
}

export type EquipSetId = 'none' | 'set_mantian' | 'set_dingxin' | 'set_hundun' | 'set_huahun' | 'set_linghou';

export interface EquipSetDef {
  id: Exclude<EquipSetId, 'none'>;
  name: string;
  roleTag: string;
  color: string;
  desc: string;
  bonuses: Record<1 | 3 | 5, { atk?: number; matk?: number; hp?: number; def?: number; spd?: number; crit?: number; mcrit?: number; sealHit?: number }>;
}

export interface GhostMarketItem {
  id: string;
  kind: 'book' | 'equip150' | 'lingshi140' | 'highmap' | 'pet' | 'supplies';
  title: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  tag: string;
  spriteKey?: string;
  payload: string;
  sold?: boolean;
}

export type FabaoId =
  | 'fengdai'
  | 'shixuefan'
  | 'fulingyu'
  | 'jiulizhangu'
  | 'huilingzhan'
  | 'jinjiaxianyi'
  | 'jiangmodoupeng'
  | 'xuanhuota';

export interface FabaoDef {
  id: FabaoId;
  name: string;
  desc: string;
  roleTag: string;
  color: string;
  unlockPrice: number;
  upgradeBasePrice: number;
}

export type Tier4FabaoId = 'sumuxinghe' | 'lingboxianfu' | 'hetuluoshu' | 'panlongyubi' | 'luoyujinqian';

export type AntiqueId =
  | 'tang_sancai'
  | 'qinghua_vase'
  | 'jade_bi'
  | 'bronze_ding'
  | 'gold_dragon_seal'
  | 'celestial_mirror'
  | 'imperial_sword'
  | 'heirloom_scroll';

export interface AntiqueDef {
  id: AntiqueId;
  name: string;
  dynastyTag: string;
  provenance: string;
  cbgValue: number;
  bonusLabel: string;
  color: string;
  desc: string;
}

export interface AntiqueCrateOffer {
  crateIndex: 0 | 1 | 2;
  provenance: string;
  price: number;
  opened: boolean;
  isAuthentic?: boolean;
  antiqueId?: AntiqueId;
  resultText?: string;
}

export interface AntiqueState {
  ownedIds: AntiqueId[];
  totalAppraised: number;
  authenticHits: number;
  pityCounter: number;
  crates: AntiqueCrateOffer[];
}

export type BiwuRoundId = 'biwu_qf' | 'biwu_sf' | 'biwu_final';

export interface BiwuRoundDef {
  id: BiwuRoundId;
  round: 1 | 2 | 3;
  stageName: string;
  rankRewardTitle: string;
  rivalName: string;
  rivalTag: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardShenDouDou: number;
  rewardDesc: string;
  petSpecies: string[];
}

export interface BiwuTournamentState {
  season: number;
  currentRound: 1 | 2 | 3;
  championships: number;
  matchesWon: number;
  bracketTeams: string[];
}

export type ElixirId =
  | 'jinxingyu'
  | 'jiuzhuan'
  | 'wulongdan'
  | 'dingxiang'
  | 'huxindan'
  | 'jiuzhuantiandan';

export interface ElixirDef {
  id: ElixirId;
  name: string;
  herbFormula: string;
  cbgValue: number;
  permBonusLabel: string;
  yieldLabel: string;
  color: string;
  desc: string;
}

export interface PillAlchemyState {
  unlockedElixirs: ElixirId[];
  totalBrewed: number;
  grandBatches: number;
}

export interface HonorRankDef {
  rank: number; // 1..8
  name: string;
  sealGlyph: string;
  minPoints: number;
  atkPct: number;
  hpPct: number;
  spdFlat: number;
  critBonus: number;
  cbgValue: number;
  rewardSilver: number;
  rewardShenDouDou: number;
  rewardDesc: string;
}

export interface HonorHallState {
  claimedRank: number; // 0..8
  totalPromotions: number;
}

export type DishaStarEncounterId =
  | 'disha_1'
  | 'disha_2'
  | 'disha_3'
  | 'disha_4'
  | 'disha_5'
  | 'disha_6'
  | 'disha_7'
  | 'chief_datang'
  | 'chief_longgong'
  | 'chief_fangcun'
  | 'chief_huasheng'
  | 'chief_mowang'
  | 'daming_1'
  | 'daming_2'
  | 'daming_3'
  | 'daming_4'
  | 'daming_5'
  | 'daming_6'
  | 'daming_7'
  | 'daming_8'
  | 'daming_9'
  | 'daming_10'
  | 'daming_11'
  | 'daming_12';

export interface DishaStarDef {
  id: DishaStarEncounterId;
  star: number; // 1..7
  dipperName: string; // 天枢/天璇/天玑/天权/玉衡/开阳/摇光
  name: string;
  arrayTag: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardShenDouDou: number;
  rewardDesc: string;
  petSpecies: string[];
  x: number;
  y: number;
}

export interface Tier4FabaoDef {
  id: Tier4FabaoId;
  name: string;
  glyph: string;
  icon: string;
  color: string;
  roleTag: string;
  unlockCost: number;
  upgradeBase: number;
  desc: string;
}

export interface MeridianNodeDef {
  id: string;
  school: SchoolId;
  name: string;
  desc: string;
  costSilver: number;
  icon: string;
}

export type TransformCardId = 'none' | 'guiwang_card' | 'huayao_card' | 'fenghuang_card' | 'tongzi_card' | 'longgui_card';

export type CardCodexId =
  | 'guiwang'
  | 'huayao'
  | 'fenghuang'
  | 'tongzi'
  | 'longgui'
  | 'jiguanniao'
  | 'leiniaoren'
  | 'qilin'
  | 'jiuweihu'
  | 'sunwukong'
  | 'chiguo'
  | 'diting';

export interface CardCodexDef {
  id: CardCodexId;
  name: string;
  title: string;
  skillTag: string;
  tierTag: string;
  spriteKey: string;
  bonusDesc: string;
}

export interface WeaponSoulDef {
  school: SchoolId;
  soulName: string;
  weaponTitle: string;
  elementTag: string;
  statSummary: string;
  maxResonanceNote: string;
}

export type ChiefEncounterId =
  | 'chief_datang'
  | 'chief_longgong'
  | 'chief_fangcun'
  | 'chief_huasheng'
  | 'chief_mowang'
  | 'daming_1'
  | 'daming_2'
  | 'daming_3'
  | 'daming_4'
  | 'daming_5'
  | 'daming_6'
  | 'daming_7'
  | 'daming_8'
  | 'daming_9'
  | 'daming_10'
  | 'daming_11'
  | 'daming_12';

export interface SchoolChiefDef {
  id: ChiefEncounterId;
  school: SchoolId;
  masterName: string;
  hallName: string;
  rivalChiefName: string;
  titleReward: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardShenDouDou: number;
  rewardDesc: string;
  petSpecies: string[];
  bonusDesc: string;
}

export type TradeCityId = 'changan' | 'aolai' | 'changshou' | 'beiju';
export type TradeGoodId = 'silk' | 'porcelain' | 'pearl' | 'lumber' | 'jade' | 'lotus';

export interface TradeCityDef {
  id: TradeCityId;
  name: string;
  regionTag: string;
  specialty: TradeGoodId;
  hotDemand: TradeGoodId;
  x: number;
  y: number;
}

export interface TradeGoodDef {
  id: TradeGoodId;
  name: string;
  originCity: TradeCityId;
  basePrice: number;
}

export interface CaravanState {
  currentCity: TradeCityId;
  ticketSilver: number;
  targetSilver: number;
  cargo: Partial<Record<TradeGoodId, number>>;
  cargoAvgCost: Partial<Record<TradeGoodId, number>>;
  prices: Record<TradeCityId, Record<TradeGoodId, number>>;
  guildLevel: number; // 0..10 盛唐巨贾商号等级
  ticketsCompleted: number;
  totalProfitSilver: number;
}

export type PetBloodlineId = 'qinglong' | 'baihu' | 'zhuque' | 'xuanwu' | 'qilin';

export interface PetBloodlineDef {
  id: PetBloodlineId;
  name: string;
  elementChar: string;
  title: string;
  spriteKey: string;
  perLevelDesc: string;
  maxNote: string;
}

export type DamingFloorEncounterId =
  | 'daming_1'
  | 'daming_2'
  | 'daming_3'
  | 'daming_4'
  | 'daming_5'
  | 'daming_6'
  | 'daming_7'
  | 'daming_8'
  | 'daming_9'
  | 'daming_10'
  | 'daming_11'
  | 'daming_12';

export interface DamingFloorDef {
  id: DamingFloorEncounterId;
  floor: number; // 1..12
  palaceName: string;
  guardianName: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardShenDouDou: number;
  rewardNote: string;
  petSpecies: string[];
  milestone?: boolean;
}

export interface CixinBoardState {
  stones: boolean[];       // 16 cells: true = 白莲慈心子, false = 黑煞阴魔子
  solutionQueue: number[]; // Exact optimal indices to flip to solve board (100% solvable!)
  moves: number;
  meritLevel: number;      // 0..12 慈心功德莲台重数
  boardsCleared: number;
}

export interface QianyuanOrbDef {
  tier: number; // 1..9
  name: string;
  acupoint: string;
  glyph: string;
  costSilver: number;
  bonusDesc: string;
}

export type ClanHouseId = 'longxi_li' | 'taiyuan_wang' | 'qinghe_cui' | 'fanyang_lu' | 'changan_jianxia';
export type ClanVirtueId = 'loyalty' | 'martial' | 'commerce' | 'medicine' | 'daoism' | 'literature';

export interface ClanHouseDef {
  id: ClanHouseId;
  name: string;
  motto: string;
  sealChar: string;
}

export interface ClanVirtueDef {
  id: ClanVirtueId;
  name: string;
  glyph: string;
  desc: string;
}

export interface NobleClanState {
  houseId: ClanHouseId;
  virtues: Partial<Record<ClanVirtueId, number>>; // 0..5 each (total 30)
}

export type OreVeinTier = 'iron' | 'mithril' | 'stardust' | 'jade_core' | 'pangu';

export interface OreVeinNode {
  index: number;
  tier: OreVeinTier;
  mined: boolean;
  note?: string;
}

export interface PenglaiMiningState {
  veins: OreVeinNode[];
  miningLevel: number; // 0..10 天工寻脉等级
  veinsCleared: number;
  panguFound: number;
}

export type SacredTomeId =
  | 'tiance'
  | 'longgong'
  | 'lingtai'
  | 'jingang'
  | 'pingtian'
  | 'shennong'
  | 'tiangong'
  | 'shanhai'
  | 'zhenguan';

export interface SacredTomeDef {
  id: SacredTomeId;
  name: string;
  subtitle: string;
  sealChar: string;
  perChapterDesc: string;
}

export interface ZhuaguiTask {
  ring: number; // 1..10
  ghostName: string;
  ghostTrait: 'balanced' | 'phys_res' | 'mag_res' | 'speedy' | 'boss_10';
  ghostTraitLabel: string;
  speciesId: string;
  mapId: Exclude<WorldMapId, 'changan'>;
  x: number;
  y: number;
}

export interface EscortTask {
  tier: 'normal' | 'gold';
  targetMap: Exclude<WorldMapId, 'changan'>;
  receiverName: string;
  x: number;
  y: number;
}

export interface BanditRaiderNode {
  id: string;
  name: string;
  speciesId: string;
  isBoss?: boolean;
  x: number;
  y: number;
}

export interface BanditRaidState {
  active: boolean;
  raiders: BanditRaiderNode[];
  totalRaidsCleared: number;
}

export type GuildWarNodeId = 'guildwar_tower' | 'guildwar_depot' | 'guildwar_flag';

export interface GuildWarNodeDef {
  id: GuildWarNodeId;
  name: string;
  lane: string;
  bossName: string;
  speciesId: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardNote: string;
  x: number;
  y: number;
  color: string;
  icon: string;
}

export interface GuildWarState {
  season: number;
  captured: GuildWarNodeId[];
  chestClaimed: boolean;
  seasonsWon: number;
}

export interface HuashengTierDef {
  level: number; // 1..9
  name: string;
  glyph: string;
  cost: number;
  color: string;
  milestoneNote?: string;
}

export interface ShengSiJieFloorDef {
  floor: number; // 1..9
  id: BattleEncounterId;
  name: string;
  title: string;
  bossName: string;
  speciesId: string;
  minionSpecies: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardNote: string;
  color: string;
  icon: string;
  milestone?: boolean;
}

export interface ZodiacSpiritDef {
  index: number; // 1..12
  zodiacChar: string;
  name: string;
  title: string;
  speciesId: string;
  minionSpecies: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  color: string;
  icon: string;
}

export type SkillCategory = 'physical' | 'magic' | 'seal' | 'heal' | 'buff' | 'stunt';

export type PetSkillTier = 'low' | 'high' | 'special';

export interface BaseStats {
  vit: number; // 体质
  mag: number; // 魔力
  str: number; // 力量
  end: number; // 耐力
  agi: number; // 敏捷
}

export interface CombatStats {
  maxHp: number;
  maxMp: number;
  atk: number;    // 物理伤害
  matk: number;   // 法术伤害
  def: number;    // 物理防御
  mdef: number;   // 法术防御
  spd: number;    // 速度
  critRate: number;    // 物暴率 (0-1)
  mcritRate: number;   // 法暴率 (0-1)
  sealHit: number;     // 封印命中加成
  sealRes: number;     // 抗封加成
}

export interface SpecialEffectDef {
  id: string;
  name: string;
  desc: string;
  rarity: 'blue' | 'purple' | 'gold' | 'mythic';
  slotRestriction?: EquipSlot[];
}

export interface StuntDef {
  id: string;
  name: string;
  rageCost: number;
  desc: string;
  category: 'physical' | 'magic' | 'heal' | 'buff';
  targetType: 'enemy' | 'ally' | 'all_allies' | 'self';
  power?: number;
}

export interface EquipmentItem {
  uid: string;
  name: string;
  slot: EquipSlot;
  level: number;          // 60 | 80 | 100 | 130 | 150
  reinforced: boolean;    // 强化打造
  identified: boolean;    // 是否已鉴定
  crafter: string;
  qualityScore: number;   // 0-100 综合评分
  // Main rolled attributes (meaningful once identified)
  atk?: number;           // 伤害 (weapon / helmet)
  hit?: number;           // 命中 (weapon) -> converts hit/3 to atk
  def?: number;           // 防御 (helmet / armor / belt / boots)
  hp?: number;            // 气血 (belt)
  spd?: number;           // 敏捷/速度 (boots)
  spirit?: number;        // 灵力 (necklace) -> matk + mdef
  bonusStats?: Partial<BaseStats>; // 绿字附加双加
  specialEffect?: string; // 特效 ID (e.g., wujibie, fennu, yongbumosun)
  stunt?: string;         // 特技 ID (e.g., poxue, luohan, jingqing)
  trait160?: Equip160TraitId; // 👑 160级元身战魄打造专属蓝字特性 (穿刺/物暴/法暴/封中/治疗!)
  enchantSet?: EquipSetId; // 🔮 附魔宝珠点化套装 (漫天花雨/定心术/混沌兽/画魂/灵猴)
  gemType?: GemType;
  gemLevel: number;       // 0-12 锻
  smeltBonus?: number;    // 🔥 钨金熔炼绿色附加属性（按部位加成伤/灵/防/血/速！）
  equippedBy?: string;    // Hero ID if currently equipped
  createdAt: number;
}

export interface PetAptitudes {
  atk: number;  // 攻资 (900 - 1650)
  def: number;  // 防资 (900 - 1600)
  hp: number;   // 体资 (2500 - 6000)
  mag: number;  // 法资 (1500 - 3300)
  spd: number;  // 速资 (900 - 1650)
  growth: number; // 成长 (1.100 - 1.300)
}

export interface PetSpeciesDef {
  id: string;
  name: string;
  spriteKey: string;
  carryLevel: number;
  roleHint: 'phys' | 'magic' | 'tank' | 'mythic';
  innateSkills: string[];     // 必带技能 (炼妖垫书关键!)
  poolSkills: string[];       // 洗练可能出现的技能池
  specialSkill?: string;      // 专属特殊技能 (如 须弥真言 / 善恶有报 / 力劈华山)
  aptitudeRanges: {
    atk: [number, number];
    def: [number, number];
    hp: [number, number];
    mag: [number, number];
    spd: [number, number];
    growth: [number, number];
  };
  buyPrice: number;
}

export interface PetSkillDef {
  id: string;
  name: string;
  tier: PetSkillTier;
  color: string;
  active?: boolean;
  mpCost?: number;
  targets?: number;
  skillType?: 'physical' | 'magic';
  desc: string;
  bookPrice: number;
}

export interface PetInstance {
  uid: string;
  speciesId: string;
  name: string;
  level: number;
  isWild: boolean;      // 野生 vs 宝宝
  isMutant: boolean;    // 变异宝宝
  aptitudes: PetAptitudes;
  allocStats: BaseStats; // 加点分配
  skills: string[];      // Skill IDs (up to 12)
  dye?: PetDyeId;        // 召唤兽丹青染色
  gearSetId?: PetGearSetId; // 召唤兽三件套（护腕/项圈/铠甲套装）
  innerCore?: { id: PetInnerCoreId; level: number }; // 🔮 召唤兽高级内丹 (1..5层)
  advanced?: boolean;    // ✨ 易经丹 110灵性进阶（全属性+14% & 紫金光环！）
  trait?: PetTraitId;    // ⚡ 110灵性进阶特性（瞬法/灵刃/力破/争锋/逆境）
  lockedSkillId?: string; // 🔒 赐福锁一技（打书保护，永不被顶掉！）
  superBlessings?: string[]; // 🌟 召唤兽超级赐福（最多4赐福超级技能：+12%双攻/+6%双暴/+¥6000估价 & 战斗超级爆发！）
  yuanxiaoEaten?: number; // 🥟 已吃元宵数 (最多15个，每枚+25指定资质)
  zhenjingEaten?: number; // 📜 已吃炼兽真经数 (最多5本，每本+0.008成长)
  intimacy?: number;      // 💖 豪宅庭院牧场亲密度 (0..100，满100激活心意相通+5%全属性 & +4%双暴!)
  ornaments?: { collar: number; bracer: number; armor: number }; // 🛡️ 召唤兽天罡饰品精魄三件套 (项圈/护腕/战铠 0..10锻!)
  ownerHeroId?: string;  // Assigned to one of the 5 heroes
  bookLog?: string[];    // Recent book slapping history
  origin: string;        // '初始' | '洗练' | '炼妖合成' | '战斗捕捉' | '集市购入'
  createdAt: number;
}

export interface HeroSkillDef {
  id: string;
  school: SchoolId;
  name: string;
  category: SkillCategory;
  mpCost: number;
  hpCostRatio?: number;
  targets: number;
  targetSide: 'enemy' | 'ally';
  desc: string;
  icon: string;
}

export interface HeroCharacter {
  id: string;
  slotIndex: number; // 0..4
  name: string;
  school: SchoolId;
  schoolName: string;
  spriteKey: string;
  dye?: PetDyeId;
  weaponGlow?: WeaponGlowTier;
  costumeAuraHex?: number;
  spiritRingAuraHex?: number;
  traitHint?: string;
  physResMult?: number;
  magResMult?: number;
  level: number;
  exp: number;
  baseStats: BaseStats;
  unspentPoints: number;
  cultivation: number; // 修炼等级 0..20
  equipment: Partial<Record<EquipSlot, string>>; // Equip UID
  lingshi?: Partial<Record<LingShiSlot, string>>; // LingShi UID
  activePetUid?: string;
  transformCard?: TransformCardId; // 变身卡
  meridians?: string[];            // 已点亮的奇经八脉节点 ID
  fabao?: FabaoId[];               // 佩戴的经典法宝 (最多 2 件)
  artifact?: HeroArtifactState;    // 🏺 门派专属本命神器 + 3孔灵犀玉
  runestones?: HeroRunestoneState; // 💎 五色开孔符石组合（百步穿杨/隔山打牛/日落西山/慈悲为怀）
  spiritRing?: HeroSpiritRingState; // 🔮 天工器灵六件星环套装（风起雷涌/急火攻心/惊雷碎梦/妙手回春/独当一面）
  weaponSoul?: number;              // 🐉 五门神兵铸魂觉醒重数 (0..10重，满10重觉醒+4%本命核心属性!)
  zhongling?: HeroZhonglingState;  // 💎 超级灵饰钟灵石套装（163神佑/心源/健步如飞/血气方刚 1..8级）
  potentialStars?: Partial<Record<keyof BaseStats, number>>; // 🌌 潜能果星盘 (每星 0..20 果)
  autoAction: {
    type: 'attack' | 'skill';
    skillId?: string;
  };
}

export interface AchievementRecord {
  id: string;
  title: string;
  desc: string;
  points: number;
  unlockedAt: number;
}

export interface AchievementMilestoneDef {
  points: number;
  name: string;
  icon: string;
  color: string;
  desc: string;
}

export interface FishingState {
  caughtSpecies: string[];
  totalCatches: number;
  perfectCatches: number;
}

export type SeaShellKind = 'pearl_king' | 'five_treasure' | 'doudou' | 'gold_chest' | 'coral';

export interface SeaShellTile {
  index: number;
  kind: SeaShellKind;
  opened: boolean;
  note?: string;
}

export interface SeaDivingState {
  shells: SeaShellTile[];
  kingIndex: number;
  kingsFound: number;
  totalDives: number;
}

export type LanternPrizeKind = 'supreme' | 'five_treasure' | 'high_book' | 'lingshi140' | 'silver_pot' | 'c66_pack';

export interface LanternTileState {
  index: number;
  title: string;
  prize: LanternPrizeKind;
  lit: boolean;
  rewardNote?: string;
}

export interface LanternFestivalState {
  lanterns: LanternTileState[];
  roundsCleared: number;
}

export interface Inventory {
  silver: number;         // 银两
  gold: number;           // 仙玉/元宝
  c66: number;            // 超级金柳露
  enhanceStones: number;  // 强化石
  identifyScrolls: number;// 灵宝/神兵鉴定符
  treasureMaps: number;   // 藏宝图
  highTreasureMaps?: number; // 🌟 高级藏宝图（特赦令牌兑换）
  fiveTreasures?: number;    // 🎁 五宝（金刚石/定魂珠/夜光珠/龙鳞/避水珠，5个合1张高图）
  wheelTickets?: number;     // 🎡 鸿运大转盘抽奖券
  shenDouDou?: number;       // 🐉 神兜兜（集齐99枚可兑换永生满成长超级神兽！）
  sectContrib?: number;      // 📜 门派师门贡献点数
  hpPills: number;        // 金香玉
  mpPills: number;        // 蛇胆酒/蓝药
  revivePills: number;    // 九转回魂丹
  cleansePills: number;   // 五龙丹
  books: Record<string, number>; // Beast book inventory: skillId -> count
  gems: Record<GemType, number>;
}

export interface GameStats {
  battlesWon: number;
  battlesLost: number;
  alchemyCount: number;
  maxPetSkillsRolled: number;
  booksUsed: number;
  itemsIdentified: number;
  wujibieCount: number;
  petsCaptured: number;
  zhuaguiCompleted?: number;
  tripleLingShiCount?: number;
  arenaTierCleared?: number; // 0..5 武神坛通关阶数
  celestialBlessings?: number;
  highMapsDug?: number;
  petsAdvanced?: number;
  chuangguanCleared?: number;
  chuangguanBestTurns?: number;
  wheelSpins?: number;
  shimenRing?: number;       // 当前师门环数 0..10
  shimenRoundsCompleted?: number;
  tianxingCleared?: number[]; // 🌟 十二天罡星宿已击破星位 (1..12)
  dishaStarsCleared?: number[]; // ☄️ 七星地煞试炼塔已破星阶 (1..7★)
  schoolChiefsClaimed?: SchoolId[]; // 👑 五门首席大弟子宝座已夺门派 (最多5门一统三界!)
  worldBossBestDmg?: number;  // 🔥 蚩尤世界首领 5 回合最高总伤纪录
  worldBossRuns?: number;     // 挑战蚩尤次数
  winStreak?: number;         // 🔥 当前连胜场数（3/5/10连胜大幅加成银两与经验！）
  bestWinStreak?: number;     // 历史最高连胜纪录
  dungeonProgress?: Partial<Record<'wuji' | 'shuilu' | 'mijing', number>>; // 🏯 副本当前进度 0..2
  dungeonsCleared?: number;   // 累计通关经典副本数
  escortsCompleted?: number;  // 🚚 累计完成长安镖局运镖次数
  petArenaCleared?: number;   // 🐾 三界宠王斗兽台 3v3 已通关阶数 (0..5)
  redEnvelopesClaimed?: number; // 🧧 累计在 2.5D 长安地图抢到的天降财神红包数
  kindergartenBabiesCaught?: number; // 🌈 累计在 2.5D 世界实景宝宝幼儿园捉获的变异宝宝数
  shengsijieCleared?: number;   // 🗼 当前轮次生死劫通关层数 (0..9)
  shengsijieBestCleared?: number; // 🗼 历史最高生死劫层数 (0..9, 永久战力与估价!)
  damingCleared?: number;       // 🏛️ 盛唐大明宫十二重玉阶历史最高通关层数 (0..12!)
  shengsijieCycles?: number;    // 🗼 累计生死劫九关轮回通关次数
  zodiacCleared?: number[];     // 🌟 已击破的十二生肖天降星宿 (1..12)
}

export interface PetArenaTierDef {
  id: BattleEncounterId;
  tier: 1 | 2 | 3 | 4 | 5;
  name: string;
  title: string;
  icon: string;
  color: string;
  level: number;
  hpMult: number;
  atkMult: number;
  rewardSilver: number;
  rewardShenDouDou: number;
  rewardNote: string;
  rivals: Array<{ name: string; speciesId: string; isBoss?: boolean; skills: string[] }>;
}

export interface GameState {
  version: number;
  squadName: string;
  equippedTitle?: string;   // 👑 当前佩戴的炫彩成就称号（显示在世界地图队长头顶！）
  formation: FormationId;
  activePreset?: 'farm' | 'boss'; // 📋 五开战术配装预设
  battleSpeed: 1 | 2 | 3;
  autoBattle: boolean;
  autoCastStunts?: boolean; // ✨ 挂机自动智能释放武神坛大特技 (罗汉/晶清/破血/慈航/四海，默认开!)
  autoRenewTalismans?: boolean; // 🔄 186级皇宫临时符耗尽时自动消耗26万续满10场!
  incenseEnabled?: boolean; // 摄妖香（开启不遇暗雷，关闭可野外遇暗雷抓变异宝宝）
  flyingMount?: boolean;    // ☁️ 祥云飞行（五开全队脚踏祥云，移速 +55%）
  activeMount?: MountId;    // 🐎 当前乘骑祥瑞坐骑（统御全部出战召唤兽！）
  mountLevels?: Partial<Record<MountId, number>>; // 坐骑培养等级 1..10
  activeCostume?: CostumeId; // 👘 当前穿戴限量绝版锦衣（全队五开共享光环与属性！）
  ownedCostumes?: CostumeId[]; // 已收集限量锦衣图鉴
  activeDyeTheme?: SquadDyeThemeId; // 🎨 当前生效的五开战队统一配色主题
  unlockedDyeThemes?: SquadDyeThemeId[]; // 已解锁的五开战队染色主题收藏 (每套+¥3,000 & +0.5%气血速度)
  cardCodex?: Partial<Record<CardCodexId, number>>; // 🎭 七十二变 · 十二变身玉符殿图鉴星级 (0..5★, 总计60★!)
  monopoly?: MonopolyState;  // 🎲 长安三界寻宝大富翁棋盘进度
  fishing?: FishingState;    // 🎣 傲来国海岸节奏垂钓与渔获图鉴
  seaDiving?: SeaDivingState; // 🌊 东海龙宫海底寻珠 4×4 沉船探宝盘
  lanternFestival?: LanternFestivalState; // 🏮 盛唐上元祈福灯会 · 6盏手绘宫灯抽签墙
  guildMaze?: GuildMazeState; // 🗺️ 帮派秘境迷宫 · 12宫视觉探险图
  dailyActivity?: DailyActivityState; // 📅 五开每日活跃度进度条与 5 档金箱
  sworn?: SwornState;       // 🏮 桃园结义 · 五开金兰同心谱 (Lv.1..10)
  child?: ChildState;       // 👶 梦幻六艺养育 · 五开专属仙魔神童 (礼乐射御书数 0..60!)
  tempBuffs?: TempBuffsState; // 📜 长安皇宫门口临时属性符 (150/186级 · 10场战斗)
  jianhui?: JianhuiState;   // ⚔️ 跨服剑会天下 · 6段位无尽天梯排位赛
  memoryGame?: MemoryGameState; // 🃏 盛唐三界秘宝翻翻乐 (4×3 玉牌配对)
  estate?: EstateState;     // 🏡 长安紫气豪宅庭院（摇钱树苗 + 八卦丹炉 + 五宠牧场）
  cooking?: CookingState;   // 🍳 盛唐百味烹饪灶台（6道经典梦幻珍馐图鉴 + 战斗神药产出）
  pillAlchemy?: PillAlchemyState; // 🌿 太上老君八卦丹房（6味经典三药仙丹 + 药王回春光环）
  antiques?: AntiqueState;  // 🏺 盛唐长安古玩鉴宝阁（8件博物馆级国宝真品与百宝博古架）
  biwu?: BiwuTournamentState; // 🏆 盛唐长安英雄比武大会（八强武状元淘汰赛）
  honorHall?: HonorHallState; // 👑 盛唐凌烟阁功勋殿（五开宗师印玺八阶授封）
  caravan?: CaravanState;     // 🐫 盛唐丝路帮派跑商（长安/傲来/长寿/北俱四城贸易商号 Lv.0..10）
  petBloodlines?: Partial<Record<PetBloodlineId, number>>; // 🐉 五行圣兽血脉觉醒谱 (青龙/白虎/朱雀/玄武/麒麟 0..10重!)
  cixinBoard?: CixinBoardState; // 🪷 盛唐周六经典 · 慈心渡鬼 4×4 黑白棋盘与十二层慈心功德莲台
  nobleClan?: NobleClanState;   // 🏯 盛唐名门世家 · 宗族祠堂与六大家风 (0..30重!)
  penglaiMining?: PenglaiMiningState; // ⛏️ 盛唐蓬莱灵脉 · 4×3 玄矿寻灵与天工采矿精研 (Lv.0..10!)
  sacredTomes?: Partial<Record<SacredTomeId, number>>; // 📜 盛唐天书九卷 · 传世典籍藏经阁 (9卷 × 5章 = 45章!)
  timeOfDay?: TimeOfDay;    // 🌅 盛唐昼夜时辰 (day / sunset / night)
  formationLevels?: Partial<Record<FormationId, number>>; // 🧭 阵法书等级 1..5
  guildSkills?: Partial<Record<GuildSkillId, number>>;    // 🏯 帮派辅助技能 0..20级 (全队共享!)
  fabaoLevels?: Partial<Record<FabaoId, number>>; // 法宝修炼层数 1..9
  tier4Fabaos?: Partial<Record<Tier4FabaoId, number>>; // 👑 四级至尊法宝 1..9 层 (全队共享永久光环!)
  zhuaguiTask?: ZhuaguiTask | null;
  escortTask?: EscortTask | null; // 🚚 长安镖局当前运镖任务
  banditRaid?: BanditRaidState;   // 🚨 帮派强盗限时入侵长安 2.5D 红警守城事件
  activeZodiacIndex?: number | null; // 🌟 当前降临 2.5D 世界的十二生肖星宿 (1..12)
  guildWar?: GuildWarState;       // 🚩 盛唐帮派联赛 · 三路夺旗沙盘进度
  huashengLevel?: number;         // 🪷 梦幻最高荣耀 · 化圣一至九层境界 (0..9)
  qianyuanOrbs?: number;          // ☯️ 奇经九丹 · 盛唐乾元丹脉凝炼重数 (0..9丹，满9丹实战开局怒气+25!)
  petArenaLineup?: string[];      // 🐾 三界宠王斗兽台 3v3 出战三圣兽 UID 阵容
  heroes: HeroCharacter[];
  pets: PetInstance[];
  equipments: EquipmentItem[];
  lingshis?: LingShiItem[];
  inventory: Inventory;
  achievements: AchievementRecord[];
  claimedMilestones?: number[]; // 🏅 已领取的成就点数里程碑宝箱
  stats: GameStats;
  updatedAt: number;
}

// ---------- Battle Runtime Types ----------

export type BattleEncounterId =
  | 'donghai'
  | 'dayanta'
  | 'zhuagui'
  | 'pet_hunt'
  | 'disha'
  | 'tiangong'
  | 'chuangguan_1'
  | 'chuangguan_2'
  | 'chuangguan_3'
  | 'chuangguan_4'
  | 'chuangguan_5'
  | 'arena_1'
  | 'arena_2'
  | 'arena_3'
  | 'arena_4'
  | 'arena_5'
  | 'tianxing_1'
  | 'tianxing_2'
  | 'tianxing_3'
  | 'tianxing_4'
  | 'tianxing_5'
  | 'tianxing_6'
  | 'tianxing_7'
  | 'tianxing_8'
  | 'tianxing_9'
  | 'tianxing_10'
  | 'tianxing_11'
  | 'tianxing_12'
  | 'world_boss_chiyou'
  | 'dungeon_wuji_1'
  | 'dungeon_wuji_2'
  | 'dungeon_wuji_3'
  | 'dungeon_shuilu_1'
  | 'dungeon_shuilu_2'
  | 'dungeon_shuilu_3'
  | 'dungeon_mijing_1'
  | 'dungeon_mijing_2'
  | 'dungeon_mijing_3'
  | 'maze_guardian'
  | 'jianhui_ranked'
  | 'escort_bandits'
  | 'bandit_raider'
  | 'pet_arena_1'
  | 'pet_arena_2'
  | 'pet_arena_3'
  | 'pet_arena_4'
  | 'pet_arena_5'
  | 'guildwar_tower'
  | 'guildwar_depot'
  | 'guildwar_flag'
  | 'shengsijie_1'
  | 'shengsijie_2'
  | 'shengsijie_3'
  | 'shengsijie_4'
  | 'shengsijie_5'
  | 'shengsijie_6'
  | 'shengsijie_7'
  | 'shengsijie_8'
  | 'shengsijie_9'
  | 'zodiac_spirit'
  | 'biwu_qf'
  | 'biwu_sf'
  | 'biwu_final'
  | 'disha_1'
  | 'disha_2'
  | 'disha_3'
  | 'disha_4'
  | 'disha_5'
  | 'disha_6'
  | 'disha_7'
  | 'chief_datang'
  | 'chief_longgong'
  | 'chief_fangcun'
  | 'chief_huasheng'
  | 'chief_mowang'
  | 'daming_1'
  | 'daming_2'
  | 'daming_3'
  | 'daming_4'
  | 'daming_5'
  | 'daming_6'
  | 'daming_7'
  | 'daming_8'
  | 'daming_9'
  | 'daming_10'
  | 'daming_11'
  | 'daming_12';

export interface BattleEncounterDef {
  id: BattleEncounterId;
  name: string;
  subtitle: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  recommendedLevel: number;
  rewardSilver: [number, number];
  rewardExp: number;
  dropNote: string;
  enemies: Array<{
    speciesId: string;
    name: string;
    level: number;
    isBoss?: boolean;
    capturable?: boolean;
    school?: SchoolId;
    hpMult?: number;
    atkMult?: number;
    skills?: string[];
  }>;
}

export interface BattleUnit {
  battleId: string;
  side: 'ally' | 'enemy';
  kind: 'hero' | 'pet' | 'monster';
  row: 'back' | 'front';
  slotIndex: number; // 0..4
  sourceId: string;  // heroId or petUid or speciesId
  name: string;
  subtitle: string;
  spriteKey: string;
  dye?: PetDyeId;
  weaponGlow?: WeaponGlowTier;
  costumeAuraHex?: number;
  spiritRingAuraHex?: number;
  traitHint?: string;
  physResMult?: number;
  magResMult?: number;
  level: number;
  school?: SchoolId;
  speciesId?: string;
  capturable?: boolean;
  isBoss?: boolean;
  stats: CombatStats;
  hp: number;
  mp: number;
  rage: number; // 0..150 (heroes only)
  alive: boolean;
  skills: string[];
  petSkills: string[];
  innerCore?: { id: PetInnerCoreId; level: number };
  trait?: PetTraitId;
  superBlessings?: string[];
  meridians?: string[];
  fabao?: FabaoId[];
  runestoneCombo?: HeroRunestoneState;
  zhongling?: HeroZhonglingState;
  stunts: string[];
  hasFennu?: boolean;
  hasPanlongYubi?: boolean;
  // Status effects
  sealedTurns: number;
  restingTurns: number; // 横扫千军后休息
  defending: boolean;
  luohanTurns: number;  // 罗汉金钟 法伤减半
  atkBuffTurns: number; // 金刚护法/野兽之力 +20%物伤
  matkBuffTurns: number;// 牛劲 +20%法伤 & +10%法暴
  protectingId?: string;
  ownerBattleId?: string; // Pet linked to hero
}

export interface UnitOrder {
  actorId: string;
  type: 'attack' | 'skill' | 'stunt' | 'defend' | 'item' | 'capture' | 'summon';
  skillId?: string;
  itemId?: 'hpPill' | 'mpPill' | 'revivePill' | 'cleansePill';
  summonPetUid?: string;
  targetId?: string;
}

export interface BattleVfxEvent {
  type:
    | 'turn_start'
    | 'melee_strike'
    | 'magic_cast'
    | 'seal_cast'
    | 'heal_cast'
    | 'buff_cast'
    | 'revive'
    | 'god_bless'
    | 'capture_attempt'
    | 'summon_pet'
    | 'defend'
    | 'status_msg'
    | 'battle_end';
  actorId?: string;
  targetIds?: string[];
  skillName?: string;
  vfxStyle?: 'slash' | 'sweep' | 'water' | 'fire' | 'rock' | 'thunder' | 'seal' | 'heal' | 'buff' | 'stunt';
  damages?: Array<{
    targetId: string;
    amount: number; // negative = heal, positive = damage
    crit?: boolean;
    miss?: boolean;
    sealed?: boolean;
    lifesteal?: number;
    revived?: boolean;
    godBless?: boolean;
    triggerLabel?: string;
    killed?: boolean;
    hpAfter: number;
    mpAfter: number;
  }>;
  captureSuccess?: boolean;
  capturedPet?: PetInstance;
  logText: string;
  victory?: boolean;
}
