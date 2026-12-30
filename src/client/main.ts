import './style.css';
import {
  AchievementRecord,
  BaseStats,
  BattleEncounterId,
  CardCodexId,
  ChildPathId,
  ClanHouseId,
  ClanVirtueId,
  CookingDishId,
  CostumeId,
  ElixirId,
  EmoteId,
  EquipSetId,
  EquipSlot,
  EquipmentItem,
  FabaoId,
  FormationId,
  GameState,
  GemType,
  GhostMarketItem,
  GuildSkillId,
  GuildWarNodeId,
  LingShiItem,
  LingShiSlot,
  LingxiJadeType,
  MountId,
  PetBloodlineId,
  PetDyeId,
  PetGearSetId,
  PetInnerCoreId,
  PetInstance,
  PetTraitId,
  RunestoneComboId,
  SacredTomeId,
  SixArtId,
  SpiritRingSetId,
  SquadDyeThemeId,
  Tier4FabaoId,
  TimeOfDay,
  TradeCityId,
  TradeGoodId,
  TransformCardId,
  UnitOrder,
  WorldMapId,
  ZhonglingSetId,
  ZhuaguiTask,
} from '@shared/types';
import {
  ACHIEVEMENT_MILESTONES,
  ARENA_TIERS,
  BAOZI_EMOTES,
  BATCH_ALCHEMY_RECIPES,
  BIWU_ROUNDS,
  CARD_CODEX_LIST,
  CELESTIAL_STARS,
  CHILD_PATHS,
  CHUANGGUAN_WAVES,
  CLAN_HOUSES,
  CLAN_VIRTUES,
  CLASSIC_DUNGEONS,
  ClassicDungeonId,
  COOKING_DISHES,
  DAILY_ACTIVITY_CHESTS,
  DAMING_PALACE_FLOORS,
  DISHA_STAR_TIERS,
  ENCOUNTERS,
  EQUIP_160_TRAITS,
  EQUIP_SETS,
  EQUIP_SLOTS,
  FABAOS,
  FISHING_SPECIES,
  FORMATIONS,
  GEMS,
  GUILD_SKILLS,
  GUILD_WAR_NODES,
  HERO_SKILLS,
  HUASHENG_TIERS,
  IMPERIAL_EXAM_QUESTIONS,
  JIANHUI_RANKS,
  LIMITED_COSTUMES,
  LINGSHI_CRAFT_COST,
  LINGSHI_SLOTS,
  LINGSHI_STAT_META,
  LINGXI_JADES,
  MEMORY_PAIR_DEFS,
  MERIDIANS,
  MONOPOLY_TILES,
  MYTHIC_MOUNTS,
  PET_ARENA_TIERS,
  PET_BLOODLINE_DEFS,
  PET_DYES,
  PET_GEAR_SETS,
  PET_INNER_CORES,
  PET_SKILLS,
  PET_SPECIES,
  PET_TRAITS,
  QIANYUAN_ORBS,
  QUICK_NPC_TELEPORTS,
  RUNESTONE_COMBOS,
  SACRED_TOME_DEFS,
  SCHOOLS,
  SCHOOL_ARTIFACTS,
  SCHOOL_CHIEF_DEFS,
  SCHOOL_MERIDIAN_IDS,
  SCHOOL_SKILL_IDS,
  SERVER_LEADERBOARD,
  SHENGSIJIE_FLOORS,
  SIX_ARTS,
  SPECIAL_EFFECTS,
  SPIRIT_RING_SETS,
  SPIRIT_RING_TIER_LABELS,
  SQUAD_DYE_THEMES,
  STUNTS,
  SUPER_MYTHIC_EXCHANGES,
  SWORN_MILESTONES,
  SWORN_PRESETS,
  TEMP_TALISMANS,
  TIER4_FABAOS,
  TRADE_CITIES,
  TRADE_GOODS,
  TRANSFORM_CARDS,
  WEAPON_SOUL_DEFS,
  WORLD_BOSS_TIERS,
  WORLD_MAPS,
  TANG_ANTIQUES,
  TANG_ELIXIRS,
  TANG_HONOR_RANKS,
  ZHONGLING_SETS,
  ZODIAC_SPIRITS,
  getSmeltSlotMeta,
  getJianhuiRankDef,
  getWinStreakMultiplier,
  getWorldBossTier,
  getFormationCounter,
} from '@shared/gameData';
import {
  AlchemyResult,
  BatchAlchemySummary,
  FastDigLootCard,
  addDailyActivity,
  adoptOrSwitchChild,
  advancePetWithYijing,
  alignAllFiveArtifactsLingxi,
  applyFullSquadTempTalismans,
  applyOptimalTransformCardsForSquad,
  applySquadDyeTheme,
  applySquadPreset,
  appraiseAllThreeAntiqueCrates,
  appraiseAntiqueCrate,
  appraiseEquipmentCBG,
  appraiseLingShiCBG,
  appraisePetCBG,
  ascendHuashengLayer,
  autoAllocateSquadStats,
  autoAssignBestPetsForSquad,
  autoBlessAllFiveActivePets,
  autoBookPetToFullRed,
  autoCondenseSquadPotentialStars,
  autoEnlightenCixinBoard,
  autoEquipBestForSquad,
  autoInlayAllFiveRunestones,
  autoPadInnateSkills,
  autoQuenchAllFiveSpiritRings,
  autoUpgradeAllFiveZhongling,
  awakenHeroWeaponSoul,
  awakenPetBloodline,
  brewGrandElixirCauldron,
  brewTangElixir,
  bulkAwakenAllPetBloodlines,
  bulkAwakenSquadWeaponSouls,
  bulkCultivateAllClanVirtues,
  bulkForgeActivePetsOrnaments,
  bulkRefineAllTier4Fabaos,
  bulkRefineAllTransformCards,
  bulkSmeltSquadEquipped,
  bulkStudyAllSacredTomes,
  bulkUpgradeAllFormationsOneStep,
  buyCaravanGood,
  catchKindergartenBaby,
  claimAchievementMilestone,
  claimAllFreeRewards,
  claimDailyActivityChest,
  claimGuildWarSeasonChest,
  claimJianhuiRankReward,
  claimSkyRedEnvelopeReward,
  completeEscortDelivery,
  computeHeroStats,
  computeHonorBreakdown,
  computePetStats,
  computePowerChecklist,
  computeSquadPower,
  computeSquadRadarMetrics,
  condenseNextQianyuanOrb,
  consignSurplusOnCBG,
  consumeTempTalismanBattle,
  consumeTempTalismanBattleWithAutoRenew,
  cookTangDish,
  craftUnidentifiedEquipment,
  craftUnidentifiedLingShi,
  cultivateClanVirtue,
  createGuildMazeFloor,
  createCixinBoard,
  createInitialGameState,
  createLanternFestivalBoard,
  createMemoryBoard,
  createPenglaiMiningBoard,
  createPet,
  createSeaDivingBoard,
  diveFiveSeaShells,
  diveSeaShell,
  eatPetYuanxiao,
  eatPetZhenjing,
  enchantEquipmentWithOrb,
  ensureAntiqueState,
  ensureBiwuState,
  ensureCaravanState,
  ensureCixinBoard,
  ensureNobleClan,
  ensurePenglaiMining,
  exchangeShenDouDouForMythic,
  executeAutoCaravanArbitrageStep,
  exploreMazeTile,
  fastDigTreasureMaps,
  feedActivePetsInPasture,
  flipCixinStone,
  forecastAlchemyOutcome,
  forgePetOrnament,
  forgeSquadFive160Weapons,
  formOrUpgradeSwornBond,
  generateEscortTask,
  generateZhuaguiTask,
  getAntiqueSilverBonusMult,
  getAntiquesCBGValue,
  getBiwuCBGValue,
  getBiwuRivalNameForRound,
  getCardCodexCBGValue,
  getCardCodexTotalStars,
  getCaravanCBGValue,
  getCaravanCargoCount,
  getCaravanSilverBonusMult,
  getCixinCBGValue,
  getClanCBGValue,
  getClanSilverBonusMult,
  getClanTotalVirtueLevels,
  getCookingCBGValue,
  getCraftCost,
  getDamingPalaceCBGValue,
  getDishaCBGValue,
  getEquipped160Count,
  getFormationMasteryCBGValue,
  getFormationMasteryTotal,
  getHeroWeaponGlow,
  getHonorHallCBGValue,
  getChildTotalArts,
  getHuashengCBGValue,
  getImmortalChildCBGValue,
  getOwnedCostumesCBGValue,
  getPenglaiMiningCBGValue,
  getPetArenaLineupPets,
  getPetBloodlineCBGValue,
  getPetBloodlineTotalLevels,
  getPetOrnamentTotal,
  getPillAlchemyCBGValue,
  getQianyuanCBGValue,
  getPetRecommendedAlloc,
  PetOrnamentSlot,
  getRecommendedRunestoneForSchool,
  getRecommendedSpiritRingForSchool,
  getRecommendedZhonglingForSchool,
  getRemainingMeridiansCost,
  getRunestonesCBGValue,
  getSacredTomesCBGValue,
  getSacredTomesSilverMult,
  getSacredTomesTotalChapters,
  getSchoolChiefCBGValue,
  getShengSiJieCBGValue,
  getSpiritRingCBGValue,
  getSquadDyeThemeCBGValue,
  getSwornCBGValue,
  getSwornSilverBonusMult,
  getSwornUpgradeCost,
  getTier4FabaoCBGValue,
  getTier4SilverBonusMult,
  getWeaponSoulCBGValue,
  getWeaponSoulTotalLayers,
  getZhonglingCBGValue,
  getZodiacCBGValue,
  graduateChildAllSixArts,
  harvestMoneyTree,
  hostGrandBanquet,
  identifyEquipment,
  identifyLingShi,
  inlayOrUpgradeHeroRunestone,
  launchPetKindergartenWave,
  launchImperialLanternGala,
  launchRedEnvelopeRain,
  lightAllPalaceLanterns,
  lightPalaceLantern,
  mineAllRemainingPenglaiVeins,
  minePenglaiVein,
  performAlchemy,
  pick,
  promoteAllEligibleHonorRanks,
  pullWanderingDaoistBooks,
  quenchHeroSpiritRing,
  randInt,
  refineTier4Fabao,
  refineTransformCardCodex,
  refreshAntiqueStall,
  releaseJunkPets,
  rerollEquipmentBlueText,
  resetDailyActivityCycle,
  resetShengSiJieCycle,
  resolveBanditRaiderDefeated,
  resolveBiwuVictory,
  resolveDamingFloorVictory,
  resolveDishaStarVictory,
  resolveFishingCatch,
  resolveMemoryPairMatch,
  resolveSchoolChiefVictory,
  resolveShengSiJieVictory,
  resolveZodiacVictory,
  rollGhostMarketOffers,
  rollMonopolyDice,
  rollPetSuperBlessings,
  runBatchAlchemy5x,
  sellCaravanGood,
  setPetArenaSlot,
  slapBookOnPet,
  smeltEquipmentWithTungsten,
  socketGemOnEquipment,
  startChanganBanditRaid,
  startNextGuildWarSeason,
  studySacredTome,
  summonZodiacSpiritOnWorld,
  sweepRemainingMazeSafeTiles,
  switchNobleClanHouse,
  switchSwornPreset,
  trainChildSixArt,
  transcendEquipmentTo160,
  transcendSquadFiveEquippedTo160,
  travelCaravanToCity,
  turnInCaravanTicket,
  unlockAllMeridiansForSquad,
  upgradeAllEquippedGemsOneStep,
  upgradeAllEquippedLingShiOneStep,
  upgradeAllGuildSkillsOneStep,
  upgradeHeroZhongling,
  upgradePetInnerCore,
  upgradeSquadCultivationOneStep,
  washPetTrait,
  washPetWithC66,
} from '@shared/engine';
import { BattleSession, BattleUnitMetric, createBattleSession, resolveBattleTurn } from '@shared/battleEngine';
import { BattleStage } from './battleStage';
import { WorldInteraction, WorldStage } from './worldStage';
import { formatSilver } from './icons';
import {
  getAntiqueCrateSvg,
  getBaguaMedallionSvg,
  getBattleActionIconSvg,
  getBiwuBracketSvg,
  getChiefThroneBadgeSvg,
  getCixinGoStoneSvg,
  getClanPlaqueSvg,
  getCookingHearthSvg,
  getCurrencyMicroSvg,
  getDamingPalaceTowerSvg,
  getDishaDipperSvg,
  getDockEmblemSvg,
  getEquipmentTileSvg,
  getFabaoIconSvg,
  getFormationTacticalSvg,
  getGrandmasterSealSvg,
  getHeroSkillIconSvg,
  getHudControlSvg,
  getImmortalChildSvg,
  getLingShiTileSvg,
  getOreVeinCrystalSvg,
  getPalaceLanternSvg,
  getPetBloodlineSealSvg,
  getPetOrnamentSvg,
  getPetSkillIconSvg,
  getPillCauldronSvg,
  getQianyuanOrbitSvg,
  getSacredTomeSvg,
  getSchoolArtifactSvg,
  getSeaShellSvg,
  getShengSiJiePagodaSvg,
  getSilkRoadMapSvg,
  getSpiritRingMandalaSvg,
  getStuntIconSvg,
  getSummonHotbarSvg,
  getTalismanIconSvg,
  getTangAntiqueSvg,
  getTangDishSvg,
  getTangElixirSvg,
  getTier4FabaoSvg,
  getWeaponSoulBladeSvg,
  getZhonglingGemSvg,
} from './visualIcons';
import { sfx } from './sfx';

type SceneMode = 'world' | 'battle';
type ModalKind = null | 'quests' | 'alchemy' | 'forge' | 'squad' | 'worldmap' | 'treasure' | 'ghostmarket' | 'powercheck';

interface AppUiState {
  mode: SceneMode;
  worldMap: WorldMapId;
  coordX: number;
  coordY: number;
  activeModal: ModalKind;
  autoZhuaguiLoop: boolean;
  autoChainBattle: boolean;
  ghostTab: 'market' | 'shendoudou' | 'memory' | 'petarena' | 'antique';
  antiqueLastMsg: string | null;
  memoryFlipped: number[];
  memoryPeeking: boolean;
  memoryLastMsg: string | null;
  petSortMode: 'default' | 'cbg' | 'skills';

  // Battle runtime state
  encounterId: BattleEncounterId;
  activeZhuaguiBattleTask: ZhuaguiTask | null;
  activeRaidRaiderId: string | null;
  session: BattleSession | null;
  battleBusy: boolean;
  selectedSlotIndex: number;
  commandingKind: 'hero' | 'pet';
  pendingAction: {
    type: UnitOrder['type'];
    skillId?: string;
    itemId?: UnitOrder['itemId'];
    summonPetUid?: string;
  };
  playerOrders: Record<string, UnitOrder>;
  lastTurnOrders: Record<string, UnitOrder>;
  selectedTargetId: string | null;
  hoveredBattleUnitId: string | null;
  itemMenuOpen: boolean;
  summonMenuOpen: boolean;
  dpsPopoverOpen: boolean;
  victorySummary: {
    victory: boolean;
    silver: number;
    exp: number;
    drops: string[];
    captured: PetInstance[];
    zhuaguiRingCleared?: number;
    chuangguanWaveCleared?: number;
    chuangguanTotalTurns?: number;
    arenaTierCleared?: number;
    petArenaTierCleared?: number;
    starCleared?: number;
    dungeonId?: ClassicDungeonId;
    dungeonStageCleared?: 1 | 2 | 3;
    mazeFloorCleared?: number;
    banditRaidRemaining?: number;
    guildWarNextNodeId?: GuildWarNodeId;
    shengsijieFloorCleared?: number;
    biwuRoundCleared?: 1 | 2 | 3;
    biwuWonCrown?: boolean;
    dishaStarCleared?: number;
    chiefNextEncounterId?: BattleEncounterId;
    damingFloorCleared?: number;
    jianhuiGain?: number;
    jianhuiNewRating?: number;
    winStreakLabel?: string;
    worldBossDamage?: number;
    worldBossGrade?: string;
    worldBossTitle?: string;
    mvpRows?: Array<BattleUnitMetric & { score: number }>;
  } | null;
  pendingWorldCelebration: string | null;
  ghostOffers: GhostMarketItem[];
  lastDaoistPulls: string[];
  chuangguanRun: { wave: number; totalTurns: number; startedAt: number } | null;

  // Visual Alchemy modal
  alchemyTab: 'furnace' | 'ornaments' | 'bloodline';
  lastOrnamentMsg: string | null;
  lastBloodlineMsg: string | null;
  selectedPetUid: string | null;
  alchemyMainUid: string | null;
  alchemySubUid: string | null;
  alchemyAnimating: boolean;
  lastAlchemyResult: AlchemyResult | null;
  lastBatchAlchemy: BatchAlchemySummary | null;
  lastBookHighlightSkill: string | null;
  lastBookMessage: string | null;

  // Visual Forge modal
  forgeTab: 'equip' | 'lingshi' | 'artifact' | 'smelt' | 'runes';
  artifactSubMode: 'artifact' | 'spiritring' | 'weaponsoul';
  lastWeaponSoulMsg: string | null;
  lingshiSubMode: 'craft' | 'zhongling';
  lastSmeltMsg: string | null;
  craftSlot: EquipSlot;
  craftLevel: number;
  craftReinforced: boolean;
  lsCraftSlot: LingShiSlot;
  lsCraftLevel: number;
  anvilStriking: boolean;
  equipFilter: 'all' | 'unidentified' | 'identified' | 'blue';
  justRevealedUids: Set<string>;

  // Quests & Squad sub-tabs
  questsTab: 'pve' | 'dungeons' | 'maze' | 'arena' | 'chuangguan' | 'stars' | 'worldboss';
  arenaSubMode: 'biwu' | 'chiefs' | 'jianhui' | 'wushentan';
  worldBossSubMode: 'chiyou' | 'shengsijie' | 'daming';
  mazeSubMode: 'maze' | 'guildwar' | 'caravan';
  lastCaravanMsg: string | null;
  mazeLastMsg: string | null;
  selectedStarIndex: number;
  selectedDishaStar: number;
  starsTabSubMode: 'tianxing' | 'zodiac' | 'disha7';
  emoteMenuOpen: boolean;
  worldDrawerOpen: boolean;
  questScrollCollapsed: boolean;
  squadTab: 'paperdoll' | 'fabao' | 'mounts' | 'stars' | 'sworn' | 'codex';
  fabaoSubMode: 'classic' | 'tier4' | 'formations';
  lastFormationMsg: string | null;
  mountsSubMode: 'runway' | 'mounts' | 'cards';
  lastCardCodexMsg: string | null;
  starsSubMode: 'stars' | 'huasheng' | 'qianyuan';
  lastQianyuanMsg: string | null;
  swornSubMode: 'sworn' | 'child' | 'clan';
  lastClanMsg: string | null;
  codexSubMode: 'cbg' | 'halloffame' | 'tomes';
  lastTomeMsg: string | null;
  lastHonorMsg: string | null;
  treasureTab: 'maps' | 'wheel' | 'estate' | 'exam' | 'monopoly' | 'fishing';
  estateSubMode: 'courtyard' | 'kitchen' | 'pillfurnace';
  lastCookingMsg: string | null;
  lastElixirMsg: string | null;
  fishingActive: boolean;
  fishingSubMode: 'rod' | 'diving' | 'mining';
  lastMiningMsg: string | null;
  examSubMode: 'lantern' | 'cixin' | 'quiz';
  lastCixinMsg: string | null;
  lanternMsg: string | null;
  seaDivingMsg: string | null;
  fishingNeedle: number;
  fishingLastMsg: string | null;
  fishingLastIcon: string | null;
  fishingLastQuality: 'perfect' | 'good' | 'normal' | null;
  lastMonopolyDice: number;
  lastMonopolyMsg: string | null;
  examIndex: number;
  examScore: number;
  examFinished: boolean;
  examLastFeedback: string | null;
  lastEstateMessage: string | null;
  lastFastDigCards: FastDigLootCard[];
  wheelAngle: number;
  wheelSpinning: boolean;
  lastWheelPrize: string | null;
  squadHeroIndex: number;
}

const STAT_LABELS: Record<keyof BaseStats, string> = {
  vit: '体质',
  mag: '魔力',
  str: '力量',
  end: '耐力',
  agi: '敏捷',
};

let state: GameState = createInitialGameState();
let worldStage: WorldStage | null = null;
let battleStage: BattleStage | null = null;
let saveTimer: number | null = null;
let autoTurnTimer: number | null = null;
let autoLoopTimer: number | null = null;
let fishingRafId: number | null = null;
let fishingPhase = 0;
let lastRenderedModal: ModalKind = null;
let lastTaibaiBlessingAt = 0;
let lastLongwangGiftAt = 0;
let lastFortuneBoyAt = 0;

const ui: AppUiState = {
  mode: 'world',
  worldMap: 'changan',
  coordX: 154,
  coordY: 71,
  activeModal: null,
  autoZhuaguiLoop: false,
  autoChainBattle: false,
  ghostTab: 'market',
  antiqueLastMsg: null,
  memoryFlipped: [],
  memoryPeeking: false,
  memoryLastMsg: null,
  petSortMode: 'default',

  encounterId: 'zhuagui',
  activeZhuaguiBattleTask: null,
  activeRaidRaiderId: null,
  session: null,
  battleBusy: false,
  selectedSlotIndex: 0,
  commandingKind: 'hero',
  pendingAction: { type: 'skill', skillId: 'hengsao' },
  playerOrders: {},
  lastTurnOrders: {},
  selectedTargetId: null,
  hoveredBattleUnitId: null,
  itemMenuOpen: false,
  summonMenuOpen: false,
  dpsPopoverOpen: false,
  victorySummary: null,
  pendingWorldCelebration: null,
  ghostOffers: rollGhostMarketOffers(),
  lastDaoistPulls: [],
  chuangguanRun: null,

  alchemyTab: 'furnace',
  lastOrnamentMsg: null,
  lastBloodlineMsg: null,
  selectedPetUid: null,
  alchemyMainUid: null,
  alchemySubUid: null,
  alchemyAnimating: false,
  lastAlchemyResult: null,
  lastBatchAlchemy: null,
  lastBookHighlightSkill: null,
  lastBookMessage: null,

  forgeTab: 'equip',
  artifactSubMode: 'weaponsoul',
  lastWeaponSoulMsg: null,
  lingshiSubMode: 'craft',
  lastSmeltMsg: null,
  craftSlot: 'weapon',
  craftLevel: 150,
  craftReinforced: true,
  lsCraftSlot: 'ring',
  lsCraftLevel: 140,
  anvilStriking: false,
  equipFilter: 'all',
  justRevealedUids: new Set(),

  questsTab: 'pve',
  arenaSubMode: 'biwu',
  worldBossSubMode: 'chiyou',
  mazeSubMode: 'maze',
  lastCaravanMsg: null,
  mazeLastMsg: null,
  selectedStarIndex: 1,
  selectedDishaStar: 1,
  starsTabSubMode: 'tianxing',
  emoteMenuOpen: false,
  worldDrawerOpen: false,
  questScrollCollapsed: false,
  squadTab: 'paperdoll',
  fabaoSubMode: 'classic',
  lastFormationMsg: null,
  mountsSubMode: 'runway',
  lastCardCodexMsg: null,
  starsSubMode: 'stars',
  lastQianyuanMsg: null,
  swornSubMode: 'sworn',
  lastClanMsg: null,
  codexSubMode: 'halloffame',
  lastTomeMsg: null,
  lastHonorMsg: null,
  treasureTab: 'maps',
  estateSubMode: 'courtyard',
  lastCookingMsg: null,
  lastElixirMsg: null,
  fishingActive: false,
  fishingSubMode: 'rod',
  lastMiningMsg: null,
  examSubMode: 'lantern',
  lastCixinMsg: null,
  lanternMsg: null,
  seaDivingMsg: null,
  fishingNeedle: 50,
  fishingLastMsg: null,
  fishingLastIcon: null,
  fishingLastQuality: null,
  lastMonopolyDice: 6,
  lastMonopolyMsg: null,
  examIndex: 0,
  examScore: 0,
  examFinished: false,
  examLastFeedback: null,
  lastEstateMessage: null,
  lastFastDigCards: [],
  wheelAngle: 0,
  wheelSpinning: false,
  lastWheelPrize: null,
  squadHeroIndex: 0,
};

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getPetSpriteKey(pet: PetInstance): string {
  if (pet.speciesId === 'diting' && pet.name.includes('超级')) return 'pet_super_diting';
  return (PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai).spriteKey;
}

// ============================================================
// Persistence (Node.js API + LocalStorage mirror)
// ============================================================

function hydrateMissingFields(loaded: GameState): GameState {
  if (typeof loaded.inventory.treasureMaps !== 'number') loaded.inventory.treasureMaps = 8;
  if (typeof loaded.inventory.highTreasureMaps !== 'number') loaded.inventory.highTreasureMaps = 2;
  if (typeof loaded.inventory.fiveTreasures !== 'number') loaded.inventory.fiveTreasures = 5;
  if (typeof loaded.inventory.wheelTickets !== 'number') loaded.inventory.wheelTickets = 3;
  if (typeof loaded.inventory.shenDouDou !== 'number') loaded.inventory.shenDouDou = 35;
  if (typeof loaded.inventory.sectContrib !== 'number') loaded.inventory.sectContrib = 150;
  if (!loaded.formationLevels) loaded.formationLevels = { tianfu: 1 };
  if (!loaded.guildSkills) loaded.guildSkills = {};
  if (typeof loaded.stats.wheelSpins !== 'number') loaded.stats.wheelSpins = 0;
  if (typeof loaded.stats.shimenRing !== 'number') loaded.stats.shimenRing = 1;
  if (typeof loaded.stats.shimenRoundsCompleted !== 'number') loaded.stats.shimenRoundsCompleted = 0;
  if (!Array.isArray(loaded.stats.tianxingCleared)) loaded.stats.tianxingCleared = [];
  if (!loaded.activePreset) loaded.activePreset = 'farm';
  if (!loaded.activeMount) loaded.activeMount = 'xiangyun';
  if (!loaded.mountLevels) loaded.mountLevels = { xiangyun: 1 };
  if (!loaded.estate) loaded.estate = { fengshuiLevel: 1, treeStage: 1, treesHarvested: 0, elixirClaimedCount: 0 };
  if (!loaded.activeCostume) loaded.activeCostume = 'none';
  if (!Array.isArray(loaded.ownedCostumes)) loaded.ownedCostumes = [];
  if (!loaded.monopoly) loaded.monopoly = { tileIndex: 0, laps: 0, totalRolls: 0 };
  if (!loaded.fishing) loaded.fishing = { caughtSpecies: [], totalCatches: 0, perfectCatches: 0 };
  if (!loaded.guildMaze || !Array.isArray(loaded.guildMaze.tiles) || loaded.guildMaze.tiles.length !== 12) {
    loaded.guildMaze = createGuildMazeFloor(1, 0);
  }
  if (!loaded.guildWar) {
    loaded.guildWar = { season: 1, captured: [], chestClaimed: false, seasonsWon: 0 };
  }
  if (!loaded.dailyActivity) {
    loaded.dailyActivity = { points: 20, claimedTiers: [], resetsCompleted: 0 };
  }
  if (!loaded.sworn) {
    loaded.sworn = {
      formed: false,
      presetId: SWORN_PRESETS[0].id,
      groupTitle: SWORN_PRESETS[0].groupTitle,
      memberTitles: [...SWORN_PRESETS[0].memberTitles],
      level: 0,
    };
  }
  if (!loaded.tempBuffs) {
    loaded.tempBuffs = { tier: 0, battlesLeft: 0 };
  }
  if (!loaded.jianhui) {
    loaded.jianhui = { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
  }
  if (!loaded.memoryGame || !Array.isArray(loaded.memoryGame.tiles) || loaded.memoryGame.tiles.length !== 12) {
    loaded.memoryGame = createMemoryBoard(0);
  }
  if (!loaded.seaDiving || !Array.isArray(loaded.seaDiving.shells) || loaded.seaDiving.shells.length !== 16) {
    loaded.seaDiving = createSeaDivingBoard(0, 0);
  }
  if (!loaded.lanternFestival || !Array.isArray(loaded.lanternFestival.lanterns) || loaded.lanternFestival.lanterns.length !== 6) {
    loaded.lanternFestival = createLanternFestivalBoard(0);
  }
  if (typeof loaded.stats.worldBossBestDmg !== 'number') loaded.stats.worldBossBestDmg = 0;
  if (typeof loaded.stats.worldBossRuns !== 'number') loaded.stats.worldBossRuns = 0;
  if (typeof loaded.stats.winStreak !== 'number') loaded.stats.winStreak = 0;
  if (typeof loaded.stats.bestWinStreak !== 'number') loaded.stats.bestWinStreak = 0;
  if (!loaded.stats.dungeonProgress) loaded.stats.dungeonProgress = {};
  if (typeof loaded.stats.dungeonsCleared !== 'number') loaded.stats.dungeonsCleared = 0;
  if (typeof loaded.stats.escortsCompleted !== 'number') loaded.stats.escortsCompleted = 0;
  if (typeof loaded.stats.petArenaCleared !== 'number') loaded.stats.petArenaCleared = 0;
  if (!Array.isArray(loaded.claimedMilestones)) loaded.claimedMilestones = [];
  for (const h of loaded.heroes) {
    if (!h.artifact) {
      const defJade: LingxiJadeType =
        h.school === 'datang' ? 'red' : h.school === 'fangcun' ? 'gold' : h.school === 'huasheng' ? 'green' : 'blue';
      h.artifact = { level: 1, jades: [defJade, 'red', 'blue'] };
    }
  }
  if (typeof loaded.incenseEnabled !== 'boolean') loaded.incenseEnabled = true;
  if (typeof loaded.flyingMount !== 'boolean') loaded.flyingMount = false;
  if (!loaded.timeOfDay) loaded.timeOfDay = 'day';
  if (!loaded.fabaoLevels) loaded.fabaoLevels = { fengdai: 1 };
  if (!loaded.zhuaguiTask) loaded.zhuaguiTask = generateZhuaguiTask(1);
  if (typeof loaded.stats.zhuaguiCompleted !== 'number') loaded.stats.zhuaguiCompleted = 0;
  if (typeof loaded.stats.tripleLingShiCount !== 'number') loaded.stats.tripleLingShiCount = 0;
  if (typeof loaded.stats.arenaTierCleared !== 'number') loaded.stats.arenaTierCleared = 0;
  if (typeof loaded.stats.highMapsDug !== 'number') loaded.stats.highMapsDug = 0;
  if (typeof loaded.stats.petsAdvanced !== 'number') loaded.stats.petsAdvanced = 0;
  if (typeof loaded.stats.chuangguanCleared !== 'number') loaded.stats.chuangguanCleared = 0;
  if (!Array.isArray(loaded.lingshis)) {
    loaded.lingshis = [
      craftUnidentifiedLingShi('ring', 140),
      craftUnidentifiedLingShi('earring', 140),
      craftUnidentifiedLingShi('bracelet', 120),
      craftUnidentifiedLingShi('pendant', 120),
    ];
  }
  return loaded;
}

async function loadGameState(): Promise<void> {
  try {
    const res = await fetch('/api/state');
    if (res.ok) {
      const loaded = (await res.json()) as GameState;
      if (loaded && Array.isArray(loaded.heroes) && loaded.heroes.length === 5) {
        state = hydrateMissingFields(loaded);
        return;
      }
    }
  } catch {
    const local = localStorage.getItem('menghuan_solo_state');
    if (local) {
      try {
        state = hydrateMissingFields(JSON.parse(local) as GameState);
      } catch {
        state = createInitialGameState();
      }
    }
  }
}

function scheduleSave(): void {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem('menghuan_solo_state', JSON.stringify(state));
  } catch {
    // ignore
  }
  if (saveTimer) window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    fetch('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    }).catch(() => {});
  }, 250);
}

// ============================================================
// Achievements & Floating Toast Banners
// ============================================================

function unlockAchievement(id: string, title: string, desc: string, points: number): void {
  if (!state.achievements.find((a) => a.id === id)) {
    const rec: AchievementRecord = { id, title, desc, points, unlockedAt: Date.now() };
    state.achievements.unshift(rec);
    scheduleSave();
  }
  showAchievementToast(title, desc, points);
}

function stripUiEmoji(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{2604}\u{2607}-\u{27BF}\uFE0F]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function showAchievementToast(title: string, desc: string, points: number): void {
  let stack = document.getElementById('ach-toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'ach-toast-stack';
    stack.className = 'achievement-toast-stack';
    document.body.appendChild(stack);
  }
  const cleanTitle = stripUiEmoji(title);
  const cleanDesc = stripUiEmoji(desc);
  const medalGlyph =
    points > 0
      ? '勋'
      : /战|警|劫|暗雷|强盗|迷宫|破阵|比武|联赛|剑会|斩/.test(cleanTitle)
      ? '战'
      : /宝|丹|元宝|红包|神兵|高兽决|神兜兜|熔炼|锦衣|丰收|大爆|大赏|灵犀|抽奖|挖|捉/.test(cleanTitle)
      ? '宝'
      : '讯';
  const el = document.createElement('div');
  el.className = 'xyq-achievement';
  el.innerHTML = `
    <div class="ach-medal">${medalGlyph}</div>
    <div>
      <div class="ach-title">${escapeHtml(cleanTitle)}${points > 0 ? ` <span class="tang-seal jade" style="margin-left:5px;vertical-align:middle;">+${points}成就</span>` : ''}</div>
      <div class="ach-desc">${escapeHtml(cleanDesc)}</div>
    </div>
  `;
  stack.appendChild(el);
  if (points > 0) sfx.achievement();
  else sfx.click();
  setTimeout(() => {
    el.style.transition = 'all 0.35s ease';
    el.style.opacity = '0';
    el.style.transform = 'translateY(-14px)';
    setTimeout(() => el.remove(), 360);
  }, 3400);
}

// ============================================================
// Live Server Broadcast / 传音欧皇黄金横幅
// ============================================================

let broadcastHideTimer: number | null = null;
const AMBIENT_BROADCASTS = [
  '【传音】紫禁城少侠「逍遥剑仙」在长安打铁炉鉴定出 150级【无级别限制·千丈青锋】！',
  '【系统】东海湾、大雁塔与幽冥地府已刷新【上古秘宝金箱】，五开小队快去开启！',
  '【传音】珍宝阁炼妖大师合出 11技能【出其不意+须弥真言】翻页涂山灵狐，全服轰动！',
  '【系统】大雁塔现身【齐天灵猴 · 试炼使】，通关「大闹天宫」必掉 140级灵饰与高兽决！',
  '【传音】长安擂台豪门「西栅老街」向全服发起武神坛五门挑战，谁与争锋！',
];

function pushServerBroadcast(tag: string, message: string, isJackpot = false): void {
  const bar = document.getElementById('server-broadcast-bar');
  if (!bar) return;
  bar.classList.remove('visible', 'jackpot');
  bar.classList.toggle('in-battle', ui.mode === 'battle');
  if (isJackpot) bar.classList.add('jackpot');
  bar.innerHTML = `
    <span class="broadcast-tag">${escapeHtml(stripUiEmoji(tag))}</span>
    <div class="broadcast-track"><span class="broadcast-text">${escapeHtml(stripUiEmoji(message))}</span></div>
  `;
  void bar.offsetWidth;
  bar.classList.add('visible');
  if (broadcastHideTimer) window.clearTimeout(broadcastHideTimer);
  broadcastHideTimer = window.setTimeout(() => {
    bar.classList.remove('visible');
  }, 13800);
}

function startAmbientBroadcastLoop(): void {
  window.setTimeout(() => {
    pushServerBroadcast('三界传音', pick(AMBIENT_BROADCASTS), false);
  }, 1400);
  window.setInterval(() => {
    const bar = document.getElementById('server-broadcast-bar');
    if (bar && !bar.classList.contains('visible')) {
      pushServerBroadcast('三界传音', pick(AMBIENT_BROADCASTS), false);
    }
  }, 28000);
}

// ============================================================
// Scene Transition & Mode Switching (World <-> Battle)
// ============================================================

async function flashSceneTransition(work: () => Promise<void> | void): Promise<void> {
  const curtain = document.getElementById('scene-transition');
  if (curtain) curtain.classList.add('active');
  await new Promise((r) => setTimeout(r, 220));
  await work();
  await new Promise((r) => setTimeout(r, 75));
  if (curtain) curtain.classList.remove('active');
}

async function enterWorldMode(targetMap?: WorldMapId, autoRunZhuagui = false): Promise<void> {
  if (autoTurnTimer) {
    window.clearTimeout(autoTurnTimer);
    autoTurnTimer = null;
  }
  if (autoLoopTimer) {
    window.clearTimeout(autoLoopTimer);
    autoLoopTimer = null;
  }
  const mapToLoad = targetMap ?? ui.worldMap;
  await flashSceneTransition(async () => {
    if (battleStage) {
      battleStage.destroy();
      battleStage = null;
    }
    ui.mode = 'world';
    ui.worldMap = mapToLoad;
    ui.activeModal = null;
    ui.victorySummary = null;
    ui.hoveredBattleUnitId = null;
    sfx.setBgmMode('town');
    document.getElementById('server-broadcast-bar')?.classList.remove('in-battle');

    const host = document.getElementById('canvas-stage-host');
    if (host) {
      if (worldStage) {
        worldStage.loadMap(mapToLoad, state);
      } else {
        worldStage = new WorldStage(host, handleWorldInteraction, (mapId, x, y) => {
          ui.worldMap = mapId;
          ui.coordX = x;
          ui.coordY = y;
          const coordEl = document.getElementById('hud-coord-text');
          if (coordEl) coordEl.textContent = `${WORLD_MAPS[mapId].name} (${x}, ${y})`;
          updateRadarPlayerDot();
        });
        await worldStage.init(state, mapToLoad);
      }
    }
    renderHudAndModal();
  });

  if (ui.pendingWorldCelebration) {
    const msg = ui.pendingWorldCelebration;
    ui.pendingWorldCelebration = null;
    setTimeout(() => {
      sfx.achievement();
      worldStage?.playSquadCelebration(msg);
    }, 260);
  }

  if (autoRunZhuagui) {
    setTimeout(() => {
      worldStage?.autoNavigateToZhuaguiGhost();
    }, 180);
  }
}

async function enterBattleMode(encounterId: BattleEncounterId, zhuaguiTask?: ZhuaguiTask | null): Promise<void> {
  if (autoTurnTimer) {
    window.clearTimeout(autoTurnTimer);
    autoTurnTimer = null;
  }
  if (autoLoopTimer) {
    window.clearTimeout(autoLoopTimer);
    autoLoopTimer = null;
  }
  sfx.portal();
  await flashSceneTransition(async () => {
    if (worldStage) {
      worldStage.destroy();
      worldStage = null;
    }
    ui.mode = 'battle';
    ui.activeModal = null;
    ui.encounterId = encounterId;
    ui.activeZhuaguiBattleTask = zhuaguiTask ?? null;
    ui.session = createBattleSession(state, encounterId, zhuaguiTask);
    ui.battleBusy = false;
    ui.playerOrders = {};
    ui.itemMenuOpen = false;
    ui.summonMenuOpen = false;
    ui.hoveredBattleUnitId = null;
    ui.victorySummary = null;
    if (ui.session.petArenaTier) {
      ui.selectedSlotIndex = 1;
      ui.commandingKind = 'pet';
    } else {
      ui.selectedSlotIndex = 0;
      ui.commandingKind = 'hero';
    }
    const firstEnemy = ui.session.units.find((u) => u.side === 'enemy' && u.alive);
    ui.selectedTargetId = firstEnemy?.battleId ?? null;
    syncDefaultPendingActionForActor();
    sfx.setBgmMode('battle');
    document.getElementById('server-broadcast-bar')?.classList.add('in-battle');

    const host = document.getElementById('canvas-stage-host');
    if (host) {
      if (battleStage) battleStage.destroy();
      battleStage = new BattleStage(host, handleStageUnitClick, handleStageUnitHover);
      await battleStage.init();
      battleStage.setTimeOfDay(state.timeOfDay ?? 'day');
      battleStage.syncSession(ui.session);
      battleStage.setSelection(ui.session.petArenaTier ? 'ally_pet_1' : 'ally_hero_0', ui.selectedTargetId);
    }
    renderHudAndModal();
  });

  if (state.autoBattle || ui.autoZhuaguiLoop) {
    scheduleAutoTurn();
  }
}

// ============================================================
// Zhuagui Auto-Track & One-Click Loop (自动抓鬼一条龙!)
// ============================================================

async function flyAndHuntCurrentZhuagui(): Promise<void> {
  if (!state.zhuaguiTask) {
    state.zhuaguiTask = generateZhuaguiTask(1);
    scheduleSave();
  }
  const task = state.zhuaguiTask;
  sfx.portal();
  if (ui.mode === 'world' && ui.worldMap === task.mapId && worldStage) {
    ui.activeModal = null;
    renderHudAndModal();
    worldStage.autoNavigateToZhuaguiGhost();
  } else {
    await enterWorldMode(task.mapId, true);
  }
}

// ============================================================
// World Interactions & On-Map Treasure Digging
// ============================================================

function handleWorldInteraction(action: WorldInteraction): void {
  if (action.type === 'switch_map') {
    sfx.portal();
    if (worldStage) {
      flashSceneTransition(() => {
        ui.worldMap = action.mapId;
        worldStage?.loadMap(action.mapId, state);
        renderHudAndModal();
      });
    }
    return;
  }
  if (action.type === 'start_battle') {
    ui.activeRaidRaiderId = action.raiderId ?? null;
    enterBattleMode(action.encounterId, action.zhuaguiTask ?? null);
    return;
  }
  if (action.type === 'wild_ambush') {
    showAchievementToast('野外暗雷遇敌', '发现野生稀有胚子群，快用【捕捉】收服它们吧！', 0);
    setTimeout(() => enterBattleMode('pet_hunt'), 500);
    return;
  }
  if (action.type === 'open_modal') {
    ui.activeModal = action.modal;
    renderHudAndModal();
    return;
  }
  if (action.type === 'dig_treasure') {
    resolveTreasureDig(action.x, action.y);
    return;
  }
  if (action.type === 'dig_high_treasure') {
    resolveHighTreasureDig(action.x, action.y);
    return;
  }
  if (action.type === 'deliver_escort') {
    if (!state.escortTask) return;
    if (Math.random() < 0.35) {
      sfx.portal();
      showAchievementToast('劫镖山贼伏击', '击退山贼大当家即可获得【双倍黄金镖重赏】！', 0);
      enterBattleMode('escort_bandits');
      return;
    }
    const ex = state.escortTask.x;
    const ey = state.escortTask.y;
    const res = completeEscortDelivery(state, false);
    addDailyActivity(state, 15);
    sfx.jackpotFanfare();
    worldStage?.loadMap(ui.worldMap, state);
    worldStage?.celebrateOnMap(ex, ey, `交镖大赏 +${formatSilver(res.silverGain)}`);
    showAchievementToast('长安镖局交镖大赏', res.summary, res.milestoneHit ? 3 : 1);
    if (res.completedTotal === 1) {
      unlockAchievement('ach_escort_first', '长安威远金牌镖师', '成功护送五开镖银抵达驿站完成首趟运镖！', 2);
    }
    scheduleSave();
    renderHudAndModal();
    return;
  }
  if (action.type === 'open_chest') {
    resolveGoldenChestOpen(action.chestId, action.x, action.y);
    return;
  }
  if (action.type === 'taibai_blessing') {
    resolveTaibaiBlessing();
    return;
  }
  if (action.type === 'longwang_gift') {
    resolveLongwangGift();
    return;
  }
  if (action.type === 'fortune_boy') {
    resolveFortuneBoy();
    return;
  }
  if (action.type === 'claim_red_envelope') {
    const res = claimSkyRedEnvelopeReward(state, action.isKing);
    if (res.isKing) {
      sfx.jackpotFanfare();
      worldStage?.launchFireworksShow(4);
      showAchievementToast('抢到金顶财神大红包', res.summary, 2);
      pushServerBroadcast('天降财神红包雨', `福运冲天！「${state.squadName}」在长安街头抢到【金顶财神大红包】：${res.label}`, true);
    } else {
      sfx.innerCoreChime();
    }
    worldStage?.celebrateOnMap(action.x, action.y, res.label, res.isKing ? '#f6dc96' : '#e8a862');
    if (res.totalClaimed === 6) {
      unlockAchievement('ach_red_envelope_rain', '盛唐长安抢红包王', '在 2.5D 世界地图亲手抢下 6 个天降财神红包！', 2);
    }
    addDailyActivity(state, 5);
    scheduleSave();
    renderHudAndModal();
    return;
  }
  if (action.type === 'catch_kindergarten_baby') {
    const res = catchKindergartenBaby(state, action.speciesId, action.isRareJackpot);
    ui.selectedPetUid = res.pet.uid;
    if (res.isRareJackpot || res.pet.skills.length >= 7) {
      sfx.jackpotFanfare();
      worldStage?.launchFireworksShow(4);
      showAchievementToast(`捉获金环变异神宠 · ${res.pet.name}`, res.summary, 2);
      pushServerBroadcast(
        '宝宝幼儿园奇遇',
        `三界眼红！「${state.squadName}」在【${WORLD_MAPS[ui.worldMap].name}】2.5D 宝宝幼儿园亲手捉走 ${res.pet.skills.length}技变异【${res.pet.name}】（估价 ¥${res.cbgValue.toLocaleString()}）！`,
        true
      );
    } else {
      sfx.innerCoreChime();
    }
    worldStage?.celebrateOnMap(
      action.x,
      action.y,
      `${res.isRareJackpot ? '金环变异' : '变异'} · 捉获 ${res.pet.skills.length}技【${res.pet.name}】`,
      res.isRareJackpot ? '#f6dc96' : '#e8b0df'
    );
    if (res.totalCaught >= 3) {
      unlockAchievement('ach_kindergarten_hunter', '盛唐宝宝幼儿园园长', '在 2.5D 大世界实景宝宝幼儿园奇遇中亲手捉获 3 只珍稀变异神宠！', 3);
    }
    scheduleSave();
    renderHudAndModal();
  }
}

function resolveFortuneBoy(): void {
  const now = Date.now();
  const cdMs = 45000;
  if (now - lastFortuneBoyAt < cdMs) {
    const leftSec = Math.ceil((cdMs - (now - lastFortuneBoyAt)) / 1000);
    showAchievementToast('财神童子正在装元宝', `财神童子笑道：${leftSec} 秒后再来领一波金元宝雨吧！`, 0);
    return;
  }
  lastFortuneBoyAt = now;
  const silver = randInt(180000, 380000);
  state.inventory.silver += silver;
  state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
  const freeRain = launchRedEnvelopeRain(state, true);
  sfx.jackpotFanfare();
  worldStage?.launchFireworksShow(4);
  worldStage?.spawnSkyRedEnvelopes(freeRain.waveCount, freeRain.kingIndex);
  worldStage?.spawnEmoteBubble('#28', '财', '财神撒红包雨咯~快点抢!', true);
  worldStage?.celebrateOnMap(560, 500, `财神撒元宝 +3红包雨 · +${formatSilver(silver)}`, '#f6dc96');
  unlockAchievement('ach_fortune_boy', '长安财神有缘人', '在长安城偶遇财神童子，喜接漫天烟花与金元宝雨！', 2);
  scheduleSave();
  renderHudAndModal();
}

function resolveLongwangGift(): void {
  const now = Date.now();
  const cdMs = 45000;
  if (now - lastLongwangGiftAt < cdMs) {
    const leftSec = Math.ceil((cdMs - (now - lastLongwangGiftAt)) / 1000);
    showAchievementToast('龙宫宝库蓄潮中', `东海龙王笑道：再待 ${leftSec} 秒便可再领一次龙宫海藏五宝！`, 0);
    return;
  }
  lastLongwangGiftAt = now;
  state.inventory.silver += 280000;
  state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
  state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
  sfx.achievement();
  worldStage?.playSquadCelebration('东海龙王赐宝 · +高级藏宝图×1 & 五宝×3');
  unlockAchievement('ach_longwang_gift', '东海龙王座上宾', '潜入海底东海龙宫水晶殿，获龙王赐予五宝与高级藏宝图！', 3);
  pushServerBroadcast('龙宫海藏', `东海龙王亲赠「${state.squadName}」高级藏宝图×1、五宝×3 与 28万银两！`, true);
  scheduleSave();
  renderHudAndModal();
}

function triggerHighTreasureMapDig(): void {
  if (ui.mode !== 'world' || !worldStage) return;
  const count = state.inventory.highTreasureMaps ?? 0;
  if (count <= 0) {
    showAchievementToast('高级藏宝图不足', '用 5 个五宝合成特赦令牌兑换，或去东海龙宫找东海龙王领取！', 0);
    return;
  }
  state.inventory.highTreasureMaps = count - 1;
  ui.activeModal = null;
  sfx.magic('stunt');
  worldStage.spawnTreasureBeaconAndRun(true);
  scheduleSave();
  renderHudAndModal();
}

function resolveHighTreasureDig(x: number, y: number): void {
  sfx.achievement();
  state.stats.highMapsDug = (state.stats.highMapsDug ?? 0) + 1;
  const roll = Math.random();
  if (roll < 0.34) {
    const bookId = pick(['h_bisha', 'h_touxi', 'h_lianji', 'h_xixue', 'h_shenyou', 'h_moxin', 'h_fabao', 'h_falian', 'shuiman', 'benlei']);
    state.inventory.books[bookId] = (state.inventory.books[bookId] ?? 0) + 1;
    const name = PET_SKILLS[bookId].name;
    worldStage?.celebrateOnMap(x, y, `高图大爆 · 高级魔兽要诀【${name}】`, '#f6dc96');
    unlockAchievement('ach_high_map_book', '特赦令牌欧皇', `使用高级藏宝图挖出珍稀高兽决【${name}】！`, 3);
    pushServerBroadcast('高级藏宝图', `全服炸裂！「${state.squadName}」在${WORLD_MAPS[ui.worldMap].name}一铲挖出高级魔兽要诀【${name}】！`, true);
  } else if (roll < 0.64) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    const eq = craftUnidentifiedEquipment(pick<EquipSlot>(['weapon', 'necklace', 'belt', 'boots']), 150, true, '上古高图');
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    state.equipments.unshift(eq);
    worldStage?.celebrateOnMap(x, y, `高图双黄 · 150级【${eq.name}】+ 140灵饰【${ls.name}】`, '#f6dc96');
    pushServerBroadcast('高级藏宝图', `欧气冲天！「${state.squadName}」挖高图爆出 150强化【${eq.name}】与 140灵饰【${ls.name}】！`, true);
  } else if (roll < 0.88) {
    const spId = pick(['diting', 'sunwukong', 'jiuweihu', 'qilin', 'chiguo']);
    const baby = createPet(spId, 75, '高级藏宝图奇遇', { isMutant: true, minSkills: 5 });
    state.pets.unshift(baby);
    worldStage?.celebrateOnMap(x, y, `神兽幼儿园 · 收服 5+技变异【${baby.name}】`, '#e8b0df');
    unlockAchievement('ach_mythic_kindergarten', '神兽幼儿园园长', `挖高级藏宝图挖塌神兽幼儿园，抱走变异【${baby.name}】！`, 5);
    pushServerBroadcast('神兽幼儿园', `三界轰动！「${state.squadName}」挖高级藏宝图触发神兽幼儿园，收服变异 ${baby.skills.length}技【${baby.name}】！`, true);
  } else {
    const gain = randInt(880000, 1480000);
    state.inventory.silver += gain;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
    worldStage?.celebrateOnMap(x, y, `上古龙王金库 · +${formatSilver(gain)} & 五宝×3`, '#f6dc96');
    pushServerBroadcast('高级藏宝图', `财神降临！「${state.squadName}」挖中上古龙王金库，喜获 ${formatSilver(gain)} 银两！`, true);
  }
  scheduleSave();
  renderHudAndModal();
}

function resolveTaibaiBlessing(): void {
  const now = Date.now();
  const cdMs = 45000;
  if (now - lastTaibaiBlessingAt < cdMs) {
    const leftSec = Math.ceil((cdMs - (now - lastTaibaiBlessingAt)) / 1000);
    showAchievementToast('蟠桃尚未成熟', `太白金星笑道：少侠莫急，${leftSec} 秒后可再次领取天宫蟠桃赐福！`, 0);
    return;
  }
  lastTaibaiBlessingAt = now;
  state.inventory.silver += 350000;
  state.inventory.c66 += 5;
  state.inventory.treasureMaps += 3;
  state.inventory.hpPills += 10;
  state.inventory.mpPills += 10;
  state.inventory.revivePills += 5;
  const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
  state.lingshis = state.lingshis ?? [];
  state.lingshis.unshift(ls);
  state.stats.celestialBlessings = (state.stats.celestialBlessings ?? 0) + 1;

  sfx.achievement();
  worldStage?.playSquadCelebration(`太白金星赐福 · +35万银两 & 140级【${ls.name}】`);
  unlockAchievement('ach_taibai_blessing', '天宫蟠桃赐福', '登上天宫凌霄仙境，获太白金星赐予蟠桃仙露与140级灵饰！', 3);
  pushServerBroadcast('天宫赐福', `太白金星降下祥云，赏赐「${state.squadName}」35万银两、C66×5 与 140级灵饰【${ls.name}】！`, true);
  scheduleSave();
  renderHudAndModal();
}

function resolveGoldenChestOpen(chestId: string, x: number, y: number): void {
  worldStage?.removeChest(chestId);
  sfx.achievement();
  const silverGain = randInt(180000, 420000);
  state.inventory.silver += silverGain;
  state.inventory.c66 += 2;
  state.inventory.treasureMaps += 1;
  state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;

  const roll = Math.random();
  let extraText = '';
  if (roll < 0.35) {
    const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'taishan', 'liehuo']);
    state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
    extraText = ` + 高兽决【${PET_SKILLS[bk].name}】`;
    pushServerBroadcast('秘宝天降', `恭喜「${state.squadName}」在${WORLD_MAPS[ui.worldMap].name}开启秘宝金箱，斩获【${PET_SKILLS[bk].name}】与 ${formatSilver(silverGain)}！`, true);
  } else if (roll < 0.7) {
    const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(ls);
    extraText = ` + 140级未鉴定灵饰【${ls.name}】`;
    pushServerBroadcast('秘宝天降', `恭喜「${state.squadName}」在${WORLD_MAPS[ui.worldMap].name}开启秘宝金箱，爆出 140级灵饰【${ls.name}】！`, true);
  } else {
    state.inventory.enhanceStones += 12;
    extraText = ` + 强化石×12`;
    pushServerBroadcast('秘宝天降', `「${state.squadName}」在${WORLD_MAPS[ui.worldMap].name}开启秘宝金箱，满载 ${formatSilver(silverGain)} 与 强化石×12！`, true);
  }

  worldStage?.celebrateOnMap(x, y, `开启秘宝金箱 · +${formatSilver(silverGain)}${extraText}`, '#f6dc96');
  unlockAchievement('ach_wild_chest', '三界寻宝猎人', `在野外地图发现并开启闪耀的【上古秘宝金箱】！`, 2);
  scheduleSave();
  renderHudAndModal();
}

function triggerTreasureMapDig(): void {
  if (ui.mode !== 'world' || !worldStage) return;
  if (state.inventory.treasureMaps <= 0) {
    if (state.inventory.silver >= 35000) {
      state.inventory.silver -= 35000;
      state.inventory.treasureMaps += 1;
    } else {
      showAchievementToast('藏宝图不足', '去打一局抓鬼或在铁匠补给箱购买藏宝图！', 0);
      return;
    }
  }
  state.inventory.treasureMaps -= 1;
  ui.activeModal = null;
  sfx.click();
  worldStage.spawnTreasureBeaconAndRun();
  scheduleSave();
  renderHudAndModal();
}

function resolveTreasureDig(x: number, y: number): void {
  sfx.treasureDig();
  const roll = Math.random();
  if (roll < 0.25) {
    const bookId = pick(['h_bisha', 'h_touxi', 'h_lianji', 'h_xixue', 'h_shenyou', 'h_moxin', 'h_fabao', 'h_falian', 'taishan']);
    state.inventory.books[bookId] = (state.inventory.books[bookId] ?? 0) + 1;
    const name = PET_SKILLS[bookId].name;
    worldStage?.celebrateOnMap(x, y, `挖出高级兽决【${name}】`, '#f2948a');
    unlockAchievement('ach_treasure_book', '高级藏宝图大爆', `挖宝挖出一本高级魔兽要诀【${name}】！`, 2);
    pushServerBroadcast('高级挖宝', `欧皇降临！「${state.squadName}」一铲子挖出高级魔兽要诀【${name}】！`, true);
  } else if (roll < 0.5) {
    const slot = pick<EquipSlot>(['weapon', 'necklace', 'belt', 'boots', 'armor', 'helmet']);
    const lv = pick([130, 150]);
    const eq = craftUnidentifiedEquipment(slot, lv, true, '上古秘藏');
    state.equipments.unshift(eq);
    worldStage?.celebrateOnMap(x, y, `挖出 ${lv}级强化未鉴定【${eq.name}】`, '#7ac4e8');
  } else if (roll < 0.72) {
    const gain = randInt(320000, 680000);
    state.inventory.silver += gain;
    state.inventory.c66 += 4;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
    worldStage?.celebrateOnMap(x, y, `五宝秘箱 · +${formatSilver(gain)} · 五宝×2 & C66×4`, '#f6dc96');
  } else if (roll < 0.9) {
    const spId = pick(['vampy', 'huayao', 'tongzi', 'paopao', 'fenghuang', 'longgui', 'jiuweihu']);
    const baby = createPet(spId, 68, '挖宝奇遇', { isMutant: true, minSkills: 4 });
    state.pets.unshift(baby);
    worldStage?.celebrateOnMap(x, y, `挖塌宝宝幼儿园 · 收服 ${baby.skills.length}技【${baby.name}】`, '#e8b0df');
    unlockAchievement('ach_kindergarten', '宝宝幼儿园园长', `挖宝挖塌幼儿园，收服稀有【${baby.name}】！`, 3);
    pushServerBroadcast('宝宝幼儿园', `「${state.squadName}」挖塌上古宝宝幼儿园，顺手抱走变异 ${baby.skills.length}技【${baby.name}】！`, true);
  } else {
    worldStage?.celebrateOnMap(x, y, '惊动上古妖王 · 立即迎战', '#f2a464');
    setTimeout(() => enterBattleMode('dayanta'), 900);
  }
  scheduleSave();
  renderHudAndModal();
}

// ============================================================
// Battle Helpers, Hover Inspect, Repeat Last Turn & Turn Loop
// ============================================================

function getCurrentCommandActor() {
  if (!ui.session) return undefined;
  const id = ui.commandingKind === 'hero' ? `ally_hero_${ui.selectedSlotIndex}` : `ally_pet_${ui.selectedSlotIndex}`;
  return ui.session.units.find((u) => u.battleId === id);
}

function syncDefaultPendingActionForActor(): void {
  const actor = getCurrentCommandActor();
  if (!actor) return;
  const existing = ui.playerOrders[actor.battleId];
  if (existing) {
    ui.pendingAction = { type: existing.type, skillId: existing.skillId, itemId: existing.itemId, summonPetUid: existing.summonPetUid };
    ui.selectedTargetId = existing.targetId ?? null;
    return;
  }
  if (actor.kind === 'hero' && actor.skills.length > 0) {
    const heroCfg = state.heroes[ui.selectedSlotIndex];
    ui.pendingAction = { type: 'skill', skillId: heroCfg?.autoAction.skillId ?? actor.skills[0] };
  } else if (actor.kind === 'pet' && actor.skills.length > 0) {
    ui.pendingAction = { type: 'skill', skillId: actor.skills[0] };
  } else {
    ui.pendingAction = { type: 'attack' };
  }
}

function scheduleAutoTurn(): void {
  if (autoTurnTimer) window.clearTimeout(autoTurnTimer);
  autoTurnTimer = window.setTimeout(() => {
    if (ui.mode === 'battle' && (state.autoBattle || ui.autoZhuaguiLoop) && ui.session && !ui.session.finished && !ui.battleBusy) {
      executeBattleTurn();
    }
  }, 460);
}

function assignOrderToCurrentActor(targetId?: string): void {
  if (!ui.session || ui.battleBusy || ui.session.finished) return;
  const actor = getCurrentCommandActor();
  if (!actor || !actor.alive) return;

  ui.playerOrders[actor.battleId] = {
    actorId: actor.battleId,
    type: ui.pendingAction.type,
    skillId: ui.pendingAction.skillId,
    itemId: ui.pendingAction.itemId,
    summonPetUid: ui.pendingAction.summonPetUid,
    targetId: targetId ?? ui.selectedTargetId ?? undefined,
  };
  ui.itemMenuOpen = false;
  ui.summonMenuOpen = false;
  sfx.click();

  if (ui.commandingKind === 'hero') {
    const pet = ui.session.units.find((u) => u.battleId === `ally_pet_${ui.selectedSlotIndex}` && u.alive);
    if (pet) {
      ui.commandingKind = 'pet';
      syncDefaultPendingActionForActor();
      battleStage?.setSelection(pet.battleId, ui.selectedTargetId);
      renderHudAndModal();
      return;
    }
  }
  for (let offset = 1; offset <= 5; offset++) {
    const nextIdx = (ui.selectedSlotIndex + offset) % 5;
    const h = ui.session.units.find((u) => u.battleId === `ally_hero_${nextIdx}` && u.alive);
    if (h && !ui.playerOrders[h.battleId]) {
      ui.selectedSlotIndex = nextIdx;
      ui.commandingKind = 'hero';
      syncDefaultPendingActionForActor();
      battleStage?.setSelection(h.battleId, ui.selectedTargetId);
      renderHudAndModal();
      return;
    }
  }
  battleStage?.setSelection(actor.battleId, ui.selectedTargetId);
  renderHudAndModal();
}

function handleStageUnitClick(battleId: string): void {
  if (!ui.session || ui.battleBusy || ui.session.finished) return;
  const clicked = ui.session.units.find((u) => u.battleId === battleId);
  if (!clicked) return;

  const isAllyAction =
    (ui.pendingAction.type === 'skill' && ui.pendingAction.skillId && HERO_SKILLS[ui.pendingAction.skillId]?.targetSide === 'ally') ||
    (ui.pendingAction.type === 'stunt' && ui.pendingAction.skillId && STUNTS[ui.pendingAction.skillId]?.targetType !== 'enemy') ||
    ui.pendingAction.type === 'item';

  if (clicked.side === 'enemy' && !isAllyAction && clicked.alive) {
    ui.selectedTargetId = clicked.battleId;
    assignOrderToCurrentActor(clicked.battleId);
    return;
  }
  if (clicked.side === 'ally' && isAllyAction) {
    ui.selectedTargetId = clicked.battleId;
    assignOrderToCurrentActor(clicked.battleId);
    return;
  }
  if (clicked.side === 'ally' && clicked.alive) {
    ui.selectedSlotIndex = clicked.slotIndex;
    ui.commandingKind = clicked.kind === 'pet' ? 'pet' : 'hero';
    syncDefaultPendingActionForActor();
    battleStage?.setSelection(clicked.battleId, ui.selectedTargetId);
    sfx.click();
    renderHudAndModal();
  }
}

function handleStageUnitHover(battleId: string | null): void {
  if (ui.hoveredBattleUnitId === battleId) return;
  ui.hoveredBattleUnitId = battleId;
  const host = document.getElementById('battle-hover-host');
  if (host) host.innerHTML = renderBattleHoverCard();
}

async function executeBattleTurn(): Promise<void> {
  if (!ui.session || ui.battleBusy || ui.session.finished) return;
  ui.battleBusy = true;
  ui.itemMenuOpen = false;
  ui.summonMenuOpen = false;

  // Save manual player orders for one-click "重复上回合" (Alt+Q / R)!
  if (Object.keys(ui.playerOrders).length > 0) {
    ui.lastTurnOrders = { ...ui.playerOrders };
  }
  renderHudAndModal();

  const effectiveState = ui.autoZhuaguiLoop ? { ...state, autoBattle: true } : state;
  const events = resolveBattleTurn(ui.session, ui.playerOrders, effectiveState);
  ui.playerOrders = {};

  if (battleStage) {
    const playSpeed: 1 | 2 | 3 = ui.autoZhuaguiLoop ? 3 : state.battleSpeed;
    await battleStage.playEvents(events, ui.session, playSpeed, () => {
      updateTickerOnly();
    });
    battleStage.refreshAllUnits(ui.session);
  }

  ui.battleBusy = false;

  if (ui.session.finished) {
    handleBattleFinished(ui.session);
  } else {
    const aliveEnemy = ui.session.units.find((u) => u.side === 'enemy' && u.alive);
    if (!ui.selectedTargetId || !ui.session.units.find((u) => u.battleId === ui.selectedTargetId && u.alive)) {
      ui.selectedTargetId = aliveEnemy?.battleId ?? null;
    }
    syncDefaultPendingActionForActor();
    const cur = getCurrentCommandActor();
    battleStage?.setSelection(cur?.battleId ?? null, ui.selectedTargetId);
    if (state.autoBattle || ui.autoZhuaguiLoop) scheduleAutoTurn();
  }

  scheduleSave();
  renderHudAndModal();
}

function handleBattleFinished(session: BattleSession): void {
  const enc = ENCOUNTERS.find((e) => e.id === session.encounterId) ?? ENCOUNTERS[0];
  const drops: string[] = [];

  if (session.capturedPets.length > 0) {
    for (const p of session.capturedPets) {
      state.pets.unshift(p);
      state.stats.petsCaptured += 1;
    }
    if (state.stats.petsCaptured === 1) {
      unlockAchievement('ach_first_catch', '初试抓宠', '在回合战斗中亲手捕捉到第一只召唤兽！', 1);
    }
  }

  if (!session.victory) {
    state.stats.battlesLost += 1;
    state.stats.winStreak = 0;
    if (session.isJianhuiRanked) {
      state.jianhui = state.jianhui ?? { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
      state.jianhui.losses += 1;
      state.jianhui.rating = Math.max(1000, state.jianhui.rating - 20);
    }
    ui.autoZhuaguiLoop = false;
    ui.victorySummary = { victory: false, silver: 0, exp: 0, drops: [], captured: session.capturedPets };
    scheduleSave();
    return;
  }

  state.stats.battlesWon += 1;
  state.stats.winStreak = (state.stats.winStreak ?? 0) + 1;
  if (state.stats.winStreak > (state.stats.bestWinStreak ?? 0)) state.stats.bestWinStreak = state.stats.winStreak;
  const streakInfo = getWinStreakMultiplier(state.stats.winStreak);

  const arenaDef = ARENA_TIERS.find((a) => a.id === session.encounterId);
  const biwuRoundDef = BIWU_ROUNDS.find((b) => b.id === session.encounterId);
  const dishaStarDef = DISHA_STAR_TIERS.find((d) => d.id === session.encounterId);
  const chiefDef = SCHOOL_CHIEF_DEFS.find((c) => c.id === session.encounterId);
  const damingDef = DAMING_PALACE_FLOORS.find((d) => d.id === session.encounterId);
  const petArenaDef = PET_ARENA_TIERS.find((p) => p.id === session.encounterId);
  const gwNodeDef = GUILD_WAR_NODES.find((g) => g.id === session.encounterId);
  const ssjFloorDef = SHENGSIJIE_FLOORS.find((f) => f.id === session.encounterId);
  const zodiacDef = session.zodiacIndex ? ZODIAC_SPIRITS.find((z) => z.index === session.zodiacIndex) : undefined;
  const cgDef = CHUANGGUAN_WAVES.find((c) => c.id === session.encounterId);
  const starDef = CELESTIAL_STARS.find((s) => s.id === session.encounterId);
  const dungeonDef = session.dungeonId ? CLASSIC_DUNGEONS.find((d) => d.id === session.dungeonId) : undefined;
  const dungeonStageDef = dungeonDef && session.dungeonStage ? dungeonDef.stages[session.dungeonStage - 1] : undefined;
  const wbDmg = session.isWorldBoss ? session.worldBossTotalDmg ?? 0 : undefined;
  const wbTier = session.isWorldBoss ? getWorldBossTier(wbDmg ?? 0) : undefined;
  const ring = ui.activeZhuaguiBattleTask?.ring;
  const ringMult = ring ? 1 + (ring - 1) * 0.16 : 1;
  const rawSilver = wbTier
    ? wbTier.silver
    : gwNodeDef
    ? gwNodeDef.rewardSilver
    : ssjFloorDef
    ? ssjFloorDef.rewardSilver
    : zodiacDef
    ? zodiacDef.rewardSilver
    : biwuRoundDef
    ? biwuRoundDef.rewardSilver
    : dishaStarDef
    ? dishaStarDef.rewardSilver
    : chiefDef
    ? chiefDef.rewardSilver
    : damingDef
    ? damingDef.rewardSilver
    : petArenaDef
    ? petArenaDef.rewardSilver
    : dungeonStageDef
    ? dungeonStageDef.rewardSilver
    : starDef
    ? starDef.rewardSilver
    : cgDef
    ? cgDef.rewardSilver
    : arenaDef
    ? arenaDef.rewardSilver
    : Math.round(randInt(enc.rewardSilver[0], enc.rewardSilver[1]) * ringMult);
  const rawExp = wbTier
    ? 120000
    : ssjFloorDef
    ? ssjFloorDef.floor * 24000
    : zodiacDef
    ? zodiacDef.index * 20000
    : petArenaDef
    ? petArenaDef.tier * 22000
    : dungeonStageDef
    ? dungeonStageDef.stage * 28000
    : starDef
    ? starDef.index * 16000
    : cgDef
    ? cgDef.wave * 11000
    : arenaDef
    ? arenaDef.tier * 18000
    : Math.round(enc.rewardExp * ringMult);
  const swornSilverMult = getSwornSilverBonusMult(state);
  const t4SilverMult = getTier4SilverBonusMult(state);
  const antiqueSilverMult = getAntiqueSilverBonusMult(state);
  const caravanSilverMult = getCaravanSilverBonusMult(state);
  const clanSilverMult = getClanSilverBonusMult(state);
  const tomesSilverMult = getSacredTomesSilverMult(state);
  const silver = Math.round(rawSilver * streakInfo.mult * swornSilverMult * t4SilverMult * antiqueSilverMult * caravanSilverMult * clanSilverMult * tomesSilverMult);
  const exp = Math.round(rawExp * streakInfo.mult);
  state.inventory.silver += silver;
  if (swornSilverMult > 1) {
    drops.push(`🏮 金兰结拜【生死与共】战利品银两额外 +15%！`);
  }
  if (t4SilverMult > 1) {
    drops.push(`💰 四级法宝【落雨金钱】战利品银两额外 +${Math.round((t4SilverMult - 1) * 100)}%！`);
  }
  if (antiqueSilverMult > 1) {
    drops.push(`🏺 镇馆国宝【贞观盛世御笔卷轴】战利品银两额外 +8%！`);
  }
  if (caravanSilverMult > 1) {
    drops.push(`🐫 盛唐丝路商号 Lv.${state.caravan?.guildLevel ?? 0} 战利品银两额外 +${Math.round((caravanSilverMult - 1) * 100)}%！`);
  }
  if (clanSilverMult > 1) {
    drops.push(`🏯 盛唐名门世家【丝路万贯风】战利品银两额外 +${Math.round((clanSilverMult - 1) * 100)}%！`);
  }
  if (tomesSilverMult > 1) {
    drops.push(`📜 盛唐天书《贞观实录》战利品银两额外 +${Math.round((tomesSilverMult - 1) * 100)}%！`);
  }

  if (streakInfo.label) {
    drops.push(`${streakInfo.label} 战利品银两与经验加成已生效！`);
  }

  if (dungeonDef && dungeonStageDef) {
    state.stats.dungeonProgress = state.stats.dungeonProgress ?? {};
    if (dungeonStageDef.stage < 3) {
      state.stats.dungeonProgress[dungeonDef.id] = dungeonStageDef.stage;
      drops.push(`${dungeonDef.icon} 【${dungeonDef.name}】第 ${dungeonStageDef.stage}/3 关攻克！直通下一关！`);
    } else {
      state.stats.dungeonProgress[dungeonDef.id] = 0;
      state.stats.dungeonsCleared = (state.stats.dungeonsCleared ?? 0) + 1;
      if (dungeonDef.id === 'wuji') {
        const eq = enchantEquipmentWithOrb(identifyEquipment(craftUnidentifiedEquipment('weapon', 130, true, '乌鸡国宝库')).item);
        const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
        state.equipments.unshift(eq);
        state.lingshis = state.lingshis ?? [];
        state.lingshis.unshift(ls);
        state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
        drops.push(`🌳 【乌鸡国通关大赏！】附魔套装 130 神兵【${eq.name}】+ 140灵饰 + 转盘券×1！`);
      } else if (dungeonDef.id === 'shuilu') {
        const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
        const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
        state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
        state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 3;
        state.lingshis = state.lingshis ?? [];
        state.lingshis.unshift(ls);
        drops.push(`🙏 【水陆大会通关大赏！】高级兽决【${PET_SKILLS[bk].name}】+ 五宝×3 + 140灵饰！`);
      } else {
        const w150 = craftUnidentifiedEquipment('weapon', 150, true, '秘境降妖');
        const spId = pick(['diting', 'sunwukong', 'jiuweihu', 'baize']);
        const baby = createPet(spId, 75, '秘境降妖关底', { isMutant: true, minSkills: 5 });
        state.equipments.unshift(w150);
        state.pets.unshift(baby);
        state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
        drops.push(`🌌 【秘境降妖通关大赏！】150强化神兵【${w150.name}】+ 高级藏宝图×1 + 变异 ${baby.skills.length}技【${baby.name}】！`);
      }
      unlockAchievement(`ach_dungeon_${dungeonDef.id}`, `史诗副本 · ${dungeonDef.name}通神`, `五开一举打穿三阶段经典副本【${dungeonDef.name}】！`, 3);
      pushServerBroadcast('史诗副本通关', `三界佳话！「${state.squadName}」五开横扫经典副本【${dungeonDef.name}】，喜提关底终极大赏！`, true);
      ui.pendingWorldCelebration = `${dungeonDef.icon} ${dungeonDef.name}大满贯通关！`;
    }
  }

  if (wbTier && typeof wbDmg === 'number') {
    state.stats.worldBossRuns = (state.stats.worldBossRuns ?? 0) + 1;
    const isNewRecord = wbDmg > (state.stats.worldBossBestDmg ?? 0);
    if (isNewRecord) state.stats.worldBossBestDmg = wbDmg;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + wbTier.fiveTreasures;
    if (wbTier.tickets > 0) state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + wbTier.tickets;
    if (wbTier.highMap) state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    if (wbTier.weapon150) {
      const exWep = craftUnidentifiedEquipment('weapon', 150, true, '蚩尤洪荒主宰');
      state.equipments.unshift(exWep);
      drops.push(`👑 【EX 洪荒主宰御赐！】150 强化未鉴定神兵【${exWep.name}】！`);
    }
    if (wbTier.highBook) {
      const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
      state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
      drops.push(`📕 段位豪礼：高级兽决【${PET_SKILLS[bk].name}】！`);
    }
    drops.push(
      `🔥 【蚩尤魔尊评级：${wbTier.grade} · ${wbTier.title}】总伤 ${wbDmg.toLocaleString()}${isNewRecord ? '（刷新历史新高！）' : ''} ｜ 五宝×${wbTier.fiveTreasures}${wbTier.tickets > 0 ? ` + 转盘券×${wbTier.tickets}` : ''}${wbTier.highMap ? ' + 高级藏宝图×1' : ''}`
    );
    if (['EX', 'SSS', 'SS', 'S'].includes(wbTier.grade)) {
      unlockAchievement(`ach_wb_${wbTier.grade.toLowerCase()}`, `蚩尤试炼 · ${wbTier.title}`, `在蚩尤魔尊 5 回合轰伤赛中打出 ${wbDmg.toLocaleString()} 总伤（${wbTier.grade}级）！`, wbTier.grade === 'EX' ? 8 : wbTier.grade === 'SSS' ? 6 : 3);
      pushServerBroadcast('蚩尤轰伤捷报', `震撼三界！「${state.squadName}」在蚩尤魔尊 5 回合轰伤赛打出 ${wbDmg.toLocaleString()} 毁天总伤，荣膺【${wbTier.grade} · ${wbTier.title}】！`, true);
      ui.pendingWorldCelebration = `蚩尤 ${wbTier.grade}级 · ${wbDmg.toLocaleString()} 总伤大捷`;
    }
  }

  if (starDef) {
    state.stats.tianxingCleared = state.stats.tianxingCleared ?? [];
    const firstClear = !state.stats.tianxingCleared.includes(starDef.index);
    if (firstClear) state.stats.tianxingCleared.push(starDef.index);
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + (firstClear ? 2 : 1);
    const highBk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
    state.inventory.books[highBk] = (state.inventory.books[highBk] ?? 0) + 1;
    drops.push(`🌟 攻克【${starDef.name} (${starDef.index}/12)】${firstClear ? '首次点亮星位！' : ''} +五宝×${firstClear ? 2 : 1} + 高兽决【${PET_SKILLS[highBk].name}】！`);
    if (starDef.index === 12) {
      state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 2;
      const w150 = craftUnidentifiedEquipment('weapon', 150, true, '十二天满星');
      state.equipments.unshift(w150);
      drops.push(`👑 【十二天罡大满贯！】御赐 150 强化未鉴定神兵【${w150.name}】 + 高级藏宝图×2！`);
    }
    unlockAchievement(`ach_star_${starDef.index}`, `天罡星降 · ${starDef.name}`, `五开力克十二天罡星宿【${starDef.name}】！`, starDef.index >= 10 ? 5 : 2);
    ui.pendingWorldCelebration = `击破天罡星 · ${starDef.name} (${state.stats.tianxingCleared.length}/12)`;
    pushServerBroadcast('天罡星捷报', `星辰陨落！「${state.squadName}」在天罡星阵力克【${starDef.name}】，已点亮 ${state.stats.tianxingCleared.length}/12 颗天罡星！`, true);
  }

  let cgWaveCleared: number | undefined;
  let cgTotalTurns: number | undefined;
  if (cgDef) {
    cgWaveCleared = cgDef.wave;
    if (!ui.chuangguanRun || cgDef.wave === 1) {
      ui.chuangguanRun = { wave: cgDef.wave, totalTurns: session.turn, startedAt: Date.now() };
    } else {
      ui.chuangguanRun.wave = cgDef.wave;
      ui.chuangguanRun.totalTurns += session.turn;
    }
    cgTotalTurns = ui.chuangguanRun.totalTurns;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 1;
    drops.push(`⚡ 门派闯关第 ${cgDef.wave}/5 关攻克（累计 ${cgTotalTurns} 回合）！+五宝×1`);
    if (cgDef.wave === 5) {
      state.stats.chuangguanCleared = (state.stats.chuangguanCleared ?? 0) + 1;
      if (!state.stats.chuangguanBestTurns || cgTotalTurns < state.stats.chuangguanBestTurns) {
        state.stats.chuangguanBestTurns = cgTotalTurns;
      }
      state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
      const highBk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'shuiman', 'benlei']);
      state.inventory.books[highBk] = (state.inventory.books[highBk] ?? 0) + 1;
      const lsCg = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(lsCg);
      drops.push(`🏆 【五连闯关大满贯！】高级藏宝图×1 + 高兽决【${PET_SKILLS[highBk].name}】 + 140灵饰【${lsCg.name}】！`);
      unlockAchievement('ach_chuangguan_clear', '十八门派竞速王者', `单人五开仅用 ${cgTotalTurns} 回合连破五大门派首席！`, 5);
      ui.pendingWorldCelebration = `门派闯关 ${cgTotalTurns} 回合大满贯`;
      pushServerBroadcast('门派闯关', `极速封神！「${state.squadName}」仅用 ${cgTotalTurns} 回合横扫五大门派首席，喜提高级藏宝图与高兽决！`, true);
    }
  }

  if (petArenaDef) {
    state.stats.petArenaCleared = Math.max(state.stats.petArenaCleared ?? 0, petArenaDef.tier);
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + petArenaDef.rewardShenDouDou;
    if (petArenaDef.tier === 1) {
      state.inventory.c66 += 6;
      drops.push(`🐾 【宠王斗兽台第1阶通关！】🐉 神兜兜 ×${petArenaDef.rewardShenDouDou} + 🧪 C66 ×6！`);
    } else if (petArenaDef.tier === 2 || petArenaDef.tier === 4) {
      const highBook = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
      state.inventory.books[highBook] = (state.inventory.books[highBook] ?? 0) + 1;
      drops.push(`🐾 【宠王斗兽台第${petArenaDef.tier}阶通关！】🐉 神兜兜 ×${petArenaDef.rewardShenDouDou} + 高级红书【${PET_SKILLS[highBook].name}】！`);
    } else if (petArenaDef.tier === 3) {
      const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(ls);
      drops.push(`🐾 【宠王斗兽台第3阶通关！】🐉 神兜兜 ×${petArenaDef.rewardShenDouDou} + 140级灵饰【${ls.name}】！`);
    } else {
      state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
      drops.push(`👑 【三界斗兽之王登基！】🐉 神兜兜 ×${petArenaDef.rewardShenDouDou} + 🌟 高级藏宝图 ×1！`);
      unlockAchievement('ach_pet_arena_king', '三界斗兽之王', '率领三圣兽 3v3 制霸三界宠王斗兽台全部 5 阶传奇擂台！', 6);
      pushServerBroadcast('宠王斗兽台', `万兽朝宗！「${state.squadName}」率领三圣兽 3v3 横扫宠王斗兽台，加冕【三界斗兽之王】！`, true);
    }
    if (petArenaDef.tier === 1) {
      unlockAchievement('ach_pet_arena_1', '斗兽台初露锋芒', '率领三圣兽赢下首场 3v3 宠王斗兽台争霸赛！', 2);
    }
    ui.pendingWorldCelebration = `宠王斗兽台第${petArenaDef.tier}阶 · ${petArenaDef.title}大捷`;
  }

  if (arenaDef) {
    state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
    state.stats.arenaTierCleared = Math.max(state.stats.arenaTierCleared ?? 0, arenaDef.tier);
    const lsReward = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(lsReward);
    const highBook = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'taishan']);
    state.inventory.books[highBook] = (state.inventory.books[highBook] ?? 0) + 1;
    drops.push(`🏆 晋升称号【${arenaDef.rewardTitle}】！`);
    drops.push(`💍 战利品：140级未鉴定灵饰【${lsReward.name}】、高级兽决【${PET_SKILLS[highBook].name}】`);
    unlockAchievement(
      `ach_arena_${arenaDef.tier}`,
      `武神坛 · ${arenaDef.rewardTitle}`,
      `5v5 门派竞技场击败【${arenaDef.teamName}】！`,
      arenaDef.tier >= 5 ? 6 : 3
    );
    ui.pendingWorldCelebration = `武神坛第${arenaDef.tier}阶大捷 · ${arenaDef.rewardTitle}`;
    pushServerBroadcast('武神坛捷报', `全服恭贺「${state.squadName}」在云端黄金擂台力克【${arenaDef.teamName}】，荣膺「${arenaDef.rewardTitle}」！`, true);
  }

  let leveledUp = false;
  for (const h of state.heroes) {
    h.exp += exp;
    const need = h.level * 220;
    while (h.exp >= need && h.level < 155) {
      h.exp -= need;
      h.level += 1;
      h.unspentPoints += 5;
      leveledUp = true;
    }
  }
  if (leveledUp) {
    drops.push('✨ 五开全队升级（获得潜力点）');
    if (!ui.pendingWorldCelebration) ui.pendingWorldCelebration = `五开全队晋升 Lv.${state.heroes[0].level}`;
  }

  const c66Drop = enc.difficulty >= 2 ? randInt(1, 3) : 1;
  state.inventory.c66 += c66Drop;
  state.inventory.treasureMaps += 1;
  const doudouGain = session.isMazeGuardian ? 10 : enc.difficulty >= 4 ? 5 : 3;
  state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + doudouGain;
  drops.push(`🧪 超级金柳露 ×${c66Drop}、🗺️ 藏宝图 ×1、🐉 神兜兜 ×${doudouGain}`);

  if (enc.difficulty >= 3 || Math.random() < 0.5) {
    const stoneDrop = randInt(enc.difficulty * 2, enc.difficulty * 3 + 2);
    state.inventory.enhanceStones += stoneDrop;
    state.inventory.identifyScrolls += 2;
    drops.push(`💎 强化石 ×${stoneDrop}、📜 鉴定符 ×2`);
  }

  // Advance 10-Ring Zhuagui Chain!
  if (ui.activeZhuaguiBattleTask && state.zhuaguiTask && ui.activeZhuaguiBattleTask.ring === state.zhuaguiTask.ring) {
    state.stats.zhuaguiCompleted = (state.stats.zhuaguiCompleted ?? 0) + 1;
    if (ring === 10) {
      // 10th Ring Grand Jackpot!
      state.inventory.silver += 500000;
      state.inventory.treasureMaps += 2;
      const highPool = ['h_bisha', 'h_touxi', 'h_lianji', 'h_xixue', 'h_shenyou', 'h_moxin', 'h_fabao', 'h_falian', 'taishan'];
      const bk = pick(highPool);
      state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
      const eq = craftUnidentifiedEquipment(pick<EquipSlot>(['weapon', 'necklace', 'belt', 'boots']), pick([130, 150]), true, '钟馗重赏');
      state.equipments.unshift(eq);
      drops.push(`🎁 【第十环重赏！】额外 +50万银两、高兽决【${PET_SKILLS[bk].name}】、强化 ${eq.level}级【${eq.name}】！`);
      unlockAchievement('ach_zhuagui_10', '钟馗十环抓鬼大师', '完整通关一轮十环钟馗抓鬼并赢得终极宝箱！', 4);
      state.zhuaguiTask = generateZhuaguiTask(1);
    } else {
      state.zhuaguiTask = generateZhuaguiTask((ring ?? 1) + 1);
      drops.push(`🎯 抓鬼进度推进至第 ${state.zhuaguiTask.ring}/10 环（下一目标：${WORLD_MAPS[state.zhuaguiTask.mapId].name}·${state.zhuaguiTask.ghostName}）`);
    }
  } else if (enc.difficulty >= 4 || Math.random() < 0.48) {
    const pool =
      enc.difficulty >= 4
        ? ['h_bisha', 'h_touxi', 'h_lianji', 'h_xixue', 'h_shenyou', 'h_moxin', 'h_fabao', 'h_falian', 'taishan']
        : ['l_bisha', 'l_lianji', 'l_moxin', 'l_mingxiang', 'l_huigen'];
    const bookId = pick(pool);
    state.inventory.books[bookId] = (state.inventory.books[bookId] ?? 0) + 1;
    drops.push(`📕 魔兽要诀【${PET_SKILLS[bookId].name}】`);
  }

  if (enc.difficulty >= 3 && ring !== 10) {
    const slots: EquipSlot[] = ['weapon', 'helmet', 'armor', 'belt', 'boots', 'necklace'];
    const lv = enc.difficulty === 5 ? 150 : enc.difficulty === 4 ? 130 : 100;
    const eq = craftUnidentifiedEquipment(pick(slots), lv, enc.difficulty >= 4, enc.name);
    state.equipments.unshift(eq);
    drops.push(`🎁 未鉴定 ${lv}级【${eq.name}】`);
  }

  if (state.stats.battlesWon === 1) {
    unlockAchievement('ach_first_win', '初战告捷', '五开小队赢下第一场回合制战斗！', 1);
  }
  addDailyActivity(state, 20);
  const talismanRes = consumeTempTalismanBattleWithAutoRenew(state);
  if (talismanRes.autoRenewed) {
    drops.push(`🔄 【自动续186符已触发】耗 26 万银两自动补满 10 场 186 级皇宫临时符！`);
  } else if (state.tempBuffs && talismanRes.battlesLeft > 0) {
    drops.push(`📜 皇宫 ${state.tempBuffs.tier} 级临时符生效中（剩余 ${talismanRes.battlesLeft} 场战斗）`);
  }
  if (enc.id === 'disha') {
    unlockAchievement('ach_disha_clear', '天罡地煞征服者', '单人五开成功击破顶级难度【地魁星】！', 5);
    pushServerBroadcast('天罡地煞', `惊天战报！「${state.squadName}」单人五开强势封印【地魁星】，赢得 150级强化军火！`, true);
  }
  if (enc.id === 'tiangong') {
    const lsReward = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
    state.lingshis = state.lingshis ?? [];
    state.lingshis.unshift(lsReward);
    drops.push(`💍 齐天赐宝：140级未鉴定灵饰【${lsReward.name}】`);
    unlockAchievement('ach_tiangong_clear', '大闹天宫 · 齐天平乱', '五开小队击败齐天灵猴与出其涂山灵狐，制霸齐天试炼！', 6);
    ui.pendingWorldCelebration = '齐天试炼凯旋 · 全队金光加冕';
    pushServerBroadcast('齐天战报', `三界震动！「${state.squadName}」力战齐天灵猴与涂山灵狐，通关「大闹天宫 · 齐天试炼」！`, true);
  }

  let mazeFloorCleared: number | undefined;
  if (session.isMazeGuardian) {
    const fl = session.mazeFloor ?? state.guildMaze?.floor ?? 1;
    mazeFloorCleared = fl;
    if (!state.guildMaze || state.guildMaze.tiles.length !== 12) {
      state.guildMaze = createGuildMazeFloor(fl, 0);
    }
    state.guildMaze.bossDefeated = true;
    state.guildMaze.totalFloorsCleared += 1;
    const bossTile = state.guildMaze.tiles.find((t) => t.kind === 'boss');
    if (bossTile) {
      bossTile.revealed = true;
      bossTile.claimed = true;
      bossTile.rewardNote = `✓ 第 ${fl} 层迷宫守护尊已伏诛！`;
    }
    const mazeSilver = Math.round(880000 * (1 + (fl - 1) * 0.15));
    state.inventory.silver += mazeSilver;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    const w150 = craftUnidentifiedEquipment('weapon', 150, true, `迷宫第${fl}层秘宝`);
    state.equipments.unshift(w150);
    drops.push(`🗺️ 【帮派迷宫第 ${fl} 层大通关！】+${formatSilver(mazeSilver)} 银两 + 高级藏宝图×1 + 150强化神兵【${w150.name}】！`);
    unlockAchievement('ach_guild_maze', '帮派迷宫破关王', `击败帮派秘境迷宫第 ${fl} 层守护魔将并启封终极大宝箱！`, 4);
    ui.pendingWorldCelebration = `帮派迷宫第 ${fl} 层凯旋`;
    pushServerBroadcast('帮派迷宫破关', `秘境大捷！「${state.squadName}」力斩帮派迷宫第 ${fl} 层守护尊，喜获 150 神兵与高级藏宝图！`, true);
  }

  if (session.isEscortBandits && state.escortTask) {
    const eRes = completeEscortDelivery(state, true);
    drops.push(eRes.summary);
    ui.pendingWorldCelebration = `击退劫镖山贼 · 双倍镖银 +${formatSilver(eRes.silverGain)}`;
    unlockAchievement('ach_escort_bandits', '镇镖降贼铁血护法', '运镖途中成功击退劫镖山贼团并夺得双倍黄金镖重赏！', 3);
  }

  let guildWarNextNodeId: GuildWarNodeId | undefined;
  if (gwNodeDef) {
    state.guildWar = state.guildWar ?? { season: 1, captured: [], chestClaimed: false, seasonsWon: 0 };
    if (!state.guildWar.captured.includes(gwNodeDef.id)) {
      state.guildWar.captured.push(gwNodeDef.id);
    }
    if (gwNodeDef.id === 'guildwar_tower') {
      state.inventory.sectContrib = (state.inventory.sectContrib ?? 0) + 60;
      state.inventory.enhanceStones += 12;
      drops.push(`🚩 【夺下北路·虎啸箭塔龙旗！】+门贡×60 + 强化石×12！`);
    } else if (gwNodeDef.id === 'guildwar_depot') {
      state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
      state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 5;
      drops.push(`🚩 【夺下中路·龙骧粮仓龙旗！】+五宝×2 + 🐉神兜兜×5！`);
    } else {
      const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
      state.lingshis = state.lingshis ?? [];
      state.lingshis.unshift(ls);
      const bk = pick(['h_bisha', 'h_touxi', 'h_moxin', 'h_fabao', 'h_shenyou', 'longhun_xiao']);
      state.inventory.books[bk] = (state.inventory.books[bk] ?? 0) + 1;
      state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 8;
      drops.push(`👑 【砍倒敌帮主帅龙旗！】+140灵饰【${ls.name}】 + 高级红书【${PET_SKILLS[bk].name}】 + 🐉神兜兜×8！`);
    }
    const remainingNode = GUILD_WAR_NODES.find((n) => !state.guildWar!.captured.includes(n.id));
    guildWarNextNodeId = remainingNode?.id;
    if (state.guildWar.captured.length >= 3) {
      unlockAchievement('ach_guildwar_champ', '盛唐帮派联赛夺旗冠军', `在帮派联赛中一举连夺北路箭塔、中路粮仓与敌帮主帅三面龙旗！`, 5);
      ui.pendingWorldCelebration = `帮派联赛第${state.guildWar.season}届 · 三旗全夺大满贯`;
      pushServerBroadcast('帮派联赛夺旗', `旗开得胜！「${state.squadName}」在帮派联赛连克三路要塞插满龙旗，快回联赛沙盘领总冠军分红大金箱！`, true);
    } else {
      ui.pendingWorldCelebration = `夺取【${gwNodeDef.name}】龙旗 (${state.guildWar.captured.length}/3)`;
    }
  }

  let banditRaidRemaining: number | undefined;
  if (session.isBanditRaider && state.banditRaid?.active) {
    const rRes = resolveBanditRaiderDefeated(state, ui.activeRaidRaiderId ?? undefined);
    ui.activeRaidRaiderId = null;
    banditRaidRemaining = rRes.remaining;
    if (rRes.summary) drops.push(rRes.summary);
    if (rRes.raidCleared) {
      ui.pendingWorldCelebration = '长安守城全胜大捷 · 全城烟花庆典';
      unlockAchievement('ach_changan_defender', '长安守城护国大将军', '在帮派强盗入侵事件中清剿全部 3 伙强盗保卫长安城！', 4);
      pushServerBroadcast('长安守城捷报', `万民欢呼！「${state.squadName}」铁血清剿全部入侵长安的帮派强盗，斩获 140 灵饰与高级红书！`, true);
    } else {
      ui.pendingWorldCelebration = `清剿强盗成功 · 长安尚余 ${rRes.remaining}/3 伙强盗`;
    }
  }

  let shengsijieFloorCleared: number | undefined;
  if (ssjFloorDef) {
    const sRes = resolveShengSiJieVictory(state, ssjFloorDef.floor);
    shengsijieFloorCleared = sRes.floor;
    drops.push(`🗼 【突破生死劫 · ${sRes.floorName}！】${sRes.milestoneDrop}`);
    drops.push(`✨ 永久渡劫印记：全队双攻 +${((state.stats.shengsijieBestCleared ?? sRes.floor) * 0.6).toFixed(1)}% · 双防 +${((state.stats.shengsijieBestCleared ?? sRes.floor) * 0.8).toFixed(1)}%（藏宝阁 +¥${getShengSiJieCBGValue(state).toLocaleString()}）！`);
    if (sRes.floor === 3) {
      unlockAchievement('ach_ssj_3', '生死劫 · 孔雀明王破关', '单人五开突破生死劫第三关【孔雀明王】，喜提 130 强化神兵！', 3);
    } else if (sRes.floor === 6) {
      unlockAchievement('ach_ssj_6', '生死劫 · 幽冥鬼尊伏诛', '单人五开突破生死劫第六关【幽冥鬼尊】，斩获 140 灵饰与高级红书！', 4);
    } else if (sRes.completedFullRun) {
      ui.pendingWorldCelebration = '生死劫九重通天大圆满 · 娑罗天尊伏诛';
      unlockAchievement('ach_ssj_9', '生死劫 · 九劫通天', '五开小队登顶梦幻史诗试炼【生死劫第九关 · 娑罗天尊】，永久双攻+5.4%/双防+7.2%/藏宝阁+¥18,000！', 8);
      pushServerBroadcast('生死劫九劫通天', `万佛朝宗！「${state.squadName}」力克【生死劫第九关 · 娑罗天尊】登顶九重宝塔，斩获 150 附魔神兵与 15 枚神兜兜！`, true);
    }
  }

  if (zodiacDef) {
    const zRes = resolveZodiacVictory(state, zodiacDef.index);
    drops.push(`${zRes.zodiac.icon} 【斩破十二生肖 · ${zRes.zodiac.name} (${zRes.clearedCount}/12)！】${zRes.bonusText}`);
    drops.push(`✨ 永久生肖星力：全队双攻 +${(zRes.clearedCount * 0.4).toFixed(1)}% · 气血 +${(zRes.clearedCount * 0.5).toFixed(1)}%（藏宝阁 +¥${getZodiacCBGValue(state).toLocaleString()}）！`);
    ui.pendingWorldCelebration = `斩破天降生肖 · ${zRes.zodiac.name} (${zRes.clearedCount}/12)`;
    unlockAchievement('ach_zodiac_first', '天降生肖斩星客', `单人五开首次击破天降十二生肖星宿【${zRes.zodiac.name}】！`, 2);
    if (zRes.completedAll12) {
      unlockAchievement('ach_zodiac_12', '十二生肖星宿之主', '斩尽十二生肖全部 12 尊天降星宿，全队双攻+4.8%/气血+6%/藏宝阁+¥24,000！', 6);
      pushServerBroadcast('十二生肖大圆满', `紫微照临！「${state.squadName}」斩尽十二生肖全部 12 尊天降星宿，荣膺【🌟 十二生肖星宿之主】！`, true);
    }
  }

  let biwuRoundCleared: 1 | 2 | 3 | undefined;
  let biwuWonCrown = false;
  if (biwuRoundDef) {
    const bwRes = resolveBiwuVictory(state, biwuRoundDef.round);
    biwuRoundCleared = biwuRoundDef.round;
    biwuWonCrown = bwRes.wonChampionship;
    drops.push(bwRes.bonusText);
    if (bwRes.wonChampionship) {
      ui.pendingWorldCelebration = `第${bwRes.seasonCompleted}届长安比武大会 · 武状元登顶`;
      unlockAchievement('ach_biwu_champ', '长安比武武状元', `在长安英雄比武大会三战全胜夺得第 ${bwRes.seasonCompleted} 届武状元金匾！`, 5);
      pushServerBroadcast('长安比武武状元', `金榜题名！「${state.squadName}」横扫八强夺得第 ${bwRes.seasonCompleted} 届长安比武大会【🏆 武状元金匾】（累计 ${bwRes.championships} 冠）！`, true);
    } else {
      ui.pendingWorldCelebration = `长安比武晋级 · 击溃【${bwRes.rivalName}】`;
    }
  }

  let dishaStarCleared: number | undefined;
  if (dishaStarDef) {
    const dsRes = resolveDishaStarVictory(state, dishaStarDef.star);
    dishaStarCleared = dsRes.def.star;
    drops.push(`☄️ 【破阵七星地煞 · ${dsRes.def.name} (${dsRes.clearedCount}/7★)！】${dsRes.bonusText}`);
    drops.push(`✨ 永久七星煞印：双攻 +${(dsRes.clearedCount * 0.6).toFixed(1)}% · 双防 +${(dsRes.clearedCount * 0.6).toFixed(1)}% · 双暴 +${(dsRes.clearedCount * 0.5).toFixed(1)}%（估价 +¥${getDishaCBGValue(state).toLocaleString()}）！`);
    ui.pendingWorldCelebration = `破阵七星地煞 · ${dsRes.def.name} (${dsRes.clearedCount}/7★)`;
    unlockAchievement('ach_disha_first', '初破地煞星阵', `单人五开首次击破【${dsRes.def.name}】铁血玄法地煞阵！`, 2);
    if (dsRes.completedAll7) {
      unlockAchievement('ach_disha_7', '七星地煞灭世尊', '击破一星至七星全部北斗七星地煞阵，喜提 160 元身龙魂神兵！', 7);
      pushServerBroadcast('七星地煞灭世尊', `北斗耀长安！「${state.squadName}」击破终极【七星·天孤绝世煞】，荣膺【☄️ 七星地煞灭世尊】！`, true);
    }
  }

  let chiefNextEncounterId: BattleEncounterId | undefined;
  if (chiefDef) {
    const chRes = resolveSchoolChiefVictory(state, chiefDef.school);
    const nextUnclaimed = SCHOOL_CHIEF_DEFS.find((c) => !(state.stats.schoolChiefsClaimed ?? []).includes(c.school));
    chiefNextEncounterId = nextUnclaimed?.id;
    drops.push(`👑 【登临门派首席 · ${chRes.def.titleReward} (${chRes.claimedCount}/5门)！】${chRes.bonusText}`);
    drops.push(`✨ 首席金印生效：${chRes.def.bonusDesc}${chRes.allFiveUnified ? ' · 五门一统全队血攻额外 +2.5%！' : ''}（估价 +¥${getSchoolChiefCBGValue(state).toLocaleString()}）`);
    ui.pendingWorldCelebration = `夺魁【${chRes.def.titleReward}】(${chRes.claimedCount}/5门)`;
    unlockAchievement('ach_chief_first', '初登门派首席', `力挫守擂首席【${chRes.def.rivalChiefName}】，荣膺【${chRes.def.titleReward}】！`, 2);
    if (chRes.allFiveUnified) {
      unlockAchievement('ach_chief_all5', '五门大首席 · 盛唐盟主', '单人五开一举包揽大唐/龙宫/方寸/化生/魔王五门首席宝座，一统盛唐三界！', 8);
      pushServerBroadcast('五门首席一统三界', `震古烁今！「${state.squadName}」五开横扫五门首席殿，荣膺【👑 五门大首席 · 盛唐盟主】！`, true);
    }
  }

  let damingFloorCleared: number | undefined;
  if (damingDef) {
    const dmRes = resolveDamingFloorVictory(state, damingDef.floor);
    damingFloorCleared = dmRes.def.floor;
    drops.push(`🏛️ 【盛唐大明宫 · 第 ${dmRes.def.floor}/12 重 ${dmRes.def.palaceName} 告捷！】${dmRes.bonusText}`);
    drops.push(`✨ 永久大明宫御印：全队血攻 +${(dmRes.clearedBest * 0.5).toFixed(1)}% · 速度 +${dmRes.clearedBest * 5}（估价 +¥${getDamingPalaceCBGValue(state).toLocaleString()}）`);
    ui.pendingWorldCelebration = `登阶大明宫第 ${dmRes.def.floor}/12 重 · ${dmRes.def.palaceName}`;
    unlockAchievement('ach_daming_first', '初登大明宫玉阶', `单人五开首次攻克盛唐大明宫【第 ${dmRes.def.floor} 重·${dmRes.def.palaceName}】！`, 2);
    if (dmRes.completedAll12) {
      unlockAchievement('ach_daming_12', '大明宫十二重凌霄天尊', '单人五开打穿盛唐大明宫全部十二重玉阶登顶凌霄，喜提 160 龙魂神兵！', 10);
      pushServerBroadcast('大明宫十二重登顶', `万邦来朝！「${state.squadName}」打穿大明宫十二重秘境玉阶，荣膺【🏛️ 大明宫十二重凌霄天尊】！`, true);
    }
  }

  let jianhuiGain: number | undefined;
  let jianhuiNewRating: number | undefined;
  if (session.isJianhuiRanked) {
    state.jianhui = state.jianhui ?? { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
    jianhuiGain = randInt(145, 185);
    state.jianhui.rating += jianhuiGain;
    state.jianhui.wins += 1;
    if (state.jianhui.rating > state.jianhui.peakRating) state.jianhui.peakRating = state.jianhui.rating;
    jianhuiNewRating = state.jianhui.rating;
    const rankNow = getJianhuiRankDef(state.jianhui.rating);
    const jhSilver = Math.round(450000 + Math.max(0, state.jianhui.rating - 1000) * 280);
    state.inventory.silver += jhSilver;
    state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + 6;
    drops.push(`⚔️ 【跨服剑会天下大捷！】击败【${session.jianhuiRivalName ?? '跨服劲旅'}】· 积分 +${jianhuiGain} (当前 ${jianhuiNewRating} · ${rankNow.icon}${rankNow.name})！`);
    drops.push(`💰 赛季战利品：+${formatSilver(jhSilver)} 银两 + 🐉 神兜兜 ×6`);
    if (state.jianhui.wins === 1) {
      unlockAchievement('ach_jianhui_first', '跨服剑会首胜', `在跨服剑会天下排位赛击败【${session.jianhuiRivalName}】！`, 2);
    }
    if (state.jianhui.rating >= 2800) {
      unlockAchievement('ach_jianhui_king', '剑会无双王者', '在跨服剑会天下突破 2800 积分荣膺【跨服无双王者】！', 6);
      pushServerBroadcast('剑会王者登顶', `跨服称雄！「${state.squadName}」在剑会天下突破 2800 积分，荣膺【跨服无双王者】！`, true);
    }
  }

  const mvpRows = Object.values(session.combatMetrics ?? {})
    .filter((m) => m.side === 'ally' && (m.dmg > 0 || m.heal > 0 || m.seals > 0))
    .map((m) => ({ ...m, score: Math.round(m.dmg + m.heal * 1.15 + m.seals * 1400) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  ui.victorySummary = {
    victory: true,
    silver,
    exp,
    drops,
    captured: session.capturedPets,
    zhuaguiRingCleared: ring,
    chuangguanWaveCleared: cgWaveCleared,
    chuangguanTotalTurns: cgTotalTurns,
    arenaTierCleared: arenaDef?.tier,
    petArenaTierCleared: petArenaDef?.tier,
    starCleared: starDef?.index,
    dungeonId: dungeonDef?.id,
    dungeonStageCleared: dungeonStageDef?.stage,
    mazeFloorCleared,
    banditRaidRemaining,
    guildWarNextNodeId,
    shengsijieFloorCleared,
    biwuRoundCleared,
    biwuWonCrown,
    dishaStarCleared,
    chiefNextEncounterId,
    damingFloorCleared,
    jianhuiGain,
    jianhuiNewRating,
    winStreakLabel: streakInfo.label || undefined,
    worldBossDamage: wbDmg,
    worldBossGrade: wbTier?.grade,
    worldBossTitle: wbTier?.title,
    mvpRows,
  };
  scheduleSave();

  // If Auto Zhuagui 一条龙 or Auto-Chain Battle Loop is active, smoothly launch the next fight!
  if (ui.autoZhuaguiLoop) {
    autoLoopTimer = window.setTimeout(() => {
      if (ui.autoZhuaguiLoop) {
        flyAndHuntCurrentZhuagui();
      }
    }, 1600);
  } else if (ui.autoChainBattle && ui.mode === 'battle') {
    autoLoopTimer = window.setTimeout(() => {
      if (!ui.autoChainBattle || ui.mode !== 'battle') return;
      if (dungeonDef && dungeonStageDef && dungeonStageDef.stage < 3) {
        enterBattleMode(`dungeon_${dungeonDef.id}_${dungeonStageDef.stage + 1}` as BattleEncounterId);
      } else if (dungeonDef && dungeonStageDef && dungeonStageDef.stage === 3) {
        enterBattleMode(`dungeon_${dungeonDef.id}_1` as BattleEncounterId);
      } else if (cgWaveCleared && cgWaveCleared < 5) {
        enterBattleMode(`chuangguan_${cgWaveCleared + 1}` as BattleEncounterId);
      } else if (arenaDef && arenaDef.tier < 5) {
        enterBattleMode(`arena_${arenaDef.tier + 1}` as BattleEncounterId);
      } else if (petArenaDef && petArenaDef.tier < 5) {
        enterBattleMode(`pet_arena_${petArenaDef.tier + 1}` as BattleEncounterId);
      } else if (typeof banditRaidRemaining === 'number' && banditRaidRemaining > 0) {
        ui.activeRaidRaiderId = state.banditRaid?.raiders[0]?.id ?? null;
        enterBattleMode('bandit_raider');
      } else if (guildWarNextNodeId) {
        enterBattleMode(guildWarNextNodeId);
      } else if (shengsijieFloorCleared && shengsijieFloorCleared < 9) {
        enterBattleMode(`shengsijie_${shengsijieFloorCleared + 1}` as BattleEncounterId);
      } else if (starDef && starDef.index < 12) {
        enterBattleMode(`tianxing_${starDef.index + 1}` as BattleEncounterId);
      } else if (ring) {
        flyAndHuntCurrentZhuagui();
      } else {
        enterBattleMode(ui.encounterId);
      }
    }, 1600);
  }
}

// ============================================================
// Render Master Shell & HUD
// ============================================================

function mountShellOnce(): void {
  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = `
    <div class="game-viewport">
      <div id="canvas-stage-host" class="canvas-stage-full"></div>
      <div id="server-broadcast-bar" class="server-broadcast-ribbon"></div>
      <div id="hud-layer"></div>
      <div id="modal-layer"></div>
      <div id="scene-transition" class="scene-transition" aria-hidden="true">
        <div class="scene-transition-emblem">
          <span class="scene-transition-rule"></span>
          <div class="scene-transition-core">
            <span class="scene-transition-ring"></span>
            <span class="scene-transition-seal">梦</span>
          </div>
          <span class="scene-transition-rule"></span>
        </div>
      </div>
    </div>
  `;
}

function stopFishingLoop(): void {
  if (fishingRafId !== null) {
    window.cancelAnimationFrame(fishingRafId);
    fishingRafId = null;
  }
}

function syncFishingRafLoop(): void {
  const shouldRun = ui.activeModal === 'treasure' && ui.treasureTab === 'fishing' && ui.fishingSubMode === 'rod' && ui.fishingActive;
  if (!shouldRun) {
    stopFishingLoop();
    return;
  }
  if (fishingRafId !== null) return;
  const tick = () => {
    if (ui.activeModal !== 'treasure' || ui.treasureTab !== 'fishing' || !ui.fishingActive) {
      stopFishingLoop();
      return;
    }
    fishingPhase += 0.052;
    const pos = 50 + 47 * Math.sin(fishingPhase);
    ui.fishingNeedle = pos;
    const marker = document.getElementById('fishing-needle-marker');
    if (marker) {
      marker.style.left = `${pos.toFixed(1)}%`;
      const inGold = pos >= 40 && pos <= 60;
      marker.style.background = inGold ? '#f6dc96' : '#6cb4d8';
      marker.style.boxShadow = inGold ? '0 0 16px #f6dc96, 0 0 8px #fff8e6' : '0 0 8px #6cb4d8';
    }
    const floatG = document.getElementById('fishing-float-g');
    if (floatG) {
      const bobY = Math.sin(fishingPhase * 2.2) * 5.5;
      floatG.setAttribute('transform', `translate(0, ${bobY.toFixed(1)})`);
    }
    fishingRafId = window.requestAnimationFrame(tick);
  };
  fishingRafId = window.requestAnimationFrame(tick);
}

function renderHudAndModal(): void {
  const hud = document.getElementById('hud-layer');
  const modal = document.getElementById('modal-layer');
  const animateModalIn = ui.activeModal !== null && ui.activeModal !== lastRenderedModal;
  lastRenderedModal = ui.activeModal;

  if (hud) hud.innerHTML = ui.mode === 'world' ? renderWorldHud() : renderBattleHud();
  if (modal) modal.innerHTML = ui.activeModal ? renderModalWindow(ui.activeModal, animateModalIn) : '';
  bindHudAndModalEvents();
  syncFishingRafLoop();
}

function updateTickerOnly(): void {
  const el = document.getElementById('battle-ticker');
  if (el && ui.session) {
    const recent = ui.session.log.filter((l) => !l.includes('━━')).slice(-3);
    el.innerHTML = recent.map((l) => `<div class="ticker-line">${escapeHtml(stripUiEmoji(l))}</div>`).join('');
  }
}

function updateRadarPlayerDot(): void {
  const dot = document.getElementById('radar-player-dot');
  if (!dot || !worldStage) return;
  const snap = worldStage.getRadarSnapshot();
  dot.style.left = `${(snap.player.nx * 100).toFixed(1)}%`;
  dot.style.top = `${(snap.player.ny * 100).toFixed(1)}%`;
}

function renderWorldRadar(): string {
  const mapInfo = WORLD_MAPS[ui.worldMap];
  const snap = worldStage?.getRadarSnapshot();
  if (!snap) return '';
  const tod = state.timeOfDay ?? 'day';
  const todMeta = tod === 'night' ? { ch: '夜', cls: 'jade', title: '当前时辰：子时月夜' } : tod === 'sunset' ? { ch: '霞', cls: 'crimson', title: '当前时辰：酉时晚霞' } : { ch: '昼', cls: 'gold', title: '当前时辰：午时晴昼' };
  return `
    <div class="world-radar-box" title="点击雷达任意位置，五开小队立即寻路跑过去！">
      <div class="radar-header">
        <span style="display:inline-flex;align-items:center;gap:4px;"><span class="tang-seal gold" style="font-size:9px;padding:0 4px;">舆</span>${mapInfo.name}</span>
        <span style="display:inline-flex;align-items:center;gap:4px;">
          <span class="tang-seal ${todMeta.cls}" style="font-size:8.5px;padding:0 3.5px;" title="${todMeta.title}">${todMeta.ch}</span>
          <span style="color:#d6c49e;font-size:9.5px;">点图直跑</span>
        </span>
      </div>
      <div class="radar-canvas" id="radar-clickable-canvas" style="background-image:url('/assets/bg/${mapInfo.bgKey}.png');">
        <span class="radar-compass-n">北</span>
        ${snap.portals.map((p) => `<div class="radar-dot portal" style="left:${(p.nx * 100).toFixed(1)}%;top:${(p.ny * 100).toFixed(1)}%;" title="${escapeHtml(p.label)}"></div>`).join('')}
        ${snap.npcs.map((n) => `<div class="radar-dot npc" style="left:${(n.nx * 100).toFixed(1)}%;top:${(n.ny * 100).toFixed(1)}%;" title="${escapeHtml(n.name)}"></div>`).join('')}
        ${snap.chests.map((c) => `<div class="radar-dot chest" style="left:${(c.nx * 100).toFixed(1)}%;top:${(c.ny * 100).toFixed(1)}%;" title="秘宝金箱"></div>`).join('')}
        ${snap.questTarget ? `<div class="radar-dot quest" style="left:${(snap.questTarget.nx * 100).toFixed(1)}%;top:${(snap.questTarget.ny * 100).toFixed(1)}%;" title="${escapeHtml(snap.questTarget.name)}"></div>` : ''}
        <div class="radar-dot player" id="radar-player-dot" style="left:${(snap.player.nx * 100).toFixed(1)}%;top:${(snap.player.ny * 100).toFixed(1)}%;"></div>
      </div>
    </div>
  `;
}

function renderWorldHud(): string {
  const unidCount = state.equipments.filter((e) => !e.identified).length;
  const power = computeSquadPower(state);
  const task = state.zhuaguiTask;
  const mapInfo = WORLD_MAPS[ui.worldMap];
  const envCnt = worldStage?.getActiveEnvelopeCount() ?? 0;
  const kgCnt = worldStage?.getActiveKindergartenCount() ?? 0;
  const tb = state.tempBuffs;
  const tbActive = Boolean(tb && tb.battlesLeft > 0 && tb.tier > 0);
  const zCleared = state.stats.zodiacCleared?.length ?? 0;
  const activeZ = state.activeZodiacIndex ? ZODIAC_SPIRITS.find((z) => z.index === state.activeZodiacIndex) : undefined;
  const chk = computePowerChecklist(state);

  return `
    <!-- Top-Left: Carved Tang Map Seal Plaque + Clean 1-Line Currency Strip + Collapsible Silk Task Scroll -->
    <div class="hud-top-left">
      <div class="minimap-pill">
        <div class="brand-seal-sm">梦</div>
        <div>
          <div class="map-coord-title" id="hud-coord-text">${mapInfo.name} (${ui.coordX}, ${ui.coordY})</div>
          <div class="map-coord-sub">战力 ${power.toLocaleString()} · 点击/WASD 行走</div>
        </div>
        <button class="btn btn-sm btn-gold" data-open-modal="worldmap">导标旗</button>
        <button class="btn btn-sm" id="btn-open-power-doctor" data-open-modal="powercheck" title="一键诊断五开 15 维战力与待领宝箱并直达提升！">
          战力体检 ${chk.actionableCount > 0 ? `<span style="background:#c2362a;color:#fdf3d7;border-radius:999px;padding:0 5px;font-size:10px;font-weight:900;margin-left:2px;">${chk.actionableCount}</span>` : '<span style="color:#46b28a;margin-left:2px;">✓</span>'}
        </button>
      </div>

      <!-- Pure Numeric Currency Strip with Bespoke Tang Micro-SVG Icons (Zero Button Clutter!) -->
      <div class="resource-strip">
        <span class="res-chip" title="银两">${getCurrencyMicroSvg('silver', 14)} ${formatSilver(state.inventory.silver)}</span>
        <span class="res-chip" title="超级金柳露">${getCurrencyMicroSvg('c66', 14)} ${state.inventory.c66}</span>
        <span class="res-chip" title="强化石">${getCurrencyMicroSvg('stone', 14)} ${state.inventory.enhanceStones}</span>
        <span class="res-chip" title="藏宝图">${getCurrencyMicroSvg('map', 14)} ${state.inventory.treasureMaps}</span>
        <span class="res-chip" title="神兜兜">${getCurrencyMicroSvg('doudou', 14)} ${state.inventory.shenDouDou ?? 0}</span>
        ${
          (state.stats.winStreak ?? 0) >= 3
            ? `<span class="res-chip" style="background:linear-gradient(90deg,rgba(136,36,28,0.9),rgba(88,28,18,0.92));color:#f3d792;border-color:#e8be66;" title="连续胜利加成所有战斗银两与经验！">${getWinStreakMultiplier(state.stats.winStreak ?? 0).label}</span>`
            : ''
        }
      </div>

      <!-- Left-Edge Collapsible Classical Tang Task Scroll (三界任务卷轴) -->
      <div class="hud-task-scroll ${ui.questScrollCollapsed ? 'collapsed' : ''}">
        <div class="task-scroll-head" id="btn-toggle-quest-scroll" title="点击收起/展开三界任务卷轴，欣赏 2.5D 长安全景画卷">
          <span class="task-scroll-title">卷 · 三界任务${ui.questScrollCollapsed ? '' : '追踪'}</span>
          <span style="font-size:10.5px;color:#d9c298;font-weight:900;">${ui.questScrollCollapsed ? '展开 ▸' : '收起 ▾'}</span>
        </div>
        ${
          ui.questScrollCollapsed
            ? ''
            : `
          <div class="task-scroll-body">
            ${
              task
                ? `
              <div class="task-scroll-row clickable" id="btn-track-zhuagui" title="点击导标旗直飞抓鬼目标并开战">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11.5px;font-weight:900;color:#f3d792;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">抓鬼 ${task.ring}/10 · ${escapeHtml(task.ghostName)}</div>
                  <div style="font-size:10px;color:#b8a68a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${WORLD_MAPS[task.mapId].name} · ${escapeHtml(task.ghostTraitLabel)}</div>
                </div>
                <div style="display:flex;gap:3px;flex-shrink:0;">
                  <span class="btn btn-sm btn-gold" style="padding:2px 6px;font-size:10px;">瞬移</span>
                  <button class="btn btn-sm ${ui.autoZhuaguiLoop ? 'btn-jade' : ''}" id="btn-toggle-zhuagui-loop" style="padding:2px 6px;font-size:10px;" onclick="event.stopPropagation()" title="全自动十环抓鬼一条龙">${ui.autoZhuaguiLoop ? '停' : '连'}</button>
                </div>
              </div>
            `
                : ''
            }
            ${
              state.escortTask
                ? `
              <div class="task-scroll-row clickable" id="btn-fly-deliver-escort" title="点击瞬移交镖">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11.5px;font-weight:900;color:#ecc774;">黄金镖 · 已押 ${state.stats.escortsCompleted ?? 0} 趟</div>
                  <div style="font-size:10px;color:#b8a68a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">送往 ${escapeHtml(state.escortTask.receiverName)}</div>
                </div>
                <span class="btn btn-sm btn-gold" style="padding:2px 6px;font-size:10px;">飞交镖</span>
              </div>
            `
                : `
              <div class="task-scroll-row clickable" id="btn-start-escort" title="免费领取五级黄金镖，满 5 趟送 140 灵饰">
                <span style="font-size:11px;font-weight:800;color:#e5d4b3;">长安运镖 · 已押 ${state.stats.escortsCompleted ?? 0} 趟</span>
                <span class="btn btn-sm" style="padding:2px 7px;font-size:10px;">接金镖</span>
              </div>
            `
            }
            ${
              state.banditRaid?.active && state.banditRaid.raiders.length > 0
                ? `
              <div class="task-scroll-row clickable urgent" id="btn-fly-bandit-raid" title="清剿全部 3 伙入侵强盗赢 140 灵饰 + 高级红书">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11.5px;font-weight:900;color:#f7d58b;">长安红警 · 强盗剩 ${state.banditRaid.raiders.length}/3</div>
                  <div style="font-size:10px;color:#f2c6be;">清全 3 伙赏 140 灵饰+高书</div>
                </div>
                <span class="btn btn-sm btn-crimson" style="padding:2px 6px;font-size:10px;">清剿</span>
              </div>
            `
                : `
              <div class="task-scroll-row clickable" id="btn-start-bandit-raid" title="触发帮派强盗入侵长安 2.5D 守城事件">
                <span style="font-size:11px;font-weight:800;color:#e5d4b3;">强盗袭城 · 已破 ${state.banditRaid?.totalRaidsCleared ?? 0} 次</span>
                <span class="btn btn-sm btn-crimson" style="padding:2px 7px;font-size:10px;">守城</span>
              </div>
            `
            }
            ${
              activeZ
                ? `
              <div class="task-scroll-row clickable" id="btn-fight-active-zodiac" style="border-color:rgba(216,178,124,0.68);" title="迎战已降临 2.5D 广场的【${activeZ.name}】">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:11.5px;font-weight:900;color:#f0d28b;">生肖降世 · ${activeZ.name}</div>
                  <div style="font-size:10px;color:#b8a68a;">已破 ${zCleared}/12 尊 · 永久星力</div>
                </div>
                <span class="btn btn-sm btn-gold" style="padding:2px 6px;font-size:10px;">斩星</span>
              </div>
            `
                : `
              <div class="task-scroll-row clickable" id="btn-summon-zodiac" title="在 2.5D 地图实景召唤下一尊十二生肖星宿">
                <span style="font-size:11px;font-weight:800;color:#e5d4b3;">十二生肖 · ${zCleared}/12 尊</span>
                <span class="btn btn-sm" style="padding:2px 7px;font-size:10px;">召星</span>
              </div>
            `
            }
          </div>
        `
        }
      </div>
    </div>

    ${renderTopRightSquadStrip()}

    <!-- Right-Edge Collapsible Tang Utility Drawer (百宝箱 · 奇遇/符/时辰) — Keeps 2.5D World Clean! -->
    <div class="hud-right-utility">
      <div class="utility-trigger-row">
        ${envCnt > 0 ? `<button class="btn btn-sm btn-gold" data-action-red-rain="1">收红包 (${envCnt})</button>` : ''}
        ${kgCnt > 0 ? `<button class="btn btn-sm btn-gold" data-action-kindergarten="1">捉宝宝 (${kgCnt})</button>` : ''}
        <button class="btn btn-sm ${ui.worldDrawerOpen ? 'btn-gold' : ''}" id="btn-toggle-world-drawer" title="展开/收起盛唐百宝箱：摄妖香、祥云飞行、昼夜时辰、#24表情、红包雨、宝宝幼儿园、186临时符与自动续符">
          百宝箱 · 奇遇/符 ${tbActive ? `<span style="color:${ui.worldDrawerOpen ? '#211304' : '#46b28a'};font-size:10px;">(${tb!.battlesLeft}场)</span>` : ''} ${ui.worldDrawerOpen ? '▴' : '▾'}
        </button>
      </div>
      ${
        ui.worldDrawerOpen
          ? `
        <div class="tang-utility-drawer">
          <div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:900;color:#d9bc7e;letter-spacing:0.5px;border-bottom:1px solid rgba(214,174,98,0.22);padding-bottom:4px;"><span class="tang-seal gold">游</span><span>盛唐游历 · 环境与状态</span></div>
          <div class="utility-grid-2">
            <button class="btn btn-sm ${state.incenseEnabled ? '' : 'btn-purple'}" id="btn-toggle-incense">${state.incenseEnabled ? '摄妖香 · 开' : '暗雷遇敌 · 开'}</button>
            <button class="btn btn-sm ${state.flyingMount ? 'btn-gold' : ''}" id="btn-toggle-fly">${state.flyingMount ? '祥云飞行 · 开' : '祥云飞行'}</button>
            <button class="btn btn-sm" id="btn-cycle-time">${state.timeOfDay === 'night' ? '子时 · 月夜' : state.timeOfDay === 'sunset' ? '酉时 · 晚霞' : '辰时 · 白昼'}</button>
            <button class="btn btn-sm ${ui.emoteMenuOpen ? 'btn-gold' : ''}" id="btn-toggle-emote">#24 包子表情</button>
          </div>

          <div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:900;color:#d9bc7e;letter-spacing:0.5px;border-bottom:1px solid rgba(214,174,98,0.22);padding-bottom:4px;margin-top:2px;"><span class="tang-seal crimson">奇</span><span>2.5D 大世界奇遇与临时符</span></div>
          <div class="utility-grid-2">
            <button class="btn btn-sm ${envCnt > 0 ? 'btn-gold' : 'btn-crimson'}" id="btn-launch-red-rain" data-action-red-rain="1">${envCnt > 0 ? `收红包 (${envCnt})` : '撒红包雨 (12万)'}</button>
            <button class="btn btn-sm ${kgCnt > 0 ? 'btn-gold' : 'btn-purple'}" id="btn-launch-kindergarten" data-action-kindergarten="1">${kgCnt > 0 ? `捉宝宝 (${kgCnt})` : '宝宝幼儿园 (35万)'}</button>
            <button class="btn btn-sm ${tbActive ? 'btn-gold' : ''}" data-apply-talismans="186">${tbActive ? `${tb!.tier}符 (${tb!.battlesLeft}场)` : '打186符 (26万)'}</button>
            <button class="btn btn-sm ${state.autoRenewTalismans ? 'btn-jade' : ''}" data-toggle-auto-talismans="1">${state.autoRenewTalismans ? '自动续符 · 开' : '自动续符 · 关'}</button>
          </div>
          <button class="btn btn-sm btn-gold" id="btn-imperial-gala" style="width:100%;margin-top:2px;">盛世花灯烟花大典 (10万 · 领兜兜/186符)</button>
          ${
            ui.emoteMenuOpen
              ? `
            <div style="display:flex;gap:4px;flex-wrap:wrap;padding-top:6px;border-top:1px solid rgba(214,174,98,0.22);">
              ${Object.values(BAOZI_EMOTES)
                .map(
                  (em) => `<button class="btn btn-sm" data-send-emote="${em.id}:one" style="padding:2px 6px;font-size:10.5px;" title="${em.caption}">${em.face} ${em.code}</button>`
                )
                .join('')}
              <button class="btn btn-sm btn-gold" data-send-emote="e24:all" style="padding:2px 7px;font-size:10.5px;">五开齐发#24</button>
              <button class="btn btn-sm btn-crimson" id="btn-world-fireworks" style="padding:2px 7px;font-size:10.5px;">放烟花 (3万)</button>
            </div>
          `
              : ''
          }
        </div>
      `
          : ''
      }
    </div>

    <!-- Bottom-Center Iconic Tang Carved Rosewood Action Dock (Bespoke Gold Medallion SVGs!) -->
    <div class="world-dock">
      <button class="dock-item ${ui.activeModal === 'worldmap' ? 'active' : ''}" data-open-modal="worldmap">
        <span class="dock-icon">${getDockEmblemSvg('worldmap', 28)}</span>
        <span class="dock-label">世界导标旗</span>
      </button>
      <button class="dock-item ${ui.activeModal === 'quests' ? 'active' : ''}" data-open-modal="quests">
        <span class="dock-icon">${getDockEmblemSvg('quests', 28)}</span>
        <span class="dock-label">武神坛/副本</span>
        ${(() => {
          const da = state.dailyActivity ?? { points: 0, claimedTiers: [], resetsCompleted: 0 };
          const claimable = DAILY_ACTIVITY_CHESTS.filter((c) => da.points >= c.points && !da.claimedTiers.includes(c.points)).length;
          return claimable > 0 ? `<span class="dock-badge">领${claimable}</span>` : '';
        })()}
      </button>
      <button class="dock-item ${ui.activeModal === 'alchemy' ? 'active' : ''}" data-open-modal="alchemy">
        <span class="dock-icon">${getDockEmblemSvg('alchemy', 28)}</span>
        <span class="dock-label">八卦炼妖</span>
      </button>
      <button class="dock-item ${ui.activeModal === 'forge' ? 'active' : ''}" data-open-modal="forge">
        <span class="dock-icon">${getDockEmblemSvg('forge', 28)}</span>
        <span class="dock-label">打铁/灵饰</span>
        ${unidCount + (state.lingshis ?? []).filter((l) => !l.identified).length > 0 ? `<span class="dock-badge">${unidCount + (state.lingshis ?? []).filter((l) => !l.identified).length}</span>` : ''}
      </button>
      <button class="dock-item ${ui.activeModal === 'treasure' ? 'active' : ''}" data-open-modal="treasure">
        <span class="dock-icon">${getDockEmblemSvg('treasure', 28)}</span>
        <span class="dock-label">高图/豪宅</span>
        ${
          (state.estate?.treeStage ?? 1) === 3
            ? `<span class="dock-badge">可摇</span>`
            : state.inventory.treasureMaps + (state.inventory.highTreasureMaps ?? 0) > 0
            ? `<span class="dock-badge" style="background:${(state.inventory.highTreasureMaps ?? 0) > 0 ? '#683482' : '#2e7f63'};">${state.inventory.treasureMaps + (state.inventory.highTreasureMaps ?? 0)}</span>`
            : ''
        }
      </button>
      <button class="dock-item ${ui.activeModal === 'ghostmarket' ? 'active' : ''}" data-open-modal="ghostmarket">
        <span class="dock-icon">${getDockEmblemSvg('ghostmarket', 28)}</span>
        <span class="dock-label">鬼市/神兽</span>
        ${(state.inventory.shenDouDou ?? 0) >= 99 ? `<span class="dock-badge">可换</span>` : ''}
      </button>
      <button class="dock-item ${ui.activeModal === 'squad' ? 'active' : ''}" data-open-modal="squad">
        <span class="dock-icon">${getDockEmblemSvg('squad', 28)}</span>
        <span class="dock-label">五开/珍宝阁</span>
        ${(() => {
          const achPts = state.achievements.reduce((s, a) => s + a.points, 0);
          const claimed = state.claimedMilestones ?? [];
          const claimable = ACHIEVEMENT_MILESTONES.filter((m) => achPts >= m.points && !claimed.includes(m.points)).length;
          const totalUnspent = state.heroes.reduce((s, h) => s + h.unspentPoints, 0);
          if (claimable > 0) return `<span class="dock-badge">礼${claimable}</span>`;
          if (totalUnspent > 0) return `<span class="dock-badge" style="background:#2e7f63;">+${totalUnspent}</span>`;
          return '';
        })()}
      </button>
    </div>

    ${renderWorldRadar()}
  `;
}

function renderBattleHoverCard(): string {
  if (!ui.session || !ui.hoveredBattleUnitId) return '';
  const u = ui.session.units.find((x) => x.battleId === ui.hoveredBattleUnitId && x.alive);
  if (!u) return '';
  const buffs: string[] = [];
  if (u.sealedTurns > 0) buffs.push(`封印(${u.sealedTurns}回)`);
  if (u.luohanTurns > 0) buffs.push(`罗汉(${u.luohanTurns}回)`);
  if (u.atkBuffTurns > 0) buffs.push(`物伤+(${u.atkBuffTurns}回)`);
  if (u.matkBuffTurns > 0) buffs.push(`法伤+(${u.matkBuffTurns}回)`);
  if (u.restingTurns > 0) buffs.push('调息中');
  const hpPct = Math.max(0, Math.min(100, Math.round((u.hp / Math.max(1, u.stats.maxHp)) * 100)));
  const mpPct = Math.max(0, Math.min(100, Math.round((u.mp / Math.max(1, u.stats.maxMp)) * 100)));
  const spriteKey = u.speciesId === 'diting' && u.name.includes('超级') ? 'pet_super_diting' : u.spriteKey;

  return `
    <div class="battle-hover-card">
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px;">
        <div class="battle-actor-portrait ${u.kind === 'pet' ? 'pet-mode' : ''}" style="width:44px;height:44px;">
          <img src="/assets/sprites/${spriteKey}.png" />
        </div>
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
            <span class="tang-seal ${u.side === 'ally' ? 'jade' : 'crimson'}" style="font-size:9px;padding:0 4px;">${u.side === 'ally' ? '我方' : '敌方'}</span>
            ${u.isBoss ? `<span class="tang-seal gold" style="font-size:9px;padding:0 4px;">首领</span>` : u.capturable && u.side === 'enemy' ? `<span class="tang-seal jade" style="font-size:9px;padding:0 4px;">可捕</span>` : u.name.includes('超级') ? `<span class="tang-seal gold" style="font-size:9px;padding:0 4px;">神兽</span>` : ''}
            <span style="font-size:13px;font-weight:900;color:#f6dc96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(u.name)}</span>
          </div>
          <div style="font-size:10.5px;color:#c9b89c;margin-top:2px;">${escapeHtml(u.subtitle)} · 速度 ${u.stats.spd}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:6px;">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#dfd0b6;margin-bottom:2px;"><span>气血</span><b>${u.hp.toLocaleString()} / ${u.stats.maxHp.toLocaleString()}</b></div>
          <div class="mini-bar"><div style="width:${hpPct}%;background:linear-gradient(90deg,${u.side === 'ally' ? '#2d9666,#53cf95' : '#9c2c24,#d95a4f'});"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#dfd0b6;margin-bottom:2px;"><span>法力</span><b>${u.mp.toLocaleString()} / ${u.stats.maxMp.toLocaleString()}</b></div>
          <div class="mini-bar thin"><div style="width:${mpPct}%;background:linear-gradient(90deg,#3783b5,#6bc0e8);"></div></div>
        </div>
      </div>
      <div style="font-size:11px;color:#dfd0b6;display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:5px 7px;border-radius:7px;background:rgba(16,12,14,0.72);border:1px solid rgba(214,174,98,0.2);">
        <div>物伤：<b style="color:#f6dc96;">${u.stats.atk.toLocaleString()}</b></div>
        <div>法伤：<b style="color:#6cb4d8;">${u.stats.matk.toLocaleString()}</b></div>
        <div>防御：<b style="color:#dfd0b6;">${u.stats.def.toLocaleString()}</b></div>
        <div>${u.kind === 'hero' ? `愤怒：<b style="color:${u.rage >= 120 ? '#f6dc96' : '#e89c52'};">${u.rage} / 150</b>` : `暴击：<b style="color:#e89c52;">${Math.round(Math.max(u.stats.critRate, u.stats.mcritRate) * 100)}%</b>`}</div>
      </div>
      ${u.traitHint ? `<div style="margin-top:6px;font-size:10.5px;font-weight:800;color:#f3d58d;background:rgba(116,44,30,0.45);border:1px solid rgba(214,174,98,0.34);padding:3px 7px;border-radius:6px;">${escapeHtml(u.traitHint)}</div>` : ''}
      ${buffs.length > 0 ? `<div style="margin-top:5px;display:flex;gap:4px;flex-wrap:wrap;">${buffs.map((b) => `<span class="tang-seal gold">${b}</span>`).join('')}</div>` : ''}
      ${
        u.petSkills.length > 0
          ? `<div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:6px;">${u.petSkills.slice(0, 8).map((s) => getPetSkillIconSvg(s, 24)).join('')}</div>`
          : ''
      }
    </div>
  `;
}

function renderBattleHud(): string {
  const session = ui.session;
  const heroUnit = session?.units.find((u) => u.battleId === `ally_hero_${ui.selectedSlotIndex}`);
  const petUnit = session?.units.find((u) => u.battleId === `ally_pet_${ui.selectedSlotIndex}`);
  const actor = (ui.commandingKind === 'hero' ? heroUnit : petUnit) ?? petUnit ?? heroUnit ?? session?.units.find((u) => u.side === 'ally' && u.alive);
  const orderedCount = session ? session.units.filter((u) => u.side === 'ally' && u.alive && ui.playerOrders[u.battleId]).length : 0;
  const aliveAllyCount = session ? session.units.filter((u) => u.side === 'ally' && u.alive).length : 0;
  const hasCapturable = session ? session.units.some((u) => u.side === 'enemy' && u.alive && u.capturable) : false;
  const deployedPetUids = new Set(session?.units.filter((u) => u.side === 'ally' && u.kind === 'pet').map((u) => u.sourceId));
  const backupPets = state.pets.filter((p) => !deployedPetUids.has(p.uid));

  const isSelected = (type: UnitOrder['type'], id?: string) =>
    ui.pendingAction.type === type && (type === 'item' ? ui.pendingAction.itemId === id : ui.pendingAction.skillId === id);

  let skillButtons = '';
  if (actor?.kind === 'hero') {
    skillButtons = actor.skills
      .map((sid) => {
        const sk = HERO_SKILLS[sid];
        if (!sk) return '';
        const disabled = actor.mp < sk.mpCost || (sk.id === 'hengsao' && actor.hp < actor.stats.maxHp * 0.5);
        return `
          <button class="hotbar-icon-btn ${isSelected('skill', sid) ? 'active' : ''}" data-pick-action="skill:${sid}" title="${escapeHtml(sk.name)}：${escapeHtml(sk.desc)}" ${disabled ? 'disabled' : ''}>
            ${getHeroSkillIconSvg(sid, 36)}
            <span class="hb-cost">${sk.hpCostRatio ? '10%血' : `${sk.mpCost}`}</span>
            <span class="hb-name">${sk.name}</span>
          </button>
        `;
      })
      .join('');
  } else if (actor?.kind === 'pet') {
    skillButtons = actor.skills
      .map((sid) => {
        const sk = PET_SKILLS[sid];
        if (!sk) return '';
        const disabled = actor.mp < (sk.mpCost ?? 0);
        return `
          <button class="hotbar-icon-btn ${isSelected('skill', sid) ? 'active' : ''}" data-pick-action="skill:${sid}" title="${escapeHtml(sk.name)}：${escapeHtml(sk.desc)}" ${disabled ? 'disabled' : ''}>
            ${getPetSkillIconSvg(sid, 36)}
            <span class="hb-cost">${sk.mpCost ?? 0}</span>
            <span class="hb-name">${sk.name}</span>
          </button>
        `;
      })
      .join('');
  }

  const recentLogs = (session?.log ?? []).filter((l) => !l.includes('━━')).slice(-3);

  return `
    <!-- Top-Left Return, Formation Clash Pill & Live Top-6 Speed Order Ribbon -->
    <div class="hud-top-left">
      <div class="minimap-pill" style="max-width:410px;flex-wrap:nowrap;">
        <button class="btn btn-sm" id="btn-leave-battle" style="flex-shrink:0;padding:4px 8px;">${getHudControlSvg('back', 13)} 返回</button>
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:5px;">
            <span class="map-coord-title" style="font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${escapeHtml(session?.encounterName ?? '')}">${escapeHtml((session?.encounterName ?? '').replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').trim())}</span>
            <span class="tang-seal gold" style="font-size:10px;padding:1px 6px;flex-shrink:0;">第 ${session?.turn ?? 1} 回合</span>
          </div>
          <div class="map-coord-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(session?.formationCounterText ?? '')}</div>
        </div>
      </div>
      ${
        session
          ? (() => {
              const fastest = session.units
                .filter((u) => u.alive)
                .sort((a, b) => b.stats.spd - a.stats.spd)
                .slice(0, 6);
              return `
                <div id="battle-speed-ribbon" style="display:flex;align-items:center;gap:5px;padding:4px 9px;border-radius:10px;background:rgba(24,17,18,0.92);border:1px solid rgba(214,174,98,0.44);max-width:390px;pointer-events:auto;font-variant-numeric:tabular-nums;" title="行动先手条：按速度从左到右出手！点击敌方头像直接锁定集火目标">
                  <span class="tang-seal gold" style="font-size:10px;padding:1px 5px;">先手</span>
                  ${fastest
                    .map(
                      (u, idx) => {
                        const spKey = u.speciesId === 'diting' && u.name.includes('超级') ? 'pet_super_diting' : u.spriteKey;
                        const isCmdActor = u.battleId === actor?.battleId;
                        const isLockedTarget = u.battleId === ui.selectedTargetId;
                        const ringBorder = isLockedTarget
                          ? '#f6dc96'
                          : isCmdActor
                          ? '#fff3cf'
                          : u.side === 'ally'
                          ? idx === 0
                            ? '#f6dc96'
                            : '#6cb4d8'
                          : '#d9685d';
                        const ringShadow = isLockedTarget
                          ? 'box-shadow:0 0 0 2px rgba(217,72,59,0.9),0 0 10px rgba(217,72,59,0.7);'
                          : isCmdActor
                          ? 'box-shadow:0 0 0 2px rgba(232,195,112,0.82),0 0 10px rgba(246,220,150,0.6);'
                          : '';
                        return `
                    <button class="speed-unit-btn" data-speed-unit="${u.battleId}" style="position:relative;width:36px;height:36px;border-radius:50%;padding:0;overflow:visible;background:${u.side === 'ally' ? 'rgba(34,76,62,0.82)' : 'rgba(116,32,26,0.84)'};border:2px solid ${ringBorder};${ringShadow}cursor:pointer;display:flex;align-items:center;justify-content:center;" title="${escapeHtml(u.name)} · 速度 ${u.stats.spd} (${u.side === 'ally' ? '我方' : '敌方'})">
                      <span style="width:32px;height:32px;border-radius:50%;overflow:hidden;display:block;pointer-events:none;">
                        <img src="/assets/sprites/${spKey}.png" style="width:100%;height:100%;object-fit:${u.kind === 'hero' ? 'cover' : 'contain'};object-position:50% 10%;transform:${u.kind === 'hero' ? 'scale(1.65) translateY(8%)' : 'scale(1.06)'};transform-origin:center top;pointer-events:none;" />
                      </span>
                      <span style="position:absolute;bottom:-5px;right:-4px;background:#161012;color:${idx === 0 || isCmdActor ? '#f6dc96' : '#f4ead6'};font-size:8.5px;font-weight:900;padding:0 3px;border-radius:4px;border:1px solid rgba(214,174,98,0.42);">${u.stats.spd}</span>
                    </button>
                  `;
                      }
                    )
                    .join('')}
                </div>
              `;
            })()
          : ''
      }
      ${
        session?.isWorldBoss
          ? (() => {
              const dmg = session.worldBossTotalDmg ?? 0;
              const tier = getWorldBossTier(dmg);
              const pct = Math.min(100, Math.round((dmg / 800000) * 100));
              return `
                <div id="world-boss-meter" style="margin-top:5px;padding:6px 10px;border-radius:10px;background:linear-gradient(135deg,rgba(96,26,24,0.94),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.72);max-width:348px;font-variant-numeric:tabular-nums;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;font-weight:900;">
                    <span style="display:inline-flex;align-items:center;gap:5px;color:#f6dc96;"><span class="tang-seal crimson" style="font-size:9px;padding:0 4px;">蚩尤</span>总伤 ${dmg.toLocaleString()}</span>
                    <span style="color:${tier.color};">[${tier.grade}·${tier.title}] ${Math.min(5, session.turn)}/5</span>
                  </div>
                  <div style="height:6px;border-radius:3px;background:#161012;margin-top:4px;overflow:hidden;border:1px solid rgba(214,174,98,0.22);">
                    <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#c9443b,${tier.color});transition:width 0.3s ease;"></div>
                  </div>
                </div>
              `;
            })()
          : ''
      }
    </div>

    <div id="battle-hover-host">${renderBattleHoverCard()}</div>

    <!-- Top-Center Compact Controls (permanently <= 345px wide for 0 overlap!) -->
    <div class="hud-battle-center">
      <select id="sel-battle-formation" class="btn btn-sm" style="background:#1c1415;color:#f3d58d;">
        ${Object.values(FORMATIONS)
          .map((f) => `<option value="${f.id}" ${state.formation === f.id ? 'selected' : ''}>${f.name}</option>`)
          .join('')}
      </select>
      <button class="btn btn-sm ${state.autoBattle ? 'btn-jade' : ''}" id="btn-battle-auto">${getHudControlSvg('auto', 13)} ${state.autoBattle ? '自动开' : '手动'}</button>
      <button class="btn btn-sm" id="btn-battle-speed">${getHudControlSvg('speed', 13)} ${state.battleSpeed}x</button>
      <button class="btn btn-sm btn-crimson" id="btn-focus-fire" ${ui.battleBusy || session?.finished ? 'disabled' : ''} title="快捷键 F：全队 10 单位立即集火当前选定目标！">${getHudControlSvg('target', 13)} 集火 <kbd class="tang-kbd">F</kbd></button>
      ${
        ui.autoZhuaguiLoop
          ? `<button class="btn btn-sm btn-crimson" id="btn-stop-loop">停</button>`
          : ''
      }
    </div>

    ${renderTopRightSquadStrip()}

    <div class="battle-ticker" id="battle-ticker">
      ${recentLogs.map((l) => `<div class="ticker-line">${escapeHtml(stripUiEmoji(l))}</div>`).join('')}
    </div>

    <!-- Sprint 52: Wushentan 5-Account Quick Stunt Command Strip (一键释放大特技总指挥条!) -->
    ${(() => {
      if (!session || session.finished || session.petArenaTier) return '';
      const aliveHeroes = session.units.filter((u) => u.side === 'ally' && u.kind === 'hero' && u.alive && u.stunts.length > 0);
      const priority = ['luohan', 'jingqing', 'poxue', 'sihai', 'cihang', 'yeshou', 'shuiqing', 'ruodian'];
      const entries: Array<{ stuntId: string; caster: (typeof aliveHeroes)[number]; cost: number; ready: boolean }> = [];
      for (const sid of priority) {
        const holders = aliveHeroes.filter((h) => h.stunts.includes(sid));
        if (holders.length === 0) continue;
        holders.sort((a, b) => b.rage - a.rage);
        const caster = holders[0];
        const def = STUNTS[sid];
        if (!def) continue;
        const cost = Math.round(def.rageCost * (caster.hasFennu ? 0.8 : 1));
        entries.push({ stuntId: sid, caster, cost, ready: caster.rage >= cost && caster.sealedTurns === 0 });
      }
      if (entries.length === 0) return '';
      return `
        <div id="battle-quick-stunt-bar" class="battle-stunt-bar">
          <span class="tang-seal gold" style="font-size:10px;padding:1px 6px;">特技</span>
          ${entries
            .slice(0, 5)
            .map((e) => {
              const def = STUNTS[e.stuntId];
              const pct = Math.min(100, Math.round((e.caster.rage / Math.max(1, e.cost)) * 100));
              return `
                <button class="stunt-pill-btn ${e.ready ? 'ready' : ''}" data-quick-stunt="${e.caster.battleId}:${e.stuntId}" ${!e.ready || ui.battleBusy ? 'disabled' : ''} title="一键令【${escapeHtml(e.caster.name)}】施放武神坛大特技【${def.name}】（需怒气 ${e.cost}，当前 ${e.caster.rage}）并立即开打！">
                  ${getStuntIconSvg(e.stuntId, 16)}
                  <span>${def.name}</span>
                  <span style="font-size:9.5px;color:${e.ready ? '#241305' : '#d8c29a'};font-weight:900;">${e.ready ? '就绪' : `${e.caster.rage}/${e.cost}`}</span>
                  <span class="stunt-rage-track"><span class="stunt-rage-fill" style="width:${pct}%;"></span></span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    })()}

    <!-- Bottom-Center Visual RPG Icon Action Dock -->
    <div class="battle-dock">
      ${
        actor
          ? (() => {
              const hpPct = Math.max(0, Math.min(100, Math.round((actor.hp / Math.max(1, actor.stats.maxHp)) * 100)));
              const mpPct = Math.max(0, Math.min(100, Math.round((actor.mp / Math.max(1, actor.stats.maxMp)) * 100)));
              const ragePct = actor.kind === 'hero' ? Math.max(0, Math.min(100, Math.round((actor.rage / 150) * 100))) : 0;
              return `
        <div class="battle-actor-box">
          <div class="battle-actor-portrait ${actor.kind === 'pet' ? 'pet-mode' : ''}">
            <img src="/assets/sprites/${actor.speciesId === 'diting' && actor.name.includes('超级') ? 'pet_super_diting' : actor.spriteKey}.png" alt="${escapeHtml(actor.name)}" />
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;min-width:124px;font-variant-numeric:tabular-nums;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:5px;">
              <span style="font-size:12px;font-weight:900;color:#f6dc96;white-space:nowrap;">[${ui.selectedSlotIndex + 1}] ${escapeHtml(actor.name)}</span>
              ${actor.kind === 'hero' ? `<span style="font-size:10px;font-weight:900;color:#f2c96b;">怒${actor.rage}</span>` : ''}
            </div>
            <div class="actor-mini-bars">
              <div class="actor-bar-row" title="气血 ${actor.hp}/${actor.stats.maxHp}"><span style="color:#65d49c;">血</span><div class="mini-bar"><div style="width:${hpPct}%;background:linear-gradient(90deg,#2d9666,#53cf95);"></div></div><span class="actor-bar-num">${actor.hp}</span></div>
              <div class="actor-bar-row" title="法力 ${actor.mp}/${actor.stats.maxMp}"><span style="color:#7ac4e6;">蓝</span><div class="mini-bar thin"><div style="width:${mpPct}%;background:linear-gradient(90deg,#3783b5,#6bc0e8);"></div></div><span class="actor-bar-num">${actor.mp}</span></div>
              ${actor.kind === 'hero' ? `<div class="actor-bar-row" title="愤怒 ${actor.rage}/150"><span style="color:#f2c96b;">怒</span><div class="mini-bar thin"><div style="width:${ragePct}%;background:linear-gradient(90deg,#c98c2b,#f6dc96);"></div></div><span class="actor-bar-num">${actor.rage}</span></div>` : ''}
            </div>
            <div style="display:flex;gap:4px;">
              <button class="btn btn-sm ${ui.commandingKind === 'hero' ? 'btn-gold' : ''}" data-cmd-kind="hero" style="padding:1.5px 8px;font-size:10px;">人物</button>
              <button class="btn btn-sm ${ui.commandingKind === 'pet' ? 'btn-gold' : ''}" data-cmd-kind="pet" ${!petUnit?.alive ? 'disabled' : ''} style="padding:1.5px 8px;font-size:10px;">宝宝</button>
            </div>
          </div>
        </div>
      `;
            })()
          : ''
      }

      <div class="skill-hotbar">
        ${skillButtons}

        <button class="hotbar-icon-btn ${isSelected('attack') ? 'active' : ''}" data-pick-action="attack" title="普通物理攻击">
          ${getBattleActionIconSvg('attack', 36)}
          <span class="hb-name">普攻</span>
        </button>

        <button class="hotbar-icon-btn ${isSelected('defend') ? 'active' : ''}" data-pick-action="defend" title="防御减伤">
          ${getBattleActionIconSvg('defend', 36)}
          <span class="hb-name">防御</span>
        </button>

        ${
          actor?.kind === 'hero'
            ? `
          <button class="hotbar-icon-btn ${ui.itemMenuOpen ? 'active' : ''}" id="btn-toggle-pills" title="药品补给">
            ${getBattleActionIconSvg('pill', 36)}
            <span class="hb-name">药品</span>
          </button>
          <button class="hotbar-icon-btn ${ui.summonMenuOpen ? 'active' : ''}" id="btn-toggle-summon" title="战中召唤替补宝宝" ${backupPets.length === 0 ? 'disabled' : ''}>
            ${getSummonHotbarSvg(36)}
            <span class="hb-name" style="color:#f3d58d;">召唤</span>
          </button>
        `
            : ''
        }

        ${
          actor?.kind === 'hero' && hasCapturable
            ? `
          <button class="hotbar-icon-btn ${isSelected('capture') ? 'active' : ''}" data-pick-action="capture" title="捕捉野生宝宝">
            ${getBattleActionIconSvg('capture', 36)}
            <span class="hb-name" style="color:#e8c370;">捕捉</span>
          </button>
        `
            : ''
        }
      </div>

      <div style="display:flex;flex-direction:column;gap:5px;flex-shrink:0;">
        <button class="btn btn-execute-imperial" id="btn-execute-turn" ${ui.battleBusy || session?.finished ? 'disabled' : ''} style="padding:6px 12px;font-size:13px;width:184px;">
          ${getHudControlSvg('strike', 15)} ${ui.battleBusy ? '战局演算中' : `开打 (${orderedCount}/${aliveAllyCount})`} <kbd class="tang-kbd gold">Space</kbd>
        </button>
        <div class="battle-tactical-grid">
          ${
            Object.keys(ui.lastTurnOrders).length > 0
              ? `<button class="btn btn-sm btn-purple" id="btn-repeat-orders" ${ui.battleBusy || session?.finished ? 'disabled' : ''} title="快捷键 R：一键复刻上回合操作并开打">${getHudControlSvg('repeat', 11)} 重复 <kbd class="tang-kbd">R</kbd></button>`
              : `<button class="btn btn-sm ${ui.emoteMenuOpen ? 'btn-gold' : ''}" id="btn-toggle-emote" title="战中发送经典梦幻包子表情">${getHudControlSvg('emote', 11)} #24</button>`
          }
          <button class="btn btn-sm" id="btn-all-defend" ${ui.battleBusy || session?.finished ? 'disabled' : ''} title="快捷键 D：全队 10 单位防御抗伤害并执行本回合！">${getHudControlSvg('shield', 11)} 全防 <kbd class="tang-kbd">D</kbd></button>
          <button class="btn btn-sm ${ui.autoChainBattle ? 'btn-jade' : ''}" id="btn-toggle-chain-battle" title="开启后胜利自动 1.6 秒无缝连战下一关">${getHudControlSvg('chain', 11)} ${ui.autoChainBattle ? '连开' : '连战'}</button>
          <button class="btn btn-sm ${state.autoCastStunts !== false ? 'btn-gold' : ''}" id="btn-toggle-auto-stunts" title="自动战斗时怒气足够自动施放罗汉/晶清/破血/慈航！">${getHudControlSvg('ai', 11)} ${state.autoCastStunts !== false ? '特技' : 'AI关'}</button>
          <button class="btn btn-sm ${ui.dpsPopoverOpen ? 'btn-gold' : ''}" id="btn-toggle-dps" title="实时查看本场战斗五开输出与治疗贡献榜！">${getHudControlSvg('report', 11)} 战报</button>
          ${
            Object.keys(ui.lastTurnOrders).length > 0
              ? `<button class="btn btn-sm ${ui.emoteMenuOpen ? 'btn-gold' : ''}" id="btn-toggle-emote" title="战中发送经典梦幻包子表情">${getHudControlSvg('emote', 11)} #24</button>`
              : `<button class="btn btn-sm" id="btn-leave-battle-mini" onclick="document.getElementById('btn-leave-battle')?.click()" title="撤退返回大世界">${getHudControlSvg('back', 11)} 撤退</button>`
          }
        </div>
      </div>

      ${
        ui.dpsPopoverOpen && session
          ? (() => {
              const rows = Object.values(session.combatMetrics ?? {})
                .filter((m) => m.side === 'ally')
                .map((m) => ({ ...m, score: m.dmg + Math.round(m.heal * 1.15) + m.seals * 900 }))
                .sort((a, b) => b.score - a.score)
                .slice(0, 5);
              const topSc = Math.max(1, rows[0]?.score ?? 1);
              return `
                <div id="live-battle-dps-panel" class="battle-popover-card" style="right:12px;width:308px;padding:10px 12px;">
                  <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:900;color:#f3d58d;margin-bottom:7px;"><span class="tang-seal gold">榜</span><span>实时战报 · 第 ${session.turn} 回合贡献 Top 5</span></div>
                  ${rows
                    .map((r, i) => {
                      const pct = Math.max(8, Math.round((r.score / topSc) * 100));
                      const spKey = r.name.includes('超级') && r.spriteKey === 'pet_diting' ? 'pet_super_diting' : r.spriteKey;
                      return `
                        <div style="display:flex;align-items:center;gap:7px;margin-bottom:5px;">
                          <img src="/assets/sprites/${spKey}.png" style="width:26px;height:26px;object-fit:cover;object-position:50% 14%;border-radius:6px;border:1px solid rgba(214,174,98,0.44);background:rgba(20,14,16,0.9);" />
                          <div style="flex:1;min-width:0;">
                            <div style="display:flex;justify-content:space-between;font-size:10.5px;">
                              <span style="font-weight:900;color:${i === 0 ? '#f6dc96' : '#f4ead6'};">${escapeHtml(r.name)}</span>
                              <span style="color:#e8c370;font-weight:800;">伤${r.dmg.toLocaleString()}${r.heal > 0 ? ` 疗${r.heal}` : ''}</span>
                            </div>
                            <div style="height:5px;border-radius:3px;background:#261d1d;overflow:hidden;margin-top:2px;">
                              <div style="height:100%;width:${pct}%;background:${i === 0 ? 'linear-gradient(90deg,#c98c2b,#f6dc96)' : '#46b28a'};"></div>
                            </div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `;
            })()
          : ''
      }

      ${
        ui.emoteMenuOpen
          ? `
        <div class="battle-popover-card" style="right:12px;display:flex;gap:5px;padding:8px 10px;flex-wrap:wrap;max-width:430px;">
          ${Object.values(BAOZI_EMOTES)
            .map(
              (em) => `<button class="btn btn-sm" data-send-emote="${em.id}:one" style="background:#f8eed6;color:#2a1712;border-color:#c89436;font-weight:900;padding:3px 7px;">${em.face} ${em.code}</button>`
            )
            .join('')}
          <button class="btn btn-sm btn-gold" data-send-emote="e18:all" style="padding:3px 8px;">五开齐喊#18</button>
        </div>
      `
          : ''
      }

      ${
        ui.itemMenuOpen && actor?.kind === 'hero'
          ? `
        <div class="battle-popover-card" style="bottom:84px;right:135px;display:flex;gap:6px;padding:8px;">
          <button class="btn btn-sm btn-jade" data-pick-action="item:hpPill" ${state.inventory.hpPills <= 0 ? 'disabled' : ''}>金香玉 (${state.inventory.hpPills})</button>
          <button class="btn btn-sm" data-pick-action="item:mpPill" ${state.inventory.mpPills <= 0 ? 'disabled' : ''}>蛇胆酒+怒 (${state.inventory.mpPills})</button>
          <button class="btn btn-sm btn-gold" data-pick-action="item:revivePill" ${state.inventory.revivePills <= 0 ? 'disabled' : ''}>九转复活 (${state.inventory.revivePills})</button>
          <button class="btn btn-sm btn-purple" data-pick-action="item:cleansePill" ${state.inventory.cleansePills <= 0 ? 'disabled' : ''}>五龙解封 (${state.inventory.cleansePills})</button>
        </div>
      `
          : ''
      }

      ${
        ui.summonMenuOpen && actor?.kind === 'hero'
          ? `
        <div class="battle-popover-card" style="bottom:84px;right:125px;display:flex;gap:7px;padding:9px;max-width:560px;overflow-x:auto;">
          ${backupPets
            .slice(0, 8)
            .map((p) => {
              const spKey = getPetSpriteKey(p);
              return `
                <button class="book-tile-btn" data-summon-pet="${p.uid}" style="min-width:74px;">
                  <div class="model-plinth-wrap" style="width:46px;height:46px;margin:0 auto;">
                    <span class="model-plinth-shadow" style="width:74%;height:8px;"></span>
                    <img src="/assets/sprites/${spKey}.png" style="position:relative;z-index:2;width:42px;height:42px;object-fit:contain;margin-bottom:2px;" />
                  </div>
                  <span class="skill-slot-caption">${escapeHtml(p.name)}</span>
                  <span style="font-size:9.5px;color:#f3d58d;">${p.skills.length}技</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : ''
      }
    </div>

    ${
      ui.victorySummary
        ? `
      <div class="battle-victory-modal">
        <div class="victory-box ${ui.victorySummary.victory ? '' : 'defeat'}">
          <span class="tang-corner tl"></span>
          <span class="tang-corner tr"></span>
          <span class="tang-corner bl"></span>
          <span class="tang-corner br"></span>
          <div style="display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 8px;">
            <span class="window-title-seal" style="width:28px;height:28px;font-size:15px;">${ui.victorySummary.victory ? '捷' : '退'}</span>
            <h2 style="margin:0;font-size:24px;font-family:'KaiTi','STKaiti',serif;letter-spacing:1.2px;color:${ui.victorySummary.victory ? '#f6dc96' : '#e47a70'};">
              ${
                ui.victorySummary.worldBossGrade
                  ? `蚩尤评级 · ${ui.victorySummary.worldBossGrade} · ${ui.victorySummary.worldBossTitle}`
                  : ui.victorySummary.victory
                  ? ui.victorySummary.zhuaguiRingCleared === 10
                    ? '第十环抓鬼大满贯'
                    : '战斗大捷'
                  : '惜败撤退'
              }
            </h2>
          </div>
          ${
            typeof ui.victorySummary.worldBossDamage === 'number'
              ? `<div style="font-size:17px;font-weight:900;color:#f3d58d;margin-bottom:4px;">五回合累计总伤 · ${ui.victorySummary.worldBossDamage.toLocaleString()}</div>`
              : ''
          }
          ${
            ui.victorySummary.victory
              ? `
            <div style="display:flex;justify-content:center;gap:18px;margin:10px 0;font-weight:900;font-size:15.5px;font-variant-numeric:tabular-nums;">
              <span style="color:#f3d58d;">银两 +${formatSilver(ui.victorySummary.silver)}</span>
              <span style="color:#63cfa7;">经验 +${ui.victorySummary.exp.toLocaleString()}</span>
            </div>
            ${
              ui.victorySummary.mvpRows && ui.victorySummary.mvpRows.length > 0
                ? (() => {
                    const topScore = Math.max(1, ui.victorySummary.mvpRows[0].score);
                    return `
                      <div class="mvp-chart-box">
                        <div style="font-size:12px;font-weight:900;color:#f3d58d;margin-bottom:7px;letter-spacing:0.4px;">五开战报 · 输出与辅助贡献榜</div>
                        ${ui.victorySummary.mvpRows
                          .map((r, idx) => {
                            const pct = Math.max(8, Math.round((r.score / topScore) * 100));
                            const isHealDominant = r.heal > r.dmg;
                            const parts: string[] = [];
                            if (r.dmg > 0) parts.push(`伤 ${r.dmg.toLocaleString()}`);
                            if (r.heal > 0) parts.push(`疗 ${r.heal.toLocaleString()}`);
                            if (r.seals > 0) parts.push(`封 ${r.seals}次`);
                            const mvpSpKey = r.name.includes('超级') && r.spriteKey === 'pet_diting' ? 'pet_super_diting' : r.spriteKey;
                            return `
                              <div class="mvp-row">
                                <img src="/assets/sprites/${mvpSpKey}.png" />
                                <div style="flex:1;min-width:0;">
                                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-variant-numeric:tabular-nums;">
                                    <span style="font-weight:900;color:${idx === 0 ? '#f6dc96' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                                      ${escapeHtml(r.name)}${idx === 0 ? `<span class="mvp-crown-pill">首功 MVP</span>` : ''}
                                    </span>
                                    <span style="color:${isHealDominant ? '#63cfa7' : '#e8c370'};font-weight:800;font-size:11px;">${parts.join(' · ')}</span>
                                  </div>
                                  <div class="mvp-bar-bg"><div class="mvp-bar-fill ${isHealDominant ? 'heal' : ''}" style="width:${pct}%;"></div></div>
                                </div>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                    `;
                  })()
                : ''
            }
            <div style="background:rgba(16,12,14,0.82);border:1px solid rgba(214,174,98,0.34);border-radius:10px;padding:10px 14px;text-align:left;font-size:12.5px;margin:10px 0;">
              ${ui.victorySummary.drops
                .map((d) => `<div class="victory-drop-row"><span class="victory-drop-diamond">◆</span><span>${escapeHtml(stripUiEmoji(d))}</span></div>`)
                .join('')}
            </div>
          `
              : `<div style="color:#c9b89c;font-size:13px;margin:10px 0;">回长安炼全红神宠、贴变身卡或鉴 150 级神兵后再来挑战。</div>`
          }
          ${
            ui.victorySummary.captured.length > 0
              ? `<div style="color:#f3d58d;font-weight:800;font-size:13px;margin-bottom:10px;">捕获召唤兽：${ui.victorySummary.captured.map((p) => `${p.name}(${p.skills.length}技)`).join('、')}</div>`
              : ''
          }
          <div style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap;">
            ${
              ui.victorySummary.victory && ui.victorySummary.damingFloorCleared && ui.victorySummary.damingFloorCleared < 12
                ? `<button class="btn btn-gold" data-launch-encounter="daming_${ui.victorySummary.damingFloorCleared + 1}">乘胜登阶：大明宫第 ${ui.victorySummary.damingFloorCleared + 1}/12 重</button>`
                : ui.victorySummary.victory && ui.victorySummary.chiefNextEncounterId
                ? `<button class="btn btn-gold" data-launch-encounter="${ui.victorySummary.chiefNextEncounterId}">乘胜夺魁：挑战下一座门派首席宝座</button>`
                : ui.victorySummary.victory && ui.victorySummary.dishaStarCleared && ui.victorySummary.dishaStarCleared < 7
                ? `<button class="btn btn-gold" data-launch-encounter="disha_${ui.victorySummary.dishaStarCleared + 1}">乘胜破阵：挑战 ${ui.victorySummary.dishaStarCleared + 1}★ 地煞</button>`
                : ui.victorySummary.victory && ui.victorySummary.biwuRoundCleared && ui.victorySummary.biwuRoundCleared < 3
                ? `<button class="btn btn-gold" data-launch-encounter="${ui.victorySummary.biwuRoundCleared === 1 ? 'biwu_sf' : 'biwu_final'}">乘胜晋级：${ui.victorySummary.biwuRoundCleared === 1 ? '四强半决赛' : '武状元总决赛'}</button>`
                : ui.victorySummary.victory && ui.victorySummary.jianhuiNewRating
                ? `<button class="btn btn-purple" data-launch-encounter="jianhui_ranked">继续匹配剑会排位 (${ui.victorySummary.jianhuiNewRating}分)</button>`
                : ui.victorySummary.victory && typeof ui.victorySummary.banditRaidRemaining === 'number' && ui.victorySummary.banditRaidRemaining > 0
                ? `<button class="btn btn-crimson" data-launch-encounter="bandit_raider">乘胜清剿剩余强盗 (${ui.victorySummary.banditRaidRemaining}/3)</button>`
                : ui.victorySummary.victory && ui.victorySummary.guildWarNextNodeId
                ? `<button class="btn btn-gold" data-launch-encounter="${ui.victorySummary.guildWarNextNodeId}">乘胜进军下一路帮战要塞</button>`
                : ui.victorySummary.victory && ui.victorySummary.shengsijieFloorCleared && ui.victorySummary.shengsijieFloorCleared < 9
                ? `<button class="btn btn-gold" data-launch-encounter="shengsijie_${ui.victorySummary.shengsijieFloorCleared + 1}">乘胜登塔：生死劫第 ${ui.victorySummary.shengsijieFloorCleared + 1}/9 关</button>`
                : ui.victorySummary.victory && ui.victorySummary.mazeFloorCleared
                ? `<button class="btn btn-purple" id="btn-victory-next-maze">踏入第 ${ui.victorySummary.mazeFloorCleared + 1} 层迷宫</button>`
                : ui.victorySummary.victory && ui.victorySummary.dungeonId && ui.victorySummary.dungeonStageCleared && ui.victorySummary.dungeonStageCleared < 3
                ? `<button class="btn btn-gold" data-launch-encounter="dungeon_${ui.victorySummary.dungeonId}_${ui.victorySummary.dungeonStageCleared + 1}">乘胜追击：副本第 ${ui.victorySummary.dungeonStageCleared + 1}/3 关</button>`
                : ui.victorySummary.victory && ui.victorySummary.chuangguanWaveCleared && ui.victorySummary.chuangguanWaveCleared < 5
                ? `<button class="btn btn-gold" id="btn-next-chuangguan" data-next-wave="${ui.victorySummary.chuangguanWaveCleared + 1}">极速闯第 ${ui.victorySummary.chuangguanWaveCleared + 1}/5 关</button>`
                : ui.victorySummary.victory && ui.victorySummary.arenaTierCleared && ui.victorySummary.arenaTierCleared < 5
                ? `<button class="btn btn-gold" data-launch-encounter="arena_${ui.victorySummary.arenaTierCleared + 1}">乘胜追击：武神坛第 ${ui.victorySummary.arenaTierCleared + 1} 阶</button>`
                : ui.victorySummary.victory && ui.victorySummary.petArenaTierCleared && ui.victorySummary.petArenaTierCleared < 5
                ? `<button class="btn btn-gold" data-launch-encounter="pet_arena_${ui.victorySummary.petArenaTierCleared + 1}">乘胜挑战：斗兽台第 ${ui.victorySummary.petArenaTierCleared + 1} 阶</button>`
                : ui.victorySummary.victory && ui.victorySummary.starCleared && ui.victorySummary.starCleared < 12
                ? `<button class="btn btn-purple" data-launch-encounter="tianxing_${ui.victorySummary.starCleared + 1}">乘胜追击：挑战 ${CELESTIAL_STARS[ui.victorySummary.starCleared]?.name ?? '下一星'}</button>`
                : ui.victorySummary.zhuaguiRingCleared
                ? `<button class="btn btn-gold" id="btn-next-zhuagui">下一环抓鬼</button>`
                : `<button class="btn btn-gold" id="btn-battle-again">再战一局</button>`
            }
            <button class="btn" id="btn-return-world-after">返回大地图</button>
            ${ui.autoChainBattle ? `<button class="btn btn-crimson" id="btn-stop-chain-battle">停止自动连战</button>` : ''}
          </div>
          ${ui.autoChainBattle && ui.victorySummary.victory ? `<div style="margin-top:8px;font-size:12px;font-weight:900;color:#63cfa7;">五开自动连战运行中 · 1.6 秒后自动开启下一场激战</div>` : ''}
        </div>
      </div>
    `
        : ''
    }
  `;
}

function renderTopRightSquadStrip(): string {
  const session = ui.session;
  return `
    <div class="hud-top-right">
      <div class="squad-avatar-strip">
        ${state.heroes
          .map((h, idx) => {
            const hu = ui.mode === 'battle' ? session?.units.find((u) => u.battleId === `ally_hero_${idx}`) : undefined;
            const pu = ui.mode === 'battle' ? session?.units.find((u) => u.battleId === `ally_pet_${idx}`) : undefined;
            const hpPct = hu ? Math.round((hu.hp / Math.max(1, hu.stats.maxHp)) * 100) : 100;
            const mpPct = hu ? Math.round((hu.mp / Math.max(1, hu.stats.maxMp)) * 100) : 100;
            const ragePct = hu ? Math.round((hu.rage / 150) * 100) : 40;
            const ordered = hu ? Boolean(ui.playerOrders[hu.battleId]) : false;
            const active = ui.mode === 'battle' && ui.selectedSlotIndex === idx;
            const downed = Boolean(hu && !hu.alive);
            const lowHp = Boolean(hu && hu.alive && hpPct < 30);
            const sealed = Boolean(hu && hu.alive && hu.sealedTurns > 0);
            const resting = Boolean(hu && hu.alive && hu.restingTurns > 0);
            const luohan = Boolean(hu && hu.alive && hu.luohanTurns > 0);
            const rageReady = Boolean(hu && hu.alive && hu.rage >= 120);
            const schoolMono = h.school === 'datang' ? '唐' : h.school === 'longgong' ? '龙' : h.school === 'fangcun' ? '方' : h.school === 'huasheng' ? '化' : '魔';
            const card = TRANSFORM_CARDS[h.transformCard ?? 'none'];
            const pet = state.pets.find((p) => p.uid === h.activePetUid);
            return `
              <div class="hero-avatar-tile ${active ? 'active' : ''} ${ordered ? 'ordered' : ''} ${downed ? 'downed' : ''} ${lowHp ? 'low-hp' : ''} ${rageReady ? 'rage-ready' : ''}" data-avatar-hero="${idx}" title="${escapeHtml(h.name)} · ${h.schoolName} Lv.${h.level}${pet ? ` · 携宠 ${escapeHtml(pet.name)}` : ''}${card.id !== 'none' ? ` [${card.name}]` : ''}">
                <span class="avatar-key">${idx + 1}</span>
                ${
                  downed
                    ? `<span class="avatar-status-badge crimson">亡</span>`
                    : sealed
                    ? `<span class="avatar-status-badge gold">封</span>`
                    : resting
                    ? `<span class="avatar-status-badge bronze">休</span>`
                    : luohan
                    ? `<span class="avatar-status-badge jade">罗</span>`
                    : ui.mode === 'world'
                    ? `<span class="avatar-school-tag">${schoolMono}</span>`
                    : ''
                }
                ${pu ? `<span class="avatar-pet-pip ${pu.alive ? 'alive' : 'down'}" title="${pu.alive ? `出战神宠：${escapeHtml(pu.name)}` : '出战宠已飞离，可点击召唤替换'}"></span>` : ''}
                ${card.id !== 'none' ? `<span style="position:absolute;bottom:19px;right:4px;z-index:3;width:8px;height:8px;border-radius:50%;background:${card.badgeColor};border:1px solid #fdf3d7;box-shadow:0 0 4px rgba(0,0,0,0.8);"></span>` : ''}
                <div class="hero-portrait-frame">
                  <img src="/assets/sprites/${h.spriteKey}.png" alt="${escapeHtml(h.name)}" />
                </div>
                <div class="avatar-bars">
                  <div class="mini-bar"><div style="width:${hpPct}%;background:linear-gradient(90deg,${hpPct < 30 ? '#b83228,#e05a4f' : '#2d9666,#53cf95'});"></div></div>
                  <div class="mini-bar thin"><div style="width:${mpPct}%;background:linear-gradient(90deg,#3783b5,#6bc0e8);"></div></div>
                  <div class="mini-bar thin"><div style="width:${ragePct}%;background:linear-gradient(90deg,#b87a1d,#f0c766);"></div></div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
      <div class="hud-audio-col">
        <button class="round-hud-btn ${sfx.bgmEnabled ? 'on' : ''}" id="btn-toggle-bgm" title="古风五声背景音乐开关" aria-label="背景音乐开关">${getHudControlSvg('bgm', 16)}</button>
        <button class="round-hud-btn ${!sfx.muted ? 'on' : ''}" id="btn-toggle-sfx" title="音效开关" aria-label="音效开关">${getHudControlSvg(sfx.muted ? 'sfx_off' : 'sfx_on', 16)}</button>
      </div>
    </div>
  `;
}

// ============================================================
// FLOATING GRAPHICAL MODAL WINDOWS
// ============================================================

function renderModalWindow(kind: Exclude<ModalKind, null>, animateIn = false): string {
  const seals: Record<Exclude<ModalKind, null>, string> = {
    worldmap: '旗',
    quests: '战',
    alchemy: '炼',
    forge: '铸',
    squad: '阁',
    treasure: '宝',
    ghostmarket: '市',
    powercheck: '脉',
  };
  const titles: Record<Exclude<ModalKind, null>, string> = {
    worldmap: '导标旗 · 七界舆图瞬移',
    quests: '三界历练 · 抓鬼副本与天罡生肖',
    alchemy: '八卦炼妖炉 · 召唤兽合宠与打书',
    forge: '长安打铁铺 · 军火打造与器灵符石',
    squad: '五开阁 · 纸娃娃、法宝殿与珍宝阁',
    treasure: '寻宝阁 · 鸿运转盘与长安紫气豪宅',
    ghostmarket: '长安鬼市 · 奇珍捡漏与神兽殿',
    powercheck: '五开战力诊所 · 十五维全景脉象',
  };

  let body = '';
  if (kind === 'worldmap') body = renderWorldMapModalBody();
  else if (kind === 'quests') body = renderQuestsModalBody();
  else if (kind === 'alchemy') body = renderAlchemyModalBody();
  else if (kind === 'forge') body = renderForgeModalBody();
  else if (kind === 'squad') body = renderSquadModalBody();
  else if (kind === 'treasure') body = renderTreasureModalBody();
  else if (kind === 'ghostmarket') body = renderGhostMarketModalBody();
  else if (kind === 'powercheck') body = renderPowerCheckModalBody();

  return `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="game-window ${animateIn ? 'animate-in' : ''}" onclick="event.stopPropagation()">
        <span class="tang-corner tl"></span>
        <span class="tang-corner tr"></span>
        <span class="tang-corner bl"></span>
        <span class="tang-corner br"></span>
        <div class="window-header">
          <div class="window-title">
            <span class="window-title-seal">${seals[kind]}</span>
            <span>${titles[kind]}</span>
          </div>
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="res-chip" title="银两">${getCurrencyMicroSvg('silver', 13)} ${formatSilver(state.inventory.silver)}</span>
            <span class="res-chip" title="超级金柳露">${getCurrencyMicroSvg('c66', 13)} ${state.inventory.c66}</span>
            <span class="res-chip" title="强化石">${getCurrencyMicroSvg('stone', 13)} ${state.inventory.enhanceStones}</span>
            <button class="window-close" id="btn-close-modal" aria-label="关闭窗口">✕</button>
          </div>
        </div>
        <div class="window-body">${body}</div>
      </div>
    </div>
  `;
}

function renderPowerCheckModalBody(): string {
  const chk = computePowerChecklist(state);
  const power = computeSquadPower(state);
  const lingshis = state.lingshis ?? [];
  const totalCbg =
    state.pets.reduce((s, p) => s + appraisePetCBG(p), 0) +
    state.equipments.reduce((s, e) => s + appraiseEquipmentCBG(e), 0) +
    lingshis.reduce((s, l) => s + appraiseLingShiCBG(l), 0) +
    getOwnedCostumesCBGValue(state) +
    getSwornCBGValue(state) +
    getRunestonesCBGValue(state) +
    getSpiritRingCBGValue(state) +
    getZhonglingCBGValue(state) +
    getHuashengCBGValue(state) +
    getShengSiJieCBGValue(state) +
    getSquadDyeThemeCBGValue(state) +
    getImmortalChildCBGValue(state) +
    getTier4FabaoCBGValue(state) +
    getCookingCBGValue(state) +
    getZodiacCBGValue(state) +
    getAntiquesCBGValue(state) +
    getBiwuCBGValue(state) +
    getPillAlchemyCBGValue(state) +
    getHonorHallCBGValue(state) +
    getDishaCBGValue(state);
  const r = 34;
  const circ = 2 * Math.PI * r;
  const dash = ((chk.overallPct / 100) * circ).toFixed(1);
  return `
    <div style="margin-bottom:13px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;box-shadow:inset 0 1px 0 rgba(248,224,166,0.18);font-variant-numeric:tabular-nums;">
      <div style="display:flex;align-items:center;gap:14px;">
        <svg width="84" height="84" viewBox="0 0 86 86">
          <circle class="svg-slow-spin" cx="43" cy="43" r="40" fill="none" stroke="rgba(232,195,112,0.32)" stroke-width="1.2" stroke-dasharray="4 4"/>
          <circle cx="43" cy="43" r="${r}" fill="rgba(20,14,16,0.92)" stroke="rgba(214,174,98,0.28)" stroke-width="7"/>
          <circle cx="43" cy="43" r="${r}" fill="none" stroke="${chk.overallPct >= 85 ? '#46b28a' : '#e8c370'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${dash} ${circ.toFixed(1)}" transform="rotate(-90 43 43)"/>
          <text x="43" y="48" text-anchor="middle" fill="#f3d58d" font-size="16" font-weight="900">${chk.overallPct}%</text>
        </svg>
        <div>
          <div style="font-size:16.5px;font-weight:900;color:#f3d58d;letter-spacing:0.4px;">五开全维度战力体检报告（当前总战力 ${power.toLocaleString()}）</div>
          <div style="font-size:12px;color:#dfd0b6;margin-top:3px;">藏宝阁全号总估价：<b style="color:#f3d58d;">¥${totalCbg.toLocaleString()}</b> ｜ 尚有 <b style="color:${chk.actionableCount > 0 ? '#e8c370' : '#46b28a'};">${chk.actionableCount}</b> 项高性价比提升/待领宝箱，点击卡片按钮一键直达！</div>
        </div>
      </div>
      <span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;padding:5px 11px;font-size:12px;border-color:rgba(232,195,112,0.65);">圆满度 ${chk.overallPct}%</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;">
      ${chk.items
        .map(
          (it) => `
        <div class="tang-card-hover" style="padding:10px;border-radius:10px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(19,14,16,0.98));border:1.5px solid ${it.done ? 'rgba(70,178,138,0.68)' : it.urgent ? 'rgba(232,195,112,0.78)' : 'rgba(214,174,98,0.34)'};display:flex;flex-direction:column;gap:6px;box-shadow:${it.urgent && !it.done ? '0 0 12px rgba(232,195,112,0.18)' : 'inset 0 1px 0 rgba(248,224,166,0.08)'};">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:5px;">
            <span style="width:26px;height:26px;border-radius:50%;background:${it.done ? 'rgba(34,88,68,0.85)' : it.urgent ? 'rgba(136,42,32,0.85)' : 'rgba(42,30,28,0.92)'};border:1.5px solid ${it.done ? '#63cfa7' : it.urgent ? '#f6dc96' : 'rgba(214,174,98,0.48)'};display:inline-flex;align-items:center;justify-content:center;font-family:'KaiTi','STKaiti',serif;font-size:13px;font-weight:900;color:${it.done ? '#e9fbf4' : '#f6dc96'};">${escapeHtml(it.title.slice(0, 1))}</span>
            <span style="font-size:10.5px;font-weight:900;color:${it.done ? '#63cfa7' : it.urgent ? '#f3d58d' : '#c9b89c'};background:rgba(16,12,14,0.88);padding:2px 6px;border-radius:6px;border:1px solid ${it.done ? 'rgba(70,178,138,0.5)' : 'rgba(214,174,98,0.34)'};">${it.pct}%</span>
          </div>
          <div style="font-size:12.5px;font-weight:900;color:#f4d892;">${escapeHtml(it.title)}</div>
          <div style="font-size:10.5px;color:#c9b89c;line-height:1.35;min-height:28px;">${escapeHtml(it.subtitle)}</div>
          <div style="height:5px;border-radius:3px;background:#120d0f;overflow:hidden;">
            <div style="height:100%;width:${it.pct}%;background:${it.done ? '#46b28a' : '#d8a441'};"></div>
          </div>
          ${
            it.quickAction === 'apply_talisman_186'
              ? `<button class="btn btn-sm btn-gold" data-apply-talismans="186" style="margin-top:auto;font-size:10.5px;padding:4px 5px;">${escapeHtml(it.ctaLabel)}</button>`
              : it.quickAction === 'claim_all_free_rewards'
              ? `<button class="btn btn-sm btn-gold" id="btn-claim-all-free-rewards" style="margin-top:auto;font-size:10.5px;padding:4px 5px;">${escapeHtml(it.ctaLabel)}</button>`
              : `<button class="btn btn-sm ${it.done ? '' : it.urgent ? 'btn-gold' : ''}" data-power-jump="${it.targetModal}:${it.targetTab}${it.targetSubMode ? `:${it.targetSubMode}` : ''}" style="margin-top:auto;font-size:10.5px;padding:4px 5px;">${escapeHtml(it.ctaLabel)}</button>`
          }
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderGhostMarketModalBody(): string {
  const doudou = state.inventory.shenDouDou ?? 0;
  const pct = Math.min(100, Math.round((doudou / 99) * 100));
  const antState = ensureAntiqueState(state);
  const antOwnedCnt = antState.ownedIds.length;
  const tabBar = `
    <div class="tang-modal-tabs">
      <button class="btn ${ui.ghostTab === 'market' ? 'btn-gold' : ''}" data-ghost-tab="market">鬼市阿织</button>
      <button class="btn ${ui.ghostTab === 'antique' ? 'btn-gold' : ''}" data-ghost-tab="antique">古玩鉴宝 (${antOwnedCnt}/8)</button>
      <button class="btn ${ui.ghostTab === 'shendoudou' ? 'btn-gold' : ''}" data-ghost-tab="shendoudou">神兽兜兜 (${doudou}/99)</button>
      <button class="btn ${ui.ghostTab === 'memory' ? 'btn-gold' : ''}" data-ghost-tab="memory">秘宝翻翻乐</button>
      <button class="btn ${ui.ghostTab === 'petarena' ? 'btn-gold' : ''}" data-ghost-tab="petarena">宠王斗兽台 (${state.stats.petArenaCleared ?? 0}/5)</button>
    </div>
  `;

  if (ui.ghostTab === 'antique') {
    const ownedSet = new Set(antState.ownedIds);
    const antCbg = getAntiquesCBGValue(state);
    const unopenedCnt = antState.crates.filter((c) => !c.opened).length;
    const bulkCost = (unopenedCnt > 0 ? unopenedCnt : 3) * 140000;
    const fullMuseum = antOwnedCnt >= TANG_ANTIQUES.length;
    return `
      ${tabBar}
      <div style="margin-bottom:12px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:16px;font-weight:900;color:#f3d58d;">盛唐长安古玩鉴宝阁 · 百宝博古架 (${antOwnedCnt}/8 国宝)</span>
            ${fullMuseum ? `<span class="tang-seal crimson">博物宗师</span>` : `<span class="tang-seal gold">保底 ${antState.pityCounter}/2</span>`}
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">开启长安西市古玩秘匣辨伪存真！真品永久入藏博古架增幅五开属性（估价 <b style="color:#f3d58d;">+¥${antCbg.toLocaleString()}</b>），重复真品高价拍卖 + 神兜兜，集齐 8 件触发 <b style="color:#63cfa7;">+3% 双攻气血</b> 宗师共鸣！</div>
        </div>
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
          <button class="btn btn-sm" id="btn-refresh-antiques">换一批秘匣</button>
          <button class="btn btn-gold" id="btn-appraise-all-crates" ${state.inventory.silver < bulkCost ? 'disabled' : ''}>${unopenedCnt > 0 ? `${unopenedCnt}匣齐鉴` : '新开三匣齐鉴'} (${Math.round(bulkCost / 10000)}万)</button>
        </div>
      </div>

      ${
        ui.antiqueLastMsg
          ? `<div style="margin-bottom:11px;padding:8px 12px;border-radius:9px;background:rgba(46,32,26,0.92);border:1px solid rgba(232,195,112,0.58);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.antiqueLastMsg))}</div>`
          : ''
      }

      <!-- 3 Sealed Rosewood Curio Crates -->
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:13px;">
        ${antState.crates
          .map((c) => {
            const relic = c.antiqueId ? TANG_ANTIQUES.find((a) => a.id === c.antiqueId) : undefined;
            return `
              <div class="tang-card-hover" style="padding:11px 12px;border-radius:10px;background:linear-gradient(180deg,rgba(36,26,25,0.95),rgba(19,14,16,0.98));border:1.5px solid ${c.opened ? (c.isAuthentic ? 'rgba(232,195,112,0.78)' : 'rgba(130,112,98,0.34)') : 'rgba(214,174,98,0.42)'};display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;">
                <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
                  <span style="font-size:11px;font-weight:800;color:#c9b89c;">秘匣 · ${['甲', '乙', '丙'][c.crateIndex]}</span>
                  ${
                    c.opened
                      ? c.isAuthentic
                        ? `<span class="tang-seal crimson">真品</span>`
                        : `<span style="font-size:10px;color:#9c8a7c;font-weight:800;">赝品已退</span>`
                      : `<span class="tang-seal gold">未开封</span>`
                  }
                </div>
                ${
                  c.opened && relic
                    ? getTangAntiqueSvg(relic.id, true, 60)
                    : getAntiqueCrateSvg(c.crateIndex, c.opened, c.isAuthentic, 60)
                }
                <div style="font-size:12.5px;font-weight:900;color:#f4d892;">${escapeHtml(c.provenance)}</div>
                <div style="font-size:11px;color:${c.opened && c.isAuthentic ? '#63cfa7' : '#b3a288'};min-height:28px;line-height:1.35;">
                  ${c.opened ? escapeHtml(c.resultText ?? '') : '红木封蜡旧匣，以琉璃镜鉴真伪（每3鉴必出未藏真品）'}
                </div>
                <button class="btn btn-sm" data-appraise-crate="${c.crateIndex}" ${c.opened || state.inventory.silver < c.price ? 'disabled' : ''} style="width:100%;margin-top:auto;">
                  ${c.opened ? '已鉴宝' : `琉璃镜开匣 (${Math.round(c.price / 10000)}万)`}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>

      <!-- 8-Niche Illuminated Mahogany Museum Cabinet (紫檀百宝博古架) -->
      <div style="padding:11px 12px;border-radius:11px;background:rgba(16,12,14,0.92);border:1.5px solid rgba(214,174,98,0.34);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;flex-wrap:wrap;gap:6px;">
          <span style="font-size:13px;font-weight:900;color:#f3d58d;">紫檀百宝博古架 · 盛唐八大传世国宝（累计鉴宝 ${antState.totalAppraised} 次 · 鉴真 ${antState.authenticHits} 件）</span>
          <span style="font-size:11px;color:${fullMuseum ? '#63cfa7' : '#c9b89c'};font-weight:800;">${fullMuseum ? '全藏共鸣已激活：双攻+3% · 气血+3%' : `再藏 ${8 - antOwnedCnt} 件触发大唐博物宗师共鸣 (+3%双攻血)`}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;">
          ${TANG_ANTIQUES.map((a) => {
            const owned = ownedSet.has(a.id);
            return `
              <div class="tang-card-hover" style="padding:9px 8px;border-radius:9px;background:linear-gradient(180deg,${owned ? 'rgba(42,30,26,0.96)' : 'rgba(24,18,20,0.88)'},rgba(16,12,14,0.98));border:1.5px solid ${owned ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.18)'};display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;">
                <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
                  <span style="font-size:10px;color:#b3a288;font-weight:800;">${a.dynastyTag}</span>
                  ${owned ? `<span class="tang-seal crimson">真品</span>` : `<span style="font-size:9.5px;color:#786858;font-weight:800;">未藏</span>`}
                </div>
                ${getTangAntiqueSvg(a.id, owned, 56)}
                <div style="font-size:12px;font-weight:900;color:${owned ? '#f6dc96' : '#8c7b6b'};">${a.name}</div>
                <div style="font-size:10.5px;font-weight:800;color:${owned ? '#63cfa7' : '#786858'};">${a.bonusLabel}</div>
                <div style="font-size:10px;color:${owned ? '#e8c370' : '#66584c'};font-weight:800;">藏宝阁 +¥${a.cbgValue.toLocaleString()}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (ui.ghostTab === 'petarena') {
    const lineup = getPetArenaLineupPets(state);
    const cleared = state.stats.petArenaCleared ?? 0;
    const allSortedPets = [...state.pets].sort((a, b) => appraisePetCBG(b) - appraisePetCBG(a));
    return `
      ${tabBar}
      <div style="margin-bottom:12px;padding:12px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">三界宠王斗兽台 · 纯召唤兽 3v3 实景擂台</span>
            <span class="tang-seal ${cleared >= 5 ? 'jade' : 'crimson'}">已制霸 ${cleared}/5 阶</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">精选 3 只最强炼妖/超级神兽登台 3v3 实景对决三界驯兽宗师！掉落神兜兜、高级红书与 140 灵饰。</div>
        </div>
        <span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;">神兜兜 · ${doudou} 枚</span>
      </div>

      <div style="margin-bottom:12px;padding:10px 12px;border-radius:11px;background:rgba(18,13,15,0.94);border:1px solid rgba(214,174,98,0.34);">
        <div style="font-size:12.5px;font-weight:900;color:#f3d58d;margin-bottom:8px;">我方 3v3 首发三圣兽阵容（可随时切换出战神宠）</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
          ${[0, 1, 2]
            .map((slotIdx) => {
              const p = lineup[slotIdx];
              const spriteKey = p ? getPetSpriteKey(p) : 'pet_paopao';
              const cbg = p ? appraisePetCBG(p) : 0;
              return `
                <div class="tang-card-hover" style="padding:9px 10px;border-radius:10px;background:linear-gradient(160deg,rgba(35,26,26,0.95),rgba(17,12,14,0.98));border:1.5px solid ${p?.advanced ? 'rgba(232,195,112,0.72)' : 'rgba(214,174,98,0.32)'};display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;align-items:center;gap:9px;">
                    <div class="model-plinth-wrap" style="width:56px;height:56px;margin:0;flex-shrink:0;">
                      <span class="model-plinth-shadow" style="height:8px;"></span>
                      <img src="/assets/sprites/${spriteKey}.png" style="position:relative;z-index:2;width:52px;height:52px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));" />
                    </div>
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:10px;font-weight:900;color:#c9b89c;">首发 ${slotIdx + 1} 号位</div>
                      <div style="font-size:13px;font-weight:900;color:#f6dc96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p ? escapeHtml(p.name) : '未选'}</div>
                      <div style="font-size:10.5px;color:#63cfa7;font-weight:800;">${p ? `${p.skills.length}技 · ¥${cbg.toLocaleString()}` : ''}</div>
                    </div>
                  </div>
                  <select data-pet-arena-slot="${slotIdx}" class="btn btn-sm" style="width:100%;background:#151012;color:#f3d58d;font-size:11px;padding:4px 6px;">
                    ${allSortedPets
                      .slice(0, 18)
                      .map((opt) => `<option value="${opt.uid}" ${p?.uid === opt.uid ? 'selected' : ''}>${escapeHtml(opt.name)} (${opt.skills.length}技 · ¥${appraisePetCBG(opt).toLocaleString()})</option>`)
                      .join('')}
                  </select>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;">
        ${PET_ARENA_TIERS.map((t) => {
          const done = cleared >= t.tier;
          const nextUp = cleared + 1 === t.tier;
          return `
            <div class="tang-card-hover" style="padding:10px 8px;border-radius:10px;background:linear-gradient(160deg,rgba(35,26,26,0.96),rgba(17,12,14,0.98));border:1.5px solid ${done ? 'rgba(70,178,138,0.68)' : nextUp ? 'rgba(232,195,112,0.84)' : 'rgba(214,174,98,0.28)'};display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;">
              <span class="tang-seal ${done ? 'jade' : nextUp ? 'crimson' : 'gold'}">第${t.tier}阶</span>
              <div style="font-size:13px;font-weight:900;color:#f6dc96;">${t.name}</div>
              <div style="display:flex;justify-content:center;gap:4px;margin:2px 0;">
                ${t.rivals
                  .map((rv) => {
                    const rsp = PET_SPECIES[rv.speciesId] ?? PET_SPECIES.paopao;
                    return `<div class="model-plinth-wrap" style="width:${rv.isBoss ? 48 : 42}px;height:${rv.isBoss ? 48 : 42}px;margin:0;" title="${escapeHtml(rv.name)}"><span class="model-plinth-shadow" style="width:76%;height:7px;"></span><img src="/assets/sprites/${rsp.spriteKey}.png" style="position:relative;z-index:2;width:${rv.isBoss ? 44 : 38}px;height:${rv.isBoss ? 44 : 38}px;object-fit:contain;margin-bottom:2px;${rv.isBoss ? 'filter:drop-shadow(0 2px 6px rgba(232,195,112,0.55));' : ''}" /></div>`;
                  })
                  .join('')}
              </div>
              <div style="font-size:10px;color:#b3a288;">Lv.${t.level} · 三圣兽敌阵</div>
              <div style="font-size:10px;color:#dfd0b6;line-height:1.35;min-height:28px;">${t.rewardNote}</div>
              <button class="btn btn-sm ${nextUp ? 'btn-gold' : ''}" data-launch-encounter="${t.id}" style="width:100%;margin-top:auto;">
                ${done ? '再战夺兜兜' : '3v3 开战'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (ui.ghostTab === 'memory') {
    if (!state.memoryGame || state.memoryGame.tiles.length !== 12) {
      state.memoryGame = createMemoryBoard(0);
    }
    const mg = state.memoryGame;
    const allCleared = mg.pairsMatched >= 6;
    return `
      ${tabBar}
      <div style="margin-bottom:11px;padding:12px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">盛唐三界秘宝翻翻乐</span>
            <span class="tang-seal ${allCleared ? 'jade' : 'gold'}">已配对 ${mg.pairsMatched}/6 · 满贯 ${mg.roundsCleared} 局</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">翻开相同神兽玉牌得银两/神兜兜/五宝/转盘券；全清 6 对额外赠 +58万银 + 高级藏宝图 + 神兜兜×8。</div>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button class="btn btn-sm" id="btn-memory-peek" ${allCleared || ui.memoryPeeking || state.inventory.silver < 80000 ? 'disabled' : ''} title="经典梦幻天眼通符：1.2 秒透视全部 12 枚玉牌图案">天眼通透视 (8万)</button>
          <button class="btn btn-sm btn-gold" id="btn-memory-new" ${state.inventory.silver < 150000 && !allCleared ? 'disabled' : ''}>${allCleared ? '免费开新局' : '重洗牌局 (15万)'}</button>
        </div>
      </div>
      ${
        ui.memoryLastMsg
          ? `<div style="margin-bottom:10px;padding:8px 12px;border-radius:9px;background:rgba(46,32,26,0.92);border:1px solid rgba(232,195,112,0.58);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.memoryLastMsg))}</div>`
          : ''
      }
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:860px;margin:0 auto;">
        ${mg.tiles
          .map((t) => {
            const def = MEMORY_PAIR_DEFS.find((d) => d.id === t.pairId) ?? MEMORY_PAIR_DEFS[0];
            const faceUp = t.matched || ui.memoryPeeking || ui.memoryFlipped.includes(t.index);
            if (!faceUp) {
              return `
                <button class="btn tang-board-tile interactive" data-memory-tile="${t.index}" style="min-height:116px;flex-direction:column;gap:5px;padding:10px;border-radius:11px;background:radial-gradient(circle at center,rgba(116,38,30,0.68),rgba(20,14,16,0.97));border:1.5px solid rgba(214,174,98,0.52);text-align:center;">
                  ${getPalaceLanternSvg(false, '', 40)}
                  <span style="font-size:12.5px;font-weight:900;color:#f6dc96;">秘宝玉牌 #${t.index + 1}</span>
                  <span style="font-size:10px;color:#c9b89c;">点击翻开寻对</span>
                </button>
              `;
            }
            return `
              <div class="tang-board-tile ${t.matched ? 'jackpot' : ''}" style="min-height:116px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:8px;border-radius:11px;background:linear-gradient(160deg,rgba(36,26,26,0.96),rgba(17,12,14,0.98));border:1.5px solid ${t.matched ? 'rgba(70,178,138,0.72)' : 'rgba(232,195,112,0.72)'};text-align:center;">
                <div class="model-plinth-wrap" style="width:68px;height:66px;">
                  <span class="model-plinth-shadow" style="height:9px;"></span>
                  <img src="/assets/sprites/${def.spriteKey}.png" style="position:relative;z-index:2;width:62px;height:62px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));" />
                </div>
                <div style="font-size:12.5px;font-weight:900;color:#f6dc96;">${def.name}</div>
                <div style="font-size:10px;font-weight:800;color:${t.matched ? '#63cfa7' : '#e8c370'};">${t.matched ? `已得 ${def.rewardLabel}` : def.rewardLabel}</div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (ui.ghostTab === 'shendoudou') {
    return `
      ${tabBar}
      <div style="margin-bottom:13px;padding:12px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">袁天罡 · 99 神兜兜永生超级神兽兑换殿</span>
              <span class="tang-seal ${doudou >= 99 ? 'jade' : 'gold'}">${doudou}/99 兜兜</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">集齐 99 枚神兜兜即可迎请 1.300 满成长 + 110 灵性进阶 + 专属特性 + 5 层满内丹永生超级神兽。</div>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-buy-doudou="15" ${state.inventory.silver < 360000 ? 'disabled' : ''}>购 15 兜兜 (36万)</button>
            <button class="btn btn-sm btn-gold" data-buy-doudou="99" ${state.inventory.silver < 2200000 ? 'disabled' : ''}>豪购 99 神兜兜箱 (220万)</button>
          </div>
        </div>
        <div style="margin-top:9px;display:flex;align-items:center;gap:10px;">
          <div style="flex:1;height:10px;border-radius:5px;background:#140f11;overflow:hidden;border:1px solid rgba(214,174,98,0.34);">
            <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#b87222,#e8c370,#46b28a);transition:width 0.3s ease;"></div>
          </div>
          <span style="font-size:12.5px;font-weight:900;color:${doudou >= 99 ? '#63cfa7' : '#f3d58d'};white-space:nowrap;">${doudou} / 99</span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;">
        ${SUPER_MYTHIC_EXCHANGES.map((m, idx) => {
          const traitDef = PET_TRAITS[m.trait];
          const coreDef = PET_INNER_CORES[m.innerCoreId];
          const displaySprite = m.id === 'super_diting' ? 'pet_super_diting' : m.spriteKey;
          return `
            <div class="tang-card-hover" style="padding:11px 9px;border-radius:11px;background:linear-gradient(180deg,rgba(35,26,26,0.96),rgba(17,12,14,0.98));border:1.5px solid ${doudou >= 99 ? 'rgba(232,195,112,0.78)' : 'rgba(214,174,98,0.3)'};display:flex;flex-direction:column;gap:6px;text-align:center;">
              <span class="tang-seal gold" style="align-self:center;">${m.roleTag}</span>
              <div class="model-plinth-wrap" style="width:94px;height:92px;">
                <span class="mythic-exchange-halo"></span>
                <span class="model-plinth-shadow"></span>
                <img class="mythic-exchange-img" src="/assets/sprites/${displaySprite}.png" style="position:relative;z-index:2;width:84px;height:84px;object-fit:contain;display:block;margin-bottom:4px;animation-delay:${(idx * 0.45).toFixed(2)}s;filter:drop-shadow(0 6px 10px rgba(0,0,0,0.68));" />
              </div>
              <div style="font-size:13.5px;font-weight:900;color:#f6dc96;">${m.name}</div>
              <div style="font-size:10px;color:#63cfa7;font-weight:800;">成长1.300 · ${traitDef.name} · ${coreDef.name}5层</div>
              <div style="display:flex;justify-content:center;gap:3px;flex-wrap:wrap;min-height:54px;">
                ${m.skills.slice(0, 8).map((sid) => getPetSkillIconSvg(sid, 24)).join('')}
              </div>
              <div style="font-size:10px;color:#c9b89c;line-height:1.35;min-height:42px;">${m.desc}</div>
              <button class="btn btn-sm ${doudou >= 99 ? 'btn-gold' : ''}" data-exchange-mythic="${m.id}" ${doudou < 99 ? 'disabled' : ''} style="margin-top:auto;font-size:11px;padding:6px 5px;">
                ${doudou >= 99 ? '99 神兜兜迎请' : `差 ${99 - doudou} 枚`}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return `
    ${tabBar}
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div class="model-plinth-wrap" style="width:76px;height:76px;margin:0;flex-shrink:0;">
          <span class="model-plinth-shadow"></span>
          <img src="/assets/sprites/npc_ghostmerchant.png" style="position:relative;z-index:2;width:72px;height:72px;object-fit:contain;margin-bottom:3px;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.72));" />
        </div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:16px;font-weight:900;color:#f3d58d;">鬼市阿织 · 长安子时特惠奇珍摊</span>
            <span class="tang-seal crimson">子时孤品</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">每批精选 6 件暗市奇珍：五折高级兽决、150 强化军火、140 灵饰、高图与多技变异胚！</div>
        </div>
      </div>
      <button class="btn btn-sm" id="btn-refresh-ghostmarket">刷新暗市货摊 (8万)</button>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px;">
      ${ui.ghostOffers
        .map((item) => {
          let thumb = '';
          if (item.kind === 'book') thumb = getPetSkillIconSvg(item.payload, 54);
          else if (item.kind === 'equip150') thumb = getEquipmentTileSvg({ slot: item.payload as EquipSlot, level: 150, identified: false }, 54);
          else if (item.kind === 'lingshi140') thumb = getLingShiTileSvg({ slot: item.payload as LingShiSlot, level: 140, identified: false }, 54);
          else if (item.kind === 'pet' && item.spriteKey) thumb = `<div class="model-plinth-wrap" style="width:60px;height:60px;margin:0;"><span class="model-plinth-shadow" style="width:76%;height:9px;"></span><img src="/assets/sprites/${item.spriteKey}.png" style="position:relative;z-index:2;width:56px;height:56px;object-fit:contain;margin-bottom:2px;" /></div>`;
          else if (item.kind === 'highmap') thumb = getDockEmblemSvg('treasure', 52);
          else thumb = getDockEmblemSvg('ghostmarket', 52);

          return `
            <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid ${item.sold ? 'rgba(214,174,98,0.16)' : item.kind === 'pet' ? 'rgba(232,195,112,0.72)' : 'rgba(214,174,98,0.36)'};border-radius:11px;padding:12px;display:flex;flex-direction:column;gap:8px;opacity:${item.sold ? '0.54' : '1'};">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="flex-shrink:0;">${thumb}</div>
                <div style="flex:1;min-width:0;">
                  <span class="tang-seal ${item.kind === 'pet' ? 'crimson' : 'gold'}">${escapeHtml(item.tag)}</span>
                  <div style="font-size:13.5px;font-weight:900;color:#f6dc96;margin-top:4px;">${escapeHtml(item.title)}</div>
                </div>
              </div>
              <div style="font-size:11.5px;color:#c9b89c;line-height:1.45;min-height:34px;">${escapeHtml(item.subtitle)}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:6px;border-top:1px solid rgba(214,174,98,0.16);">
                <div>
                  <span style="font-size:14px;font-weight:900;color:#f3d58d;">${formatSilver(item.price)}</span>
                  <span style="font-size:11px;color:#8c7b6b;text-decoration:line-through;margin-left:5px;">${formatSilver(item.originalPrice)}</span>
                </div>
                <button class="btn btn-sm" data-buy-ghost="${item.id}" ${item.sold ? 'disabled' : ''}>
                  ${item.sold ? '已售罄' : '捡漏购入'}
                </button>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <!-- Wandering Daoist High Beast Book Blind Boxes -->
    <div style="margin-top:13px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(78,38,24,0.56),rgba(20,14,16,0.97));border:1.5px solid rgba(232,195,112,0.68);">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="model-plinth-wrap" style="width:60px;height:60px;margin:0;flex-shrink:0;">
            <span class="model-plinth-shadow" style="width:76%;height:9px;"></span>
            <img src="/assets/sprites/npc_taibai.png" style="position:relative;z-index:2;width:54px;height:54px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));" />
          </div>
          <div>
            <div style="font-size:15px;font-weight:900;color:#f3d58d;">云游道人限时驾临 · 高级兽决盲盒</div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">每本必出高级红书（高必/高偷/高魔心/高法暴/高神佑/四大法），16% 概率直出绝世神技【龙魂啸天】。</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm" data-daoist-pull="1">单抽高兽决 (38万)</button>
          <button class="btn btn-gold" data-daoist-pull="5">五连抽盲盒 (180万)</button>
        </div>
      </div>
      ${
        ui.lastDaoistPulls.length > 0
          ? `
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;justify-content:center;">
          ${ui.lastDaoistPulls
            .map((sid) => {
              const sk = PET_SKILLS[sid];
              const isMythic = sid === 'longhun_xiao';
              return `
                <div style="padding:7px 10px;border-radius:9px;background:${isMythic ? 'linear-gradient(135deg,rgba(128,44,32,0.82),rgba(48,30,18,0.94))' : 'rgba(20,14,16,0.92)'};border:1.5px solid ${isMythic ? '#ecc97b' : 'rgba(214,174,98,0.42)'};display:flex;flex-direction:column;align-items:center;gap:3px;min-width:86px;">
                  ${getPetSkillIconSvg(sid, 42)}
                  <span style="font-size:11.5px;font-weight:900;color:${isMythic ? '#f6dc96' : '#f4ead6'};">${sk?.name ?? sid}</span>
                  ${isMythic ? `<span class="tang-seal crimson">绝世神技</span>` : ''}
                </div>
              `;
            })
            .join('')}
        </div>
      `
          : ''
      }
    </div>
  `;
}

function renderTreasureModalBody(): string {
  const normalMaps = state.inventory.treasureMaps;
  const highMaps = state.inventory.highTreasureMaps ?? 0;
  const fiveT = state.inventory.fiveTreasures ?? 0;
  const tickets = state.inventory.wheelTickets ?? 0;

  const tabBar = `
    <div class="tang-modal-tabs">
      <button class="btn ${ui.treasureTab === 'maps' ? 'btn-gold' : ''}" data-treasure-tab="maps">五宝高图</button>
      <button class="btn ${ui.treasureTab === 'wheel' ? 'btn-gold' : ''}" data-treasure-tab="wheel">鸿运转盘 (${tickets}券)</button>
      <button class="btn ${ui.treasureTab === 'monopoly' ? 'btn-gold' : ''}" data-treasure-tab="monopoly">长安大富翁</button>
      <button class="btn ${ui.treasureTab === 'fishing' ? 'btn-gold' : ''}" data-treasure-tab="fishing">垂钓/寻珠</button>
      <button class="btn ${ui.treasureTab === 'estate' ? 'btn-gold' : ''}" data-treasure-tab="estate">紫气豪宅</button>
      <button class="btn ${ui.treasureTab === 'exam' ? 'btn-gold' : ''}" data-treasure-tab="exam">灯会/科举</button>
    </div>
  `;

  if (ui.treasureTab === 'fishing') {
    const pm = ensurePenglaiMining(state);
    const subModeBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.fishingSubMode === 'rod' ? 'active' : ''}" data-fishing-submode="rod">傲来海岸节奏垂钓</button>
          <button class="tang-subtab-btn ${ui.fishingSubMode === 'diving' ? 'active' : ''}" data-fishing-submode="diving">东海龙宫深海寻珠 (4×4)</button>
          <button class="tang-subtab-btn ${ui.fishingSubMode === 'mining' ? 'active' : ''}" data-fishing-submode="mining">蓬莱灵脉寻矿殿 (Lv.${pm.miningLevel}/10)</button>
        </div>
      </div>
    `;
    if (ui.fishingSubMode === 'mining') {
      const remCnt = pm.veins.filter((v) => !v.mined).length;
      const allMined = remCnt === 0;
      const bulkCost = (allMined ? 12 : remCnt) * 48000;
      const pmCbg = getPenglaiMiningCBGValue(state);
      const tierLabel: Record<string, string> = {
        pangu: '盘古神矿',
        jade_core: '五彩补天玉',
        stardust: '紫金星砂',
        mithril: '寒渊秘银',
        iron: '昆仑玄铁',
      };
      return `
        ${tabBar}
        ${subModeBar}
        <div style="margin-bottom:10px;padding:11px 14px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐蓬莱灵脉 · 十二玄矿寻灵殿</span>
              <span class="tang-seal ${pm.miningLevel >= 10 ? 'jade' : pm.miningLevel > 0 ? 'gold' : 'crimson'}">${pm.miningLevel >= 10 ? '天工宗师' : `寻脉 Lv.${pm.miningLevel}/10`}</span>
              <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${pmCbg.toLocaleString()} / +¥24,000</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;">
              每片灵脉必藏 <b style="color:#f6dc96;">1 处盘古神矿 (+95万·25石·6兜)</b> 与 2 处补天玉！永久增益：全队血防 <b style="color:#63cfa7;">+${(pm.miningLevel * 0.4).toFixed(1)}%</b> · 速度 <b style="color:#f6dc96;">+${pm.miningLevel * 4}</b>
            </div>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-gold" id="btn-mine-all-penglai" style="padding:8px 14px;font-weight:900;">
              ${allMined ? `探入新灵脉并五开齐采 (8折 ${formatSilver(bulkCost)})` : `五开齐采余矿 (${remCnt}处 · 8折 ${formatSilver(bulkCost)})`}
            </button>
            ${allMined ? `<button class="btn btn-sm" id="btn-reset-penglai-board" style="padding:8px 11px;">免费换新脉</button>` : ''}
          </div>
        </div>
        ${
          ui.lastMiningMsg
            ? `<div style="margin-bottom:9px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastMiningMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;">
          ${pm.veins
            .map((v) => {
              const isPangu = v.mined && v.tier === 'pangu';
              const isJade = v.mined && v.tier === 'jade_core';
              return `
                <button class="btn tang-board-tile ${v.mined ? (isPangu ? 'jackpot' : '') : 'interactive'}" data-mine-vein="${v.index}" ${v.mined ? 'disabled' : ''} style="padding:10px;border-radius:10px;background:${isPangu ? 'linear-gradient(160deg,rgba(108,34,26,0.72),rgba(20,14,16,0.98))' : isJade ? 'linear-gradient(160deg,rgba(28,58,46,0.66),rgba(18,13,15,0.97))' : 'linear-gradient(160deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98))'};border:1.5px solid ${isPangu ? '#f6dc96' : isJade ? 'rgba(99,207,167,0.72)' : v.mined ? 'rgba(214,174,98,0.34)' : 'rgba(214,174,98,0.28)'};display:flex;align-items:center;gap:9px;text-align:left;white-space:normal;">
                  ${getOreVeinCrystalSvg(v.tier, v.mined, 44)}
                  <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:3px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                      <span style="font-size:12px;font-weight:900;color:${isPangu ? '#f6dc96' : isJade ? '#63cfa7' : '#dfd0b6'};">${v.mined ? tierLabel[v.tier] : `蓬莱灵矿 #${v.index + 1}`}</span>
                      <span class="tang-seal ${isPangu ? 'crimson' : isJade ? 'jade' : 'gold'}">${v.mined ? '已采' : '待掘'}</span>
                    </div>
                    <div style="font-size:10px;color:${v.mined ? '#c9b89c' : '#b3a288'};line-height:1.35;">${v.mined ? escapeHtml(v.note ?? '已采空') : '点击探矿开采 (6万)'}</div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }
    if (ui.fishingSubMode === 'diving') {
      if (!state.seaDiving || state.seaDiving.shells.length !== 16) {
        state.seaDiving = createSeaDivingBoard(0, 0);
      }
      const sd = state.seaDiving;
      const kingFoundNow = Boolean(sd.shells[sd.kingIndex]?.opened);
      const openedCnt = sd.shells.filter((s) => s.opened).length;
      return `
        ${tabBar}
        ${subModeBar}
        <div style="padding:11px 14px;border-radius:12px;background:linear-gradient(135deg,rgba(24,56,74,0.72),rgba(20,14,16,0.96)),url('/assets/bg/map_longgong.png') center/cover no-repeat;border:1.5px solid rgba(232,195,112,0.68);margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">东海龙宫海底寻珠 · 4×4 沉船珊瑚宝礁</span>
              <span class="tang-seal gold">已开 ${openedCnt}/16 贝</span>
              <span class="tang-seal jade">夜明珠 ${sd.kingsFound} 颗</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">点击珊瑚巨贝寻宝（8万/贝），自带避水珠声呐播报距离【龙王夜明珠 (+120万+高图+8兜兜)】的精准格数。</div>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-gold" id="btn-dive-5x" ${state.inventory.silver < 350000 ? 'disabled' : ''}>避水珠五连潜 (35万)</button>
            <button class="btn btn-sm" id="btn-dive-new-reef" ${!kingFoundNow && state.inventory.silver < 100000 ? 'disabled' : ''}>${kingFoundNow ? '免费潜入下片宝礁' : '换片宝礁 (10万)'}</button>
          </div>
        </div>
        ${
          ui.seaDivingMsg
            ? `<div style="margin-bottom:9px;padding:7px 12px;border-radius:9px;background:rgba(42,32,26,0.9);border:1px solid rgba(232,195,112,0.58);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.seaDivingMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;max-width:860px;margin:0 auto;">
          ${sd.shells
            .map((sh) => {
              const isKing = sh.opened && sh.kind === 'pearl_king';
              return `
                <button class="btn tang-board-tile ${sh.opened ? (isKing ? 'jackpot' : '') : 'interactive'}" data-dive-shell="${sh.index}" ${sh.opened ? 'disabled' : ''} style="min-height:94px;flex-direction:column;gap:3px;padding:7px 6px;border-radius:11px;background:${isKing ? 'linear-gradient(155deg,rgba(128,74,22,0.72),rgba(20,14,16,0.97))' : sh.opened ? 'rgba(20,15,17,0.88)' : 'radial-gradient(circle at center,rgba(26,64,82,0.68),rgba(18,13,15,0.97))'};border:1.5px solid ${isKing ? '#ecc97b' : sh.opened ? 'rgba(214,174,98,0.22)' : 'rgba(108,180,216,0.48)'};text-align:center;">
                  ${getSeaShellSvg(sh.opened, sh.kind, 44)}
                  <span style="font-size:11px;font-weight:900;color:${isKing ? '#f6dc96' : sh.opened ? '#c9b89c' : '#dfd0b6'};">${sh.opened ? escapeHtml(sh.note ?? '已开启') : `深海巨贝 #${sh.index + 1}`}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }
    const fish = state.fishing ?? { caughtSpecies: [], totalCatches: 0, perfectCatches: 0 };
    const caughtCount = fish.caughtSpecies.length;
    const allCaught = caughtCount >= FISHING_SPECIES.length;
    const needlePct = Math.max(2, Math.min(98, ui.fishingNeedle)).toFixed(1);
    return `
      ${tabBar}
      ${subModeBar}
      <div style="display:grid;grid-template-columns:405px 1fr;gap:15px;align-items:stretch;">
        <div style="background:linear-gradient(180deg,#201a1c 0%,#130f11 100%);border:1.5px solid ${ui.fishingActive ? '#ecc97b' : 'rgba(214,174,98,0.52)'};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:9px;">
          <div style="position:relative;border-radius:11px;overflow:hidden;border:1px solid rgba(214,174,98,0.45);background:linear-gradient(180deg,rgba(34,25,25,0.52),rgba(20,15,17,0.88)),url('/assets/bg/map_donghai.png') center/cover no-repeat;">
            <svg width="100%" viewBox="0 0 386 218" xmlns="http://www.w3.org/2000/svg" style="display:block;">
              <defs>
                <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#1b5e7a" stop-opacity="0.4"/>
                  <stop offset="100%" stop-color="#132d3b" stop-opacity="0.88"/>
                </linearGradient>
              </defs>
              <!-- Distant Reefs & Dawn Sun + Water Reflection -->
              <circle cx="328" cy="36" r="24" fill="rgba(246,220,150,0.22)"/>
              <circle cx="328" cy="36" r="16" fill="#f6dc96" opacity="0.88"/>
              <path d="M0,104 Q95,92 192,102 T386,98 L386,218 L0,218 Z" fill="url(#seaGrad)"/>
              <path d="M312,106 L344,106 L362,216 L292,216 Z" fill="rgba(246,220,150,0.12)"/>
              <!-- Shimmering Waves -->
              <g class="fishing-wave-shimmer">
                <path d="M18,128 Q56,120 94,128 T170,128 T246,128 T322,128" fill="none" stroke="rgba(207,233,245,0.48)" stroke-width="2" stroke-linecap="round"/>
                <path d="M44,158 Q88,150 132,158 T220,158 T308,158 T372,158" fill="none" stroke="rgba(142,202,230,0.36)" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M298,122 L354,122 M306,136 L348,136 M314,152 L342,152" stroke="rgba(246,220,150,0.38)" stroke-width="1.6" stroke-linecap="round"/>
              </g>
              <!-- Glowing Swimming Fish Silhouettes under Water -->
              <g opacity="0.76">
                <ellipse cx="105" cy="176" rx="18" ry="7" fill="#f6dc96"/>
                <polygon points="84,176 72,169 72,183" fill="#d99a2e"/>
                <ellipse cx="288" cy="186" rx="15" ry="6" fill="#e67363"/>
                <polygon points="306,186 318,180 318,192" fill="#b83228"/>
                <ellipse cx="222" cy="144" rx="13" ry="5" fill="#63cfa7"/>
                <polygon points="207,144 198,139 198,149" fill="#46b28a"/>
              </g>
              <!-- Bamboo Fishing Rod & Line -->
              <path d="M10,218 Q48,118 176,34" fill="none" stroke="#c9852b" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M10,218 Q48,118 176,34" fill="none" stroke="#f6dc96" stroke-width="1.6" stroke-dasharray="14 10"/>
              <line x1="176" y1="34" x2="196" y2="128" stroke="#f4ead6" stroke-width="1.4" stroke-dasharray="${ui.fishingActive ? 'none' : '4 4'}"/>
              <!-- Bobbing Red-Gold Fishing Float -->
              <g id="fishing-float-g" transform="translate(0, 0)">
                <ellipse class="${ui.fishingActive ? 'fishing-float-ripple' : ''}" cx="196" cy="136" rx="22" ry="7" fill="none" stroke="${ui.fishingActive ? '#f6dc96' : '#63cfa7'}" stroke-width="2" opacity="0.85"/>
                <ellipse cx="196" cy="136" rx="34" ry="11" fill="none" stroke="rgba(246,220,150,0.38)" stroke-width="1.2"/>
                <rect x="193" y="112" width="6" height="22" rx="3" fill="#c93b32" stroke="#f6dc96" stroke-width="1.2"/>
                <circle cx="196" cy="112" r="4" fill="#f6dc96"/>
              </g>
              <rect x="12" y="10" width="144" height="24" rx="10" fill="rgba(20,14,16,0.88)" stroke="#e8c370" stroke-width="1.2"/>
              <text x="84" y="26" text-anchor="middle" fill="#f6dc96" font-size="11" font-weight="900">傲来海湾 · ${ui.fishingActive ? '鱼咬钩啦！' : '风平浪静'}</text>
            </svg>
          </div>

          <!-- Oscillating Golden Rhythm Catch Bar -->
          <div style="padding:9px 11px;border-radius:10px;background:rgba(20,15,17,0.92);border:1.5px solid rgba(214,174,98,0.45);">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;margin-bottom:6px;">
              <span style="color:#63cfa7;">黄金提竿节奏条</span>
              <span style="color:#f6dc96;">金区 40~60 = 完美出珍稀宝箱</span>
            </div>
            <div id="fishing-needle-bar" style="position:relative;height:24px;border-radius:12px;background:linear-gradient(90deg,#261d1c 0%,#261d1c 22%,#1e5c6b 22%,#1e5c6b 40%,#b88424 40%,#f6dc96 50%,#b88424 60%,#1e5c6b 60%,#1e5c6b 78%,#261d1c 78%,#261d1c 100%);border:2px solid rgba(232,195,112,0.58);overflow:visible;">
              <div style="position:absolute;left:40%;width:20%;top:0;bottom:0;border-left:2px dashed #fff;border-right:2px dashed #fff;pointer-events:none;"></div>
              <div id="fishing-needle-marker" style="position:absolute;top:-5px;bottom:-5px;width:9px;margin-left:-4.5px;left:${needlePct}%;border-radius:5px;background:#f6dc96;border:2px solid #151012;box-shadow:0 0 12px rgba(246,220,150,0.85);pointer-events:none;"></div>
            </div>
          </div>

          <div style="display:flex;gap:8px;">
            ${
              ui.fishingActive
                ? `<button class="btn btn-gold" id="btn-fishing-reel" style="flex:1.4;font-size:14px;">黄金提竿 (Space)</button>`
                : `<button class="btn btn-jade" id="btn-fishing-cast" style="flex:1.4;font-size:14px;">甩杆下钩 (免费)</button>`
            }
            <button class="btn" id="btn-fishing-boat5" ${state.inventory.silver < 120000 ? 'disabled' : ''} style="flex:1;font-size:12.5px;" title="花费 12 万包下东海渔船，瞬间收获 5 网极品海产！">
              渔船五连捕 (12万)
            </button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="padding:10px 13px;border-radius:11px;background:linear-gradient(135deg,rgba(24,56,70,0.58),rgba(20,14,16,0.96));border:1.5px solid ${allCaught ? '#ecc97b' : 'rgba(214,174,98,0.48)'};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:15px;font-weight:900;color:#f6dc96;">傲来渔获图鉴 (${caughtCount} / ${FISHING_SPECIES.length})</span>
                ${allCaught ? `<span class="tang-seal jade">傲来渔王</span>` : ''}
              </div>
              <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">累计垂钓 <b>${fish.totalCatches}</b> 竿 · 黄金完美提竿 <b style="color:#f6dc96;">${fish.perfectCatches}</b> 次 · ${allCaught ? '<b style="color:#63cfa7;">已解锁【傲来渔王】称号</b>' : '集齐 6 种渔获解锁【傲来渔王】绝版称号'}</div>
            </div>
          </div>

          ${
            ui.fishingLastMsg
              ? `<div style="padding:9px 12px;border-radius:10px;background:${ui.fishingLastQuality === 'perfect' ? 'linear-gradient(135deg,rgba(128,68,20,0.62),rgba(48,24,26,0.92))' : 'rgba(23,17,19,0.92)'};border:1.5px solid ${ui.fishingLastQuality === 'perfect' ? '#ecc97b' : 'rgba(214,174,98,0.48)'};display:flex;align-items:center;gap:10px;">
                  <span class="tang-seal ${ui.fishingLastQuality === 'perfect' ? 'crimson' : 'gold'}" style="width:30px;height:30px;font-size:15px;">渔</span>
                  <div style="font-size:12.5px;font-weight:900;color:#f6dc96;line-height:1.4;">${escapeHtml(stripUiEmoji(ui.fishingLastMsg))}</div>
                </div>`
              : `<div style="padding:9px 12px;border-radius:10px;background:rgba(23,17,19,0.88);border:1px dashed rgba(214,174,98,0.44);font-size:12px;color:#dfd0b6;">点击左侧<b>【甩杆下钩】</b>启动节奏光标，光标滑入中央金色区间时按<b>【黄金提竿】</b>或空格键，即可钓起<b>东海金龙鱼</b>与<b>沉底古宝箱</b>。</div>`
          }

          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;flex:1;">
            ${FISHING_SPECIES.map((sp) => {
              const owned = fish.caughtSpecies.includes(sp.id);
              return `
                <div class="tang-card-hover" style="padding:10px 8px;border-radius:11px;text-align:center;background:linear-gradient(180deg,rgba(34,25,25,0.95),rgba(19,14,16,0.98));border:1.5px solid ${owned ? sp.color : 'rgba(214,174,98,0.22)'};display:flex;flex-direction:column;align-items:center;gap:5px;">
                  <div style="width:42px;height:42px;border-radius:50%;background:radial-gradient(circle,${owned ? `${sp.color}42` : 'rgba(42,32,30,0.4)'} 0%,rgba(16,12,14,0.94) 76%);border:1.5px solid ${owned ? sp.color : 'rgba(214,174,98,0.22)'};display:flex;align-items:center;justify-content:center;font-family:'KaiTi','STKaiti',serif;font-size:19px;font-weight:900;color:${owned ? sp.color : '#6e5e50'};">${sp.name.slice(sp.name.length - 1)}</div>
                  <div style="font-size:13px;font-weight:900;color:${owned ? sp.color : '#8c7b6b'};">${sp.name}</div>
                  <span style="align-self:center;font-size:9.5px;font-weight:900;padding:1px 7px;border-radius:99px;background:rgba(23,17,19,0.85);color:${sp.color};border:1px solid ${sp.color}88;">${sp.rarity} · ${owned ? '✓ 已钓获' : '未收录'}</span>
                  <div style="font-size:10.5px;color:#e8c370;font-weight:800;margin-top:2px;">${sp.bonusLabel}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (ui.treasureTab === 'monopoly') {
    const mp = state.monopoly ?? { tileIndex: 0, laps: 0, totalRolls: 0 };
    const diceGlyphs = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    const posMap: Record<string, number> = {
      '0,0': 0, '0,1': 1, '0,2': 2, '0,3': 3, '0,4': 4,
      '1,4': 5, '2,4': 6, '3,4': 7,
      '4,4': 8, '4,3': 9, '4,2': 10, '4,1': 11, '4,0': 12,
      '3,0': 13, '2,0': 14, '1,0': 15,
    };
    const renderTile = (tIdx: number) => {
      const t = MONOPOLY_TILES[tIdx];
      const here = mp.tileIndex === tIdx;
      const tileGlyph = t.label.slice(0, 1);
      return `
        <div class="tang-card-hover ${here ? 'monopoly-tile-active' : ''}" style="position:relative;padding:6px 4px;border-radius:10px;text-align:center;background:${here ? 'linear-gradient(155deg,rgba(148,98,28,0.72),rgba(23,17,19,0.96))' : 'rgba(23,17,19,0.92)'};border:1.5px solid ${here ? '#f6dc96' : 'rgba(214,174,98,0.34)'};box-shadow:${here ? '0 0 16px rgba(232,195,112,0.45)' : 'none'};min-height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;">
          <span style="position:absolute;top:2px;left:5px;font-size:9px;color:#8c7b6b;font-weight:800;font-variant-numeric:tabular-nums;">${tIdx}</span>
          ${here ? `<span class="hero-tab-bust" style="width:36px;height:36px;border-color:#f6dc96;box-shadow:0 0 10px rgba(246,220,150,0.48);"><img src="/assets/sprites/hero_jianxia.png" /></span>` : `<span style="width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(145deg,rgba(156,102,32,0.42),rgba(32,20,18,0.95));border:1.2px solid rgba(232,195,112,0.68);font-family:'KaiTi','STKaiti',serif;font-size:14px;font-weight:900;color:#f6dc96;">${tileGlyph}</span>`}
          <span style="font-size:10.5px;font-weight:900;color:${here ? '#f6dc96' : '#dfd0b6'};white-space:nowrap;">${t.label}</span>
        </div>
      `;
    };
    const cells: string[] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (r >= 1 && r <= 3 && c >= 1 && c <= 3) {
          if (r === 1 && c === 1) {
            cells.push(`
              <div class="monopoly-center-stage" style="grid-column:2 / span 3;grid-row:2 / span 3;border-radius:12px;background:radial-gradient(circle at center,rgba(98,38,28,0.48),rgba(16,12,14,0.96));border:1.5px solid rgba(232,195,112,0.58);padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;">
                <div style="font-size:15px;font-weight:900;color:#f6dc96;font-family:'KaiTi','STKaiti',serif;">长安三界寻宝大富翁</div>
                <div style="display:flex;align-items:center;gap:12px;">
                  <span style="font-size:50px;line-height:1;color:#f6dc96;filter:drop-shadow(0 0 10px rgba(232,195,112,0.55));">${diceGlyphs[(ui.lastMonopolyDice - 1) % 6]}</span>
                  <div style="text-align:left;font-size:11.5px;color:#dfd0b6;">
                    <div>当前位置：<b style="color:#f6dc96;">第 ${mp.tileIndex} 格 (${MONOPOLY_TILES[mp.tileIndex].label})</b></div>
                    <div>绕圈次数：<b style="color:#63cfa7;">${mp.laps} 圈</b> · 已掷 ${mp.totalRolls} 次</div>
                    <div style="color:#e8c370;">每绕满 1 圈额外赠 <b>35万银 + 五宝×2</b></div>
                  </div>
                </div>
                ${
                  ui.lastMonopolyMsg
                    ? `<div style="padding:6px 10px;border-radius:9px;background:rgba(23,17,19,0.88);border:1px solid #e8c370;color:#f6dc96;font-size:11.5px;font-weight:800;width:100%;">${escapeHtml(stripUiEmoji(ui.lastMonopolyMsg))}</div>`
                    : `<div style="font-size:11.5px;color:#dfd0b6;">16 格全极品无惩罚：高红书、140灵饰、150神兵、变异神兽、百万龙库等你踩！</div>`
                }
                <div style="display:flex;gap:8px;margin-top:2px;">
                  <button class="btn btn-gold" id="btn-monopoly-roll-1" ${state.inventory.silver < 100000 ? 'disabled' : ''}>掷骰前进 (10万)</button>
                  <button class="btn btn-purple" id="btn-monopoly-roll-5" ${state.inventory.silver < 500000 ? 'disabled' : ''}>极速五连掷 (50万)</button>
                </div>
              </div>
            `);
          }
          continue;
        }
        cells.push(renderTile(posMap[`${r},${c}`]));
      }
    }
    return `
      ${tabBar}
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;max-width:790px;margin:0 auto;">
        ${cells.join('')}
      </div>
    `;
  }

  if (ui.treasureTab === 'exam') {
    const cb = ensureCixinBoard(state);
    const cxCbg = getCixinCBGValue(state);
    const examSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.examSubMode === 'lantern' ? 'active' : ''}" data-exam-submode="lantern">盛唐上元祈福灯会 (6宫灯)</button>
          <button class="tang-subtab-btn ${ui.examSubMode === 'cixin' ? 'active' : ''}" data-exam-submode="cixin">慈心渡鬼棋盘 (${cb.meritLevel}/12层)</button>
          <button class="tang-subtab-btn ${ui.examSubMode === 'quiz' ? 'active' : ''}" data-exam-submode="quiz">盛唐科举御前殿试</button>
        </div>
      </div>
    `;
    if (ui.examSubMode === 'cixin') {
      const whiteCnt = cb.stones.filter(Boolean).length;
      const hintCell = cb.solutionQueue[0] ?? -1;
      const maxed12 = cb.meritLevel >= 12;
      const meritPips = Array.from({ length: 12 }, (_, idx) =>
        `<span style="height:7px;border-radius:3px;background:${idx < cb.meritLevel ? (maxed12 ? '#63cfa7' : '#e8c370') : 'rgba(182,166,140,0.2)'};display:block;"></span>`
      ).join('');
      return `
        ${tabBar}
        ${examSubBar}
        <div style="display:grid;grid-template-columns:336px 1fr;gap:14px;align-items:stretch;">
          <div style="padding:12px;border-radius:12px;background:radial-gradient(circle at top,rgba(128,44,32,0.42),rgba(18,13,15,0.98) 78%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;gap:9px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">4×4 檀木慈心黑白棋盘</span>
              <span class="tang-seal ${whiteCnt >= 16 ? 'jade' : 'gold'}">白莲 ${whiteCnt}/16</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;padding:10px;border-radius:10px;background:linear-gradient(155deg,#2a1e1a,#161012);border:1.5px solid rgba(214,174,98,0.42);">
              ${cb.stones
                .map((isWhite, idx) => {
                  const isHint = idx === hintCell;
                  return `
                    <button class="btn ${isHint ? 'cixin-hint-cell' : ''}" data-cixin-flip="${idx}" style="padding:4px;aspect-ratio:1/1;border-radius:9px;background:${isHint ? 'rgba(136,52,32,0.52)' : 'rgba(20,14,16,0.88)'};border:1.5px solid ${isHint ? '#f6dc96' : isWhite ? 'rgba(99,207,167,0.42)' : 'rgba(184,50,40,0.48)'};display:flex;align-items:center;justify-content:center;" title="${isHint ? '天眼指路：点击此子最优十字渡化！' : '点击触发上下左右十字翻转'}">
                      ${getCixinGoStoneSvg(isWhite, isHint, 54)}
                    </button>
                  `;
                })
                .join('')}
            </div>
            <div style="font-size:11px;color:#c9b89c;text-align:center;line-height:1.45;">
              点击任意棋子翻转 <b style="color:#f6dc96;">本子及上下左右十字 5 子</b>；虚线金环为「天眼指路」最优解（仅余 <b style="color:#63cfa7;">${cb.solutionQueue.length}</b> 步）！
            </div>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div style="padding:13px 15px;border-radius:12px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.97));border:1.5px solid rgba(232,195,112,0.68);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="font-size:16px;font-weight:900;color:#f6dc96;">盛唐周六经典 · 慈心渡鬼功德莲台</span>
                  <span class="tang-seal ${maxed12 ? 'jade' : cb.meritLevel > 0 ? 'gold' : 'crimson'}">${maxed12 ? '功德无量' : `${cb.meritLevel}/12层`}</span>
                </div>
                <span style="font-size:11.5px;color:#e8c370;font-weight:800;">藏宝阁 +¥${cxCbg.toLocaleString()} / +¥30,000</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;">${meritPips}</div>
              <div style="font-size:12px;color:#dfd0b6;line-height:1.55;">
                将棋盘全部 16 子化作【青瓷白莲子】即完成一局渡鬼功德！每局赐 <b style="color:#f6dc96;">+58~84万银 + 五宝×2 + 神兜兜×4</b>，并永久点亮一层慈心功德莲台（已渡化 <b>${cb.boardsCleared}</b> 局）。
              </div>
            </div>

            ${
              ui.lastCixinMsg
                ? `<div style="padding:8px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastCixinMsg))}</div>`
                : ''
            }

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              <div style="padding:10px;border-radius:10px;background:rgba(24,18,19,0.94);border:1px solid rgba(214,174,98,0.34);text-align:center;">
                <div style="font-size:11px;color:#b3a288;">永久全队气血与双防</div>
                <div style="font-size:18px;font-weight:900;color:#63cfa7;margin-top:3px;">+${(cb.meritLevel * 0.4).toFixed(1)}%</div>
                <div style="font-size:10px;color:#9c8c74;">满 12 层 +4.8%</div>
              </div>
              <div style="padding:10px;border-radius:10px;background:rgba(24,18,19,0.94);border:1px solid rgba(214,174,98,0.34);text-align:center;">
                <div style="font-size:11px;color:#b3a288;">永久全队物法双暴</div>
                <div style="font-size:18px;font-weight:900;color:#f6dc96;margin-top:3px;">+${(cb.meritLevel * 0.3).toFixed(1)}%</div>
                <div style="font-size:10px;color:#9c8c74;">满 12 层 +3.6%</div>
              </div>
              <div style="padding:10px;border-radius:10px;background:rgba(24,18,19,0.94);border:1px solid rgba(214,174,98,0.34);text-align:center;">
                <div style="font-size:11px;color:#b3a288;">当前五开总战力</div>
                <div style="font-size:18px;font-weight:900;color:#f3d58d;margin-top:3px;">${computeSquadPower(state).toLocaleString()}</div>
                <div style="font-size:10px;color:#9c8c74;">功德莲台实时生效</div>
              </div>
            </div>

            <div style="display:flex;gap:10px;align-items:center;margin-top:auto;">
              <button class="btn btn-gold" id="btn-cixin-auto-enlighten" style="flex:1;padding:10px 14px;font-weight:900;">
                佛光普照 · 一键全盘渡化 (8万香火 · 净赚银两与兜兜!)
              </button>
              <button class="btn" id="btn-cixin-reset-board" style="padding:10px 14px;">
                重开新棋盘 (免费)
              </button>
            </div>
          </div>
        </div>
      `;
    }
    if (ui.examSubMode === 'lantern') {
      if (!state.lanternFestival || state.lanternFestival.lanterns.length !== 6) {
        state.lanternFestival = createLanternFestivalBoard(0);
      }
      const lf = state.lanternFestival;
      const litCount = lf.lanterns.filter((l) => l.lit).length;
      const allLit = litCount >= 6;
      const unlitCost = Math.min(480000, (6 - litCount) * 80000);
      return `
        ${tabBar}
        ${examSubBar}
        <div style="padding:11px 14px;border-radius:12px;background:linear-gradient(135deg,rgba(128,32,26,0.72),rgba(20,14,16,0.96)),url('/assets/bg/map_changan.png') center/cover no-repeat;border:1.5px solid #ecc97b;margin-bottom:11px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">长安盛唐上元祈福灯会</span>
              <span class="tang-seal jade">已亮 ${litCount}/6 宫灯</span>
              <span class="tang-seal gold">满堂彩 ${lf.roundsCleared} 轮</span>
            </div>
            <div style="font-size:11.5px;color:#efe2c8;margin-top:3px;">点击任意古风宫灯祈福抽签（10万/盏）！6 盏齐明必出【上上签+88万+6兜兜 · 高红书 · 140灵饰】并追加满堂彩【高图+5兜兜】。</div>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-gold" id="btn-light-all-lanterns" ${allLit || state.inventory.silver < unlitCost ? 'disabled' : ''}>${allLit ? '✓ 已满堂齐明' : `一键点亮余灯 (${formatSilver(unlitCost)})`}</button>
            <button class="btn btn-sm btn-jade" id="btn-reset-lanterns" ${!allLit && state.inventory.silver < 80000 ? 'disabled' : ''}>${allLit ? '免费挂新灯笼' : '换一批灯笼 (8万)'}</button>
          </div>
        </div>
        ${
          ui.lanternMsg
            ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(82,36,24,0.58);border:1.5px solid rgba(232,195,112,0.68);color:#f6dc96;font-size:12px;font-weight:900;text-align:center;">${escapeHtml(stripUiEmoji(ui.lanternMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;max-width:860px;margin:0 auto;">
          ${lf.lanterns
            .map((lan) => {
              const isSup = lan.lit && lan.prize === 'supreme';
              return `
                <button class="btn tang-card-hover" data-light-lantern="${lan.index}" ${lan.lit ? 'disabled' : ''} style="min-height:132px;flex-direction:column;gap:4px;padding:10px 8px;border-radius:11px;background:${isSup ? 'linear-gradient(155deg,rgba(138,76,20,0.72),rgba(20,14,16,0.97))' : lan.lit ? 'linear-gradient(155deg,rgba(104,28,24,0.62),rgba(20,14,16,0.96))' : 'radial-gradient(circle at center,rgba(68,28,32,0.64),rgba(20,15,17,0.97))'};border:1.5px solid ${isSup ? '#f6dc96' : lan.lit ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.42)'};text-align:center;">
                  ${getPalaceLanternSvg(lan.lit, lan.prize, 62)}
                  <span style="font-size:12.5px;font-weight:900;color:${isSup ? '#f6dc96' : '#f4ead6'};">${escapeHtml(lan.title)}</span>
                  <span style="font-size:11px;font-weight:900;color:${isSup ? '#63cfa7' : lan.lit ? '#e8c370' : '#dfd0b6'};">${lan.lit ? escapeHtml(lan.rewardNote ?? '已祈福') : '点击点亮抽签 (10万)'}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }
    const totalQ = 5;
    const q = IMPERIAL_EXAM_QUESTIONS[ui.examIndex % IMPERIAL_EXAM_QUESTIONS.length];
    return `
      ${tabBar}
      ${examSubBar}
      <div style="padding:14px 16px;border-radius:12px;background:linear-gradient(155deg,rgba(78,34,24,0.52),rgba(18,13,15,0.98));border:1.5px solid rgba(232,195,112,0.72);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:16px;font-weight:900;color:#f6dc96;">盛唐科举御前殿试 · 图示快答夺魁</span>
              <span class="tang-seal crimson">金科状元</span>
            </div>
            <div style="font-size:12px;color:#dfd0b6;margin-top:2px;">共 5 题全图示考题！答对 5/5 御赐【金科状元】头衔 + 68万银两 + 高级藏宝图×1 + 转盘券×2。</div>
          </div>
          <div style="display:flex;gap:5px;align-items:center;">
            ${Array.from({ length: totalQ }, (_, i) => {
              const done = i < ui.examIndex || ui.examFinished;
              const cur = !ui.examFinished && i === ui.examIndex;
              return `<span style="width:24px;height:22px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;background:${done ? '#46b28a' : cur ? '#d99a2e' : 'rgba(23,17,19,0.85)'};color:${done || cur ? '#151012' : '#8c7b6b'};border:1px solid ${cur ? '#f6dc96' : 'rgba(214,174,98,0.3)'};">${i + 1}</span>`;
            }).join('')}
            <span class="tang-seal gold">答对 ${ui.examScore}/${totalQ}</span>
          </div>
        </div>

        ${
          ui.examFinished
            ? `
          <div style="text-align:center;padding:22px 12px;">
            <div style="font-size:21px;font-weight:900;font-family:'KaiTi','STKaiti',serif;color:${ui.examScore === totalQ ? '#f6dc96' : '#63cfa7'};">
              ${ui.examScore === totalQ ? '金榜题名 · 盛唐金科状元' : `殿试放榜：答对 ${ui.examScore} / ${totalQ} 题（赐进士及第）`}
            </div>
            <div style="font-size:13px;color:#dfd0b6;margin-top:6px;">${escapeHtml(stripUiEmoji(ui.examLastFeedback ?? ''))}</div>
            <button class="btn btn-gold" id="btn-exam-restart" style="margin-top:14px;padding:10px 22px;font-size:14.5px;">再战一轮殿试</button>
          </div>
        `
            : `
          <div style="padding:11px 14px;border-radius:11px;background:rgba(20,15,17,0.92);border:1.5px solid rgba(214,174,98,0.44);margin-bottom:12px;">
            <div style="font-size:15.5px;font-weight:900;color:#f4ead6;">第 ${ui.examIndex + 1} 题：${escapeHtml(q.prompt)}</div>
            <div style="font-size:11.5px;color:#e8c370;margin-top:3px;">考官提示：${escapeHtml(q.hint)}</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;">
            ${q.options
              .map((opt, idx) => {
                let visual = '';
                if (opt.iconKind === 'sprite') visual = `<div class="model-plinth-wrap" style="width:78px;height:78px;margin:0 auto;"><span class="model-plinth-shadow"></span><img src="/assets/sprites/${opt.iconKey}.png" style="position:relative;z-index:2;width:74px;height:74px;object-fit:contain;margin-bottom:3px;" /></div>`;
                else if (opt.iconKind === 'stunt') visual = getStuntIconSvg(opt.iconKey, 64);
                else if (opt.iconKind === 'book') visual = getPetSkillIconSvg(opt.iconKey, 64);
                else visual = getSchoolArtifactSvg(opt.iconKey, 64);
                return `
                  <button class="btn tang-card-hover" data-exam-answer="${idx}" style="flex-direction:column;gap:8px;padding:14px 8px;background:linear-gradient(180deg,rgba(34,25,25,0.96),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.44);border-radius:11px;">
                    <div style="height:78px;display:flex;align-items:center;justify-content:center;">${visual}</div>
                    <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">${escapeHtml(opt.label)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            ui.examLastFeedback
              ? `<div style="margin-top:10px;padding:7px 12px;border-radius:9px;background:rgba(46,32,26,0.9);border:1px solid rgba(232,195,112,0.58);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.examLastFeedback))}</div>`
              : ''
          }
        `
        }
      </div>
    `;
  }

  if (ui.treasureTab === 'estate') {
    const est = state.estate ?? { fengshuiLevel: 1, treeStage: 1, treesHarvested: 0, elixirClaimedCount: 0 };
    const ck = state.cooking ?? { unlockedDishes: [], totalCooked: 0, banquetsHosted: 0 };
    const ckCbg = getCookingCBGValue(state);
    const pa = state.pillAlchemy ?? { unlockedElixirs: [], totalBrewed: 0, grandBatches: 0 };
    const paCbg = getPillAlchemyCBGValue(state);
    const estateSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.estateSubMode === 'courtyard' ? 'active' : ''}" data-estate-submode="courtyard">紫气豪宅庭院 (摇钱树/牧场)</button>
          <button class="tang-subtab-btn ${ui.estateSubMode === 'kitchen' ? 'active' : ''}" data-estate-submode="kitchen">盛唐百味烹饪 (${ck.unlockedDishes.length}/6名菜)</button>
          <button class="tang-subtab-btn ${ui.estateSubMode === 'pillfurnace' ? 'active' : ''}" data-estate-submode="pillfurnace">太上老君炼丹房 (${pa.unlockedElixirs.length}/6仙丹)</button>
        </div>
      </div>
    `;
    if (ui.estateSubMode === 'pillfurnace') {
      const mastered = pa.unlockedElixirs.length >= TANG_ELIXIRS.length;
      return `
        ${tabBar}
        ${estateSubBar}
        <div style="display:grid;grid-template-columns:356px 1fr;gap:14px;align-items:stretch;">
          <div class="tang-showcase-stage" style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(46,127,99,0.28),rgba(18,13,15,0.98) 78%);border:1.5px solid ${mastered ? 'rgba(70,178,138,0.78)' : 'rgba(214,174,98,0.52)'};display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            ${getPillCauldronSvg(pa.totalBrewed, pa.unlockedElixirs.length)}
            <div style="padding:8px 10px;border-radius:9px;background:rgba(22,16,18,0.92);border:1px solid rgba(214,174,98,0.34);font-size:11.5px;color:#dfd0b6;line-height:1.45;text-align:center;">
              <div>丹房图鉴估值：<b style="color:#f3d58d;">+¥${paCbg.toLocaleString()}</b>（满6丹 +¥19,000）</div>
              <div style="font-size:11px;color:#63cfa7;margin-top:2px;">${mastered ? '药王丹韵已激活：战斗每回合全队回春 +4% 气血！' : '集齐 6 味仙丹激活【药王丹韵】每回合全队 +4% 回春！'}</div>
              <div style="font-size:10.5px;color:#c9b89c;margin-top:2px;">库存三药：金香玉×${state.inventory.hpPills} · 蓝药×${state.inventory.mpPills} · 九转×${state.inventory.revivePills} · 五龙×${state.inventory.cleansePills}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <button class="btn" id="btn-brew-one-elixir" ${state.inventory.silver < 120000 ? 'disabled' : ''} style="width:100%;">
                开炉炼一味传世三药 (12万)
              </button>
              <button class="btn btn-gold" id="btn-brew-grand-cauldron" ${state.inventory.silver < 540000 ? 'disabled' : ''} style="width:100%;">
                太上八卦炉 · 六味齐炼 (54万 · 满图鉴)
              </button>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:9px;">
            <div style="padding:10px 13px;border-radius:10px;background:linear-gradient(135deg,rgba(46,96,76,0.36),rgba(22,16,18,0.95));border:1.5px solid rgba(214,174,98,0.48);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <div>
                <div style="display:flex;align-items:center;gap:7px;">
                  <span style="font-size:15px;font-weight:900;color:#f3d58d;">盛唐百草谷 · 六味传世仙丹录 (${pa.unlockedElixirs.length}/6)</span>
                  ${mastered ? `<span class="tang-seal jade">药王丹尊</span>` : ''}
                </div>
                <div style="font-size:11px;color:#dfd0b6;margin-top:2px;">每味仙丹首次炼成永久增幅五开属性并点亮图鉴，每次开炉更产出海量金香玉、九转回魂丹与五龙丹！</div>
              </div>
              <span class="res-chip" style="background:rgba(46,96,76,0.65);color:#e9fbf4;">已炼 ${pa.totalBrewed} 炉</span>
            </div>
            ${
              ui.lastElixirMsg
                ? `<div style="padding:7px 11px;border-radius:8px;background:rgba(36,52,44,0.88);border:1px solid rgba(70,178,138,0.62);color:#e9fbf4;font-size:11.5px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastElixirMsg))}</div>`
                : ''
            }
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:1;">
              ${TANG_ELIXIRS.map((el) => {
                const lit = pa.unlockedElixirs.includes(el.id);
                return `
                  <div class="tang-card-hover" style="padding:9px;border-radius:10px;background:linear-gradient(180deg,${lit ? 'rgba(38,30,27,0.96)' : 'rgba(22,17,19,0.92)'},rgba(16,12,14,0.98));border:1.5px solid ${lit ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.2)'};display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;">
                    <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
                      <span style="font-size:9.5px;color:#b3a288;font-weight:800;">${el.herbFormula}</span>
                      ${lit ? `<span class="tang-seal jade">丹成</span>` : `<span style="font-size:9.5px;color:#786858;font-weight:800;">未炼</span>`}
                    </div>
                    ${getTangElixirSvg(el.id, lit, 52)}
                    <div style="font-size:12.5px;font-weight:900;color:${lit ? '#f6dc96' : '#9c8b78'};">${el.name}</div>
                    <div style="font-size:10.5px;font-weight:800;color:${lit ? '#63cfa7' : '#786858'};">${el.permBonusLabel}</div>
                    <div style="font-size:10px;color:#c9b89c;">产出：${el.yieldLabel}</div>
                    <div style="font-size:10px;color:#e8c370;font-weight:800;">藏宝阁 +¥${el.cbgValue.toLocaleString()}</div>
                    <button class="btn btn-sm" data-brew-elixir="${el.id}" ${state.inventory.silver < 110000 ? 'disabled' : ''} style="width:100%;margin-top:auto;">
                      ${lit ? '续炼 (11万)' : '定向炼丹 (11万)'}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }
    if (ui.estateSubMode === 'kitchen') {
      const mastered = ck.unlockedDishes.length >= COOKING_DISHES.length;
      return `
        ${tabBar}
        ${estateSubBar}
        <div style="display:grid;grid-template-columns:360px 1fr;gap:14px;align-items:stretch;">
          <!-- Left: Illustrated Tang Imperial Bronze Hearth & Wok -->
          <div class="tang-showcase-stage" style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(128,48,26,0.42),rgba(18,13,15,0.98) 78%);border:1.5px solid ${mastered ? 'rgba(70,178,138,0.78)' : 'rgba(214,174,98,0.56)'};display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            ${getCookingHearthSvg(ck.totalCooked, ck.unlockedDishes.length)}
            <div style="padding:8px 10px;border-radius:9px;background:rgba(22,16,18,0.92);border:1px solid rgba(214,174,98,0.34);font-size:11.5px;color:#dfd0b6;line-height:1.45;text-align:center;">
              <div>厨神图鉴藏宝阁增值：<b style="color:#f3d58d;">+¥${ckCbg.toLocaleString()}</b>（满6菜 +¥15,000）</div>
              <div style="font-size:11px;color:#63cfa7;margin-top:2px;">库存三药：金香玉×${state.inventory.hpPills} · 蓝药×${state.inventory.mpPills} · 九转×${state.inventory.revivePills} · 五龙×${state.inventory.cleansePills}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <button class="btn" id="btn-cook-one-dish" ${state.inventory.silver < 120000 ? 'disabled' : ''} style="width:100%;">
                掌勺开火烹一道盛唐名菜 (12万)
              </button>
              <button class="btn btn-gold" id="btn-cook-grand-banquet" ${state.inventory.silver < 580000 ? 'disabled' : ''} style="width:100%;">
                五开满汉全席 · 六道齐烹 (58万 · 满图鉴)
              </button>
            </div>
          </div>

          <!-- Right: 6 Bespoke Illustrated Tang Porcelain Dish Cards (3x2) -->
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${
              ui.lastCookingMsg
                ? `<div style="padding:8px 12px;border-radius:9px;background:rgba(68,32,24,0.88);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastCookingMsg))}</div>`
                : `<div style="padding:8px 12px;border-radius:9px;background:rgba(22,16,18,0.92);border:1px solid rgba(214,174,98,0.34);color:#dfd0b6;font-size:11.5px;font-weight:800;">每点亮一道名菜永久提升全队属性与藏宝阁身价，【蛇胆酒】更赐五开全员战局开场 +10 点愤怒。</div>`
            }
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;flex:1;">
              ${COOKING_DISHES.map((d) => {
                const unlocked = ck.unlockedDishes.includes(d.id);
                return `
                  <div class="tang-card-hover" style="padding:10px 9px;border-radius:10px;background:linear-gradient(170deg,${unlocked ? 'rgba(38,30,27,0.96)' : 'rgba(22,17,19,0.92)'},rgba(16,12,14,0.99));border:1.5px solid ${unlocked ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.2)'};display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;">
                    ${getTangDishSvg(d.id, unlocked, 58)}
                    <div style="display:flex;align-items:center;gap:5px;justify-content:center;">
                      <span style="font-size:13px;font-weight:900;color:${unlocked ? '#f6dc96' : '#9c8b78'};">${d.name}</span>
                      ${unlocked ? `<span class="tang-seal jade">已通</span>` : ''}
                    </div>
                    <div style="font-size:10.5px;font-weight:900;color:${unlocked ? '#e8c370' : '#786858'};">${d.permBonusLabel} · +¥${d.cbgValue.toLocaleString()}</div>
                    <div style="font-size:10px;color:#63cfa7;font-weight:800;">产出：${d.craftYieldLabel}</div>
                    <div style="font-size:9.5px;color:#b3a288;line-height:1.3;min-height:26px;">${d.desc}</div>
                    <button class="btn btn-sm" data-cook-dish="${d.id}" ${!unlocked || state.inventory.silver < 100000 ? 'disabled' : ''} style="width:100%;margin-top:auto;font-size:10px;padding:3px 5px;">
                      ${unlocked ? '定向重烹补药 (10万)' : '待开火领悟配方'}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }
    const fsNames = ['长安民宅 (风水平常)', '盛唐华宅 (福祉盈门 +25%)', '紫气东来豪宅 (极品满庭 +50%!)'];
    const stageLabels = ['空花盆 · 待栽摇钱树苗', '翠绿小苗 · 待浇灵泉', '繁花宝树 · 待施仙露', '金果满枝 · 立即摇钱！'];
    const fsUpgradeCost = est.fengshuiLevel === 1 ? 450000 : 880000;
    return `
      ${tabBar}
      ${estateSubBar}
      <div style="display:grid;grid-template-columns:390px 1fr;gap:16px;align-items:stretch;">
        <div style="background:linear-gradient(180deg,#261b1c 0%,#140f11 100%);border:1.5px solid ${est.fengshuiLevel >= 3 ? '#ecc97b' : 'var(--border-gold)'};border-radius:12px;padding:10px;text-align:center;">
          <div style="position:relative;border-radius:11px;overflow:hidden;border:1px solid rgba(232,195,112,0.45);background:linear-gradient(180deg,rgba(20,15,17,0.62),rgba(20,15,17,0.86)),url('/assets/bg/map_changan.png') center/cover no-repeat;">
            <svg width="100%" viewBox="0 0 380 270" xmlns="http://www.w3.org/2000/svg" style="display:block;">
              <defs>
                <radialGradient id="estateHalo" cx="50%" cy="35%" r="55%">
                  <stop offset="0%" stop-color="${est.fengshuiLevel >= 3 ? '#d489c5' : '#f6dc96'}" stop-opacity="0.32"/>
                  <stop offset="100%" stop-color="#140e10" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${est.fengshuiLevel >= 3 ? '#7c325e' : '#b83228'}"/>
                  <stop offset="100%" stop-color="${est.fengshuiLevel >= 3 ? '#3a142c' : '#631814'}"/>
                </linearGradient>
              </defs>
              <rect width="380" height="270" fill="url(#estateHalo)"/>
              <!-- Moon & Stars -->
              <circle cx="332" cy="36" r="22" fill="rgba(246,220,150,0.16)"/>
              <circle cx="332" cy="36" r="16" fill="#f6dc96" opacity="0.9"/>
              <circle cx="338" cy="32" r="14" fill="#1b1417"/>
              <circle cx="46" cy="28" r="2" fill="#f6dc96"/><circle cx="118" cy="22" r="1.8" fill="#cfe9f5"/><circle cx="272" cy="24" r="2" fill="#f6dc96"/>
              <!-- Courtyard Terrace & Stone Path -->
              <ellipse cx="195" cy="242" rx="174" ry="34" fill="rgba(23,17,19,0.84)" stroke="#c9852b" stroke-width="1.4"/>
              <path d="M174,268 L188,186 L204,186 L218,268 Z" fill="#5c4c44" stroke="#8c7b6b" stroke-width="1"/>
              <!-- Tang Pavilion with Curved Upturned Flying Eaves (Shifted slightly right so Money Tree has clean space!) -->
              <path d="M126,96 Q165,78 216,44 Q267,78 306,96 Q282,92 276,102 L156,102 Q150,92 126,96 Z" fill="url(#roofGrad)" stroke="#f6dc96" stroke-width="2.2"/>
              <path d="M140,102 L292,102 L286,166 L146,166 Z" fill="rgba(42,32,31,0.92)" stroke="#c9852b" stroke-width="1.8"/>
              <line x1="164" y1="102" x2="164" y2="166" stroke="#b83228" stroke-width="4.5"/>
              <line x1="268" y1="102" x2="268" y2="166" stroke="#b83228" stroke-width="4.5"/>
              <rect x="192" y="120" width="48" height="46" rx="4" fill="#6e3514" stroke="#e8c370" stroke-width="1.8"/>
              <circle cx="208" cy="144" r="3" fill="#f6dc96"/><circle cx="224" cy="144" r="3" fill="#f6dc96"/>
              <rect x="174" y="68" width="84" height="20" rx="5" fill="#151012" stroke="#e8c370" stroke-width="1.5"/>
              <text x="216" y="82" text-anchor="middle" fill="#f6dc96" font-size="11" font-weight="900" font-family="KaiTi,STKaiti,serif">${est.fengshuiLevel === 3 ? '紫气东来豪宅' : est.fengshuiLevel === 2 ? '盛唐华宅' : '长安雅居'}</text>
              <!-- Glowing Hanging Red Lanterns -->
              <circle cx="146" cy="120" r="16" fill="rgba(232,195,112,0.18)"/>
              <line x1="146" y1="102" x2="146" y2="112" stroke="#e8c370" stroke-width="1.4"/>
              <ellipse cx="146" cy="120" rx="8" ry="10" fill="#c93b2f" stroke="#f6dc96" stroke-width="1.4"/>
              <circle cx="286" cy="120" r="16" fill="rgba(232,195,112,0.18)"/>
              <line x1="286" y1="102" x2="286" y2="112" stroke="#e8c370" stroke-width="1.4"/>
              <ellipse cx="286" cy="120" rx="8" ry="10" fill="#c93b2f" stroke="#f6dc96" stroke-width="1.4"/>
              <!-- Money Tree Planter (Left Courtyard at x=78, completely clear of mansion eaves!) -->
              <path d="M54,218 L102,218 L94,244 L62,244 Z" fill="#8e3216" stroke="#e8c370" stroke-width="1.8"/>
              ${
                est.treeStage === 1
                  ? `<path d="M78,218 Q78,192 78,184" stroke="#46b28a" stroke-width="5" stroke-linecap="round"/><ellipse cx="66" cy="190" rx="11" ry="6" fill="#63cfa7"/><ellipse cx="90" cy="188" rx="11" ry="6" fill="#46b28a"/>`
                  : est.treeStage === 2
                  ? `<rect x="73" y="172" width="10" height="46" fill="#6e3514"/><circle cx="78" cy="154" r="30" fill="#216b52" stroke="#8cdbc0" stroke-width="2"/><circle cx="62" cy="146" r="14" fill="#3a9470"/><circle cx="94" cy="148" r="14" fill="#63cfa7"/><circle cx="78" cy="144" r="5" fill="#f7cbc4"/><circle cx="66" cy="158" r="5" fill="#f6dc96"/>`
                  : est.treeStage === 3
                  ? `<circle class="svg-orbit-pulse" cx="78" cy="140" r="46" fill="none" stroke="#f6dc96" stroke-width="1.8" stroke-dasharray="5 4"/>
                     <rect x="72" y="164" width="12" height="54" fill="#6e3514"/><circle cx="78" cy="140" r="38" fill="#1a5c46" stroke="#f6dc96" stroke-width="2.6"/><circle cx="58" cy="134" r="18" fill="#267359"/><circle cx="98" cy="134" r="18" fill="#3a9470"/>
                     <ellipse cx="62" cy="126" rx="9" ry="5.5" fill="#f6dc96" stroke="#a66816" stroke-width="1.4"/><ellipse cx="82" cy="116" rx="9" ry="5.5" fill="#e8c370" stroke="#a66816" stroke-width="1.4"/>
                     <ellipse cx="96" cy="138" rx="9" ry="5.5" fill="#f6dc96" stroke="#a66816" stroke-width="1.4"/><ellipse cx="74" cy="150" rx="9" ry="5.5" fill="#e8c370" stroke="#a66816" stroke-width="1.4"/>
                     <rect x="30" y="66" width="96" height="22" rx="11" fill="#6e3514" stroke="#f6dc96" stroke-width="1.6"/><text x="78" y="81" text-anchor="middle" fill="#fff3cf" font-size="11" font-weight="900">元宝满枝</text>`
                  : `<text x="78" y="206" text-anchor="middle" fill="#b3a288" font-size="11" font-weight="800">待栽树苗</text>`
              }
              <!-- Ornate Bagua Elixir Furnace (Right Courtyard) -->
              <ellipse cx="312" cy="238" rx="28" ry="10" fill="rgba(23,17,19,0.85)"/>
              <circle cx="312" cy="206" r="24" fill="#7c2d12" stroke="#f6dc96" stroke-width="2.2"/>
              <circle cx="312" cy="206" r="16" fill="#451a03" stroke="#e89c52" stroke-width="1.2"/>
              <text x="312" y="211" text-anchor="middle" fill="#f6dc96" font-size="13.5" font-weight="900" font-family="KaiTi,STKaiti,serif">丹炉</text>
              <circle cx="312" cy="172" r="6" fill="#63cfa7" opacity="0.82"/><circle cx="322" cy="158" r="4" fill="#f6dc96" opacity="0.7"/>
            </svg>
          </div>
          <div style="font-size:12.5px;font-weight:900;color:#f6dc96;margin-top:6px;display:inline-flex;align-items:center;gap:6px;">
            <span class="tang-seal gold">府邸</span>
            <span>${fsNames[est.fengshuiLevel - 1]} · 已丰收 ${est.treesHarvested} 棵摇钱树</span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
          <div style="padding:12px 14px;border-radius:11px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(70,178,138,0.62);">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
              <span style="font-size:15px;font-weight:900;color:#63cfa7;">庭院摇钱树苗</span>
              <span class="tang-seal gold">${stageLabels[est.treeStage].replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').trim()}</span>
            </div>
            <div style="font-size:12px;color:#dfd0b6;margin-top:4px;">栽苗 → 浇水 → 施肥 → 摇动元宝雨！必得 <b>24万~80万银两 + 五宝 + C66</b>，触发早熟丰收额外爆 <b>高级兽决</b>。</div>
            <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
              ${
                est.treeStage === 0
                  ? `<button class="btn btn-gold" id="btn-estate-tree">栽种摇钱树苗 (5万)</button>`
                  : est.treeStage === 1
                  ? `<button class="btn btn-jade" id="btn-estate-tree">灵泉浇水（进入繁花期）</button>`
                  : est.treeStage === 2
                  ? `<button class="btn btn-gold" id="btn-estate-tree">仙露施肥（催熟金元宝）</button>`
                  : `<button class="btn btn-gold" id="btn-estate-tree">摇动摇钱树降元宝雨</button>`
              }
            </div>
            ${
              ui.lastEstateMessage
                ? `<div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:rgba(82,36,28,0.58);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;">${escapeHtml(stripUiEmoji(ui.lastEstateMessage))}</div>`
                : ''
            }
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="tang-card-hover" style="padding:11px 13px;border-radius:11px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.38);display:flex;flex-direction:column;gap:6px;">
              <div style="font-size:13.5px;font-weight:900;color:#f3d58d;">庭院八卦丹炉</div>
              <div style="font-size:11.5px;color:#c9b89c;">已炼丹 ${est.elixirClaimedCount} 次 · 每次炼出 8万全队经验 + 12万银两 + 5 强化石。</div>
              <button class="btn btn-sm btn-jade" id="btn-estate-elixir" style="margin-top:auto;">开炉收仙丹</button>
            </div>
            <div class="tang-card-hover" style="padding:11px 13px;border-radius:11px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.44);display:flex;flex-direction:column;gap:6px;">
              <div style="font-size:13.5px;font-weight:900;color:#e8c370;">豪宅风水升级 (Lv.${est.fengshuiLevel}/3)</div>
              <div style="font-size:11.5px;color:#c9b89c;">紫气东来豪宅使摇钱树银两 +50%，高兽决爆率飙升至 50%。</div>
              <button class="btn btn-sm" id="btn-estate-upgrade" ${est.fengshuiLevel >= 3 ? 'disabled' : ''} style="margin-top:auto;">
                ${est.fengshuiLevel >= 3 ? '紫气豪宅已满级' : `升级 Lv.${est.fengshuiLevel + 1} (${formatSilver(fsUpgradeCost)})`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Courtyard 5-Pet Pasture & Intimacy Feeding -->
      <div style="margin-top:12px;padding:11px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.68);">
        ${(() => {
          const activePets = state.heroes
            .map((h) => ({ hero: h, pet: state.pets.find((p) => p.uid === h.activePetUid) }))
            .filter((x): x is { hero: (typeof state.heroes)[number]; pet: PetInstance } => Boolean(x.pet));
          const allMaxed = activePets.length > 0 && activePets.every((x) => (x.pet.intimacy ?? 20) >= 100);
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:9px;">
              <div>
                <div style="font-size:14px;font-weight:900;color:#f3d58d;">庭院神兽牧场 · 出战五宠亲密度（满 100 亲密激活心意相通：全属性 +5% · 双暴 +4%）</div>
              </div>
              <button class="btn btn-sm ${allMaxed ? 'btn-jade' : 'btn-gold'}" id="btn-feed-pasture" ${allMaxed || state.inventory.silver < 80000 ? 'disabled' : ''}>
                ${allMaxed ? '五宠已心意相通' : '灵果投喂五宠 (+20亲密 · 8万)'}
              </button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;">
              ${activePets
                .map(({ hero, pet }) => {
                  const spriteKey = getPetSpriteKey(pet);
                  const intim = pet.intimacy ?? 20;
                  const maxed = intim >= 100;
                  return `
                    <div class="tang-card-hover" style="padding:8px 6px;border-radius:10px;text-align:center;background:rgba(18,13,15,0.94);border:1.5px solid ${maxed ? 'rgba(232,195,112,0.72)' : 'rgba(214,174,98,0.28)'};">
                      <div class="model-plinth-wrap" style="width:58px;height:56px;">
                        <span class="model-plinth-shadow" style="height:8px;"></span>
                        <img src="/assets/sprites/${spriteKey}.png" style="position:relative;z-index:2;width:52px;height:52px;object-fit:contain;margin-bottom:2px;display:block;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));" />
                      </div>
                      <div style="font-size:11.5px;font-weight:900;color:${maxed ? '#f6dc96' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pet.name)}</div>
                      <div style="font-size:9.5px;color:#b3a288;">${hero.name}出战</div>
                      <div style="height:5px;border-radius:3px;background:#261d1c;margin:4px 0 3px;overflow:hidden;">
                        <div style="height:100%;width:${intim}%;background:linear-gradient(90deg,#c88b2e,#f3d58d);"></div>
                      </div>
                      <div style="font-size:10px;font-weight:900;color:${maxed ? '#63cfa7' : '#e8c370'};">${maxed ? '心意相通' : `亲密 ${intim}/100`}</div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          `;
        })()}
      </div>
    `;
  }

  if (ui.treasureTab === 'wheel') {
    const slices = [
      { label: '高必兽决', color: '#9e2a24' },
      { label: '高级宝图', color: '#683482' },
      { label: '140灵饰', color: '#a8691c' },
      { label: '150武器', color: '#265878' },
      { label: '变异神胚', color: '#8a324e' },
      { label: '100万银', color: '#946c1a' },
      { label: 'C66×10', color: '#246c52' },
      { label: '五宝×5', color: '#2c5a66' },
    ];
    const wedgePaths = slices
      .map((s, idx) => {
        const a0 = ((idx * 45 - 90) * Math.PI) / 180;
        const a1 = (((idx + 1) * 45 - 90) * Math.PI) / 180;
        const r = 138;
        const x0 = 150 + r * Math.cos(a0);
        const y0 = 150 + r * Math.sin(a0);
        const x1 = 150 + r * Math.cos(a1);
        const y1 = 150 + r * Math.sin(a1);
        const am = ((idx * 45 + 22.5 - 90) * Math.PI) / 180;
        const tx = 150 + 92 * Math.cos(am);
        const ty = 150 + 92 * Math.sin(am);
        return `
          <path d="M150,150 L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0,1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${s.color}" stroke="#ecc97b" stroke-width="1.8"/>
          <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#faf0d8" font-size="12.5" font-weight="900" transform="rotate(${idx * 45 + 22.5} ${tx.toFixed(1)} ${ty.toFixed(1)})">${s.label}</text>
        `;
      })
      .join('');

    return `
      ${tabBar}
      <div style="display:grid;grid-template-columns:340px 1fr;gap:18px;align-items:center;">
        <div style="position:relative;width:300px;height:312px;margin:0 auto;">
          <!-- Engraved Tang Cinnabar-Gold Pointer Arrow at Top -->
          <div style="position:absolute;top:-11px;left:50%;transform:translateX(-50%);z-index:10;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.8));">
            <svg width="28" height="28" viewBox="0 0 28 28"><polygon points="14,26 4,6 14,10 24,6" fill="#c2362a" stroke="#f6dc96" stroke-width="2" stroke-linejoin="round"/></svg>
          </div>
          <div style="position:absolute;bottom:2px;left:50%;transform:translateX(-50%);width:210px;height:18px;border-radius:50%;background:radial-gradient(ellipse,rgba(8,6,8,0.82) 40%,rgba(232,195,112,0.22) 76%,transparent 100%);pointer-events:none;"></div>
          <div id="prize-wheel-rotor" style="position:relative;z-index:2;width:300px;height:300px;transform:rotate(${ui.wheelAngle}deg);transition:${ui.wheelSpinning ? 'transform 2.1s cubic-bezier(0.15, 0.88, 0.22, 1)' : 'none'};">
            <svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
              <circle cx="150" cy="150" r="147" fill="#261412" stroke="#ecc97b" stroke-width="4.2"/>
              ${wedgePaths}
              ${Array.from({ length: 16 }, (_, si) => {
                const sa = (si * 22.5 * Math.PI) / 180;
                const sx = 150 + 142.5 * Math.cos(sa);
                const sy = 150 + 142.5 * Math.sin(sa);
                return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${si % 2 === 0 ? 3.2 : 2.1}" fill="${si % 2 === 0 ? '#f6dc96' : '#fff3cf'}" stroke="#5c3610" stroke-width="0.8"/>`;
              }).join('')}
              <circle cx="150" cy="150" r="35" fill="none" stroke="rgba(246,220,150,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/>
              <circle cx="150" cy="150" r="29" fill="#591e18" stroke="#f6dc96" stroke-width="3"/>
              <text x="150" y="156" text-anchor="middle" fill="#faf0d8" font-size="15.5" font-weight="900" font-family="KaiTi,STKaiti,serif">鸿运</text>
            </svg>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:18px;font-weight:900;color:#f6dc96;font-family:'KaiTi','STKaiti',serif;">盛唐鸿运大转盘</span>
            <span class="tang-seal gold">已抽 ${state.stats.wheelSpins ?? 0} 次</span>
          </div>
          <div style="font-size:13px;color:#dfd0b6;line-height:1.6;">
            通关武神坛、开启野外秘宝金箱皆可得<b>鸿运抽奖券</b>！八格皆为稀世珍品：高级必杀、特赦高图、140灵饰、150强化武器、变异神兽胚、100万银两尽入囊中。
          </div>
          ${
            ui.lastWheelPrize
              ? `<div style="padding:10px 14px;border-radius:10px;background:rgba(82,36,28,0.58);border:1.5px solid #ecc97b;color:#f6dc96;font-size:13.5px;font-weight:900;">最近抽中：${escapeHtml(stripUiEmoji(ui.lastWheelPrize))}</div>`
              : ''
          }
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">
            <button class="btn btn-gold" id="btn-spin-wheel-ticket" ${tickets <= 0 || ui.wheelSpinning ? 'disabled' : ''} style="padding:10px 18px;font-size:14.5px;">
              用抽奖券转动 (剩 ${tickets} 张)
            </button>
            <button class="btn" id="btn-spin-wheel-silver" ${state.inventory.silver < 260000 || ui.wheelSpinning ? 'disabled' : ''} style="padding:10px 16px;font-size:14px;">
              26万银两直抽
            </button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    ${tabBar}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:13px;">
      <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(70,178,138,0.56);border-radius:11px;padding:15px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;">
        ${getDockEmblemSvg('treasure', 54)}
        <div style="font-size:16px;font-weight:900;color:#63cfa7;">普通藏宝图</div>
        <div style="font-size:12.5px;font-weight:800;color:#f3d58d;">库存：${normalMaps} 张</div>
        <div style="font-size:11.5px;color:#c9b89c;line-height:1.5;min-height:46px;">直接在当前 2.5D 大地图降下寻宝金柱，五开跑去挖掘五宝、强化装备或触发宝宝幼儿园。</div>
        <div style="display:flex;gap:6px;margin-top:auto;width:100%;">
          <button class="btn btn-sm" id="btn-dig-normal-map" style="flex:1;">上图挖宝</button>
          <button class="btn btn-sm" data-fast-dig="normal" ${normalMaps <= 0 ? 'disabled' : ''} title="一键原地极速连挖最多 5 张藏宝图">五连速挖</button>
        </div>
      </div>

      <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(82,36,28,0.62),rgba(18,13,15,0.98));border:1.5px solid rgba(232,195,112,0.82);border-radius:11px;padding:15px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;box-shadow:0 0 18px rgba(232,195,112,0.16);">
        ${getTangAntiqueSvg('gold_dragon_seal', true, 54)}
        <div style="font-size:16px;font-weight:900;color:#f6dc96;">高级藏宝图 (特赦令牌)</div>
        <div style="font-size:12.5px;font-weight:800;color:#e8c370;">库存：${highMaps} 张 · 已挖 ${state.stats.highMapsDug ?? 0} 张</div>
        <div style="font-size:11.5px;color:#dfd0b6;line-height:1.5;min-height:46px;">大地图降下鎏金通天光柱！必出高级兽决 / 150神兵+140灵饰双黄 / 百万龙王金库 / 神兽幼儿园！</div>
        <div style="display:flex;gap:6px;margin-top:auto;width:100%;">
          <button class="btn btn-gold" id="btn-dig-high-map" ${highMaps <= 0 ? 'disabled' : ''} style="flex:1;">光柱挖高图</button>
          <button class="btn btn-sm" data-fast-dig="high" ${highMaps <= 0 ? 'disabled' : ''} title="一键原地极速连挖最多 5 张高级藏宝图">五连挖高图</button>
        </div>
      </div>

      <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(44,30,24,0.94),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.48);border-radius:11px;padding:15px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;">
        ${getTangAntiqueSvg('jade_bi', true, 54)}
        <div style="font-size:16px;font-weight:900;color:#f3d58d;">五宝合特赦令牌</div>
        <div style="font-size:12.5px;font-weight:800;color:#e8c370;">当前五宝：${fiveT} / 5 个</div>
        <div style="font-size:11.5px;color:#c9b89c;line-height:1.5;min-height:46px;">集齐金刚石、定魂珠、夜光珠、龙鳞、避水珠可合成 1 张高级藏宝图，东海龙王每日亦赠五宝。</div>
        <div style="display:flex;gap:6px;margin-top:auto;width:100%;">
          <button class="btn btn-sm ${fiveT >= 5 ? 'btn-gold' : ''}" id="btn-craft-high-map" ${fiveT < 5 ? 'disabled' : ''} style="flex:1;">合成高图</button>
          <button class="btn btn-sm" id="btn-buy-five-treasures" title="花费45万银两直接购入一套五宝(×5)">买五宝 (45万)</button>
        </div>
      </div>
    </div>
    ${
      ui.lastFastDigCards.length > 0
        ? `
      <div style="margin-top:14px;padding:12px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,24,0.52),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.72);">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="tang-seal gold">出货</span>
          <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">五连极速挖宝出货墙（全部奖励已自动入库）</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;">
          ${ui.lastFastDigCards
            .map((c) => {
              let iconHtml = `<span style="width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(232,195,112,0.34),rgba(20,14,16,0.95));border:1.5px solid #ecc97b;font-family:'KaiTi','STKaiti',serif;font-size:20px;font-weight:900;color:#f6dc96;">宝</span>`;
              if (c.kind === 'book') iconHtml = getPetSkillIconSvg(c.payload, 46);
              else if (c.kind === 'equip') iconHtml = getEquipmentTileSvg({ slot: c.payload as EquipSlot, level: 150, identified: false }, 46);
              else if (c.kind === 'lingshi') iconHtml = getLingShiTileSvg({ slot: c.payload as LingShiSlot, level: 140, identified: false }, 46);
              else if (c.kind === 'pet') iconHtml = `<div class="model-plinth-wrap" style="width:52px;height:50px;"><span class="model-plinth-shadow" style="height:8px;"></span><img src="/assets/sprites/${c.payload}.png" style="position:relative;z-index:2;width:48px;height:48px;object-fit:contain;margin-bottom:2px;display:block;" /></div>`;
              return `
                <div class="tang-card-hover" style="padding:8px 6px;border-radius:10px;text-align:center;background:${c.jackpot ? 'linear-gradient(160deg,rgba(128,58,22,0.62),rgba(22,15,17,0.96))' : 'rgba(20,15,17,0.92)'};border:1.5px solid ${c.jackpot ? '#ecc97b' : 'rgba(214,174,98,0.26)'};">
                  <div style="display:flex;justify-content:center;margin-bottom:4px;">${iconHtml}</div>
                  <div style="font-size:11.5px;font-weight:900;color:${c.jackpot ? '#f6dc96' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(c.title)}</div>
                  <div style="font-size:10px;color:${c.jackpot ? '#e8c370' : '#b3a288'};margin-top:2px;">${escapeHtml(c.subtitle)}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `
        : ''
    }
  `;
}

function renderWorldMapModalBody(): string {
  const task = state.zhuaguiTask;
  const escort = state.escortTask;
  const hasBandits = Boolean(state.banditRaid?.active && state.banditRaid.raiders.length > 0);
  return `
    <div class="worldmap-grid">
      ${(Object.values(WORLD_MAPS))
        .map((m) => {
          const isCur = ui.worldMap === m.id;
          const hasQuest = task && task.mapId === m.id;
          const hasEscort = escort && escort.targetMap === m.id;
          const hasRaid = hasBandits && m.id === 'changan';
          return `
            <div class="worldmap-card ${isCur ? 'current' : ''}" data-teleport-map="${m.id}">
              <img src="/assets/bg/${m.bgKey}.png" alt="${escapeHtml(m.name)}" />
              <div style="position:absolute;top:10px;left:10px;z-index:3;display:flex;gap:5px;flex-wrap:wrap;">
                <span class="tang-seal gold">${m.recommendedLv}</span>
                ${!m.safeZone ? `<span class="tang-seal crimson">秘宝金箱</span>` : ''}
                ${isCur ? `<span class="tang-seal jade">当前所在</span>` : ''}
                ${hasQuest ? `<span class="tang-seal crimson">抓鬼第${task.ring}环</span>` : ''}
                ${hasEscort ? `<span class="tang-seal gold">交镖驿站</span>` : ''}
                ${hasRaid ? `<span class="tang-seal crimson">强盗袭城</span>` : ''}
              </div>
              <div class="worldmap-overlay">
                <div style="font-size:17px;font-family:'KaiTi','STKaiti',serif;letter-spacing:1px;font-weight:900;color:#f6dc96;">${escapeHtml(m.name)}</div>
                <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">${escapeHtml(m.subtitle)}</div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <div style="margin-top:14px;padding:11px 14px;border-radius:12px;background:rgba(20,15,17,0.94);border:1.5px solid rgba(214,174,98,0.44);">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">长安经典 NPC 导标旗直飞</span>
        <span class="tang-seal gold">一键跨图</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;">
        ${QUICK_NPC_TELEPORTS.map(
          (n) => `
          <button class="btn npc-teleport-btn" data-teleport-npc="${n.id}" style="flex-direction:column;padding:7px 6px;gap:3px;background:linear-gradient(180deg,rgba(36,26,25,0.95),rgba(19,14,15,0.97));border:1.5px solid rgba(214,174,98,0.34);">
            <div class="model-plinth-wrap" style="width:52px;height:50px;">
              <span class="model-plinth-shadow" style="height:8px;"></span>
              <img src="/assets/sprites/${n.spriteKey}.png" style="position:relative;z-index:2;width:46px;height:46px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.6));" />
            </div>
            <span style="font-size:12px;font-weight:900;color:#f6dc96;">${n.name}</span>
            <span style="font-size:10px;color:#b3a288;">${n.role}</span>
          </button>
        `
        ).join('')}
      </div>
    </div>
  `;
}

function renderQuestsModalBody(): string {
  const task = state.zhuaguiTask;
  const clearedTier = state.stats.arenaTierCleared ?? 0;
  const clearedStars = state.stats.tianxingCleared ?? [];
  const da = state.dailyActivity ?? { points: 20, claimedTiers: [], resetsCompleted: 0 };
  const allDailyClaimed = DAILY_ACTIVITY_CHESTS.every((c) => da.claimedTiers.includes(c.points));
  const dailyReadyCount = DAILY_ACTIVITY_CHESTS.filter((c) => da.points >= c.points && !da.claimedTiers.includes(c.points)).length;

  const dailyBannerHtml = `
    <div style="margin-bottom:12px;padding:10px 14px;border-radius:10px;background:linear-gradient(135deg,rgba(48,32,22,0.92),rgba(20,15,17,0.96));border:1px solid rgba(214,174,98,0.45);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:7px;">
        <span style="font-size:13px;font-weight:900;color:#f3d792;">每日活跃度：<b style="color:#46b28a;">${da.points} / 100</b> <span style="font-size:11px;color:#b3a288;font-weight:700;">（战斗+20 / 迷宫+15 / 炼妖鉴定+15 / 垂钓挖宝+10 · 已满轮 ${da.resetsCompleted} 日）</span></span>
        ${allDailyClaimed ? `<button class="btn btn-sm btn-jade" id="btn-reset-activity">开启新一轮活跃日</button>` : ''}
      </div>
      <div style="height:6px;border-radius:3px;background:#120d10;margin-bottom:8px;overflow:hidden;border:1px solid rgba(214,174,98,0.28);">
        <div style="height:100%;width:${da.points}%;background:linear-gradient(90deg,#b87222,#e8c370,#46b28a);transition:width 0.3s ease;"></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;">
        ${DAILY_ACTIVITY_CHESTS.map((c) => {
          const claimed = da.claimedTiers.includes(c.points);
          const ready = !claimed && da.points >= c.points;
          return `
            <button class="btn btn-sm ${ready ? 'btn-gold' : ''}" data-claim-activity="${c.points}" ${!ready ? 'disabled' : ''} style="flex-direction:column;gap:2px;padding:6px 5px;border-color:${claimed ? 'rgba(70,178,138,0.45)' : ready ? '#f7df9d' : 'rgba(214,174,98,0.2)'};" title="${escapeHtml(c.name)}：${escapeHtml(c.desc)}">
              <span style="font-size:12px;font-weight:900;color:${claimed ? '#79ccb0' : ready ? '#211304' : '#e8c370'};">${claimed ? '✓ ' : ''}${c.points} 活跃</span>
              <span style="font-size:9.5px;color:${ready ? '#331d06' : '#b3a288'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${claimed ? '已领取' : c.desc}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  return `
    <div class="tang-modal-tabs">
      <button class="btn btn-sm ${ui.questsTab === 'pve' ? 'btn-gold' : ''}" data-quests-tab="pve">抓鬼师门${dailyReadyCount > 0 ? ` (${dailyReadyCount}礼)` : ''}</button>
      <button class="btn btn-sm ${ui.questsTab === 'dungeons' ? 'btn-gold' : ''}" data-quests-tab="dungeons">经典副本 (${state.stats.dungeonsCleared ?? 0})</button>
      <button class="btn btn-sm ${ui.questsTab === 'maze' ? 'btn-gold' : ''}" data-quests-tab="maze">帮派/迷宫</button>
      <button class="btn btn-sm ${ui.questsTab === 'worldboss' ? 'btn-gold' : ''}" data-quests-tab="worldboss">蚩尤/生死劫</button>
      <button class="btn btn-sm ${ui.questsTab === 'stars' ? 'btn-gold' : ''}" data-quests-tab="stars">天罡/生肖 (${clearedStars.length}/12)</button>
      <button class="btn btn-sm ${ui.questsTab === 'chuangguan' ? 'btn-gold' : ''}" data-quests-tab="chuangguan">门派闯关 (${state.stats.chuangguanCleared ?? 0})</button>
      <button class="btn btn-sm ${ui.questsTab === 'arena' ? 'btn-gold' : ''}" data-quests-tab="arena">武神坛 (${clearedTier}/5)</button>
    </div>

    ${ui.questsTab === 'pve' ? dailyBannerHtml : ''}

    ${
      ui.questsTab === 'maze'
        ? (() => {
            const gw = state.guildWar ?? { season: 1, captured: [], chestClaimed: false, seasonsWon: 0 };
            const cv = ensureCaravanState(state);
            const subBar = `
              <div style="display:flex;justify-content:center;margin-bottom:10px;">
                <div class="tang-subtabs">
                  <button class="tang-subtab-btn ${ui.mazeSubMode === 'maze' ? 'active' : ''}" data-maze-submode="maze">帮派秘境迷宫 (${state.guildMaze?.floor ?? 1}层)</button>
                  <button class="tang-subtab-btn ${ui.mazeSubMode === 'guildwar' ? 'active' : ''}" data-maze-submode="guildwar">盛唐帮派联赛夺旗 (${gw.captured.length}/3旗)</button>
                  <button class="tang-subtab-btn ${ui.mazeSubMode === 'caravan' ? 'active' : ''}" data-maze-submode="caravan">丝路帮派跑商 (Lv.${cv.guildLevel}/10)</button>
                </div>
              </div>
            `;
            if (ui.mazeSubMode === 'caravan') {
              const cargoCnt = getCaravanCargoCount(cv);
              const readyTurnIn = cv.ticketSilver >= cv.targetSilver;
              const pctTicket = Math.min(100, Math.round((cv.ticketSilver / cv.targetSilver) * 100));
              const cvCbg = getCaravanCBGValue(state);
              const curCityDef = TRADE_CITIES.find((c) => c.id === cv.currentCity) ?? TRADE_CITIES[0];
              const mapNodes = TRADE_CITIES.map((c) => ({
                id: c.id,
                name: c.name,
                regionTag: c.regionTag,
                specialtyName: TRADE_GOODS.find((g) => g.id === c.specialty)?.name.slice(2) ?? '',
                hotName: TRADE_GOODS.find((g) => g.id === c.hotDemand)?.name.slice(2) ?? '',
                x: c.x,
                y: c.y,
              }));
              return `
                ${subBar}
                <div style="margin-bottom:10px;padding:11px 14px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:280px;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐丝路跑商 · 白虎堂银票商号</span>
                      <span class="tang-seal ${cv.guildLevel >= 10 ? 'jade' : cv.guildLevel > 0 ? 'gold' : 'crimson'}">${cv.guildLevel >= 10 ? '第一巨贾' : `商号 Lv.${cv.guildLevel}/10`}</span>
                      <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${cvCbg.toLocaleString()} / +¥24,000</span>
                    </div>
                    <div style="font-size:11.5px;color:#dfd0b6;">
                      当前驻地 <b style="color:#f6dc96;">${curCityDef.name}</b> ｜ 银票 <b style="color:${readyTurnIn ? '#63cfa7' : '#f3cc6b'};">${(cv.ticketSilver / 10000).toFixed(2)}万 / 15.00万</b> (${pctTicket}%) ｜ 货箱 <b>${cargoCnt}/20</b> ｜ 永久增益：全队血攻 <b style="color:#63cfa7;">+${(cv.guildLevel * 0.4).toFixed(1)}%</b> · 战银 <b style="color:#f6dc96;">+${cv.guildLevel * 2}%</b>
                    </div>
                  </div>
                  <div style="display:flex;gap:7px;flex-wrap:wrap;">
                    <button class="btn btn-sm btn-gold" id="btn-caravan-auto-step" style="padding:8px 14px;font-weight:900;">
                      ${readyTurnIn ? '立即白虎堂交票领巨赏!' : '商队总管 · 一键最优倒货'}
                    </button>
                  </div>
                </div>
                ${
                  ui.lastCaravanMsg
                    ? `<div style="margin-bottom:9px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastCaravanMsg))}</div>`
                    : ''
                }
                <div style="margin-bottom:10px;border-radius:10px;overflow:hidden;">
                  ${getSilkRoadMapSvg(mapNodes, cv.currentCity)}
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
                  ${TRADE_GOODS.map((g) => {
                    const price = cv.prices[cv.currentCity][g.id];
                    const held = cv.cargo[g.id] ?? 0;
                    const avg = cv.cargoAvgCost[g.id] ?? 0;
                    const isCheap = price <= g.basePrice * 0.8;
                    const isHot = price >= g.basePrice * 1.42;
                    let bestSellCity = TRADE_CITIES[0];
                    let bestSellPrice = 0;
                    for (const tc of TRADE_CITIES) {
                      if (cv.prices[tc.id][g.id] > bestSellPrice) {
                        bestSellPrice = cv.prices[tc.id][g.id];
                        bestSellCity = tc;
                      }
                    }
                    const canBuy = cargoCnt < 20 && cv.ticketSilver >= price;
                    return `
                      <div class="tang-card-hover" style="padding:9px 11px;border-radius:10px;background:linear-gradient(160deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${held > 0 ? 'rgba(99,207,167,0.62)' : isCheap ? 'rgba(232,195,112,0.58)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                          <span style="font-size:13px;font-weight:900;color:#f4d892;">${g.name}</span>
                          <span class="tang-seal ${isCheap ? 'jade' : isHot ? 'crimson' : 'gold'}">${isCheap ? '特产低价' : isHot ? '紧俏暴利' : '市价平稳'}</span>
                        </div>
                        <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#dfd0b6;">
                          <span>现价 <b style="color:${isCheap ? '#63cfa7' : isHot ? '#f3b568' : '#f6dc96'};">${price.toLocaleString()} 两</b></span>
                          <span>货箱 <b style="color:${held > 0 ? '#63cfa7' : '#9c8c74'};">${held} 箱</b></span>
                        </div>
                        <div style="font-size:10px;color:#b3a288;">
                          ${held > 0 ? `均本 ${avg.toLocaleString()} 两 · 现售${price >= avg ? `净赚 +${((price - avg) * held).toLocaleString()}` : `折价 ${((price - avg) * held).toLocaleString()}`}` : `最高收购：${bestSellCity.name} (${bestSellPrice.toLocaleString()} 两)`}
                        </div>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:auto;">
                          <button class="btn btn-sm" data-caravan-buy="${g.id}" ${!canBuy ? 'disabled' : ''} style="padding:4px 6px;font-size:11px;">满仓买入</button>
                          <button class="btn btn-sm" data-caravan-sell="${g.id}" ${held <= 0 ? 'disabled' : ''} style="padding:4px 6px;font-size:11px;">全部卖出</button>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `;
            }
            if (ui.mazeSubMode === 'guildwar') {
              const all3 = gw.captured.length >= 3;
              const isCap = (id: GuildWarNodeId) => gw.captured.includes(id);
              return `
                ${subBar}
                <div style="display:flex;flex-direction:column;gap:11px;">
                  <div style="padding:11px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(98,34,28,0.58),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <div>
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">盛唐帮派联赛 · 第 ${gw.season} 届三路夺旗沙盘</span>
                        <span class="tang-seal ${all3 ? 'jade' : 'crimson'}">已夺 ${gw.captured.length}/3 旗 · 冠军 ${gw.seasonsWon} 届</span>
                      </div>
                      <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">点击战旗沙盘或下方要塞发起 10v10 帮战夺旗；连夺三旗解锁 +150万银 + 150神兵 + 高图 + 10神兜兜冠军金箱。</div>
                    </div>
                    <div style="display:flex;gap:7px;flex-wrap:wrap;">
                      ${
                        all3 && !gw.chestClaimed
                          ? `<button class="btn btn-sm btn-gold" id="btn-claim-guildwar-chest">领总冠军分红金箱</button>`
                          : all3 && gw.chestClaimed
                          ? `<button class="btn btn-sm btn-jade" id="btn-next-guildwar-season">开启第 ${gw.season + 1} 届帮派联赛</button>`
                          : `<span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;">尚余 ${3 - gw.captured.length} 面敌旗</span>`
                      }
                    </div>
                  </div>

                  <!-- Illustrated SVG 3-Lane Tang Guild War Battlefield Tactical Map -->
                  <div style="border-radius:11px;overflow:hidden;border:1.5px solid rgba(214,174,98,0.48);background:radial-gradient(ellipse at center,#261b1b 0%,#120d0f 85%);padding:6px;">
                    <svg width="100%" viewBox="0 0 820 226" xmlns="http://www.w3.org/2000/svg" style="display:block;">
                      <rect x="6" y="6" width="808" height="214" rx="10" fill="rgba(22,16,18,0.82)" stroke="rgba(232,195,112,0.34)" stroke-width="1.4"/>
                      <rect x="11" y="11" width="798" height="204" rx="7" fill="none" stroke="rgba(232,195,112,0.14)" stroke-width="1"/>
                      <g transform="translate(778, 34)" opacity="0.72">
                        <circle cx="0" cy="0" r="13" fill="rgba(20,14,16,0.72)" stroke="#e8c370" stroke-width="1"/>
                        <polygon points="0,-9 2.6,0 0,9 -2.6,0" fill="#f6dc96"/>
                        <text x="0" y="-15" text-anchor="middle" fill="#e8c370" font-size="8" font-weight="900" font-family="KaiTi,STKaiti,serif">北</text>
                      </g>
                      <path d="M125,112 Q265,54 410,52" fill="none" stroke="${isCap('guildwar_tower') ? '#46b28a' : '#d8a441'}" stroke-width="3.6" stroke-dasharray="10 6" opacity="0.85"/>
                      <path d="M125,112 Q285,172 455,174" fill="none" stroke="${isCap('guildwar_depot') ? '#46b28a' : '#d8a441'}" stroke-width="3.6" stroke-dasharray="10 6" opacity="0.85"/>
                      <path d="M410,52 Q565,64 702,112" fill="none" stroke="${isCap('guildwar_flag') ? '#46b28a' : '#c94c3d'}" stroke-width="3.6" stroke-dasharray="10 6" opacity="0.85"/>
                      <path d="M455,174 Q585,158 702,112" fill="none" stroke="${isCap('guildwar_flag') ? '#46b28a' : '#c94c3d'}" stroke-width="3.6" stroke-dasharray="10 6" opacity="0.85"/>
                      <g transform="translate(110,112)">
                        <circle cx="0" cy="0" r="44" fill="rgba(70,178,138,0.18)" stroke="#63cfa7" stroke-width="2.2"/>
                        <rect x="-26" y="-22" width="52" height="34" rx="7" fill="#1e3d33" stroke="#79ccb0" stroke-width="1.8"/>
                        <text x="0" y="0" text-anchor="middle" fill="#f6dc96" font-size="13" font-weight="900" font-family="KaiTi,STKaiti,serif">我帮大营</text>
                        <text x="0" y="31" text-anchor="middle" fill="#dfd0b6" font-size="10.5" font-weight="800">${escapeHtml(state.squadName.slice(0, 7))}</text>
                      </g>
                      ${GUILD_WAR_NODES.map((n) => {
                        const cap = isCap(n.id);
                        return `
                          <g transform="translate(${n.x},${n.y})" data-launch-encounter="${n.id}" style="cursor:pointer;">
                            ${!cap ? `<circle class="svg-orbit-pulse" cx="0" cy="0" r="44" fill="none" stroke="#f6dc96" stroke-width="1.6" stroke-dasharray="5 4"/>` : ''}
                            <circle cx="0" cy="0" r="38" fill="${cap ? 'rgba(30,78,60,0.52)' : 'rgba(116,32,26,0.52)'}" stroke="${cap ? '#63cfa7' : '#e8be66'}" stroke-width="2.5"/>
                            <line x1="-12" y1="-22" x2="-12" y2="20" stroke="#f6dc96" stroke-width="3" stroke-linecap="round"/>
                            <polygon points="-10,-22 22,-13 -10,-2" fill="${cap ? '#2e8b6e' : '#b83228'}" stroke="#f6dc96" stroke-width="1.4"/>
                            <text x="6" y="-8" text-anchor="middle" fill="#fff8e6" font-size="10" font-weight="900" font-family="KaiTi,STKaiti,serif">${cap ? '胜' : '敌'}</text>
                            <text x="0" y="32" text-anchor="middle" fill="${cap ? '#79ccb0' : '#f3d58d'}" font-size="11.5" font-weight="900" font-family="KaiTi,STKaiti,serif">${n.name}${cap ? ' ✓' : ''}</text>
                          </g>
                        `;
                      }).join('')}
                    </svg>
                  </div>

                  <!-- 3 Stronghold Tactical Launch Cards -->
                  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
                    ${GUILD_WAR_NODES.map((n) => {
                      const cap = isCap(n.id);
                      const sp = PET_SPECIES[n.speciesId] ?? PET_SPECIES.diting;
                      return `
                        <div class="tang-card-hover" style="padding:10px 11px;border-radius:11px;background:linear-gradient(160deg,rgba(35,26,26,0.96),rgba(17,12,14,0.98));border:1.5px solid ${cap ? 'rgba(70,178,138,0.68)' : 'rgba(214,174,98,0.46)'};display:flex;flex-direction:column;gap:7px;">
                          <div style="display:flex;align-items:center;gap:9px;">
                            <div class="model-plinth-wrap" style="width:58px;height:58px;margin:0;flex-shrink:0;">
                              <span class="model-plinth-shadow" style="width:76%;height:9px;"></span>
                              <img src="/assets/sprites/${sp.spriteKey}.png" style="position:relative;z-index:2;width:54px;height:54px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));" />
                            </div>
                            <div style="flex:1;min-width:0;">
                              <div style="font-size:10.5px;font-weight:900;color:#c9b89c;">${n.lane} · Lv.${n.level}</div>
                              <div style="font-size:13.5px;font-weight:900;color:#f6dc96;">${n.name} ${cap ? '<span class="tang-seal jade">已夺旗</span>' : ''}</div>
                              <div style="font-size:10.5px;color:#dfd0b6;">${n.bossName}</div>
                            </div>
                          </div>
                          <div style="font-size:11px;color:#e8c370;">奖励：${n.rewardNote}</div>
                          <button class="btn btn-sm ${cap ? '' : 'btn-gold'}" data-launch-encounter="${n.id}" style="margin-top:auto;">
                            ${cap ? '再战刷赏' : `攻破${n.name}夺旗`}
                          </button>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }
            if (!state.guildMaze || state.guildMaze.tiles.length !== 12) {
              state.guildMaze = createGuildMazeFloor(1, 0);
            }
            const maze = state.guildMaze;
            const bossPool = ['chiguo', 'diting', 'baize', 'sunwukong', 'qilin'];
            const bossSp = PET_SPECIES[bossPool[(maze.floor - 1) % bossPool.length]] ?? PET_SPECIES.chiguo;
            const revealedCount = maze.tiles.filter((t) => t.revealed).length;
            const remainingUnclaimed = maze.tiles.filter((t) => !t.claimed).length;
            const bossTile = maze.tiles.find((t) => t.kind === 'boss');
            return `
              ${subBar}
              <div style="display:flex;flex-direction:column;gap:12px;">
                <div style="padding:12px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(46,27,24,0.95),rgba(19,14,16,0.98));border:1.5px solid rgba(214,174,98,0.58);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:16px;font-weight:900;color:#f6dc96;">帮派秘境迷宫 · 第 ${maze.floor} 层</span>
                      <span class="tang-seal gold">已探 ${revealedCount}/12 宫</span>
                      <span class="tang-seal jade">破关 ${maze.totalFloorsCleared} 层</span>
                    </div>
                    <div style="font-size:12px;color:#dfd0b6;margin-top:3px;">点击迷雾石室点亮宫灯寻宝：银库、五宝秘匣、祈福神坛、红书秘阁；击败【第${maze.floor}层守护尊】开启终极宝箱直通下层。</div>
                  </div>
                  <div style="display:flex;gap:7px;flex-wrap:wrap;">
                    <button class="btn btn-sm btn-gold" id="btn-maze-sweep" ${remainingUnclaimed === 0 || (remainingUnclaimed === 1 && bossTile?.revealed && !maze.bossDefeated) ? 'disabled' : ''}>一键扫荡迷雾</button>
                    ${
                      maze.bossDefeated
                        ? `<button class="btn btn-sm btn-jade" id="btn-maze-next-floor">踏入第 ${maze.floor + 1} 层迷宫</button>`
                        : bossTile?.revealed
                        ? `<button class="btn btn-sm btn-crimson" data-launch-encounter="maze_guardian">迎战守护尊</button>`
                        : ''
                    }
                  </div>
                </div>
                ${
                  ui.mazeLastMsg
                    ? `<div style="padding:8px 12px;border-radius:9px;background:rgba(214,174,98,0.14);border:1px solid rgba(232,195,112,0.56);color:#f6dc96;font-size:12.5px;font-weight:900;">${escapeHtml(stripUiEmoji(ui.mazeLastMsg))}</div>`
                    : ''
                }
                <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;">
                  ${maze.tiles
                    .map((t) => {
                      if (!t.revealed) {
                        return `
                          <button class="btn tang-card-hover" data-maze-tile="${t.index}" style="min-height:112px;flex-direction:column;gap:5px;padding:10px;border-radius:11px;background:radial-gradient(circle at 50% 34%,rgba(66,44,32,0.68),rgba(20,15,17,0.97));border:1.5px dashed rgba(214,174,98,0.44);text-align:center;">
                            <span class="tang-seal gold" style="font-size:10px;padding:2px 8px;">未启石室</span>
                            <span style="font-size:13px;font-weight:900;color:#f4ead6;">迷雾石室 #${t.index + 1}</span>
                            <span style="font-size:10.5px;color:#b3a288;">点击点亮宫灯探查</span>
                          </button>
                        `;
                      }
                      if (t.kind === 'boss') {
                        return `
                          <button class="btn tang-card-hover" data-maze-tile="${t.index}" ${maze.bossDefeated ? 'disabled' : ''} style="min-height:112px;flex-direction:column;gap:4px;padding:8px;border-radius:11px;background:${maze.bossDefeated ? 'linear-gradient(155deg,rgba(24,52,40,0.65),rgba(17,13,15,0.96))' : 'linear-gradient(155deg,rgba(104,26,24,0.82),rgba(20,14,16,0.98))'};border:1.5px solid ${maze.bossDefeated ? '#46b28a' : '#d65a47'};text-align:center;">
                            <div class="model-plinth-wrap" style="width:56px;height:56px;margin:0 auto;">
                              <span class="model-plinth-shadow" style="width:76%;height:9px;"></span>
                              <img src="/assets/sprites/${bossSp.spriteKey}.png" style="position:relative;z-index:2;width:52px;height:52px;object-fit:contain;margin-bottom:2px;filter:${maze.bossDefeated ? 'grayscale(0.45)' : 'drop-shadow(0 4px 8px rgba(0,0,0,0.65))'};" />
                            </div>
                            <span style="font-size:12px;font-weight:900;color:${maze.bossDefeated ? '#63cfa7' : '#f6dc96'};">${maze.bossDefeated ? '守护尊已伏诛' : `守护尊 · ${bossSp.name}`}</span>
                            <span style="font-size:10px;color:${maze.bossDefeated ? '#dfd0b6' : '#f0b8aa'};">${maze.bossDefeated ? '已斩获终极大宝箱' : '点击迎战破关'}</span>
                          </button>
                        `;
                      }
                      const meta =
                        t.kind === 'silver'
                          ? { tag: '银库', title: '帮派银库', color: '#f6dc96', seal: 'gold' }
                          : t.kind === 'treasure'
                          ? { tag: '秘匣', title: '秘境宝匣', color: '#e8c370', seal: 'gold' }
                          : t.kind === 'shrine'
                          ? { tag: '神坛', title: '祈福神坛', color: '#63cfa7', seal: 'jade' }
                          : { tag: '红书', title: '秘藏书阁', color: '#e67363', seal: 'crimson' };
                      return `
                        <div style="min-height:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:8px 6px;border-radius:11px;background:rgba(24,18,20,0.95);border:1.5px solid ${meta.color}66;text-align:center;">
                          <span class="tang-seal ${meta.seal}" style="font-size:10px;padding:2px 8px;">${meta.tag} · 已收</span>
                          <span style="font-size:12px;font-weight:900;color:${meta.color};">${meta.title}</span>
                          <span style="font-size:10.5px;color:#dfd0b6;line-height:1.3;">${escapeHtml(t.rewardNote ?? '')}</span>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          })()
        : ui.questsTab === 'dungeons'
        ? `
      <div style="display:flex;flex-direction:column;gap:11px;">
        ${CLASSIC_DUNGEONS.map((d) => {
          const prog = state.stats.dungeonProgress?.[d.id] ?? 0; // 0, 1, or 2 stages cleared
          const nextStage = d.stages[Math.min(2, prog)];
          return `
            <div style="padding:13px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(36,26,26,0.96),rgba(17,12,14,0.98));border:1.5px solid rgba(214,174,98,0.48);display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span style="font-size:16px;font-weight:900;color:#f3d58d;">${d.name}</span>
                    <span class="tang-seal ${prog >= 3 ? 'jade' : 'gold'}">进度 ${prog} / 3 关</span>
                  </div>
                  <div style="font-size:11.5px;color:#c9b89c;margin-top:3px;">${d.subtitle}</div>
                </div>
                <button class="btn btn-gold" data-launch-encounter="${nextStage.encounterId}" style="padding:7px 14px;">
                  进军第 ${nextStage.stage}/3 关 · ${nextStage.bossName}
                </button>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
                ${d.stages
                  .map((st) => {
                    const cleared = st.stage <= prog;
                    const active = st.stage === nextStage.stage;
                    const sp = PET_SPECIES[st.speciesId] ?? PET_SPECIES.guiwang;
                    return `
                      <div class="tang-card-hover" data-launch-encounter="${st.encounterId}" style="cursor:pointer;display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:10px;background:${active ? 'rgba(98,42,26,0.44)' : 'rgba(18,13,15,0.9)'};border:1.5px solid ${cleared ? 'rgba(70,178,138,0.62)' : active ? 'rgba(232,195,112,0.78)' : 'rgba(214,174,98,0.22)'};">
                        <div class="model-plinth-wrap" style="width:54px;height:54px;margin:0;flex-shrink:0;">
                          <span class="model-plinth-shadow" style="width:76%;height:9px;"></span>
                          <img src="/assets/sprites/${sp.spriteKey}.png" style="position:relative;z-index:2;width:50px;height:50px;object-fit:contain;margin-bottom:2px;" />
                        </div>
                        <div style="min-width:0;flex:1;">
                          <div style="font-size:12px;font-weight:900;color:${cleared ? '#63cfa7' : active ? '#f6dc96' : '#dfd0b6'};">第${st.stage}关 · ${st.bossName}</div>
                          <div style="font-size:10.5px;color:#b3a288;">Lv.${st.level} · 银 ${formatSilver(st.rewardSilver)}</div>
                          <div style="font-size:10px;font-weight:900;color:${cleared ? '#63cfa7' : active ? '#e8c370' : '#786858'};">${cleared ? '已攻克' : active ? '当前目标' : '待解锁'}</div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
              <div style="font-size:11.5px;color:#e8c370;font-weight:800;padding:5px 10px;border-radius:8px;background:rgba(72,38,24,0.38);border:1px solid rgba(214,174,98,0.28);">
                关底大赏：${d.finalRewardDesc}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `
        : ui.questsTab === 'worldboss'
        ? (() => {
            const bestDmg = state.stats.worldBossBestDmg ?? 0;
            const bestTier = getWorldBossTier(bestDmg);
            const curSsj = state.stats.shengsijieCleared ?? 0;
            const peakSsj = Math.max(state.stats.shengsijieBestCleared ?? 0, curSsj);
            const ssjCycles = state.stats.shengsijieCycles ?? 0;
            const nextSsj = SHENGSIJIE_FLOORS[Math.min(8, curSsj)];
            const dmCleared = state.stats.damingCleared ?? 0;
            const nextDm = DAMING_PALACE_FLOORS[Math.min(11, dmCleared)];
            const dmCbg = getDamingPalaceCBGValue(state);
            const wbSubBar = `
              <div style="display:flex;justify-content:center;margin-bottom:10px;">
                <div class="tang-subtabs">
                  <button class="tang-subtab-btn ${ui.worldBossSubMode === 'chiyou' ? 'active' : ''}" data-worldboss-submode="chiyou">蚩尤世界首领 (5回合冲榜)</button>
                  <button class="tang-subtab-btn ${ui.worldBossSubMode === 'shengsijie' ? 'active' : ''}" data-worldboss-submode="shengsijie">生死劫九重宝塔 (${curSsj}/9关)</button>
                  <button class="tang-subtab-btn ${ui.worldBossSubMode === 'daming' ? 'active' : ''}" data-worldboss-submode="daming">大明宫十二重 (${dmCleared}/12层)</button>
                </div>
              </div>
            `;
            if (ui.worldBossSubMode === 'daming') {
              return `
                ${wbSubBar}
                <div style="display:grid;grid-template-columns:252px 1fr;gap:12px;align-items:stretch;">
                  <div style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(128,44,32,0.44),rgba(18,13,15,0.98) 78%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px;">
                    ${getDamingPalaceTowerSvg(dmCleared, nextDm.floor)}
                    <div style="width:100%;padding:7px 9px;border-radius:9px;background:rgba(20,14,16,0.94);border:1px solid rgba(214,174,98,0.34);font-size:11px;color:#dfd0b6;line-height:1.5;text-align:center;">
                      <div>大明宫御印：<b style="color:#63cfa7;">血攻 +${(dmCleared * 0.5).toFixed(1)}% · 速 +${dmCleared * 5}</b></div>
                      <div>藏宝阁估价：<b style="color:#f6dc96;">+¥${dmCbg.toLocaleString()}</b>（满12层 +¥36,000）</div>
                    </div>
                    <button class="btn btn-gold" data-launch-encounter="${nextDm.id}" style="width:100%;padding:8px;font-size:12.5px;font-weight:900;">
                      ${dmCleared >= 12 ? '凌霄重战 · 12重大明凌霄顶' : `登阶第 ${nextDm.floor} 重 · ${nextDm.palaceName}`}
                    </button>
                  </div>
                  <div style="display:flex;flex-direction:column;gap:9px;">
                    <div style="padding:9px 13px;border-radius:10px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.58);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                      <div>
                        <span style="font-size:14.5px;font-weight:900;color:#f6dc96;">盛唐大明宫 · 十二秘境玉阶爬塔</span>
                        <span class="tang-seal ${dmCleared >= 12 ? 'jade' : dmCleared > 0 ? 'gold' : 'crimson'}" style="margin-left:6px;">${dmCleared >= 12 ? '凌霄天尊' : `${dmCleared}/12重`}</span>
                        <div style="font-size:11px;color:#dfd0b6;margin-top:2px;">10v10 满编禁军守殿！3/6/9/12 重必落 140灵饰 · 高红书高图 · 150附魔神兵 · 160元身龙魂神兵！</div>
                      </div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;flex:1;">
                      ${DAMING_PALACE_FLOORS.map((fl) => {
                        const cleared = fl.floor <= dmCleared;
                        const isNext = fl.floor === dmCleared + 1;
                        const locked = fl.floor > dmCleared + 1;
                        return `
                          <button class="btn tang-card-hover" data-launch-encounter="${fl.id}" ${locked ? 'disabled' : ''} style="flex-direction:column;align-items:stretch;justify-content:space-between;gap:5px;padding:8px 9px;border-radius:10px;text-align:left;background:${cleared ? 'linear-gradient(160deg,rgba(30,54,44,0.62),rgba(18,13,15,0.97))' : isNext ? 'linear-gradient(160deg,rgba(98,38,28,0.68),rgba(20,14,16,0.98))' : 'rgba(22,16,18,0.92)'};border:1.5px solid ${cleared ? 'rgba(99,207,167,0.68)' : isNext ? 'rgba(232,195,112,0.85)' : fl.milestone ? 'rgba(214,174,98,0.44)' : 'rgba(214,174,98,0.22)'};white-space:normal;">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                              <span style="font-size:12px;font-weight:900;color:${cleared ? '#63cfa7' : '#f6dc96'};">${fl.floor}重·${fl.palaceName}</span>
                              <span class="tang-seal ${cleared ? 'jade' : isNext ? 'crimson' : 'gold'}">${cleared ? '已破' : isNext ? '当前' : '未启'}</span>
                            </div>
                            <div style="font-size:10px;color:#dfd0b6;">${fl.guardianName} · Lv.${fl.level}</div>
                            <div style="font-size:10px;color:${fl.milestone ? '#f3cc6b' : '#b3a288'};font-weight:800;">${fl.rewardNote}</div>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>
              `;
            }
            if (ui.worldBossSubMode === 'shengsijie') {
              return `
                ${wbSubBar}
                <div style="display:grid;grid-template-columns:255px 1fr;gap:12px;align-items:stretch;">
                  <div style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(128,44,32,0.44),rgba(16,12,14,0.98) 80%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px;">
                    ${getShengSiJiePagodaSvg(curSsj, peakSsj, ssjCycles)}
                    <div style="width:100%;padding:7px 9px;border-radius:9px;background:rgba(20,14,16,0.92);border:1px solid rgba(214,174,98,0.36);font-size:11px;color:#dfd0b6;line-height:1.45;text-align:center;">
                      <div>永久双攻 <b style="color:#f6dc96;">+${(peakSsj * 0.6).toFixed(1)}%</b> · 双防 <b style="color:#63cfa7;">+${(peakSsj * 0.8).toFixed(1)}%</b></div>
                      <div>藏宝阁增值 <b style="color:#e8c370;">+¥${getShengSiJieCBGValue(state).toLocaleString()}</b>（满分 +¥18,000）</div>
                    </div>
                    ${
                      curSsj >= 9
                        ? `<button class="btn btn-jade" id="btn-reset-shengsijie" style="width:100%;padding:8px;font-size:13px;">开启第 ${ssjCycles + 1} 轮生死劫轮回</button>`
                        : `<button class="btn btn-gold" data-launch-encounter="${nextSsj.id}" style="width:100%;padding:8px;font-size:13px;">渡劫第 ${nextSsj.floor} 关 · ${nextSsj.name.split('·')[1]?.trim() ?? ''}</button>`
                    }
                  </div>
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    <div style="padding:8px 12px;border-radius:10px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.95));border:1.5px solid rgba(232,195,112,0.58);font-size:11.5px;color:#f6dc96;font-weight:800;">
                      生死劫 1→9 关：每通一关永久加全队双攻/双防与 +¥2,000 估价；3/6/9 关必掉 130 强化神兵、140 灵饰+高红书、150 附魔神兵+高图+15 兜兜。
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:1;">
                      ${SHENGSIJIE_FLOORS.map((fl) => {
                        const cleared = fl.floor <= curSsj;
                        const isNext = fl.floor === curSsj + 1;
                        const locked = fl.floor > curSsj + 1 && peakSsj < fl.floor - 1;
                        const sp = PET_SPECIES[fl.speciesId] ?? PET_SPECIES.baize;
                        return `
                          <button class="btn tang-card-hover" data-launch-encounter="${fl.id}" ${locked ? 'disabled' : ''} style="flex-direction:column;align-items:stretch;gap:4px;padding:8px 9px;border-radius:10px;text-align:left;background:${cleared ? 'linear-gradient(155deg,rgba(28,58,46,0.52),rgba(18,13,15,0.96))' : isNext ? 'linear-gradient(155deg,rgba(104,44,24,0.62),rgba(20,14,16,0.97))' : 'rgba(22,16,18,0.9)'};border:1.5px solid ${cleared ? 'rgba(99,207,167,0.68)' : isNext ? 'rgba(232,195,112,0.84)' : fl.milestone ? 'rgba(214,174,98,0.46)' : 'rgba(214,174,98,0.22)'};white-space:normal;">
                            <div style="display:flex;align-items:center;gap:7px;">
                              <div class="model-plinth-wrap" style="width:46px;height:46px;margin:0;flex-shrink:0;">
                                <span class="model-plinth-shadow" style="width:76%;height:8px;"></span>
                                <img src="/assets/sprites/${sp.spriteKey}.png" style="position:relative;z-index:2;width:42px;height:42px;object-fit:contain;margin-bottom:2px;filter:${locked ? 'grayscale(0.9) opacity(0.45)' : 'none'};" />
                              </div>
                              <div style="min-width:0;flex:1;">
                                <div style="font-size:12px;font-weight:900;color:${cleared ? '#63cfa7' : '#f6dc96'};">${fl.name}</div>
                                <div style="font-size:10px;color:#c9b89c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Lv.${fl.level} · ${fl.bossName.split('·')[0].trim()}</div>
                                <div style="font-size:9.5px;font-weight:900;color:${cleared ? '#63cfa7' : isNext ? '#e8c370' : '#8c7b6b'};">${cleared ? '已渡此劫 (可重刷)' : isNext ? '当前劫关 · 开战' : locked ? '需先破前关' : '可直击重刷'}</div>
                              </div>
                            </div>
                            <div style="font-size:9.5px;color:${fl.milestone ? '#f3cc6b' : '#b3a288'};font-weight:800;line-height:1.25;">${fl.rewardNote}</div>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>
              `;
            }
            return `
              ${wbSubBar}
              <div style="display:grid;grid-template-columns:340px 1fr;gap:14px;align-items:stretch;">
                <div style="background:radial-gradient(circle at top,rgba(128,32,26,0.62) 0%,#140e10 82%);border:1.5px solid rgba(232,195,112,0.72);border-radius:12px;padding:14px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
                  <div>
                    <span class="tang-seal crimson" style="padding:2px 9px;font-size:11px;">五回合极限输出试炼</span>
                    <div class="boss-showcase-stage">
                      <div class="boss-showcase-halo"></div>
                      <div class="boss-showcase-plinth"></div>
                      <img class="boss-showcase-img" src="/assets/sprites/pet_boss_guiwang.png" alt="蚩尤魔尊" />
                    </div>
                    <div style="font-size:20px;font-weight:900;color:#f6dc96;font-family:'KaiTi','STKaiti',serif;">蚩尤魔尊 · 上古战神</div>
                    <div style="font-size:12px;color:#dfd0b6;margin-top:3px;">血量 999,999 + 4 大魔将 · 五回合全力爆发冲榜</div>
                    <div style="margin-top:10px;padding:9px 10px;border-radius:9px;background:rgba(20,14,16,0.88);border:1px solid rgba(214,174,98,0.44);">
                      <div style="font-size:11px;color:#c9b89c;">历史最高 5 回合轰伤纪录 (已挑战 ${state.stats.worldBossRuns ?? 0} 次)</div>
                      <div style="font-size:21px;font-weight:900;color:#f6dc96;margin-top:2px;">${bestDmg > 0 ? `${bestDmg.toLocaleString()} · [${bestTier.grade}]` : '尚未留下纪录'}</div>
                    </div>
                  </div>
                  <button class="btn btn-crimson" data-launch-encounter="world_boss_chiyou" style="width:100%;padding:10px;font-size:14.5px;">
                    迎战蚩尤魔尊（5回合冲 SSS）
                  </button>
                </div>

                <div style="display:flex;flex-direction:column;gap:8px;justify-content:center;">
                  <div style="font-size:14.5px;font-weight:900;color:#f3d58d;">蚩尤轰伤评级与豪礼梯度（打满 5 回合按累计总伤直领宝箱）</div>
                  ${WORLD_BOSS_TIERS.map((t) => {
                    const reached = bestDmg >= t.minDmg && bestDmg > 0;
                    return `
                      <div class="tang-card-hover" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:10px;background:rgba(23,17,19,0.92);border:1.5px solid ${reached ? 'rgba(99,207,167,0.68)' : 'rgba(214,174,98,0.26)'};flex-wrap:wrap;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          <span class="tang-seal ${reached ? 'jade' : 'gold'}" style="min-width:46px;padding:3px 8px;font-size:14px;">${t.grade}</span>
                          <div>
                            <div style="font-size:13.5px;font-weight:900;color:#f6dc96;">${t.title} ${reached ? `<span style="color:#63cfa7;font-size:11px;">✓ 已达成</span>` : ''}</div>
                            <div style="font-size:11px;color:#b3a288;">伤害门槛：${t.minDmg === 0 ? '参与即领' : `≥ ${t.minDmg.toLocaleString()} 总伤`}</div>
                          </div>
                        </div>
                        <div style="font-size:12px;font-weight:800;color:#e8c370;">
                          银 ${formatSilver(t.silver)} + 五宝×${t.fiveTreasures}${t.tickets > 0 ? ` + 转盘券×${t.tickets}` : ''}${t.highBook ? ' + 高兽决' : ''}${t.highMap ? ' + 高级宝图' : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          })()
        : ui.questsTab === 'stars'
        ? (() => {
            const zCleared = state.stats.zodiacCleared ?? [];
            const dsCleared = state.stats.dishaStarsCleared ?? [];
            const starsModeBar = `
              <div style="display:flex;justify-content:center;margin-bottom:11px;">
                <div class="tang-subtabs">
                  <button class="tang-subtab-btn ${ui.starsTabSubMode === 'tianxing' ? 'active' : ''}" data-stars-tab-submode="tianxing">十二天罡星图 (${clearedStars.length}/12)</button>
                  <button class="tang-subtab-btn ${ui.starsTabSubMode === 'disha7' ? 'active' : ''}" data-stars-tab-submode="disha7">七星地煞塔 (${dsCleared.length}/7★)</button>
                  <button class="tang-subtab-btn ${ui.starsTabSubMode === 'zodiac' ? 'active' : ''}" data-stars-tab-submode="zodiac">十二生肖降世录 (${zCleared.length}/12)</button>
                </div>
              </div>
            `;
            if (ui.starsTabSubMode === 'disha7') {
              const selDs = DISHA_STAR_TIERS.find((d) => d.star === ui.selectedDishaStar) ?? DISHA_STAR_TIERS[0];
              const selDone = dsCleared.includes(selDs.star);
              const dsCbg = getDishaCBGValue(state);
              return `
                ${starsModeBar}
                <div style="margin-bottom:10px;padding:10px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.7);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">北斗七星地煞试炼殿 · 1★→7★ 实景阵法战 (${dsCleared.length}/7★)</span>
                      <span class="tang-seal ${dsCleared.length >= 7 ? 'jade' : 'crimson'}">${dsCleared.length >= 7 ? '七星灭世尊' : `煞印 ${dsCleared.length}阶`}</span>
                    </div>
                    <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">永久七星煞印：双攻 <b style="color:#f3d58d;">+${(dsCleared.length * 0.6).toFixed(1)}%</b> · 双防 <b style="color:#63cfa7;">+${(dsCleared.length * 0.6).toFixed(1)}%</b> · 双暴 <b style="color:#e8c370;">+${(dsCleared.length * 0.5).toFixed(1)}%</b> · 估价 <b style="color:#f6dc96;">+¥${dsCbg.toLocaleString()}</b>（7★赠 160龙魂神兵）</div>
                  </div>
                  <button class="btn btn-gold" data-launch-encounter="${selDs.id}">迎战 ${selDs.star}★ ${selDs.name.split('·')[1]?.trim() ?? selDs.name}</button>
                </div>

                <div style="margin-bottom:10px;border-radius:10px;overflow:hidden;">
                  ${getDishaDipperSvg(DISHA_STAR_TIERS, dsCleared, selDs.star)}
                </div>

                <div style="padding:11px 14px;border-radius:10px;background:linear-gradient(180deg,rgba(35,26,26,0.96),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.48);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
                  <div style="flex:1;min-width:260px;">
                    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                      <span class="tang-seal crimson">${selDs.star}★ ${selDs.dipperName}</span>
                      <span style="font-size:15px;font-weight:900;color:#f6dc96;">${selDs.name} · Lv.${selDs.level}</span>
                      <span class="tang-seal gold">${selDs.arrayTag}</span>
                      ${selDone ? `<span class="tang-seal jade">已破阵</span>` : ''}
                    </div>
                    <div style="font-size:11.5px;color:#c9b89c;margin-top:4px;">敌方五门配置：铁血大唐 · 玄法龙宫 · 神封方寸 · 长生化生 · 狂攻魔王 + 5 尊前排煞星神兽</div>
                    <div style="font-size:11.5px;color:#e8c370;font-weight:800;margin-top:3px;">首通重赏：${selDs.rewardDesc}</div>
                  </div>
                  <div style="display:flex;align-items:center;gap:5px;">
                    ${selDs.petSpecies.map((spId) => `<div class="model-plinth-wrap" style="width:46px;height:46px;margin:0;background:rgba(16,12,14,0.84);border-radius:8px;border:1px solid rgba(214,174,98,0.34);" title="${PET_SPECIES[spId]?.name ?? ''}"><span class="model-plinth-shadow" style="width:74%;height:7px;bottom:2px;"></span><img src="/assets/sprites/${PET_SPECIES[spId]?.spriteKey ?? 'pet_huayao'}.png" style="position:relative;z-index:2;width:40px;height:40px;object-fit:contain;margin-bottom:2px;" /></div>`).join('')}
                  </div>
                  <button class="btn btn-gold" data-launch-encounter="${selDs.id}" style="min-width:128px;">${selDone ? '再战刷神兜兜' : `破阵 ${selDs.star}★ 地煞`}</button>
                </div>
              `;
            }
            if (ui.starsTabSubMode === 'zodiac') {
              return `
                ${starsModeBar}
                <div style="margin-bottom:11px;padding:11px 15px;border-radius:10px;background:linear-gradient(135deg,rgba(46,32,26,0.92),rgba(20,15,17,0.97));border:1px solid rgba(214,174,98,0.48);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div>
                    <div style="font-size:15px;font-weight:900;color:#f3d792;letter-spacing:0.4px;">十二生肖天降星宿 (${zCleared.length} / 12 尊)</div>
                    <div style="font-size:11.5px;color:#cbbba0;margin-top:2px;">永久星力：双攻 <b style="color:#f3d792;">+${(zCleared.length * 0.4).toFixed(1)}%</b> · 气血 <b style="color:#46b28a;">+${(zCleared.length * 0.5).toFixed(1)}%</b> · 藏宝阁 <b style="color:#e8c370;">+¥${getZodiacCBGValue(state).toLocaleString()}</b>（满 12 尊赠 150 附魔神兵）</div>
                  </div>
                  <button class="btn btn-sm btn-gold" id="btn-modal-summon-next-zodiac">大世界召唤下一尊生肖</button>
                </div>
                <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;">
                  ${ZODIAC_SPIRITS.map((z) => {
                    const done = zCleared.includes(z.index);
                    const isMilestone = z.index % 3 === 0;
                    const sp = PET_SPECIES[z.speciesId] ?? PET_SPECIES.qilin;
                    return `
                      <div class="tang-card-hover" style="padding:9px 10px;border-radius:10px;background:${done ? 'linear-gradient(160deg,rgba(20,15,17,0.65),rgba(17,13,15,0.96))' : 'linear-gradient(160deg,rgba(35,27,26,0.94),rgba(19,14,16,0.98))'};border:1px solid ${done ? 'rgba(70,178,138,0.58)' : isMilestone ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.28)'};display:flex;flex-direction:column;gap:7px;">
                        <div style="display:flex;align-items:center;gap:9px;">
                          <div class="model-plinth-wrap" style="width:48px;height:48px;margin:0;border-radius:8px;background:rgba(14,10,12,0.75);border:1px solid rgba(214,174,98,0.26);flex-shrink:0;">
                            <span class="model-plinth-shadow" style="width:74%;height:8px;bottom:2px;"></span>
                            <img src="/assets/sprites/${sp.spriteKey}.png" style="position:relative;z-index:2;width:44px;height:44px;object-fit:contain;margin-bottom:2px;" />
                            <span style="position:absolute;top:-5px;left:-5px;z-index:3;width:18px;height:18px;border-radius:4px;background:${done ? '#2e7f63' : isMilestone ? '#b83429' : '#3a2b24'};border:1px solid #e8c370;color:#fdf3d7;font-family:'KaiTi',serif;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;">${z.zodiacChar}</span>
                          </div>
                          <div style="min-width:0;flex:1;">
                            <div style="font-size:12.5px;font-weight:900;color:${done ? '#79ccb0' : '#f3d792'};">${z.name}</div>
                            <div style="font-size:10.5px;color:#b8a78c;margin-top:1px;">Lv.${z.level} · 银 ${formatSilver(z.rewardSilver)}</div>
                            <div style="font-size:10px;font-weight:800;color:${done ? '#46b28a' : isMilestone ? '#e8c370' : '#9c8d76'};margin-top:1px;">${done ? '✓ 已斩破' : isMilestone ? '星君重赏 · 140灵饰+高书' : '赏五宝×2 · 神兜兜×5'}</div>
                          </div>
                        </div>
                        <button class="btn btn-sm ${done ? 'btn-jade' : isMilestone ? 'btn-gold' : ''}" data-fight-zodiac="${z.index}" style="padding:4px 8px;font-size:11px;">${done ? '再战刷兜兜' : '迎战星宿'}</button>
                      </div>
                    `;
                  }).join('')}
                </div>
              `;
            }
            const selStar = CELESTIAL_STARS.find((s) => s.index === ui.selectedStarIndex) ?? CELESTIAL_STARS[0];
            const selCleared = clearedStars.includes(selStar.index);
            const selBossSp = PET_SPECIES[selStar.speciesId] ?? PET_SPECIES.guiwang;
            const selMinSp = PET_SPECIES[selStar.minionSpecies] ?? PET_SPECIES.huayao;
            return `
              ${starsModeBar}
              <div style="display:grid;grid-template-columns:1fr 310px;gap:14px;align-items:stretch;">
                <div style="background:radial-gradient(circle at center,#261a1c 0%,#120d0f 82%);border:1.5px solid var(--border-gold-strong);border-radius:12px;padding:12px;position:relative;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span style="display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:900;color:#f6dc96;"><span class="tang-seal gold">星图</span><span>十二天罡地煞星图（点击任意星辰迎战！）</span></span>
                    <span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;">已点亮 ${clearedStars.length} / 12 星</span>
                  </div>
                  <svg width="100%" viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:10px;background:radial-gradient(circle at 50% 45%,rgba(214,174,98,0.14),rgba(16,12,14,0.9));border:1px solid rgba(232,195,112,0.22);">
                    <g opacity="0.45">
                      <circle cx="48" cy="36" r="1.4" fill="#f6dc96"/><circle cx="142" cy="24" r="1.1" fill="#e8c370"/><circle cx="286" cy="42" r="1.6" fill="#fff6d6"/>
                      <circle cx="424" cy="28" r="1.2" fill="#f6dc96"/><circle cx="582" cy="34" r="1.5" fill="#e8c370"/><circle cx="642" cy="86" r="1.2" fill="#fff6d6"/>
                      <circle cx="62" cy="264" r="1.3" fill="#e8c370"/><circle cx="218" cy="282" r="1.5" fill="#f6dc96"/><circle cx="468" cy="276" r="1.2" fill="#fff6d6"/>
                      <circle cx="614" cy="252" r="1.6" fill="#f6dc96"/>
                    </g>
                    ${CELESTIAL_STARS.slice(0, -1)
                      .map((a, idx) => {
                        const b = CELESTIAL_STARS[idx + 1];
                        const lit = clearedStars.includes(a.index) && clearedStars.includes(b.index);
                        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${lit ? '#f6dc96' : 'rgba(214,174,98,0.32)'}" stroke-width="${lit ? 3.2 : 1.8}" stroke-dasharray="${lit ? 'none' : '5 4'}"/>`;
                      })
                      .join('')}
                    ${CELESTIAL_STARS.map((st) => {
                      const done = clearedStars.includes(st.index);
                      const active = st.index === selStar.index;
                      const fill = done ? '#1e5b47' : st.index === 12 ? '#6e2220' : '#261d1c';
                      const stroke = active ? '#fff8e6' : done ? '#63cfa7' : st.index === 12 ? '#ecc97b' : '#d8a441';
                      return `
                        <g data-select-star="${st.index}" style="cursor:pointer;">
                          ${active ? `<circle class="svg-orbit-pulse" cx="${st.x}" cy="${st.y}" r="26" fill="none" stroke="#f6dc96" stroke-width="2.6" stroke-dasharray="4 3"/>` : ''}
                          <circle cx="${st.x}" cy="${st.y}" r="19" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 3.2 : 2.2}"/>
                          <text x="${st.x}" y="${st.y + 4}" text-anchor="middle" fill="${done ? '#8cdbc0' : '#f6dc96'}" font-size="11.5" font-weight="900">${done ? '★' : st.index}</text>
                          <text x="${st.x}" y="${st.y + 33}" text-anchor="middle" fill="${active ? '#ffffff' : done ? '#8cdbc0' : '#f3d58d'}" font-size="11" font-weight="900" font-family="KaiTi,STKaiti,serif">${st.name}</text>
                        </g>
                      `;
                    }).join('')}
                  </svg>
                  <div style="font-size:11.5px;color:#dfd0b6;margin-top:6px;">
                    每颗星辰首通必掉【五宝×2 + 高级兽决】；第 12 星【天满星 · 核武谛听尊】额外御赐【150强化神兵 + 高级藏宝图×2】。
                  </div>
                </div>

                <div style="background:linear-gradient(160deg,rgba(34,25,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${selCleared ? 'rgba(99,207,167,0.72)' : 'rgba(232,195,112,0.72)'};border-radius:12px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span class="tang-seal ${selStar.index === 12 ? 'crimson' : 'gold'}">第 ${selStar.index} / 12 星</span>
                      ${selCleared ? `<span class="tang-seal jade">已点亮</span>` : `<span style="font-size:11px;color:#e8c370;font-weight:800;">未点亮</span>`}
                    </div>
                    <div style="display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:10px 0;">
                      <div class="model-plinth-wrap" style="width:102px;height:100px;margin:0;">
                        <span class="model-plinth-shadow"></span>
                        <img src="/assets/sprites/${selBossSp.spriteKey}.png" style="position:relative;z-index:2;width:94px;height:94px;object-fit:contain;margin-bottom:3px;filter:drop-shadow(0 4px 12px rgba(232,195,112,0.45));" />
                      </div>
                      <div class="model-plinth-wrap" style="width:60px;height:60px;margin:0;">
                        <span class="model-plinth-shadow" style="height:8px;"></span>
                        <img src="/assets/sprites/${selMinSp.spriteKey}.png" style="position:relative;z-index:2;width:54px;height:54px;object-fit:contain;margin-bottom:2px;opacity:0.92;" />
                      </div>
                    </div>
                    <div style="text-align:center;">
                      <div style="font-size:17px;font-weight:900;color:#f6dc96;">${selStar.name} · ${selBossSp.name}</div>
                      <div style="font-size:11.5px;color:#c9b89c;margin-top:2px;">${selStar.title} · Lv.${selStar.level}</div>
                    </div>
                    <div style="margin-top:10px;padding:8px 10px;border-radius:9px;background:rgba(20,14,16,0.88);border:1px solid rgba(214,174,98,0.34);font-size:11.5px;color:#dfd0b6;">
                      <b>星宿机制：</b>${selStar.trait}
                    </div>
                    <div style="margin-top:8px;font-size:11.5px;color:#e8c370;font-weight:800;">
                      战利品：银 ${formatSilver(selStar.rewardSilver)} + 五宝×${selCleared ? 1 : 2} + 高级兽决${selStar.index === 12 ? ' + 150神兵 + 高图×2' : ''}
                    </div>
                  </div>
                  <button class="btn btn-gold" data-launch-encounter="${selStar.id}" style="width:100%;padding:9px;font-size:14px;">
                    挑战 ${selStar.name}
                  </button>
                </div>
              </div>
            `;
          })()
        : ui.questsTab === 'chuangguan'
        ? `
      <div style="margin-bottom:12px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:16px;font-weight:900;color:#f3d58d;">周末经典 · 十八门派大闯关</span>
            <span class="tang-seal gold">已通 ${state.stats.chuangguanCleared ?? 0} 轮</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">连续挑战五大门派首席护法；第 5 关通关必得高级藏宝图 + 高级兽决 + 140 级灵饰。</div>
          <div style="font-size:11.5px;color:#63cfa7;margin-top:3px;font-weight:800;">
            最快纪录：${state.stats.chuangguanBestTurns ? `${state.stats.chuangguanBestTurns} 回合` : '暂无纪录'}
          </div>
        </div>
        <button class="btn btn-gold" id="btn-start-chuangguan" style="padding:9px 16px;font-size:13.5px;">开启第 1 关极速闯关</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${CHUANGGUAN_WAVES.map((w) => {
          const sc = SCHOOLS[w.school];
          const mSp = PET_SPECIES[w.minionSpecies] ?? PET_SPECIES.huayao;
          return `
            <div class="tang-card-hover" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:10px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid ${w.wave === 5 ? 'rgba(232,195,112,0.72)' : 'rgba(214,174,98,0.3)'};flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="model-plinth-wrap" style="width:56px;height:56px;margin:0;flex-shrink:0;">
                  <span class="model-plinth-shadow" style="width:76%;height:9px;"></span>
                  <img src="/assets/sprites/${sc.spriteKey}.png" style="position:relative;z-index:2;width:52px;height:52px;object-fit:contain;margin-bottom:2px;" />
                </div>
                <div class="model-plinth-wrap" style="width:48px;height:48px;margin:0;flex-shrink:0;">
                  <span class="model-plinth-shadow" style="width:74%;height:8px;"></span>
                  <img src="/assets/sprites/${mSp.spriteKey}.png" style="position:relative;z-index:2;width:44px;height:44px;object-fit:contain;margin-bottom:2px;opacity:0.94;" />
                </div>
                <div>
                  <div style="font-size:14px;font-weight:900;color:${w.wave === 5 ? '#f6dc96' : '#f4ead6'};">${escapeHtml(w.chiefName)} (Lv.${w.level})</div>
                  <div style="font-size:11.5px;color:#c9b89c;margin-top:2px;">${escapeHtml(w.subtitle)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12px;font-weight:800;color:#e8c370;">银 ${formatSilver(w.rewardSilver)} + 五宝×1</span>
                <button class="btn btn-sm" data-launch-encounter="${w.id}">挑战第${w.wave}关</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `
        : ui.questsTab === 'arena'
        ? (() => {
            const jh = state.jianhui ?? { rating: 1000, peakRating: 1000, wins: 0, losses: 0, claimedRanks: [] };
            const curRank = getJianhuiRankDef(jh.rating);
            const pct = Math.min(100, Math.round(((jh.rating - 1000) / 1800) * 100));
            const bw = ensureBiwuState(state);
            const curBwDef = BIWU_ROUNDS.find((r) => r.round === bw.currentRound) ?? BIWU_ROUNDS[0];
            const curBwRival = getBiwuRivalNameForRound(state, bw.currentRound);
            const bwCbg = getBiwuCBGValue(state);
            const claimedChiefs = state.stats.schoolChiefsClaimed ?? [];
            const chiefCbg = getSchoolChiefCBGValue(state);
            const arenaSubBar = `
              <div style="display:flex;justify-content:center;margin-bottom:10px;">
                <div class="tang-subtabs">
                  <button class="tang-subtab-btn ${ui.arenaSubMode === 'biwu' ? 'active' : ''}" data-arena-submode="biwu">长安比武大会 (${bw.championships}冠)</button>
                  <button class="tang-subtab-btn ${ui.arenaSubMode === 'chiefs' ? 'active' : ''}" data-arena-submode="chiefs">五门首席争霸 (${claimedChiefs.length}/5)</button>
                  <button class="tang-subtab-btn ${ui.arenaSubMode === 'jianhui' ? 'active' : ''}" data-arena-submode="jianhui">跨服剑会排位 (${jh.rating}分)</button>
                  <button class="tang-subtab-btn ${ui.arenaSubMode === 'wushentan' ? 'active' : ''}" data-arena-submode="wushentan">武神坛五阶 (${clearedTier}/5)</button>
                </div>
              </div>
            `;
            if (ui.arenaSubMode === 'chiefs') {
              const nextChief = SCHOOL_CHIEF_DEFS.find((c) => !claimedChiefs.includes(c.school)) ?? SCHOOL_CHIEF_DEFS[0];
              const allFive = claimedChiefs.length >= 5;
              return `
                ${arenaSubBar}
                <div style="margin-bottom:11px;padding:12px 15px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐五门首席弟子争夺殿 · 师门金匾</span>
                      <span class="tang-seal ${allFive ? 'jade' : claimedChiefs.length > 0 ? 'gold' : 'crimson'}">${allFive ? '五门大首席' : `${claimedChiefs.length}/5门`}</span>
                      <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${chiefCbg.toLocaleString()} / +¥25,000</span>
                    </div>
                    <div style="font-size:11.5px;color:#dfd0b6;">
                      五开逐殿挑战大唐/龙宫/方寸/化生/魔王现任首席（10v10 满编对决）！每夺一殿激活永久本命与全队金印，集齐 5 门唤醒 <b style="color:#63cfa7;">全队血攻 +2.5% · 160龙魂神兵</b>！
                    </div>
                  </div>
                  <button class="btn btn-sm btn-gold" data-launch-encounter="${nextChief.id}" style="padding:8px 15px;font-weight:900;">
                    ${allFive ? '卫冕演武 · 重战大唐首席' : `登殿夺魁 · ${nextChief.hallName}`}
                  </button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;">
                  ${SCHOOL_CHIEF_DEFS.map((cf) => {
                    const claimed = claimedChiefs.includes(cf.school);
                    const hero = state.heroes.find((h) => h.school === cf.school) ?? state.heroes[0];
                    const sc = SCHOOLS[cf.school];
                    return `
                      <div class="tang-card-hover" style="padding:10px 9px;border-radius:11px;background:linear-gradient(165deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${claimed ? 'rgba(99,207,167,0.72)' : 'rgba(214,174,98,0.32)'};display:flex;flex-direction:column;gap:7px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                          <span style="font-size:12px;font-weight:900;color:#f6dc96;">${sc.name}</span>
                          <span class="tang-seal ${claimed ? 'jade' : 'crimson'}">${claimed ? '首席在位' : '待夺魁'}</span>
                        </div>
                        <div style="font-size:10px;color:#b3a288;margin-top:-4px;">师尊 · ${cf.masterName}</div>
                        <div style="position:relative;height:96px;border-radius:9px;background:radial-gradient(circle at 50% 68%,${claimed ? 'rgba(232,195,112,0.28)' : 'rgba(136,44,32,0.2)'},rgba(14,10,12,0.94) 76%);border:1px solid ${claimed ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.22)'};display:flex;align-items:flex-end;justify-content:center;overflow:hidden;">
                          <span style="position:absolute;bottom:5px;width:68px;height:12px;border-radius:50%;background:radial-gradient(ellipse,rgba(8,6,8,0.84) 40%,rgba(232,195,112,0.24) 78%,transparent 100%);pointer-events:none;"></span>
                          <img src="/assets/sprites/${hero.spriteKey}.png" alt="${cf.titleReward}" style="position:relative;z-index:2;width:78px;height:78px;object-fit:contain;margin-bottom:5px;filter:${claimed ? 'drop-shadow(0 6px 10px rgba(232,195,112,0.55))' : 'grayscale(0.45) brightness(0.84)'};" />
                          <div style="position:absolute;top:4px;left:4px;z-index:3;">${getChiefThroneBadgeSvg(cf.school, claimed, 28)}</div>
                        </div>
                        <div style="text-align:center;">
                          <div style="font-size:12px;font-weight:900;color:${claimed ? '#63cfa7' : '#f4d892'};">${claimed ? escapeHtml(hero.name) : cf.rivalChiefName}</div>
                          <div style="font-size:10px;color:#c9b89c;margin-top:1px;">${claimed ? `现任${cf.titleReward}` : `守擂首席 · Lv.${cf.level}`}</div>
                        </div>
                        <div style="padding:6px 7px;border-radius:7px;background:rgba(15,11,13,0.9);border:1px solid rgba(214,174,98,0.22);font-size:10px;line-height:1.45;min-height:48px;">
                          <div style="color:${claimed ? '#63cfa7' : '#e8c370'};font-weight:800;">${cf.bonusDesc}</div>
                          <div style="color:#b3a288;margin-top:2px;">${cf.rewardDesc}</div>
                        </div>
                        <button class="btn btn-sm" data-launch-encounter="${cf.id}" style="margin-top:auto;padding:5px 6px;font-size:11px;">
                          ${claimed ? '卫冕演武切磋' : '挑战守擂首席'}
                        </button>
                      </div>
                    `;
                  }).join('')}
                </div>
              `;
            }
            if (ui.arenaSubMode === 'biwu') {
              return `
                ${arenaSubBar}
                <div style="margin-bottom:11px;padding:11px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.64),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span style="font-size:16px;font-weight:900;color:#f3d58d;">盛唐长安英雄比武大会 · 第 ${bw.season} 届八强争霸</span>
                      <span class="tang-seal crimson">${bw.championships >= 5 ? '五连冠武圣' : bw.championships > 0 ? `状元 ${bw.championships}冠` : '新科争魁'}</span>
                    </div>
                    <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">连破八强、四强与总决赛即捧走【武状元金匾】！每冠永久全队双攻 <b style="color:#f3d58d;">+0.8%</b> · 速度 <b style="color:#63cfa7;">+12</b> · 藏宝阁 <b style="color:#e8c370;">+¥4,000</b>（当前 +¥${bwCbg.toLocaleString()}，最高叠 5 冠）！</div>
                  </div>
                  <button class="btn btn-gold" data-launch-encounter="${curBwDef.id}" style="padding:9px 16px;">登台出战 · ${curBwDef.stageName}</button>
                </div>

                <div style="margin-bottom:11px;border-radius:11px;overflow:hidden;">
                  ${getBiwuBracketSvg(state.squadName, bw.season, bw.currentRound, bw.bracketTeams, bw.championships)}
                </div>

                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
                  ${BIWU_ROUNDS.map((r) => {
                    const done = r.round < bw.currentRound;
                    const active = r.round === bw.currentRound;
                    const rName = getBiwuRivalNameForRound(state, r.round);
                    return `
                      <div class="tang-card-hover" style="padding:10px 12px;border-radius:10px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid ${done ? 'rgba(70,178,138,0.68)' : active ? 'rgba(232,195,112,0.82)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                          <span style="font-size:13px;font-weight:900;color:#f4d892;">第${r.round}轮 · ${r.stageName}</span>
                          ${done ? `<span class="tang-seal jade">已晋级</span>` : active ? `<span class="tang-seal crimson">当前对阵</span>` : `<span style="font-size:10px;color:#8c7b6b;font-weight:800;">待晋级</span>`}
                        </div>
                        <div style="font-size:12px;font-weight:800;color:#f4ead6;">对手：${escapeHtml(rName)} (Lv.${r.level})</div>
                        <div style="display:flex;gap:4px;align-items:center;">
                          ${r.petSpecies.slice(0, 5).map((spId) => `<div class="model-plinth-wrap" style="width:36px;height:36px;margin:0;background:rgba(16,12,14,0.82);border-radius:6px;border:1px solid rgba(214,174,98,0.28);" title="${PET_SPECIES[spId]?.name ?? ''}"><span class="model-plinth-shadow" style="width:74%;height:6px;bottom:2px;"></span><img src="/assets/sprites/${PET_SPECIES[spId]?.spriteKey ?? 'pet_huayao'}.png" style="position:relative;z-index:2;width:30px;height:30px;object-fit:contain;margin-bottom:2px;" /></div>`).join('')}
                        </div>
                        <div style="font-size:10.5px;color:#c9b89c;line-height:1.35;">${r.rewardDesc}</div>
                        <button class="btn btn-sm ${active ? 'btn-gold' : ''}" data-launch-encounter="${r.id}" ${!active ? 'disabled' : ''} style="margin-top:auto;">
                          ${done ? '✓ 已击溃晋级' : active ? `迎战 ${escapeHtml(rName.slice(0, 6))}` : '需先赢得前轮'}
                        </button>
                      </div>
                    `;
                  }).join('')}
                </div>
              `;
            }
            if (ui.arenaSubMode === 'jianhui') {
              return `
      ${arenaSubBar}
      <!-- Cross-Server Jianhui Infinite Ranked 6-Tier Ladder -->
      <div style="padding:13px 15px;border-radius:12px;background:linear-gradient(135deg,rgba(78,34,42,0.52),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.68);">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:17px;font-weight:900;color:#f3d58d;">跨服剑会天下 · 巅峰排位天梯</span>
              <span class="res-chip" style="background:rgba(23,17,19,0.92);border-color:${curRank.color};color:${curRank.color};">${curRank.name} · ${jh.rating} 分</span>
              <span style="font-size:11.5px;color:#c9b89c;">战绩 <b style="color:#63cfa7;">${jh.wins}胜</b> / ${jh.losses}负 · 最高 ${jh.peakRating} 分</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">跨服随机匹配【紫禁城/珍宝阁/钓鱼岛/曲阜孔庙】全红服战劲旅！胜场加分冲段 + 掉神兜兜×6 + 解锁 6 档赛季段位豪礼。</div>
          </div>
          <button class="btn btn-gold" data-launch-encounter="jianhui_ranked" style="padding:9px 16px;font-size:13.5px;">
            匹配跨服剑会对手
          </button>
        </div>
        <div style="height:7px;border-radius:4px;background:#151012;margin-bottom:10px;overflow:hidden;border:1px solid rgba(214,174,98,0.34);">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#c97d22,#ecc97b,#63cfa7);transition:width 0.3s ease;"></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;">
          ${JIANHUI_RANKS.map((rk) => {
            const reached = jh.peakRating >= rk.minRating;
            const claimed = jh.claimedRanks.includes(rk.minRating);
            const canClaim = reached && !claimed;
            return `
              <div class="tang-card-hover" style="padding:8px 5px;border-radius:9px;text-align:center;background:${canClaim ? 'rgba(132,86,26,0.34)' : 'rgba(18,13,15,0.9)'};border:1.5px solid ${claimed ? 'rgba(70,178,138,0.68)' : canClaim ? '#ecc97b' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;align-items:center;gap:4px;">
                <span style="width:28px;height:28px;border-radius:50%;background:radial-gradient(circle,${rk.color}38 0%,rgba(16,12,14,0.95) 76%);border:1.5px solid ${rk.color};display:inline-flex;align-items:center;justify-content:center;font-family:'KaiTi','STKaiti',serif;font-size:13px;font-weight:900;color:${rk.color};">${rk.name.slice(0, 1)}</span>
                <div style="font-size:11px;font-weight:900;color:#f4d892;">${rk.name}</div>
                <div style="font-size:9.5px;color:#b3a288;">${rk.minRating}分</div>
                <div style="font-size:9.5px;color:#e8dbc2;min-height:24px;line-height:1.25;">${rk.rewardDesc}</div>
                <button class="btn btn-sm ${canClaim ? 'btn-gold' : ''}" data-claim-jianhui="${rk.minRating}" ${!canClaim ? 'disabled' : ''} style="padding:3px 5px;font-size:9.5px;margin-top:auto;width:100%;">
                  ${claimed ? '✓ 已领' : canClaim ? '领取' : '未达'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
              `;
            }
            return `
      ${arenaSubBar}
      <div style="margin-bottom:10px;padding:10px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.6),rgba(22,16,18,0.95));border:1.5px solid rgba(232,195,112,0.68);display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:15px;font-weight:900;color:#f3d58d;">武神坛 · 云端黄金擂台 5v5 服战挑战</div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">对手为完整五门豪门战队（携带罗汉金钟、晶清诀、破血狂攻与全红神兽），每阶首通必掉 140 级灵饰 + 高级兽决！</div>
        </div>
        <span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;">当前进度: ${clearedTier}/5 阶</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${ARENA_TIERS.map((a) => {
          const cleared = clearedTier >= a.tier;
          return `
            <div class="tang-card-hover" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:10px;background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(19,14,16,0.98));border:1.5px solid ${cleared ? 'rgba(70,178,138,0.68)' : a.tier === 5 ? '#ecc97b' : 'rgba(214,174,98,0.34)'};flex-wrap:wrap;">
              <div style="flex:1;min-width:240px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="tang-seal ${a.tier === 5 ? 'crimson' : 'gold'}">${a.rankTitle}</span>
                  <span style="font-size:14.5px;font-weight:900;color:#f4ead6;">${escapeHtml(a.teamName)} (Lv.${a.level})</span>
                  ${cleared ? `<span class="tang-seal jade">已击败</span>` : ''}
                </div>
                <div style="font-size:11.5px;color:#c9b89c;margin-top:3px;">${escapeHtml(a.desc)}</div>
                <div style="font-size:11px;color:#e8c370;margin-top:2px;">奖励：${formatSilver(a.rewardSilver)} + 140灵饰 + 高级兽决 + 称号【${a.rewardTitle}】</div>
              </div>
              <div style="display:flex;align-items:center;gap:4px;">
                ${a.petSpecies
                  .map(
                    (spId) => `<div class="model-plinth-wrap" style="width:44px;height:44px;margin:0;background:rgba(16,12,14,0.8);border-radius:7px;border:1px solid rgba(214,174,98,0.32);" title="${PET_SPECIES[spId]?.name ?? ''}"><span class="model-plinth-shadow" style="width:74%;height:7px;bottom:2px;"></span><img src="/assets/sprites/${PET_SPECIES[spId]?.spriteKey ?? 'pet_huayao'}.png" style="position:relative;z-index:2;width:38px;height:38px;object-fit:contain;margin-bottom:2px;" /></div>`
                  )
                  .join('')}
              </div>
              <button class="btn btn-sm ${!cleared ? 'btn-gold' : ''}" data-launch-encounter="${a.id}" style="min-width:96px;">登台挑战</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
          })()
        : `
      <div style="margin-bottom:13px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.68);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div style="flex:1;min-width:260px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">五开每日师门十环巡逻 · 第 ${state.stats.shimenRing ?? 1} / 10 环</span>
            <span class="tang-seal gold">门贡 ${state.inventory.sectContrib ?? 0}</span>
            <span style="font-size:11px;color:#c9b89c;">已圆满 ${state.stats.shimenRoundsCompleted ?? 0} 轮</span>
          </div>
          <div style="display:flex;gap:4px;margin-top:6px;">
            ${Array.from({ length: 10 }, (_, idx) => {
              const ringNum = idx + 1;
              const curRing = state.stats.shimenRing ?? 1;
              const done = ringNum < curRing;
              const active = ringNum === curRing;
              return `<span style="width:22px;height:18px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:900;background:${done ? '#2d7d62' : active ? '#d8a441' : 'rgba(20,14,16,0.82)'};color:${done ? '#eefcf5' : active ? '#211304' : '#8c7b6b'};border:1px solid ${active ? '#f6dc96' : 'rgba(214,174,98,0.28)'};">${ringNum}</span>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:5px;">第 10 环必得门贡 +120 · 五宝×2 · 鸿运转盘券×1；门贡可在右侧兑换豪礼：</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
          <button class="btn btn-gold" id="btn-shimen-patrol" style="padding:7px 14px;">一键巡逻师门 (第${state.stats.shimenRing ?? 1}/10环)</button>
          <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;">
            <button class="btn btn-sm" data-shimen-redeem="highmap" ${(state.inventory.sectContrib ?? 0) < 180 ? 'disabled' : ''}>高图 (180贡)</button>
            <button class="btn btn-sm" data-shimen-redeem="wheel3" ${(state.inventory.sectContrib ?? 0) < 120 ? 'disabled' : ''}>转盘券×3 (120贡)</button>
            <button class="btn btn-sm" data-shimen-redeem="mats" ${(state.inventory.sectContrib ?? 0) < 100 ? 'disabled' : ''}>强化+C66包 (100贡)</button>
          </div>
        </div>
      </div>
      ${
        task
          ? `
        <div style="margin-bottom:13px;padding:12px 16px;border-radius:11px;background:linear-gradient(135deg,rgba(98,38,26,0.58),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="model-plinth-wrap" style="width:72px;height:72px;margin:0;flex-shrink:0;">
              <span class="model-plinth-shadow"></span>
              <img src="/assets/sprites/${PET_SPECIES[task.speciesId]?.spriteKey ?? 'pet_boss_guiwang'}.png" style="position:relative;z-index:2;width:68px;height:68px;object-fit:contain;margin-bottom:3px;" />
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:15.5px;font-weight:900;color:#f3d58d;">钟馗抓鬼任务 · 第 ${task.ring} / 10 环</span>
                <span class="tang-seal crimson">累计 ${state.stats.zhuaguiCompleted ?? 0} 环</span>
              </div>
              <div style="font-size:12.5px;color:#f4ead6;margin-top:3px;">通缉目标：<b>${escapeHtml(task.ghostName)}</b> ｜ 地点：<b>${WORLD_MAPS[task.mapId].name}</b></div>
              <div style="font-size:11.5px;color:#c9b89c;margin-top:2px;">特性：${escapeHtml(task.ghostTraitLabel)}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-gold" id="btn-modal-fly-zhuagui">导标旗飞往抓鬼</button>
            <button class="btn btn-sm" id="btn-modal-auto-loop">十环自动一条龙</button>
          </div>
        </div>
      `
          : ''
      }
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:11px;">
        ${ENCOUNTERS.map((enc) => {
          const lead = enc.enemies[0];
          const sp = PET_SPECIES[lead.speciesId] ?? PET_SPECIES.dahai;
          return `
            <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(35,26,26,0.94),rgba(18,13,15,0.97));border:1.5px solid ${enc.difficulty >= 4 ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.28)'};border-radius:11px;padding:12px;text-align:center;display:flex;flex-direction:column;gap:6px;">
              <div style="color:#e8c370;font-size:12px;">${'★'.repeat(enc.difficulty)}</div>
              <div class="model-plinth-wrap" style="width:110px;height:106px;">
                <span class="model-plinth-shadow"></span>
                <img src="/assets/sprites/${sp.spriteKey}.png" style="position:relative;z-index:2;width:100px;height:100px;object-fit:contain;margin-bottom:3px;filter:drop-shadow(0 5px 10px rgba(0,0,0,0.6));" />
              </div>
              <div style="font-size:14.5px;font-weight:900;color:#f6dc96;">${escapeHtml(enc.name)}</div>
              <div style="font-size:11.5px;color:#c9b89c;">${escapeHtml(enc.subtitle)}</div>
              <div style="font-size:11.5px;color:#e8c370;margin-top:auto;">银两 ${formatSilver(enc.rewardSilver[0])}~${formatSilver(enc.rewardSilver[1])}</div>
              <button class="btn btn-sm" data-launch-encounter="${enc.id}" style="margin-top:4px;">立即开战</button>
            </div>
          `;
        }).join('')}
      </div>
    `
    }
  `;
}

function renderAlchemyModalBody(): string {
  if (!ui.selectedPetUid && state.pets.length > 0) ui.selectedPetUid = state.pets[0].uid;
  const selectedPet = state.pets.find((p) => p.uid === ui.selectedPetUid) ?? state.pets[0];
  const mainPet = state.pets.find((p) => p.uid === ui.alchemyMainUid);
  const subPet = state.pets.find((p) => p.uid === ui.alchemySubUid);

  const activePetsForOrnaments = state.heroes.map((h) => ({
    hero: h,
    pet: state.pets.find((p) => p.uid === h.activePetUid) ?? null,
  }));
  const totalOrnLevels = activePetsForOrnaments.reduce((s, x) => s + (x.pet ? getPetOrnamentTotal(x.pet) : 0), 0);
  const totalBlLevels = getPetBloodlineTotalLevels(state);
  const alchemyTabBar = `
    <div class="tang-modal-tabs">
      <button class="btn ${ui.alchemyTab === 'furnace' ? 'btn-gold' : ''}" data-alchemy-tab="furnace">八卦炼妖与打书炉</button>
      <button class="btn ${ui.alchemyTab === 'ornaments' ? 'btn-gold' : ''}" data-alchemy-tab="ornaments">神兽天罡饰品工坊 (${totalOrnLevels}/150锻)</button>
      <button class="btn ${ui.alchemyTab === 'bloodline' ? 'btn-gold' : ''}" data-alchemy-tab="bloodline">五行圣兽血脉谱 (${totalBlLevels}/50重)</button>
    </div>
  `;

  if (ui.alchemyTab === 'bloodline') {
    const blMap = state.petBloodlines ?? {};
    const blCbg = getPetBloodlineCBGValue(state);
    const unmaxedBlCnt = PET_BLOODLINE_DEFS.filter((b) => (blMap[b.id] ?? 0) < 10).length;
    const bulkSilver = unmaxedBlCnt * 128000;
    const bulkC66 = unmaxedBlCnt;
    const allMax50 = totalBlLevels >= 50;
    return `
      ${alchemyTabBar}
      <div style="margin-bottom:11px;padding:12px 15px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">五行圣兽血脉觉醒谱 · 归元星脉坛</span>
            <span class="tang-seal ${allMax50 ? 'jade' : totalBlLevels > 0 ? 'gold' : 'crimson'}">${allMax50 ? '五行大圆满' : `${totalBlLevels}/50重`}</span>
            <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${blCbg.toLocaleString()} / +¥30,000</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;">
            消耗银两与超级金柳露唤醒上古五圣血脉，<b>永久作用于全部出战神兽！</b>满 50/50 重觉醒 <b style="color:#63cfa7;">全宠全属性额外 +5.0%</b>（当前五开战力 <b>${computeSquadPower(state).toLocaleString()}</b>）
          </div>
        </div>
        <button class="btn btn-sm ${unmaxedBlCnt > 0 ? 'btn-gold' : ''}" id="btn-bulk-awaken-bloodline" ${unmaxedBlCnt === 0 ? 'disabled' : ''} style="padding:8px 14px;font-weight:900;">
          ${unmaxedBlCnt === 0 ? '✓ 五行圣兽 50/50重 归元圆满' : `五行血脉齐觉醒 +1重 (8折 ${formatSilver(bulkSilver)} · ${bulkC66}露)`}
        </button>
      </div>
      ${
        ui.lastBloodlineMsg
          ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastBloodlineMsg))}</div>`
          : ''
      }
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;">
        ${PET_BLOODLINE_DEFS.map((b) => {
          const lv = Math.max(0, Math.min(10, blMap[b.id] ?? 0));
          const isMax = lv >= 10;
          const pips = Array.from({ length: 10 }, (_, idx) =>
            `<span style="height:6px;border-radius:2px;background:${idx < lv ? (isMax ? '#63cfa7' : '#e8c370') : 'rgba(182,166,140,0.2)'};display:block;"></span>`
          ).join('');
          const liveGain =
            b.id === 'qinglong'
              ? `宠速 +${lv * 12} · 双暴 +${(lv * 0.5).toFixed(1)}% · 双攻 +${(lv * 0.6).toFixed(1)}%`
              : b.id === 'baihu'
              ? `宠攻 +${lv * 38} · 物暴 +${(lv * 0.8).toFixed(1)}% · 攻 +${(lv * 0.8).toFixed(1)}%`
              : b.id === 'zhuque'
              ? `宠法 +${lv * 42} · 法暴 +${(lv * 0.8).toFixed(1)}% · 法 +${(lv * 0.8).toFixed(1)}%`
              : b.id === 'xuanwu'
              ? `宠血 +${lv * 180} · 双防 +${lv * 22} · 血 +${(lv * 0.8).toFixed(1)}%`
              : `全宠全属性 +${(lv * 0.9).toFixed(1)}% · 抗封 +${(lv * 0.8).toFixed(1)}%`;
          return `
            <div class="tang-card-hover" style="padding:10px 9px;border-radius:11px;background:linear-gradient(165deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${isMax ? 'rgba(99,207,167,0.72)' : lv > 0 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:7px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <span style="font-size:12px;font-weight:900;color:#f6dc96;">${b.name}</span>
                <span class="tang-seal ${isMax ? 'jade' : lv > 0 ? 'gold' : 'crimson'}">${isMax ? '满重' : lv > 0 ? `${lv}重` : '未醒'}</span>
              </div>
              <div style="font-size:10px;color:#b3a288;margin-top:-4px;">${b.title}</div>
              <div style="position:relative;height:90px;border-radius:9px;background:radial-gradient(circle at 50% 65%,${isMax ? 'rgba(99,207,167,0.24)' : lv > 0 ? 'rgba(232,195,112,0.24)' : 'rgba(136,44,32,0.16)'},rgba(14,10,12,0.94) 76%);border:1px solid ${lv > 0 ? 'rgba(232,195,112,0.45)' : 'rgba(214,174,98,0.2)'};display:flex;align-items:center;justify-content:center;overflow:hidden;">
                <span style="position:absolute;bottom:6px;width:62px;height:12px;border-radius:50%;background:radial-gradient(ellipse,rgba(8,6,8,0.82) 38%,rgba(232,195,112,0.2) 76%,transparent 100%);pointer-events:none;"></span>
                <img src="/assets/sprites/${b.spriteKey}.png" alt="${b.name}" style="position:relative;z-index:2;width:72px;height:72px;object-fit:contain;filter:${lv > 0 ? 'drop-shadow(0 6px 8px rgba(0,0,0,0.68))' : 'grayscale(0.5) opacity(0.8)'};" />
                <div style="position:absolute;top:4px;left:4px;z-index:3;">${getPetBloodlineSealSvg(b.elementChar, lv, 28)}</div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;">${pips}</div>
              <div style="padding:6px 7px;border-radius:7px;background:rgba(15,11,13,0.9);border:1px solid rgba(214,174,98,0.22);font-size:10px;line-height:1.45;min-height:48px;">
                <div style="color:${lv > 0 ? '#63cfa7' : '#9c8c74'};font-weight:800;">${liveGain}</div>
                <div style="color:#b3a288;margin-top:2px;">${b.maxNote}</div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:10px;color:#e8c370;font-weight:800;">
                <span>血脉 ${lv}/10</span>
                <span>+¥${(lv * 600).toLocaleString()}</span>
              </div>
              <button class="btn btn-sm" data-awaken-bloodline="${b.id}" ${isMax ? 'disabled' : ''} style="margin-top:auto;padding:5px 6px;font-size:11px;">
                ${isMax ? '✓ 十重血脉归元' : '觉醒 +1重 (16万·2露)'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (ui.alchemyTab === 'ornaments') {
    const unmaxedPieces = activePetsForOrnaments.reduce((s, x) => {
      if (!x.pet) return s;
      const o = x.pet.ornaments ?? { collar: 0, bracer: 0, armor: 0 };
      return s + (o.collar < 10 ? 1 : 0) + (o.bracer < 10 ? 1 : 0) + (o.armor < 10 ? 1 : 0);
    }, 0);
    const bulkSilver = unmaxedPieces * 128000;
    const bulkStones = unmaxedPieces * 2;
    const maxedPetCnt = activePetsForOrnaments.filter((x) => x.pet && getPetOrnamentTotal(x.pet) >= 30).length;
    const pieceDefs: Array<{ slot: PetOrnamentSlot; name: string; statHint: string }> = [
      { slot: 'collar', name: '天罡项圈', statHint: '速度+10 · 暴+0.8%/锻' },
      { slot: 'bracer', name: '龙鳞护腕', statHint: '物攻+26 · 法攻+26/锻' },
      { slot: 'armor', name: '玄武战铠', statHint: '血+115 · 双防+16/锻' },
    ];
    return `
      ${alchemyTabBar}
      <div style="margin-bottom:11px;padding:11px 15px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.62),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:16px;font-weight:900;color:#f3d58d;">盛唐神兽天罡饰品工坊 · 五宠精魄灵石三件套 (${totalOrnLevels}/150锻)</span>
            <span class="tang-seal ${maxedPetCnt >= 5 ? 'jade' : 'gold'}">满饰 ${maxedPetCnt}/5</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">为五只出战神兽淬炼【天罡项圈 / 龙鳞护腕 / 玄武战铠】至 10 锻！单宠 30/30 满锻觉醒 <b style="color:#63cfa7;">+8% 攻血共振</b> 与 <b style="color:#f3d58d;">+¥5,000</b> 藏宝阁估值（五宠合计 +¥25,000）！</div>
        </div>
        <button class="btn btn-gold" id="btn-bulk-forge-pet-ornaments" ${unmaxedPieces === 0 || state.inventory.silver < bulkSilver || state.inventory.enhanceStones < bulkStones ? 'disabled' : ''}>
          ${unmaxedPieces === 0 ? '✓ 五宠天罡饰品全满10锻' : `五宠全锻+1阶 (8折 ${Math.round(bulkSilver / 10000)}万 · ${bulkStones}石)`}
        </button>
      </div>
      ${
        ui.lastOrnamentMsg
          ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:8px;background:rgba(48,32,26,0.9);border:1px solid rgba(232,195,112,0.58);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastOrnamentMsg))}</div>`
          : ''
      }
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;">
        ${activePetsForOrnaments
          .map(({ hero, pet }) => {
            if (!pet) {
              return `<div style="padding:12px;border-radius:10px;background:rgba(20,15,17,0.9);border:1px dashed rgba(214,174,98,0.3);text-align:center;color:#8c7b6b;font-size:12px;">${hero.name} 暂未出战神兽</div>`;
            }
            const sp = PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai;
            const orn = pet.ornaments ?? { collar: 0, bracer: 0, armor: 0 };
            const tot = getPetOrnamentTotal(pet);
            const pct = Math.round((tot / 30) * 100);
            const maxed = tot >= 30;
            return `
              <div class="tang-card-hover" style="padding:10px 9px;border-radius:10px;background:linear-gradient(180deg,rgba(35,26,26,0.96),rgba(18,13,15,0.98));border:1.5px solid ${maxed ? 'rgba(70,178,138,0.75)' : 'rgba(214,174,98,0.38)'};display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                  <span class="tang-seal jade">${hero.name.slice(0, 2)}</span>
                  ${maxed ? `<span class="tang-seal crimson">天罡满饰</span>` : `<span style="font-size:10px;font-weight:900;color:#e8c370;">${tot}/30锻</span>`}
                </div>
                <div style="text-align:center;">
                  <div style="position:relative;width:74px;height:74px;margin:0 auto 2px;display:flex;align-items:flex-end;justify-content:center;">
                    <span style="position:absolute;bottom:3px;width:54px;height:11px;border-radius:50%;background:radial-gradient(ellipse,rgba(8,6,8,0.82) 38%,rgba(232,195,112,0.22) 76%,transparent 100%);pointer-events:none;"></span>
                    <img src="/assets/sprites/${getPetSpriteKey(pet)}.png" style="position:relative;z-index:2;width:66px;height:66px;object-fit:contain;display:block;margin-bottom:3px;filter:drop-shadow(0 5px 8px rgba(0,0,0,0.65));" />
                  </div>
                  <div style="font-size:12.5px;font-weight:900;color:#f6dc96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pet.name)}</div>
                  <div style="font-size:10px;color:#b3a288;">估价 ¥${appraisePetCBG(pet).toLocaleString()}</div>
                </div>
                <div style="height:5px;border-radius:3px;background:#140f11;overflow:hidden;">
                  <div style="height:100%;width:${pct}%;background:${maxed ? '#46b28a' : '#d8a441'};"></div>
                </div>
                <div style="display:flex;flex-direction:column;gap:5px;margin-top:auto;">
                  ${pieceDefs
                    .map((pd) => {
                      const lv = orn[pd.slot] ?? 0;
                      const pMax = lv >= 10;
                      return `
                        <div style="display:flex;align-items:center;gap:6px;padding:5px 6px;border-radius:8px;background:rgba(16,12,14,0.88);border:1px solid ${pMax ? 'rgba(70,178,138,0.5)' : 'rgba(214,174,98,0.22)'};">
                          ${getPetOrnamentSvg(pd.slot, lv, 36)}
                          <div style="flex:1;min-width:0;">
                            <div style="font-size:10.5px;font-weight:900;color:#f4ead6;">${pd.name} <span style="color:${pMax ? '#63cfa7' : '#e8c370'};">${lv}/10</span></div>
                            <div style="font-size:9px;color:#9c8b78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${pd.statHint}</div>
                          </div>
                          <button class="btn btn-sm" data-forge-pet-ornament="${pet.uid}:${pd.slot}" ${pMax || state.inventory.silver < 160000 || state.inventory.enhanceStones < 3 ? 'disabled' : ''} style="padding:2px 5px;font-size:9.5px;">
                            ${pMax ? '满' : '+1'}
                          </button>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  const buyableBooks = Object.values(PET_SKILLS).filter((sk) => sk.bookPrice > 0);
  const highBooks = buyableBooks.filter((sk) => sk.tier === 'high');
  const lowBooks = buyableBooks.filter((sk) => sk.tier === 'low');

  const spSel = selectedPet ? PET_SPECIES[selectedPet.speciesId] ?? PET_SPECIES.dahai : PET_SPECIES.dahai;
  const selStats = selectedPet ? computePetStats(selectedPet, undefined, state.petBloodlines) : null;
  const selOwner = selectedPet ? state.heroes.find((h) => h.activePetUid === selectedPet.uid) : undefined;
  const selDye = PET_DYES[selectedPet?.dye ?? 'none'];

  return `
    ${alchemyTabBar}
    <div class="alchemy-visual-grid">
      <!-- Left: Visual Pet Roster + Embryo Shop (including new Phoenix & Dragon Turtle!) -->
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
          ${Object.values(PET_SPECIES)
            .map(
              (sp) => `
            <button class="btn btn-sm" data-buy-pet="${sp.id}" style="padding:4px 5px;font-size:10.5px;">
              +${sp.name} <span style="color:#fde68a;">${formatSilver(sp.buyPrice)}</span>
            </button>
          `
            )
            .join('')}
        </div>
        ${(() => {
          const activeSet = new Set(state.heroes.map((h) => h.activePetUid).filter(Boolean));
          const junkCount = state.pets.filter(
            (p) =>
              !activeSet.has(p.uid) &&
              p.uid !== ui.alchemyMainUid &&
              p.uid !== ui.alchemySubUid &&
              p.skills.length <= 4 &&
              !p.isMutant &&
              !p.advanced &&
              !p.innerCore &&
              !p.skills.some((s) => PET_SKILLS[s]?.tier === 'special')
          ).length;
          const unblessedActiveCount = state.heroes.filter((h) => {
            const p = state.pets.find((x) => x.uid === h.activePetUid);
            return Boolean(p && (p.superBlessings ?? []).filter((id) => p.skills.includes(id)).length < 4);
          }).length;
          const bulkBlessCost = unblessedActiveCount * 440000;
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
              <button class="btn btn-sm btn-jade" id="btn-auto-assign-pets" style="font-size:10.5px;padding:4px 4px;" title="根据门派攻法需求，一键将战力最高的 5 只神兽分别派给五开全员出战！">一键配最强五宠</button>
              <button class="btn btn-sm btn-crimson" id="btn-release-junk-pets" ${junkCount === 0 ? 'disabled' : ''} style="font-size:10.5px;padding:4px 4px;" title="安全放生未出战、非变异、非进阶、无特殊技能且 ≤4 技的低技废胚（每只返还 6 万银两！）">放废胚 (${junkCount})</button>
            </div>
            <button class="btn btn-sm ${unblessedActiveCount > 0 ? 'btn-gold' : ''}" id="btn-bless-all-five-pets" ${unblessedActiveCount === 0 || state.inventory.silver < bulkBlessCost ? 'disabled' : ''} style="font-size:10.5px;padding:4px 6px;width:100%;" title="75折五开打包特惠（44万/宠）：一键将全部未满四赐福的出战神兽全部洗成【四赐福神宠】（每宠双攻+12%/双暴+6%/+¥6,000）！">
              ${unblessedActiveCount === 0 ? '✓ 五出战宠均已四赐福' : `五宠齐洗四赐福 (${unblessedActiveCount}宠 · ${formatSilver(bulkBlessCost)})`}
            </button>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
              <button class="btn btn-sm ${ui.petSortMode === 'default' ? 'btn-gold' : ''}" data-pet-sort="default" style="font-size:10px;padding:2px 3px;">默认</button>
              <button class="btn btn-sm ${ui.petSortMode === 'cbg' ? 'btn-gold' : ''}" data-pet-sort="cbg" style="font-size:10px;padding:2px 3px;">按估价</button>
              <button class="btn btn-sm ${ui.petSortMode === 'skills' ? 'btn-gold' : ''}" data-pet-sort="skills" style="font-size:10px;padding:2px 3px;">按技能</button>
            </div>
          `;
        })()}
        <div style="display:flex;flex-direction:column;gap:6px;max-height:430px;overflow-y:auto;padding-right:4px;">
          ${[...state.pets]
            .sort((a, b) =>
              ui.petSortMode === 'cbg'
                ? appraisePetCBG(b) - appraisePetCBG(a)
                : ui.petSortMode === 'skills'
                ? b.skills.length - a.skills.length || appraisePetCBG(b) - appraisePetCBG(a)
                : 0
            )
            .map((pet) => {
              const sp = PET_SPECIES[pet.speciesId] ?? PET_SPECIES.dahai;
              const owner = state.heroes.find((h) => h.activePetUid === pet.uid);
              const isMain = ui.alchemyMainUid === pet.uid;
              const isSub = ui.alchemySubUid === pet.uid;
              const hasSpec = pet.skills.some((s) => PET_SKILLS[s]?.tier === 'special');
              return `
                <div class="pet-roster-card ${selectedPet?.uid === pet.uid ? 'active' : ''}" data-select-pet="${pet.uid}">
                  <div class="pet-roster-thumb">
                    <span class="model-plinth-shadow" style="width:74%;height:7px;bottom:2px;"></span>
                    <img src="/assets/sprites/${getPetSpriteKey(pet)}.png" style="position:relative;z-index:2;width:42px;height:42px;object-fit:contain;margin-bottom:2px;" />
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:12px;font-weight:900;color:${pet.isMutant ? '#e8b0df' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pet.name)}</div>
                    <div style="display:flex;gap:4px;margin-top:2px;flex-wrap:wrap;align-items:center;">
                      <span style="font-size:10.5px;font-weight:800;color:${pet.skills.length >= 8 ? '#f3d58d' : '#a8c6d8'};">${pet.skills.length}技</span>
                      ${pet.skills.length >= 4 && pet.skills.every((s) => PET_SKILLS[s]?.tier !== 'low') ? `<span class="tang-seal crimson">全红</span>` : ''}
                      ${(pet.superBlessings?.length ?? 0) >= 4 ? `<span class="tang-seal gold">四赐福</span>` : ''}
                      ${pet.advanced ? `<span style="font-size:10px;color:#e8c370;font-weight:900;">进阶</span>` : ''}
                      ${pet.advanced && pet.trait && pet.trait !== 'none' ? `<span class="tang-seal crimson" style="font-size:9px;padding:0 4px;">${PET_TRAITS[pet.trait].name}</span>` : ''}
                      ${hasSpec ? `<span style="font-size:10px;color:#e8b0df;font-weight:800;">★特殊</span>` : ''}
                      ${owner ? `<span class="tang-seal jade">战·${owner.name.slice(0, 1)}</span>` : ''}
                      ${isMain ? `<span class="tang-seal gold">主</span>` : ''}
                      ${isSub ? `<span class="tang-seal crimson">副</span>` : ''}
                    </div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <!-- Center: Spinning Bagua Furnace + Selected Pet Inspector & Dyeing -->
      <div style="display:flex;flex-direction:column;gap:11px;min-width:0;">
        <div class="bagua-stage ${ui.alchemyAnimating ? 'fusing' : ''}">
          <div class="bagua-ring-spin"></div>
          ${mainPet && subPet ? `<div class="bagua-fusion-beam"></div>` : ''}
          <div style="position:relative;z-index:2;display:grid;grid-template-columns:1fr 124px 1fr;align-items:center;gap:8px;text-align:center;">
            <div>
              ${
                mainPet
                  ? `<div class="furnace-pet-pedestal">
                       <span class="model-plinth-shadow" style="width:78%;height:14px;bottom:3px;"></span>
                       <img class="furnace-pet-img furnace-pet-left" src="/assets/sprites/${getPetSpriteKey(mainPet)}.png" style="position:relative;z-index:2;margin-bottom:3px;" />
                     </div>
                     <div style="font-size:12px;font-weight:900;color:#f6dc96;">主：${escapeHtml(mainPet.name)} (${mainPet.skills.length}技)</div>
                     <button class="btn btn-sm" data-clear-alchemy="main" style="margin-top:4px;">取下</button>`
                  : `<div class="furnace-empty-slot"><span class="furnace-empty-glyph">主</span><span>主宠空位</span></div>`
              }
            </div>
            <div>
              ${getBaguaMedallionSvg(42)}
              <button class="btn btn-gold" id="btn-do-alchemy" ${!mainPet || !subPet || ui.alchemyAnimating ? 'disabled' : ''} style="width:100%;padding:9px 8px;font-size:14px;">
                ${ui.alchemyAnimating ? '融合中' : '开启炼妖'}
              </button>
              <div style="font-size:10.5px;color:#c9b89c;margin-top:4px;">5万银两 · 最高12技</div>
            </div>
            <div>
              ${
                subPet
                  ? `<div class="furnace-pet-pedestal">
                       <span class="model-plinth-shadow" style="width:78%;height:14px;bottom:3px;"></span>
                       <img class="furnace-pet-img furnace-pet-right" src="/assets/sprites/${getPetSpriteKey(subPet)}.png" style="position:relative;z-index:2;margin-bottom:3px;transform:scaleX(-1);" />
                     </div>
                     <div style="font-size:12px;font-weight:900;color:#e8c370;">副：${escapeHtml(subPet.name)} (${subPet.skills.length}技)</div>
                     <button class="btn btn-sm" data-clear-alchemy="sub" style="margin-top:4px;">取下</button>`
                  : `<div class="furnace-empty-slot"><span class="furnace-empty-glyph">副</span><span>副宠空位</span></div>`
              }
            </div>
          </div>
          ${
            mainPet && subPet
              ? (() => {
                  const fc = forecastAlchemyOutcome(mainPet, subPet);
                  return `<div style="position:relative;z-index:2;margin-top:7px;padding:6px 10px;border-radius:8px;background:rgba(48,32,26,0.82);border:1px solid rgba(214,174,98,0.52);color:#f4ead6;font-size:11.5px;font-weight:800;text-align:center;">炼妖预测：出【${escapeHtml(mainPet.name)}】最高 <b style="color:#f3d58d;">${fc.maxMainSkills}技</b>(必带+${fc.mainBonusInnate}) ｜ 出【${escapeHtml(subPet.name)}】最高 <b style="color:#f3d58d;">${fc.maxSubSkills}技</b>(必带+${fc.subBonusInnate})${fc.specials.length > 0 ? ` ｜ 特殊：${fc.specials.join('+')}` : ''}</div>`;
                })()
              : ''
          }
          ${
            ui.lastAlchemyResult
              ? `<div style="position:relative;z-index:2;margin-top:8px;padding:7px 10px;border-radius:8px;background:rgba(48,32,26,0.88);border:1px solid rgba(232,195,112,0.68);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastAlchemyResult.summary))}</div>`
              : ''
          }
          <!-- Sprint 15: 5x Batch Alchemy Wagon (一车5组极速连合冲翻页!) -->
          <div style="position:relative;z-index:2;margin-top:9px;padding-top:8px;border-top:1px solid rgba(214,174,98,0.24);">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:900;color:#f3d58d;">一车五组连合冲翻页（自动保留最强极品，其余回收返还 22 万）</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;">
              ${BATCH_ALCHEMY_RECIPES.map(
                (r) => `
                <button class="btn btn-sm" data-batch-alchemy="${r.id}" ${ui.alchemyAnimating ? 'disabled' : ''} style="justify-content:space-between;padding:5px 9px;font-size:11px;" title="${r.tag}">
                  <span>${r.label}</span>
                  <span style="color:#e8c370;">${formatSilver(r.costSilver)}</span>
                </button>
              `
              ).join('')}
            </div>
            ${
              ui.lastBatchAlchemy
                ? `
              <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px;">
                ${ui.lastBatchAlchemy.results
                  .map((r, idx) => {
                    const isBest = idx === ui.lastBatchAlchemy!.bestIndex;
                    const sp = PET_SPECIES[r.pet.speciesId] ?? PET_SPECIES.dahai;
                    const specs = r.pet.skills.filter((s) => PET_SKILLS[s]?.tier === 'special').map((s) => PET_SKILLS[s].name);
                    return `
                      <div class="tang-card-hover" style="padding:5px 4px;border-radius:9px;text-align:center;background:${isBest ? 'linear-gradient(160deg,rgba(128,58,24,0.62),rgba(28,20,21,0.96))' : 'rgba(20,15,17,0.85)'};border:1.5px solid ${isBest ? '#ecc97b' : 'rgba(214,174,98,0.22)'};">
                        <div style="font-size:9.5px;font-weight:900;color:${isBest ? '#f6dc96' : '#b3a288'};">${isBest ? '保留' : `第${idx + 1}组`}</div>
                        <div class="model-plinth-wrap" style="width:46px;height:46px;margin:2px auto;">
                          <span class="model-plinth-shadow" style="width:76%;height:8px;"></span>
                          <img src="/assets/sprites/${getPetSpriteKey(r.pet)}.png" style="position:relative;z-index:2;width:42px;height:42px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 4px 6px rgba(0,0,0,0.6));" />
                        </div>
                        <div style="font-size:11px;font-weight:900;color:#fff;">${r.pet.skills.length}技 ${sp.name.slice(0, 4)}</div>
                        ${specs.length > 0 ? `<div style="font-size:9px;color:#f6dc96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">★${specs.join('/')}</div>` : `<div style="font-size:9px;color:#8c7b6b;">估¥${appraisePetCBG(r.pet)}</div>`}
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
                : ''
            }
          </div>
        </div>

        ${
          selectedPet && selStats
            ? `
          <div style="background:rgba(24,18,19,0.94);border:1.5px solid rgba(214,174,98,0.44);border-radius:12px;padding:11px;font-variant-numeric:tabular-nums;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              ${(() => {
                const isSelAllRed = selectedPet.skills.length >= 4 && selectedPet.skills.every((s) => PET_SKILLS[s]?.tier !== 'low');
                const isSelBlessed4 = (selectedPet.superBlessings?.length ?? 0) >= 4;
                const isSelPrestige = selectedPet.name.includes('超级') || Boolean(selectedPet.advanced) || isSelBlessed4;
                return `
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="pet-inspect-stage ${isSelPrestige ? 'mythic' : ''}" style="${selDye && selDye.id !== 'none' ? `border-color:${selDye.cssColor};box-shadow:0 0 14px ${selDye.cssColor}44;` : ''}">
                  <div class="pet-inspect-halo" style="${selDye && selDye.id !== 'none' ? `border-color:${selDye.cssColor}99;` : ''}"></div>
                  <div class="pet-inspect-plinth"></div>
                  <img class="pet-inspect-img" src="/assets/sprites/${getPetSpriteKey(selectedPet)}.png" alt="${escapeHtml(selectedPet.name)}" />
                </div>
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                    <span style="font-size:15px;font-weight:900;color:#f6dc96;">${escapeHtml(selectedPet.name)}</span>
                    <span class="tang-seal gold">${selectedPet.skills.length}技</span>
                    ${isSelAllRed ? `<span class="tang-seal crimson">全红</span>` : ''}
                    ${isSelBlessed4 ? `<span class="tang-seal gold">四赐福</span>` : ''}
                    ${selectedPet.advanced ? `<span class="tang-seal jade">110进阶</span>` : ''}
                    <span style="font-size:11.5px;color:#e8c370;font-weight:800;font-variant-numeric:tabular-nums;">估价 ¥${appraisePetCBG(selectedPet).toLocaleString()}</span>
                  </div>
                  ${(() => {
                    const aptRows = [
                      { k: '攻资', v: selectedPet.aptitudes.atk, pct: Math.min(100, Math.round((selectedPet.aptitudes.atk / 1600) * 100)), txt: `${selectedPet.aptitudes.atk}` },
                      { k: '法资', v: selectedPet.aptitudes.mag, pct: Math.min(100, Math.round((selectedPet.aptitudes.mag / 3100) * 100)), txt: `${selectedPet.aptitudes.mag}` },
                      { k: '体资', v: selectedPet.aptitudes.hp, pct: Math.min(100, Math.round((selectedPet.aptitudes.hp / 5600) * 100)), txt: `${selectedPet.aptitudes.hp}` },
                      { k: '速资', v: selectedPet.aptitudes.spd, pct: Math.min(100, Math.round((selectedPet.aptitudes.spd / 1600) * 100)), txt: `${selectedPet.aptitudes.spd}` },
                      { k: '成长', v: selectedPet.aptitudes.growth, pct: Math.min(100, Math.max(12, Math.round(((selectedPet.aptitudes.growth - 1.12) / 0.18) * 100))), txt: selectedPet.aptitudes.growth.toFixed(3) },
                    ];
                    return `
                      <div class="pet-apt-grid">
                        ${aptRows
                          .map((ar) => {
                            const tier = ar.pct >= 96 ? 'max' : ar.pct >= 84 ? 'high' : '';
                            return `
                              <div class="pet-apt-cell">
                                <div class="pet-apt-head"><span>${ar.k}</span><b class="${tier}">${ar.txt}</b></div>
                                <div class="pet-apt-bar"><div class="pet-apt-fill ${tier}" style="width:${ar.pct}%;"></div></div>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                    `;
                  })()}
                  <div class="pet-stat-strip">
                    <span>气血 <b>${selStats.maxHp.toLocaleString()}</b></span>
                    <span>物伤 <b>${selStats.atk.toLocaleString()}</b></span>
                    <span>法伤 <b style="color:#8ecae6;">${selStats.matk.toLocaleString()}</b></span>
                    <span>速度 <b style="color:#f6dc96;">${selStats.spd}</b></span>
                  </div>
                </div>
              </div>
                `;
              })()}
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button class="btn btn-sm" data-set-alchemy="main:${selectedPet.uid}" ${selOwner ? 'disabled' : ''}>设为主宠</button>
                <button class="btn btn-sm" data-set-alchemy="sub:${selectedPet.uid}" ${selOwner ? 'disabled' : ''}>设为副宠</button>
                ${(() => {
                  const innateLeft = selectedPet.skills.filter((s) => spSel.innateSkills.includes(s)).length;
                  return `<button class="btn btn-sm" data-auto-pad-pet="${selectedPet.uid}" ${innateLeft === 0 ? 'disabled' : ''} title="炼妖神器：自动用便宜蓝书一键垫掉全部必带技能，合宠必多搏格子！">一键垫必带 (${innateLeft})</button>`;
                })()}
                <button class="btn btn-sm" data-levelup-pet="${selectedPet.uid}" title="消耗6万银两，使用超级月华露直升至队长等级+10级">月华露满级 (Lv.${selectedPet.level})</button>
                <button class="btn btn-sm" data-advance-pet="${selectedPet.uid}" ${selectedPet.advanced ? 'disabled' : ''} title="消耗38万银两服用易经丹，灵性冲至110大圆满：全属性暴涨14%、藏宝阁估价+65%！">${selectedPet.advanced ? '✓ 110灵性已进阶' : '易经丹进阶(38万)'}</button>
                <button class="btn btn-sm" data-wash-pet="${selectedPet.uid}" ${state.inventory.c66 <= 0 ? 'disabled' : ''}>C66洗练</button>
              </div>
            </div>

            <!-- 12-Slot Visual Illustrated Skill Icon Grid (marks innate 必带 & click to lock 1 skill!) -->
            <div style="font-size:11px;color:#e8c370;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
              <span><b style="color:#f6dc96;">赐福锁一技</b>：点击下方任意技能图标加锁（打书 +15万护符费，永不顶掉所锁神技）</span>
              ${
                selectedPet.lockedSkillId && selectedPet.skills.includes(selectedPet.lockedSkillId)
                  ? `<span class="tang-seal jade" style="font-size:10px;padding:1px 7px;">已锁 · ${PET_SKILLS[selectedPet.lockedSkillId]?.name ?? ''}</span>`
                  : `<span style="color:#b3a288;">当前未锁定</span>`
              }
            </div>
            <div class="pet-skill-icon-grid">
              ${Array.from({ length: 12 }, (_, i) => {
                const sid = selectedPet.skills[i];
                if (!sid) return `<div class="skill-icon-slot empty">空</div>`;
                const sk = PET_SKILLS[sid];
                const isInnate = spSel.innateSkills.includes(sid);
                const isLocked = selectedPet.lockedSkillId === sid;
                const isSuperBlessed = (selectedPet.superBlessings ?? []).includes(sid);
                return `
                  <div class="skill-icon-slot ${ui.lastBookHighlightSkill === sid ? 'just-slapped' : ''}" data-toggle-lock-skill="${selectedPet.uid}:${sid}" style="cursor:pointer;${isLocked ? 'border-color:#63cfa7;box-shadow:0 0 10px rgba(70,178,138,0.55);' : isSuperBlessed ? 'border-color:#e8c370;box-shadow:0 0 10px rgba(232,195,112,0.52);' : ''}" title="${escapeHtml(sk.name)}${isSuperBlessed ? '【超级赐福技能！双攻+3% & 战斗超级爆发！】' : ''}${isLocked ? '【已加锁保护，打书永不被顶掉！】' : '（点击锁定此技能防打掉）'}${isInnate ? '【本造型必带】' : ''}：${escapeHtml(sk.desc)}">
                    ${isInnate ? `<span style="position:absolute;top:2px;left:2px;font-size:8.5px;font-weight:900;background:#8f4b18;color:#f6dc96;padding:0 3px;border-radius:3px;">必带</span>` : ''}
                    ${isSuperBlessed ? `<span style="position:absolute;bottom:17px;right:2px;font-size:8.5px;font-weight:900;background:linear-gradient(135deg,#c98e2b,#9c2c24);color:#fff6dc;padding:0 3px;border-radius:3px;">超</span>` : ''}
                    ${isLocked ? `<span style="position:absolute;top:2px;right:2px;font-size:8.5px;font-weight:900;background:#1e5c45;color:#f6dc96;padding:0 3px;border-radius:3px;">锁</span>` : ''}
                    ${getPetSkillIconSvg(sid, 40)}
                    <span class="skill-slot-caption" style="${isSuperBlessed ? 'color:#f6dc96;font-weight:900;' : ''}">${isSuperBlessed ? `超·${sk.name.slice(0, 3)}` : sk.name}</span>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Pet Yuanxiao & Zhenjing Nourishment (吃元宵冲满资 + 炼兽真经冲 1.300 满成长!) -->
            <div style="margin-top:8px;padding-top:7px;border-top:1px solid rgba(214,174,98,0.16);display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                <span style="font-size:11px;color:#e8c370;font-weight:800;">吃元宵 (${selectedPet.yuanxiaoEaten ?? 0}/15 · 6万)：</span>
                <button class="btn btn-sm" data-pet-yuanxiao="${selectedPet.uid}:atk" ${(selectedPet.yuanxiaoEaten ?? 0) >= 15 ? 'disabled' : ''} style="padding:2px 6px;font-size:10.5px;">攻+25</button>
                <button class="btn btn-sm" data-pet-yuanxiao="${selectedPet.uid}:mag" ${(selectedPet.yuanxiaoEaten ?? 0) >= 15 ? 'disabled' : ''} style="padding:2px 6px;font-size:10.5px;">法+45</button>
                <button class="btn btn-sm" data-pet-yuanxiao="${selectedPet.uid}:hp" ${(selectedPet.yuanxiaoEaten ?? 0) >= 15 ? 'disabled' : ''} style="padding:2px 6px;font-size:10.5px;">体+85</button>
                <button class="btn btn-sm" data-pet-yuanxiao="${selectedPet.uid}:spd" ${(selectedPet.yuanxiaoEaten ?? 0) >= 15 ? 'disabled' : ''} style="padding:2px 6px;font-size:10.5px;">速+25</button>
              </div>
              <button class="btn btn-sm btn-gold" data-pet-zhenjing="${selectedPet.uid}" ${(selectedPet.zhenjingEaten ?? 0) >= 5 || selectedPet.aptitudes.growth >= 1.3 ? 'disabled' : ''} style="padding:2px 8px;font-size:10.5px;" title="服用炼兽真经，成长 +0.008（最高冲至 1.300 满成长！）">
                炼兽真经 (${selectedPet.zhenjingEaten ?? 0}/5 · 12万)
              </button>
            </div>

            <!-- Pet High-Tier Inner Cores -->
            <div style="margin-top:8px;padding-top:7px;border-top:1px solid rgba(214,174,98,0.16);display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
              <span class="tang-seal jade" style="font-size:10px;padding:1px 6px;flex-shrink:0;">内丹</span>
              ${Object.values(PET_INNER_CORES)
                .map((ic) => {
                  const active = selectedPet.innerCore?.id === ic.id;
                  const lv = active ? selectedPet.innerCore!.level : 0;
                  const nextCost = Math.round(ic.baseCost * (1 + lv * 0.45));
                  return `
                    <button class="btn btn-sm ${active ? 'btn-gold' : ''}" data-pet-inner-core="${selectedPet.uid}:${ic.id}" ${lv >= 5 ? 'disabled' : ''} style="padding:2px 6px;font-size:10px;white-space:nowrap;border-color:${active ? '#e8c370' : ''};" title="${escapeHtml(ic.desc)}｜点击${active ? `升级至第${lv + 1}层` : '镶嵌第1层'} (${formatSilver(nextCost)})">
                      ${ic.name}${active ? `·${lv}层` : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>

            <!-- 110-Spirit Advanced Pet Traits -->
            <div style="margin-top:7px;padding-top:6px;border-top:1px solid rgba(214,174,98,0.16);display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
              <span class="tang-seal crimson" style="font-size:10px;padding:1px 6px;flex-shrink:0;">特性</span>
              ${
                !selectedPet.advanced
                  ? `<span style="font-size:10.5px;color:#b3a288;">先点上方【易经丹进阶】解锁 110 特性（瞬法/灵刃/力破/争锋/逆境）</span>`
                  : `
                    <button class="btn btn-sm" data-wash-trait="${selectedPet.uid}:random" style="padding:2px 6px;font-size:10px;white-space:nowrap;" title="消耗 15 万玉露随机洗练一条 110 灵性进阶特性">洗练(15万)</button>
                    ${Object.values(PET_TRAITS)
                      .map((tr) => {
                        const isCur = selectedPet.trait === tr.id;
                        return `<button class="btn btn-sm ${isCur ? 'btn-gold' : ''}" data-wash-trait="${selectedPet.uid}:${tr.id}" ${isCur ? 'disabled' : ''} style="padding:2px 6px;font-size:10px;white-space:nowrap;border-color:${isCur ? '#e8c370' : ''};" title="${escapeHtml(tr.desc)}｜定向领悟需 38 万银两 (+¥${tr.cbgValue})">${tr.name}${isCur ? '✓' : ''}</button>`;
                      })
                      .join('')}
                  `
              }
            </div>

            <!-- Pet 4-Super-Blessing Washing Row -->
            <div style="margin-top:7px;padding-top:6px;border-top:1px solid rgba(214,174,98,0.16);display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
              <span class="tang-seal gold" style="font-size:10px;padding:1px 6px;flex-shrink:0;">赐福</span>
              <button class="btn btn-sm" data-roll-blessing="${selectedPet.uid}:roll" style="padding:2px 6px;font-size:10px;white-space:nowrap;" title="消耗 18 万银两进行超级赐福洗练（随机激活 2~4 条超级赐福技能，36% 直出四赐福！）">洗赐福(18万)</button>
              <button class="btn btn-sm btn-gold" data-roll-blessing="${selectedPet.uid}:four" style="padding:2px 6px;font-size:10px;white-space:nowrap;" title="消耗 58 万银两必出【四赐福】超级神宠（双攻+12%、双暴+6%、藏宝阁暴涨 +¥6,000、战斗 38% 触发四赐福神威！）">必四赐福(58万)</button>
              ${(() => {
                const bs = (selectedPet.superBlessings ?? []).filter((id) => selectedPet.skills.includes(id));
                if (bs.length === 0) return `<span style="font-size:10.5px;color:#b3a288;">未赐福（四赐福双攻+12%/+¥6,000）</span>`;
                return bs
                  .map((id) => `<span style="padding:1px 6px;border-radius:6px;background:rgba(138,76,20,0.48);border:1px solid rgba(232,195,112,0.72);color:#f6dc96;font-size:9.5px;font-weight:900;white-space:nowrap;">超·${PET_SKILLS[id]?.name.replace(/^高级/, '') ?? id}</span>`)
                  .join('');
              })()}
            </div>

            <!-- Pet Gear Set Selector -->
            <div style="margin-top:8px;padding-top:7px;border-top:1px solid rgba(214,174,98,0.16);display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
              <span style="font-size:11px;color:#e8c370;font-weight:800;">宠物三件套：</span>
              ${(Object.values(PET_GEAR_SETS))
                .filter((g) => g.id !== 'none')
                .map(
                  (g) => `
                <button class="btn btn-sm ${(selectedPet.gearSetId ?? 'none') === g.id ? 'btn-gold' : ''}" data-pet-gear-set="${selectedPet.uid}:${g.id}" title="${escapeHtml(g.desc)} (${formatSilver(g.price)})" style="padding:3px 7px;font-size:10.5px;">
                  ${g.name}
                </button>
              `
                )
                .join('')}
            </div>

            <!-- Pet Dyeing Swatches + Assign Hero Row -->
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:9px;padding-top:8px;border-top:1px solid rgba(214,174,98,0.16);">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="font-size:11px;color:#b3a288;font-weight:700;">丹青染色(8万)：</span>
                ${(Object.values(PET_DYES))
                  .map(
                    (d) => `
                  <button class="dye-swatch ${(selectedPet.dye ?? 'none') === d.id ? 'active' : ''}" data-dye-pet="${selectedPet.uid}:${d.id}" style="background:${d.cssColor};" title="${d.name}${d.price > 0 ? ` (${formatSilver(d.price)})` : ''}"></button>
                `
                  )
                  .join('')}
              </div>

              <div style="display:flex;align-items:center;gap:5px;">
                <span style="font-size:11px;color:#b3a288;font-weight:700;">出战：</span>
                ${state.heroes
                  .map(
                    (h) => `
                  <button class="mini-face-btn ${h.activePetUid === selectedPet.uid ? 'equipped' : ''}" data-assign-pet="${selectedPet.uid}:${h.id}" title="派给 ${h.name} 出战">
                    <img src="/assets/sprites/${h.spriteKey}.png" />
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `
            : ''
        }
      </div>

      <!-- Right: Visual Illustrated Beast Book Wall -->
      <div style="background:rgba(24,18,20,0.92);border:1.5px solid var(--border-gold);border-radius:12px;padding:10px;max-height:570px;overflow-y:auto;">
        ${
          ui.lastBookMessage
            ? `<div style="margin-bottom:8px;padding:7px 9px;border-radius:8px;background:rgba(214,174,98,0.16);border:1px solid rgba(232,195,112,0.58);color:#f6dc96;font-size:11.5px;font-weight:800;">${escapeHtml(stripUiEmoji(ui.lastBookMessage))}</div>`
            : `<div style="font-size:11.5px;color:#b3a288;margin-bottom:8px;">点击下方兽决图标直接打书</div>`
        }
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <div style="font-size:11.5px;font-weight:900;color:#e67363;">高级红书（全红毕业）</div>
          ${(() => {
            const lowCnt = selectedPet ? selectedPet.skills.filter((s) => PET_SKILLS[s]?.tier === 'low').length : 0;
            return `<button class="btn btn-sm ${lowCnt > 0 ? 'btn-gold' : ''}" id="btn-auto-book-fullred" ${!selectedPet || lowCnt === 0 ? 'disabled' : ''} style="padding:2px 8px;font-size:10.5px;" title="智能识别攻宠/法宠并自动保护已锁技能，一键用高兽决顶掉所有蓝书冲刺全红神宠！">${lowCnt > 0 ? `一键打全红 (剩${lowCnt}蓝)` : '已全红毕业'}</button>`;
          })()}
        </div>
        <div class="book-icon-grid" style="margin-bottom:10px;">
          ${highBooks
            .map((sk) => {
              const stock = state.inventory.books[sk.id] ?? 0;
              const owned = selectedPet?.skills.includes(sk.id);
              return `
                <button class="book-tile-btn" data-slap-book="${sk.id}" ${!selectedPet || owned ? 'disabled' : ''} title="${escapeHtml(sk.name)}（${stock > 0 ? `背包×${stock}` : formatSilver(sk.bookPrice)}）：${escapeHtml(sk.desc)}">
                  ${getPetSkillIconSvg(sk.id, 38)}
                  ${stock > 0 ? `<span class="book-stock-pill">×${stock}</span>` : ''}
                  <span class="skill-slot-caption">${sk.name}</span>
                </button>
              `;
            })
            .join('')}
        </div>
        <div style="font-size:11.5px;font-weight:900;color:#63cfa7;margin-bottom:5px;">低级蓝书（垫必带 / 开格）</div>
        <div class="book-icon-grid">
          ${lowBooks
            .map((sk) => {
              const stock = state.inventory.books[sk.id] ?? 0;
              const owned = selectedPet?.skills.includes(sk.id);
              return `
                <button class="book-tile-btn" data-slap-book="${sk.id}" ${!selectedPet || owned ? 'disabled' : ''} title="${escapeHtml(sk.name)}（${stock > 0 ? `背包×${stock}` : formatSilver(sk.bookPrice)}）：${escapeHtml(sk.desc)}">
                  ${getPetSkillIconSvg(sk.id, 38)}
                  ${stock > 0 ? `<span class="book-stock-pill">×${stock}</span>` : ''}
                  <span class="skill-slot-caption">${sk.name}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function renderForgeModalBody(): string {
  const unidEquipCount = state.equipments.filter((e) => !e.identified).length;
  const lingshis = state.lingshis ?? [];
  const unidLsCount = lingshis.filter((l) => !l.identified).length;

  const tabsHtml = `
    <div class="tang-modal-tabs" style="justify-content:space-between;">
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        <button class="btn btn-sm ${ui.forgeTab === 'equip' ? 'btn-gold' : ''}" data-forge-tab="equip">装备 (${unidEquipCount})</button>
        <button class="btn btn-sm ${ui.forgeTab === 'lingshi' ? 'btn-gold' : ''}" data-forge-tab="lingshi">灵饰 (${unidLsCount})</button>
        <button class="btn btn-sm ${ui.forgeTab === 'artifact' ? 'btn-gold' : ''}" data-forge-tab="artifact">神器 · 器灵 · 铸魂</button>
        <button class="btn btn-sm ${ui.forgeTab === 'smelt' ? 'btn-gold' : ''}" data-forge-tab="smelt">钨金熔炼</button>
        <button class="btn btn-sm ${ui.forgeTab === 'runes' ? 'btn-gold' : ''}" data-forge-tab="runes">符石组合</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn btn-sm" id="btn-bulk-gem-all" title="为五开全员所有已穿戴且 <10 锻的装备一键镶嵌 +1 锻最优宝石！">全队宝石+1锻</button>
        <button class="btn btn-sm" id="btn-bulk-star-all" title="为五开全员所有已佩戴且 <8 锻的灵饰一键镶嵌 +1 锻星辉石！">全队星辉+1锻</button>
        <button class="btn btn-sm btn-gold" id="btn-auto-equip-squad" title="根据大唐/龙宫/方寸/化生/魔王门派自动为五开全员穿戴最高评分装备与灵饰！">一键五开智能配装</button>
      </div>
    </div>
  `;

  if (ui.forgeTab === 'runes') {
    const totalRuneLv = state.heroes.reduce((s, h) => s + (h.runestones && h.runestones.comboId !== 'none' ? h.runestones.level : 0), 0);
    const allMaxed = totalRuneLv >= 20;
    const runeCbg = getRunestonesCBGValue(state);
    return `
      ${tabsHtml}
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;">
        ${state.heroes
          .map((h) => {
            const rn = h.runestones;
            const recId = getRecommendedRunestoneForSchool(h.school);
            const activeId = rn && rn.comboId !== 'none' ? rn.comboId : recId;
            const activeDef = RUNESTONE_COMBOS[activeId];
            const curLv = rn && rn.comboId !== 'none' ? rn.level : 0;
            const nextCost = curLv > 0 && rn?.comboId === activeId ? 140000 * (curLv + 1) : 120000;
            return `
              <div class="tang-card-hover" style="padding:11px;border-radius:12px;background:linear-gradient(160deg,rgba(34,25,25,0.96),rgba(17,13,15,0.98));border:1.5px solid ${curLv >= 4 ? 'rgba(99,207,167,0.72)' : curLv > 0 ? 'rgba(232,195,112,0.58)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;align-items:center;gap:9px;">
                  <span class="hero-tab-bust" style="width:42px;height:42px;border-radius:9px;"><img src="/assets/sprites/${h.spriteKey}.png" /></span>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:13.5px;font-weight:900;color:#f6dc96;">${escapeHtml(h.name)} · ${h.schoolName}</div>
                    <div style="font-size:11.5px;font-weight:800;color:${curLv > 0 ? '#63cfa7' : '#b3a288'};">
                      ${curLv > 0 ? `${activeDef.name} Lv.${curLv}/4` : `推荐：${activeDef.name} (未开孔)`}
                    </div>
                  </div>
                  <span class="tang-seal ${curLv >= 4 ? 'jade' : curLv > 0 ? 'gold' : 'crimson'}">${curLv >= 4 ? '满级' : `${curLv}/4`}</span>
                </div>
                <!-- 5 Faceted Glowing Runestone Gems Socket Bar -->
                <div style="display:flex;align-items:center;justify-content:center;gap:7px;padding:7px 4px;border-radius:9px;background:rgba(16,12,14,0.9);border:1px solid rgba(214,174,98,0.28);">
                  ${activeDef.gemColors
                    .map((hex, gi) => {
                      const lit = gi < curLv + 1 && curLv > 0;
                      return `<span class="${lit ? 'rune-gem-lit' : ''}" style="width:22px;height:22px;border-radius:5px;transform:rotate(45deg);display:inline-flex;align-items:center;justify-content:center;background:${lit ? hex : 'rgba(42,32,31,0.9)'};border:1.5px solid ${lit ? '#f6dc96' : 'rgba(182,166,140,0.34)'};box-shadow:${lit ? `0 0 9px ${hex}99` : 'none'};opacity:${lit ? 1 : 0.45};"></span>`;
                    })
                    .join('')}
                </div>
                <div style="font-size:10.5px;color:#dfd0b6;line-height:1.35;min-height:30px;">${activeDef.desc}</div>
                <div style="display:flex;gap:4px;flex-wrap:wrap;">
                  ${Object.values(RUNESTONE_COMBOS)
                    .map((c) => {
                      const sel = rn?.comboId === c.id;
                      return `<button class="btn btn-sm ${sel ? 'btn-gold' : ''}" data-inlay-rune="${h.id}:${c.id}" ${sel && curLv >= 4 ? 'disabled' : ''} style="padding:2px 6px;font-size:9.5px;" title="${escapeHtml(c.desc)}">${c.name}</button>`;
                    })
                    .join('')}
                </div>
                <button class="btn btn-sm" data-inlay-rune="${h.id}:${activeId}" ${curLv >= 4 ? 'disabled' : ''} style="margin-top:auto;">
                  ${curLv >= 4 ? '✓ 4级无双符石已圆满' : curLv === 0 ? `五孔开镶 ${activeDef.name} (12万)` : `升至 ${curLv + 1} 级 (${formatSilver(nextCost)})`}
                </button>
              </div>
            `;
          })
          .join('')}
        <!-- 6th Symmetry Card: Five-School Runestone Resonance Hub -->
        <div style="padding:12px;border-radius:12px;background:linear-gradient(155deg,rgba(82,36,28,0.58),rgba(20,14,16,0.98));border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
          <div>
            <div style="display:flex;align-items:center;gap:7px;">
              <span style="font-size:15px;font-weight:900;color:#f6dc96;">五门符石总阵 · 一键开孔</span>
              <span class="tang-seal ${allMaxed ? 'jade' : 'gold'}">${totalRuneLv}/20</span>
            </div>
            <div style="font-size:12px;color:#dfd0b6;margin-top:4px;">藏宝阁增值：<b style="color:#e8c370;">+¥${runeCbg.toLocaleString()}</b></div>
            <div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(16,12,14,0.88);border:1px solid rgba(214,174,98,0.28);font-size:11.5px;color:#dfd0b6;line-height:1.55;">
              大唐【百步穿杨】实战 24% 穿透爆发<br/>
              龙宫/魔王【隔山打牛】实战 26% 法伤爆发<br/>
              方寸【日落西山】抢一速 · 化生【慈悲为怀】高血防！
            </div>
          </div>
          <button class="btn btn-gold" id="btn-bulk-runes-all" ${allMaxed || state.inventory.silver < 360000 ? 'disabled' : ''} style="width:100%;">
            ${allMaxed ? '✓ 五开 4 级无双符石大圆满' : '一键五开本命符石齐升+1级 (36万)'}
          </button>
        </div>
      </div>
    `;
  }

  if (ui.forgeTab === 'smelt') {
    const equippedRows: Array<{ hero: (typeof state.heroes)[number]; eq: EquipmentItem }> = [];
    for (const h of state.heroes) {
      for (const eqUid of Object.values(h.equipment)) {
        if (!eqUid) continue;
        const eq = state.equipments.find((e) => e.uid === eqUid && e.identified);
        if (eq) equippedRows.push({ hero: h, eq });
      }
    }
    const maxedCount = equippedRows.filter(({ eq }) => (eq.smeltBonus ?? 0) >= getSmeltSlotMeta(eq.slot, eq.level).cap).length;
    const totalSmeltGain = equippedRows.reduce((s, { eq }) => s + (eq.smeltBonus ?? 0), 0);
    return `
      ${tabsHtml}
      <div class="tang-showcase-stage" style="margin-bottom:12px;padding:12px 15px;border-radius:12px;background:linear-gradient(135deg,rgba(116,42,26,0.58),rgba(22,15,17,0.97));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐八卦钨金熔炼炉</span>
            <span class="tang-seal ${maxedCount >= equippedRows.length ? 'jade' : 'gold'}">满炼 ${maxedCount}/${equippedRows.length}</span>
            <span style="font-size:11.5px;color:#63cfa7;font-weight:800;">累计熔炼 +${totalSmeltGain}</span>
          </div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">消耗钨金只增不减叠加绿色附加属性（武器+物伤 / 项链+灵力 / 腰带+气血 / 靴子+速度 / 盔甲+防御），22% 触发 2× 暴击熔炼。</div>
        </div>
        <button class="btn btn-gold" id="btn-bulk-smelt-all" ${maxedCount >= equippedRows.length || state.inventory.silver < 60000 ? 'disabled' : ''}>
          ${maxedCount >= equippedRows.length ? '✓ 全队神装均已熔炼满值' : '全队穿戴神装一键熔炼+1轮 (6万/件)'}
        </button>
      </div>
      ${
        ui.lastSmeltMsg
          ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(33,72,57,0.52);border:1px solid rgba(99,207,167,0.62);color:#e9fbf4;font-size:12px;font-weight:800;">${escapeHtml(stripUiEmoji(ui.lastSmeltMsg))}</div>`
          : ''
      }
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-height:475px;overflow-y:auto;padding-right:4px;">
        ${equippedRows
          .map(({ hero, eq }) => {
            const meta = getSmeltSlotMeta(eq.slot, eq.level);
            const cur = eq.smeltBonus ?? 0;
            const pct = Math.min(100, Math.round((cur / Math.max(1, meta.cap)) * 100));
            const maxed = cur >= meta.cap;
            return `
              <div class="tang-card-hover" style="padding:10px 11px;border-radius:11px;background:linear-gradient(180deg,rgba(36,27,26,0.95),rgba(18,13,15,0.98));border:1.5px solid ${maxed ? 'rgba(70,178,138,0.72)' : cur > 0 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:7px;font-variant-numeric:tabular-nums;">
                <div style="display:flex;align-items:center;gap:9px;">
                  ${getEquipmentTileSvg(eq, 48)}
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:5px;">
                      <span class="hero-tab-bust" style="width:20px;height:20px;"><img src="/assets/sprites/${hero.spriteKey}.png" /></span>
                      <span style="font-size:12.5px;font-weight:900;color:#f6dc96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(eq.name)}</span>
                    </div>
                    <div style="font-size:10.5px;color:#b3a288;">${hero.name} · ${eq.level}级${EQUIP_SLOTS[eq.slot].label}</div>
                    <div style="font-size:11.5px;font-weight:800;color:${maxed ? '#63cfa7' : '#e8c370'};margin-top:2px;">
                      熔炼${meta.label}：+${cur} / ${meta.cap}${maxed ? ' (满)' : ''}
                    </div>
                  </div>
                </div>
                <div style="height:5px;border-radius:3px;background:#151012;overflow:hidden;">
                  <div style="height:100%;width:${pct}%;background:${maxed ? '#46b28a' : 'linear-gradient(90deg,#c98c2b,#f3d58d)'};"></div>
                </div>
                <button class="btn btn-sm" data-smelt-eq="${eq.uid}" ${maxed || state.inventory.silver < 60000 ? 'disabled' : ''}>
                  ${maxed ? '✓ 钨金熔炼已满' : `钨金熔炼 +${meta.label} (6万)`}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (ui.forgeTab === 'artifact') {
    const totalArtStars = state.heroes.reduce((s, h) => s + (h.artifact?.level ?? 1), 0);
    const totalSrPieces = state.heroes.reduce((s, h) => s + (h.spiritRing?.pieces ?? 0), 0);
    const totalWsLayers = getWeaponSoulTotalLayers(state);
    const wsCbg = getWeaponSoulCBGValue(state);
    const artSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.artifactSubMode === 'weaponsoul' ? 'active' : ''}" data-artifact-submode="weaponsoul">神兵铸魂觉醒 (${totalWsLayers}/50重)</button>
          <button class="tang-subtab-btn ${ui.artifactSubMode === 'artifact' ? 'active' : ''}" data-artifact-submode="artifact">五门本命神器 (${totalArtStars}/25★)</button>
          <button class="tang-subtab-btn ${ui.artifactSubMode === 'spiritring' ? 'active' : ''}" data-artifact-submode="spiritring">天工器灵星环 (${totalSrPieces}/30件)</button>
        </div>
      </div>
    `;

    if (ui.artifactSubMode === 'weaponsoul') {
      const unmaxedWsCnt = state.heroes.filter((h) => (h.weaponSoul ?? 0) < 10).length;
      const wsBulkSilver = unmaxedWsCnt * 144000;
      const wsBulkStones = unmaxedWsCnt * 3;
      const maxedHeroesCnt = state.heroes.filter((h) => (h.weaponSoul ?? 0) >= 10).length;
      return `
        ${tabsHtml}
        ${artSubBar}
        <div style="margin-bottom:11px;padding:12px 15px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">五门神兵铸魂觉醒殿 · 十重器魂坛</span>
              <span class="tang-seal ${totalWsLayers >= 50 ? 'jade' : totalWsLayers > 0 ? 'gold' : 'crimson'}">${totalWsLayers >= 50 ? '五门大圆满' : `${totalWsLayers}/50重`}</span>
              <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${wsCbg.toLocaleString()} / +¥35,000</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;">
              为五门本命神兵注入器魂灵髓（单铸 18万银+4石），满 10 重觉醒本命 <b style="color:#63cfa7;">+4.0% 核心属性</b>（已满重觉醒 <b style="color:#f6dc96;">${maxedHeroesCnt}/5</b> 人 · 当前战力 <b>${computeSquadPower(state).toLocaleString()}</b>）
            </div>
          </div>
          <button class="btn btn-sm ${unmaxedWsCnt > 0 ? 'btn-gold' : ''}" id="btn-bulk-awaken-weaponsoul" ${unmaxedWsCnt === 0 ? 'disabled' : ''} style="padding:8px 14px;font-weight:900;">
            ${unmaxedWsCnt === 0 ? '✓ 五门 50/50重 铸魂大圆满' : `五门神兵齐铸魂 +1重 (8折 ${formatSilver(wsBulkSilver)} · ${wsBulkStones}石)`}
          </button>
        </div>
        ${
          ui.lastWeaponSoulMsg
            ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastWeaponSoulMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;">
          ${state.heroes
            .map((h) => {
              const def = WEAPON_SOUL_DEFS[h.school];
              const ws = Math.max(0, Math.min(10, h.weaponSoul ?? 0));
              const isMax = ws >= 10;
              const pips = Array.from({ length: 10 }, (_, idx) => {
                const on = idx < ws;
                return `<span style="height:6px;border-radius:2px;background:${on ? (isMax ? '#63cfa7' : '#e8c370') : 'rgba(182,166,140,0.2)'};display:block;"></span>`;
              }).join('');
              const curBonus =
                h.school === 'datang'
                  ? `物伤 +${ws * 42} · 暴 +${(ws * 0.6).toFixed(1)}% · 速 +${ws * 8}`
                  : h.school === 'longgong'
                  ? `法伤 +${ws * 44} · 暴 +${(ws * 0.6).toFixed(1)}% · 速 +${ws * 8}`
                  : h.school === 'fangcun'
                  ? `速度 +${ws * 16} · 封 +${(ws * 0.8).toFixed(1)}% · 血 +${ws * 140}`
                  : h.school === 'huasheng'
                  ? `气血 +${ws * 220} · 防 +${ws * 26} · 抗封 +${(ws * 0.8).toFixed(1)}%`
                  : `法伤 +${ws * 44} · 暴 +${(ws * 0.7).toFixed(1)}% · 血 +${ws * 120}`;
              const heroCbg = ws * 600 + (isMax ? 1000 : 0);
              return `
                <div class="tang-card-hover" style="padding:10px 9px;border-radius:11px;background:linear-gradient(165deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${isMax ? 'rgba(99,207,167,0.72)' : ws > 0 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:7px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                    <span style="font-size:12px;font-weight:900;color:#f4d892;">${escapeHtml(h.name)}</span>
                    <span class="tang-seal ${isMax ? 'jade' : ws > 0 ? 'gold' : 'crimson'}">${isMax ? '满重' : ws > 0 ? `${ws}重` : '未铸'}</span>
                  </div>
                  <div style="font-size:10.5px;color:#b3a288;margin-top:-4px;">${h.schoolName} · ${def.elementTag}</div>
                  ${getWeaponSoulBladeSvg(h.school, ws, 78)}
                  <div style="text-align:center;">
                    <div style="font-size:12.5px;font-weight:900;color:#f6dc96;">${def.soulName}</div>
                    <div style="font-size:10px;color:#c9b89c;margin-top:1px;">${def.weaponTitle}</div>
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;">${pips}</div>
                  <div style="padding:6px 7px;border-radius:7px;background:rgba(15,11,13,0.9);border:1px solid rgba(214,174,98,0.22);font-size:10px;color:#dfd0b6;line-height:1.45;min-height:48px;">
                    <div style="color:${ws > 0 ? '#63cfa7' : '#9c8c74'};font-weight:800;">${curBonus}</div>
                    <div style="color:${isMax ? '#f6dc96' : '#b3a288'};margin-top:2px;">${isMax ? '✓ ' : ''}${def.maxResonanceNote}</div>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:10px;color:#e8c370;font-weight:800;">
                    <span>重数 ${ws}/10</span>
                    <span>+¥${heroCbg.toLocaleString()}</span>
                  </div>
                  <button class="btn btn-sm" data-awaken-weaponsoul="${h.id}" ${isMax ? 'disabled' : ''} style="margin-top:auto;padding:5px 6px;font-size:11px;">
                    ${isMax ? '✓ 十重器魂觉醒' : '铸魂 +1重 (18万·4石)'}
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (ui.artifactSubMode === 'artifact') {
      return `
        ${tabsHtml}
        ${artSubBar}
        <div class="tang-showcase-stage" style="margin-bottom:12px;padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,rgba(120,53,15,0.45),rgba(23,17,19,0.95));border:1.5px solid #e8c370;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-size:15px;font-weight:900;color:#f6dc96;">五门本命神器 · 灵犀玉三孔共鸣祭坛</div>
            <div style="font-size:12px;color:#dfd0b6;margin-top:2px;">升星强化 1→5 星神器，点击任意灵犀玉孔切换红/蓝/金/翠灵犀玉（6万/次）；<b>三孔同色触发 1.5× 耀眼灵犀共鸣！</b></div>
          </div>
          <span class="res-chip" style="background:#5c2c16;color:#f6dc96;">当前五开战力 ${computeSquadPower(state).toLocaleString()}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:11px;">
          ${state.heroes
            .map((h) => {
              const artDef = SCHOOL_ARTIFACTS[h.school];
              const art = h.artifact ?? { level: 1, jades: ['red', 'red', 'blue'] as [LingxiJadeType, LingxiJadeType, LingxiJadeType] };
              const same3 = art.jades[0] === art.jades[1] && art.jades[1] === art.jades[2];
              const upCost = (art.level + 1) * 320000;
              return `
                <div class="tang-card-hover" style="padding:12px;border-radius:12px;background:linear-gradient(180deg,rgba(36,27,26,0.95),rgba(16,12,14,0.98));border:1.5px solid ${same3 ? '#ecc97b' : 'rgba(214,174,98,0.42)'};display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${getSchoolArtifactSvg(h.school, 58)}
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:15px;font-weight:900;color:${artDef.color};">${artDef.name}</span>
                        <span style="font-size:11px;font-weight:900;color:#f6dc96;">${'★'.repeat(art.level)}${'☆'.repeat(5 - art.level)}</span>
                      </div>
                      <div style="font-size:11.5px;color:#f4ead6;">${escapeHtml(h.name)} · ${h.schoolName} (${artDef.roleTag})</div>
                      ${same3 ? `<div style="font-size:10.5px;font-weight:900;color:#63cfa7;">✓ 三色同辉灵犀共鸣 1.5× 已激活</div>` : `<div style="font-size:10.5px;color:#b3a288;">三孔同色可激活 1.5× 共鸣</div>`}
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:#dfd0b6;line-height:1.4;">${artDef.desc}</div>
                  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
                    ${art.jades
                      .map((jType, jIdx) => {
                        const jd = LINGXI_JADES[jType];
                        return `
                          <button class="btn btn-sm lingxi-jade-btn" data-cycle-jade="${h.id}:${jIdx}" style="flex-direction:column;padding:5px 4px;border-color:${jd.color};background:rgba(23,17,19,0.92);" title="${jd.name}：${jd.bonusDesc}（点击花费 6 万切换玉色！）">
                            <span class="lingxi-jade-orb" style="background:${jd.color};box-shadow:0 0 9px ${jd.color};"></span>
                            <span style="font-size:10px;font-weight:900;color:${jd.color};">${jd.short}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                  <button class="btn btn-sm" data-upgrade-artifact="${h.id}" ${art.level >= 5 ? 'disabled' : ''} style="margin-top:auto;">
                    ${art.level >= 5 ? '✓ 五星神器已满阶' : `升至 ${art.level + 1} 星神器 (${formatSilver(upCost)})`}
                  </button>
                </div>
              `;
            })
            .join('')}
          ${(() => {
            const same3Count = state.heroes.filter((h) => {
              const j = h.artifact?.jades;
              return Boolean(j && j[0] === j[1] && j[1] === j[2]);
            }).length;
            return `
              <div style="padding:12px;border-radius:12px;background:linear-gradient(150deg,rgba(82,36,24,0.52),rgba(20,15,17,0.98));border:1.5px solid ${same3Count === 5 ? '#e8c370' : 'rgba(214,174,98,0.46)'};display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
                <div>
                  <div style="font-size:15px;font-weight:900;color:#f6dc96;">五门神器总殿 · 共鸣中枢</div>
                  <div style="font-size:12px;color:#dfd0b6;margin-top:4px;">神器总星级：<b style="color:#f6dc96;">${totalArtStars} / 25 ★</b> ｜ 三同色共鸣：<b style="color:#63cfa7;">${same3Count} / 5 门</b></div>
                  <div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(16,12,14,0.88);border:1px solid rgba(214,174,98,0.28);font-size:11.5px;color:#dfd0b6;line-height:1.45;">
                    ${
                      same3Count === 5
                        ? '<b style="color:#63cfa7;">✓ 五门三同色灵犀大圆满已达成！</b>全部五位角色均享受 1.5× 耀眼本命灵犀玉加成！'
                        : '一键为大唐(红×3)、龙宫(蓝×3)、方寸(金×3)、化生(翠×3)、魔王(蓝×3)全员齐洗本命三同色灵犀玉！'
                    }
                  </div>
                </div>
                <button class="btn btn-gold" id="btn-align-all-artifacts" ${same3Count === 5 ? 'disabled' : ''} style="width:100%;">
                  ${same3Count === 5 ? '✓ 五门三同色已圆满' : '一键五门齐洗本命三同色 (30万)'}
                </button>
              </div>
            `;
          })()}
        </div>
      `;
    }

    // Spirit Ring Sub-Mode (天工器灵六件星环)
    return `
      ${tabsHtml}
      ${artSubBar}
      ${(() => {
        const legendCount = state.heroes.filter((h) => h.spiritRing && h.spiritRing.pieces >= 6 && h.spiritRing.tier >= 3).length;
        const srCbg = getSpiritRingCBGValue(state);
        const allLegend = legendCount === 5;
        return `
          <div style="margin-bottom:10px;padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,rgba(82,36,28,0.52),rgba(20,15,17,0.96));border:1.5px solid rgba(232,195,112,0.68);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-size:15px;font-weight:900;color:#f6dc96;">盛唐天工器灵 · 六件星环淬炼殿（已淬 <b style="color:#63cfa7;">${totalSrPieces}/30</b> 颗 · 传说满套 <b style="color:#f3d58d;">${legendCount}/5</b> 人）</div>
              <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">每件器灵激活 1 颗星珠，4件起在 2.5D 战斗脚下绽放【元素星环法阵】，6件后可进阶初阶→精良→传说·天工开物（藏宝阁总增值 <b style="color:#f6dc96;">+¥${srCbg.toLocaleString()}</b>）！</div>
            </div>
            <button class="btn btn-sm btn-gold" id="btn-bulk-quench-spiritrings" ${allLegend || state.inventory.silver < 320000 ? 'disabled' : ''}>
              ${allLegend ? '✓ 五开传说器灵已圆满' : '一键五开齐淬器灵+1步 (32万)'}
            </button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
            ${state.heroes
              .map((h) => {
                const sr = h.spiritRing;
                const recId = getRecommendedSpiritRingForSchool(h.school);
                const activeId = sr && sr.setId !== 'none' ? sr.setId : recId;
                const def = SPIRIT_RING_SETS[activeId];
                const pcs = sr?.pieces ?? 0;
                const tier = sr && pcs > 0 ? sr.tier : 0;
                const tierMeta = SPIRIT_RING_TIER_LABELS[tier];
                const isMaxed = pcs >= 6 && tier >= 3;
                const nextCost = pcs < 6 ? 90000 : tier === 1 ? 280000 : 520000;
                const glyph = def.name.slice(0, 1);
                return `
                  <div class="tang-card-hover" style="padding:10px;border-radius:12px;background:linear-gradient(160deg,rgba(34,25,25,0.96),rgba(16,12,14,0.98));border:1.5px solid ${isMaxed ? '#e8c370' : pcs >= 4 ? 'rgba(214,174,98,0.58)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:7px;">
                    <div style="display:flex;align-items:center;gap:9px;">
                      ${getSpiritRingMandalaSvg(def.color, pcs, tier, glyph, 54)}
                      <div style="flex:1;min-width:0;">
                        <div style="font-size:13px;font-weight:900;color:${SCHOOLS[h.school].color};">${escapeHtml(h.name)} · ${h.schoolName}</div>
                        <div style="font-size:12px;font-weight:900;color:#f6dc96;">${def.name} (${pcs}/6件)</div>
                        <div style="font-size:10.5px;font-weight:900;color:${tierMeta.color};">${tierMeta.name}${pcs >= 4 ? ' · 战斗光环已启' : ''}</div>
                      </div>
                    </div>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                      ${Object.values(SPIRIT_RING_SETS)
                        .map((opt) => {
                          const sel = activeId === opt.id && pcs > 0;
                          return `<button class="btn btn-sm ${sel ? 'btn-gold' : ''}" data-quench-spiritring="${h.id}:${opt.id}" ${sel && isMaxed ? 'disabled' : ''} style="padding:2px 5px;font-size:9.5px;" title="${escapeHtml(opt.desc)}">${opt.name}</button>`;
                        })
                        .join('')}
                    </div>
                    <button class="btn btn-sm" data-quench-spiritring="${h.id}:${activeId}" ${isMaxed || state.inventory.silver < nextCost ? 'disabled' : ''} style="margin-top:auto;">
                      ${isMaxed ? '✓ 6件传说·天工开物满阶' : pcs < 6 ? `淬炼第 ${pcs + 1}/6 件器灵 (${formatSilver(nextCost)})` : `进阶${tier === 1 ? '精良·紫霄' : '传说·天工'} (${formatSilver(nextCost)})`}
                    </button>
                  </div>
                `;
              })
              .join('')}
            <div style="padding:11px;border-radius:12px;background:linear-gradient(150deg,rgba(68,32,26,0.48),rgba(20,14,16,0.98));border:1.5px solid rgba(214,174,98,0.45);display:flex;flex-direction:column;justify-content:space-between;gap:7px;">
              <div>
                <div style="font-size:14.5px;font-weight:900;color:#f6dc96;">天工器灵共振说明</div>
                <div style="font-size:11.5px;color:#dfd0b6;line-height:1.55;margin-top:6px;">
                  <b>风起雷涌</b>：大唐物理物伤+物暴+速度<br/>
                  <b>急火攻心</b>：龙宫/魔王法伤+法暴<br/>
                  <b>惊雷碎梦</b>：方寸抢一速+封印命中<br/>
                  <b>妙手回春</b>：化生超高气血+双防抗封
                </div>
              </div>
              <div style="font-size:11.5px;font-weight:900;color:#63cfa7;">集齐 4 件起，战斗中角色脚下自动亮起六星元素器灵光环！</div>
            </div>
          </div>
        `;
      })()}
    `;
  }

  if (ui.forgeTab === 'lingshi') {
    const totalZlLv = state.heroes.reduce((s, h) => s + (h.zhongling && h.zhongling.setId !== 'none' ? h.zhongling.level : 0), 0);
    const zlCbg = getZhonglingCBGValue(state);
    const allZlMax = totalZlLv >= 40;
    const lsSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.lingshiSubMode === 'craft' ? 'active' : ''}" data-lingshi-submode="craft">灵饰打造与鉴定 (${unidLsCount})</button>
          <button class="tang-subtab-btn ${ui.lingshiSubMode === 'zhongling' ? 'active' : ''}" data-lingshi-submode="zhongling">超级钟灵石套装 (Lv.${totalZlLv}/40)</button>
        </div>
      </div>
    `;
    if (ui.lingshiSubMode === 'zhongling') {
      return `
        ${tabsHtml}
        ${lsSubBar}
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;">
          ${state.heroes
            .map((h) => {
              const zl = h.zhongling;
              const recId = getRecommendedZhonglingForSchool(h.school);
              const activeId = zl && zl.setId !== 'none' ? zl.setId : recId;
              const def = ZHONGLING_SETS[activeId];
              const curLv = zl && zl.setId !== 'none' ? zl.level : 0;
              const isMax = curLv >= 8;
              const nextCost = curLv > 0 && zl?.setId === activeId ? 100000 * (curLv + 1) : 90000;
              return `
                <div class="tang-card-hover" style="padding:11px;border-radius:11px;background:linear-gradient(160deg,rgba(34,25,25,0.96),rgba(16,12,14,0.98));border:1.5px solid ${isMax ? 'rgba(232,195,112,0.82)' : curLv > 0 ? 'rgba(214,174,98,0.52)' : 'rgba(214,174,98,0.22)'};display:flex;flex-direction:column;gap:7px;">
                  <div style="display:flex;align-items:center;gap:9px;">
                    ${getZhonglingGemSvg(def.color, curLv, def.glyph, 54)}
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:13px;font-weight:900;color:${SCHOOLS[h.school].color};">${escapeHtml(h.name)} · ${h.schoolName}</div>
                      <div style="font-size:12.5px;font-weight:900;color:${curLv > 0 ? '#f6dc96' : '#9c8b78'};">${def.name} ${curLv > 0 ? `${curLv}级/8` : '(未镶嵌)'}</div>
                      <div style="font-size:10px;color:#b3a288;">${def.roleTag}</div>
                    </div>
                  </div>
                  <!-- 8-Tier Crystal Resonance Meter -->
                  <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;">
                    ${Array.from({ length: 8 }, (_, idx) => {
                      const lit = idx < curLv;
                      return `<div style="height:6px;border-radius:3px;background:${lit ? (curLv >= 8 ? '#63cfa7' : '#e8c370') : '#261d1c'};"></div>`;
                    }).join('')}
                  </div>
                  <div style="font-size:10.5px;color:#dfd0b6;line-height:1.35;min-height:28px;">${def.desc}</div>
                  <div style="display:flex;gap:4px;flex-wrap:wrap;">
                    ${Object.values(ZHONGLING_SETS)
                      .map((opt) => {
                        const sel = zl?.setId === opt.id;
                        return `<button class="btn btn-sm ${sel ? 'btn-gold' : ''}" data-upgrade-zhongling="${h.id}:${opt.id}" ${sel && isMax ? 'disabled' : ''} style="padding:2px 6px;font-size:9.5px;" title="${escapeHtml(opt.desc)}">${opt.name.split('·')[0]}</button>`;
                      })
                      .join('')}
                  </div>
                  <button class="btn btn-sm" data-upgrade-zhongling="${h.id}:${activeId}" ${isMax || state.inventory.silver < nextCost ? 'disabled' : ''} style="margin-top:auto;">
                    ${isMax ? '✓ 8级绝世钟灵石圆满' : curLv === 0 ? `镶嵌 1 级 ${def.name.split('·')[0]} (9万)` : `升至 ${curLv + 1} 级 (${formatSilver(nextCost)})`}
                  </button>
                </div>
              `;
            })
            .join('')}
          <!-- 6th Symmetry Hub: 5-Hero Zhongling Bulk Upgrade -->
          <div style="padding:12px;border-radius:12px;background:linear-gradient(155deg,rgba(82,36,28,0.58),rgba(20,14,16,0.98));border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            <div>
              <div style="display:flex;align-items:center;gap:7px;">
                <span style="font-size:15px;font-weight:900;color:#f6dc96;">五开超级钟灵石总枢</span>
                <span class="tang-seal ${allZlMax ? 'jade' : 'gold'}">Lv.${totalZlLv}/40</span>
              </div>
              <div style="font-size:12px;color:#dfd0b6;margin-top:4px;">藏宝阁增值：<b style="color:#e8c370;">+¥${zlCbg.toLocaleString()}</b></div>
              <div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(16,12,14,0.88);border:1px solid rgba(214,174,98,0.28);font-size:11.5px;color:#dfd0b6;line-height:1.55;">
                <b>8级163</b>：致命一击 50% 触发神佑保命<br/>
                <b>8级心源</b>：实战 24% 触发心源爆发 +34%伤<br/>
                <b>8级健步如飞</b>：+72 极速 · <b>血气方刚</b>：+1160血
              </div>
            </div>
            <button class="btn btn-gold" id="btn-bulk-zhongling-all" ${allZlMax || state.inventory.silver < 360000 ? 'disabled' : ''} style="width:100%;">
              ${allZlMax ? '✓ 五开 8 级顶级钟灵石大圆满' : '一键五开钟灵石齐升+1级 (36万)'}
            </button>
          </div>
        </div>
      `;
    }
    const lsCost = LINGSHI_CRAFT_COST[ui.lsCraftLevel] ?? 360000;
    return `
      ${tabsHtml}
      ${lsSubBar}
      <div class="forge-visual-grid">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="anvil-stage ${ui.anvilStriking ? 'striking' : ''}">
            <div class="anvil-preview-halo">
              ${getLingShiTileSvg({ slot: ui.lsCraftSlot, level: ui.lsCraftLevel, identified: true, isTripleSame: true }, 70)}
            </div>
            <div style="font-size:15px;font-weight:900;color:#fef08a;margin-bottom:10px;">
              ${ui.lsCraftLevel}级 ${LINGSHI_SLOTS[ui.lsCraftSlot].namesByLevel[ui.lsCraftLevel]}
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px;">
              ${(Object.keys(LINGSHI_SLOTS) as LingShiSlot[])
                .map((sl) => `<button class="btn btn-sm ${ui.lsCraftSlot === sl ? 'btn-gold' : ''}" data-ls-slot="${sl}">${LINGSHI_SLOTS[sl].label}</button>`)
                .join('')}
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px;">
              ${[80, 100, 120, 140]
                .map((lv) => `<button class="btn btn-sm ${ui.lsCraftLevel === lv ? 'btn-gold' : ''}" data-ls-lv="${lv}">${lv}级</button>`)
                .join('')}
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-bottom:10px;">
              单件灵饰指南书 + 元灵晶石：<b style="color:#f6dc96;">${formatSilver(lsCost)}</b>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
              <button class="btn" id="btn-ls-craft-1">打造 1 件</button>
              <button class="btn btn-gold" id="btn-ls-craft-5">五连灵饰</button>
            </div>
            <button class="btn btn-purple" id="btn-ls-craft-id-10" style="width:100%;">
              十连灵饰 · 冲「一样的加成」
            </button>
          </div>
          <div style="background:rgba(25,18,20,0.9);border:1px solid var(--border-gold);border-radius:12px;padding:10px;font-size:11.5px;color:#dfd0b6;">
            <b>前排（戒指/耳饰）</b>可爆三伤害、三法伤、三速度、三物暴/法暴；<b>后排（手镯/佩饰）</b>可爆三气血、三防御；镶嵌星辉石可全属性飞升。
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:900;color:#f3d58d;"><span class="tang-seal gold">灵</span><span>灵饰仓库 (${lingshis.length} 件 · 三同极品 ${state.stats.tripleLingShiCount ?? 0} 件)</span></span>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm btn-gold" id="btn-ls-identify-all" ${unidLsCount === 0 ? 'disabled' : ''}>一键全鉴定 (${unidLsCount})</button>
              <button class="btn btn-sm btn-crimson" id="btn-ls-sell-trash">分解普通灵饰</button>
            </div>
          </div>
          <div class="equip-visual-grid" style="max-height:510px;overflow-y:auto;padding-right:4px;">
            ${lingshis.map((ls) => renderVisualLingShiCard(ls)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const cost = getCraftCost(ui.craftLevel, ui.craftReinforced);
  const unidCount = unidEquipCount;
  const filtered = state.equipments.filter((eq) => {
    if (ui.equipFilter === 'unidentified') return !eq.identified;
    if (ui.equipFilter === 'identified') return eq.identified;
    if (ui.equipFilter === 'blue') return eq.identified && (Boolean(eq.specialEffect) || Boolean(eq.stunt));
    return true;
  });

  return `
    ${tabsHtml}
    <div class="forge-visual-grid">
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="anvil-stage ${ui.anvilStriking ? 'striking' : ''}">
          <div class="anvil-preview-halo">
            ${getEquipmentTileSvg({ slot: ui.craftSlot, level: ui.craftLevel, identified: true }, 70)}
          </div>
          <div style="font-size:15px;font-weight:900;color:#fef08a;margin-bottom:10px;">
            ${ui.craftLevel}级 ${EQUIP_SLOTS[ui.craftSlot].namesByLevel[ui.craftLevel]}
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;">
            ${(Object.keys(EQUIP_SLOTS) as EquipSlot[])
              .map(
                (sl) => `
              <button class="btn btn-sm ${ui.craftSlot === sl ? 'btn-gold' : ''}" data-craft-slot="${sl}">${EQUIP_SLOTS[sl].label}</button>
            `
              )
              .join('')}
          </div>

          <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:10px;">
            ${[60, 80, 100, 130, 150, 160]
              .map((lv) => `<button class="btn btn-sm ${ui.craftLevel === lv ? 'btn-gold' : ''}" data-craft-lv="${lv}" style="padding:4px 2px;" title="${lv === 160 ? '160级元身战魄终极打造：必带160专属蓝字特性 + 160龙魂光武！' : `${lv}级装备打造`}">${lv === 160 ? '160★' : lv}</button>`)
              .join('')}
          </div>

          <label style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;color:#dfd0b6;margin-bottom:10px;cursor:pointer;">
            <input type="checkbox" id="chk-reinforce" ${ui.craftReinforced ? 'checked' : ''} />
            <span><b>强化打造</b>（${cost.stones} 强化石 + ${formatSilver(cost.silver)}）</span>
          </label>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
            <button class="btn" id="btn-craft-1">锻造 1 件</button>
            <button class="btn" id="btn-craft-5">五连锻造</button>
          </div>
          <button class="btn btn-gold" id="btn-craft-and-id-10" style="width:100%;margin-bottom:6px;">
            十连锻造 + 光柱全鉴定
          </button>
          <button class="btn" id="btn-forge-five-160" style="width:100%;margin-bottom:6px;border-color:rgba(232,195,112,0.62);color:#f6dc96;" title="消耗 185 万银两 + 30 强化石，为五开全员按门派定制打造 5 把满 10 锻【160级擎天龙魂剑】并直接穿戴！">
            五开一键铸 5 把 160 龙魂光武 (185万)
          </button>
          ${(() => {
            const eq160Cnt = getEquipped160Count(state);
            const remTo160 = Math.max(0, 30 - eq160Cnt);
            const batchCnt = Math.min(5, remTo160);
            const batchCost = batchCnt * 300000;
            return `<button class="btn" id="btn-transcend-five-160" ${remTo160 === 0 || state.inventory.silver < batchCost ? 'disabled' : ''} style="width:100%;" title="8折元身幻化升阶：将五开全队穿戴的旧级防具/项链/腰带/靴子无损直升 160 级元身神装（100% 保留宝石、双蓝字、套装与熔炼，必赠 160 特性！）">
              ${remTo160 === 0 ? '✓ 全队 30/30 件满 160 元身神装' : `穿戴神装升 160 元身 (${eq160Cnt}/30 · ${formatSilver(batchCost)})`}
            </button>`;
          })()}
        </div>

        <div style="background:rgba(25,18,20,0.9);border:1px solid var(--border-gold);border-radius:12px;padding:10px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#f3d58d;margin-bottom:6px;"><span class="tang-seal gold">供</span><span>铁匠补给箱</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
            <button class="btn btn-sm" data-buy-supply="stones">强化石×40 (32万)</button>
            <button class="btn btn-sm" data-buy-supply="scrolls">鉴定符×20 (8万)</button>
            <button class="btn btn-sm" data-buy-supply="c66">C66×10 (25万)</button>
            <button class="btn btn-sm" data-buy-supply="maps">宝图×5 (15万)</button>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <div style="display:flex;gap:5px;">
            <button class="btn btn-sm ${ui.equipFilter === 'all' ? 'btn-gold' : ''}" data-eq-filter="all">全部 (${state.equipments.length})</button>
            <button class="btn btn-sm ${ui.equipFilter === 'unidentified' ? 'btn-gold' : ''}" data-eq-filter="unidentified">未鉴定 (${unidCount})</button>
            <button class="btn btn-sm ${ui.equipFilter === 'blue' ? 'btn-gold' : ''}" data-eq-filter="blue">蓝字极品</button>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-gold" id="btn-identify-all" ${unidCount === 0 ? 'disabled' : ''}>一键光柱全鉴定 (${unidCount})</button>
            <button class="btn btn-sm btn-crimson" id="btn-sell-trash">分解白板</button>
          </div>
        </div>

        <div class="equip-visual-grid" style="max-height:520px;overflow-y:auto;padding-right:4px;">
          ${filtered.map((eq) => renderVisualEquipCard(eq)).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderVisualLingShiCard(ls: LingShiItem): string {
  const revealed = ui.justRevealedUids.has(ls.uid);
  if (!ls.identified) {
    return `
      <div class="equip-tile-card unidentified" data-identify-ls="${ls.uid}" style="border-color:rgba(232,195,112,0.72);">
        <div style="display:flex;align-items:center;gap:10px;">
          ${getLingShiTileSvg(ls, 54)}
          <div>
            <div style="font-size:13.5px;font-weight:900;color:#f6dc96;">${escapeHtml(ls.name)}</div>
            <div style="font-size:11px;color:#dfd0b6;">${ls.level}级 ${LINGSHI_SLOTS[ls.slot].label} · 未鉴定灵饰</div>
            <div style="font-size:11px;color:#e8c370;margin-top:3px;">点击破封鉴定冲三同</div>
          </div>
        </div>
      </div>
    `;
  }
  const fmtAttr = (a: { key: keyof typeof LINGSHI_STAT_META; value: number }) => {
    const m = LINGSHI_STAT_META[a.key];
    const total = a.value + ls.starLevel * m.perStar;
    return `${m.label} +${m.isPct ? total.toFixed(1) + '%' : Math.round(total)}`;
  };
  const cbg = appraiseLingShiCBG(ls);
  return `
    <div class="equip-tile-card ${ls.isTripleSame ? 'has-mythic' : 'has-blue'} ${revealed ? 'just-revealed' : ''}">
      <div style="display:flex;align-items:center;gap:9px;">
        ${getLingShiTileSvg(ls, 54)}
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span style="font-size:13px;font-weight:900;color:${ls.isTripleSame ? '#f3d58d' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(ls.name)}</span>
            <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
              ${ls.starLevel > 0 ? `<span class="tang-seal jade">+${ls.starLevel}锻</span>` : ''}
              ${ls.isTripleSame ? `<span class="tang-seal crimson">三同</span>` : ''}
              <span style="font-size:10.5px;color:#e8c370;font-weight:800;">¥${cbg.toLocaleString()}</span>
            </div>
          </div>
          ${ls.mainAttr ? `<div style="font-size:11.5px;color:#f4ead6;font-weight:800;">主：${fmtAttr(ls.mainAttr)}</div>` : ''}
          ${ls.subAttrs.map((sa) => `<div style="font-size:11px;font-weight:800;color:${ls.isTripleSame ? '#f6dc96' : '#63cfa7'};">${fmtAttr(sa)}</div>`).join('')}
          ${ls.isTripleSame ? `<div style="font-size:10.5px;font-weight:900;color:#e8c370;">一样的加成 · 三同极品</div>` : ''}
        </div>
      </div>
      <div class="hero-face-equip-row" style="padding-top:4px;border-top:1px solid rgba(214,174,98,0.16);">
        <div style="display:flex;gap:3px;">
          ${state.heroes
            .map(
              (h) => `
            <button class="mini-face-btn ${ls.equippedBy === h.id ? 'equipped' : ''}" data-quick-equip-ls="${ls.uid}:${h.id}" title="佩戴给 ${h.name}">
              <img src="/assets/sprites/${h.spriteKey}.png" />
            </button>
          `
            )
            .join('')}
        </div>
        <button class="btn btn-sm" data-star-ls="${ls.uid}" ${ls.starLevel >= 10 ? 'disabled' : ''} title="镶嵌星辉石升级属性 (8万银两)" style="padding:3px 7px;font-size:10.5px;">
          +${ls.starLevel + 1}锻星辉
        </button>
      </div>
    </div>
  `;
}

function renderVisualEquipCard(eq: EquipmentItem): string {
  const slotInfo = EQUIP_SLOTS[eq.slot];
  const isMythic = eq.identified && eq.specialEffect === 'wujibie';
  const hasBlue = eq.identified && Boolean(eq.specialEffect || eq.stunt);
  const revealed = ui.justRevealedUids.has(eq.uid);

  if (!eq.identified) {
    return `
      <div class="equip-tile-card unidentified" data-identify-one="${eq.uid}">
        <div style="display:flex;align-items:center;gap:10px;">
          ${getEquipmentTileSvg(eq, 54)}
          <div>
            <div style="font-size:13.5px;font-weight:900;color:#f6dc96;">${escapeHtml(eq.name)}</div>
            <div style="font-size:11px;color:#e8c370;">${eq.level}级 · 未鉴定秘宝</div>
            <div style="font-size:11px;color:#dfd0b6;margin-top:3px;">点击破封鉴定</div>
          </div>
        </div>
      </div>
    `;
  }

  const lines: string[] = [];
  if (eq.atk) lines.push(`伤+${eq.atk}`);
  if (eq.hit) lines.push(`命+${eq.hit}`);
  if (eq.def) lines.push(`防+${eq.def}`);
  if (eq.hp) lines.push(`血+${eq.hp}`);
  if (eq.spd) lines.push(`速+${eq.spd}`);
  if (eq.spirit) lines.push(`灵+${eq.spirit}`);

  const greenText = eq.bonusStats
    ? Object.entries(eq.bonusStats)
        .map(([k, v]) => `${STAT_LABELS[k as keyof BaseStats]}+${v}`)
        .join(' ')
    : '';
  const defaultGem = eq.gemType ?? slotInfo.validGems[0];

  return `
    <div class="equip-tile-card ${isMythic ? 'has-mythic' : hasBlue ? 'has-blue' : ''} ${revealed ? 'just-revealed' : ''}">
      <div style="display:flex;align-items:center;gap:9px;">
        ${getEquipmentTileSvg(eq, 54)}
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span style="font-size:13px;font-weight:900;color:${isMythic ? '#f6dc96' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(eq.name)}</span>
            <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
              ${eq.gemLevel > 0 ? `<span class="tang-seal jade">${eq.gemLevel}锻</span>` : ''}
              ${isMythic ? `<span class="tang-seal crimson">无级别</span>` : eq.stunt && eq.specialEffect ? `<span class="tang-seal gold">双蓝</span>` : eq.level >= 160 ? `<span class="tang-seal gold">160</span>` : ''}
              ${hasBlue ? `<span style="font-size:10.5px;font-weight:800;color:#e8c370;">¥${appraiseEquipmentCBG(eq).toLocaleString()}</span>` : ''}
            </div>
          </div>
          <div class="eq-stat-chip-row">${lines.map((ln) => `<span class="eq-stat-chip">${ln}</span>`).join('')}</div>
          ${greenText ? `<div style="font-size:11px;font-weight:800;color:#63cfa7;">${greenText}</div>` : ''}
          ${
            eq.smeltBonus && eq.smeltBonus > 0
              ? `<div style="font-size:10.5px;font-weight:900;color:#63cfa7;">钨金熔炼：${getSmeltSlotMeta(eq.slot, eq.level).label} +${eq.smeltBonus}</div>`
              : ''
          }
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px;">
            ${eq.trait160 ? `<span style="font-size:10.5px;font-weight:900;color:${EQUIP_160_TRAITS[eq.trait160].color};background:rgba(76,34,42,0.72);padding:0 5px;border-radius:4px;border:1px solid ${EQUIP_160_TRAITS[eq.trait160].color}88;">160·${EQUIP_160_TRAITS[eq.trait160].shortLabel}</span>` : ''}
            ${eq.stunt ? `<span style="font-size:11px;font-weight:900;color:#7cc4de;">[${STUNTS[eq.stunt].name}]</span>` : ''}
            ${eq.specialEffect ? `<span style="font-size:11px;font-weight:900;color:${isMythic ? '#e67363' : '#f6dc96'};">[${SPECIAL_EFFECTS[eq.specialEffect].name}]</span>` : ''}
            ${eq.enchantSet && eq.enchantSet !== 'none' ? `<span style="font-size:10.5px;font-weight:900;color:${EQUIP_SETS[eq.enchantSet].color};">${EQUIP_SETS[eq.enchantSet].name}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="hero-face-equip-row" style="flex-direction:column;align-items:stretch;gap:5px;padding-top:5px;border-top:1px solid rgba(214,174,98,0.16);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
          <span style="font-size:10px;color:#b3a288;font-weight:800;">穿戴：</span>
          <div style="display:flex;gap:3px;">
            ${state.heroes
              .map(
                (h) => `
              <button class="mini-face-btn ${eq.equippedBy === h.id ? 'equipped' : ''}" data-quick-equip="${eq.uid}:${h.id}" title="穿给 ${h.name} (${h.schoolName})" style="width:28px;height:28px;">
                <img src="/assets/sprites/${h.spriteKey}.png" />
              </button>
            `
              )
              .join('')}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(${eq.level < 160 ? 4 : 3},minmax(0,1fr));gap:4px;">
          <button class="btn btn-sm" data-reroll-blue-eq="${eq.uid}" title="消耗 22 万银两进行【天命蓝字祈福】重洗特效/特技（42%出双蓝字 · 机会直出无级别限制/罗汉/晶清/破血！）" style="padding:3px 4px;font-size:10px;justify-content:center;">
            洗蓝字
          </button>
          <button class="btn btn-sm" data-enchant-eq="${eq.uid}" title="消耗 18 万银两使用【附魔宝珠】点化变身术套装（1/3/5件梯级激活巨额加成！）" style="padding:3px 4px;font-size:10px;justify-content:center;">
            点化
          </button>
          <button class="btn btn-sm" data-socket-gem="${eq.uid}:${defaultGem}" title="镶嵌 ${GEMS[defaultGem].name}" style="padding:3px 4px;font-size:10px;justify-content:center;">
            +${eq.gemLevel + 1}锻
          </button>
          ${
            eq.level < 160
              ? `<button class="btn btn-sm btn-crimson" data-transcend-160="${eq.uid}" title="消耗 38 万银两将此装备无损幻化升阶为 160 级元身神装（完整保留宝石锻数、双蓝字、点化套装与熔炼，并必赠 160 专属蓝字特性！）" style="padding:3px 4px;font-size:10px;justify-content:center;border-color:#ecc97b;">升160</button>`
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function renderSquadModalBody(): string {
  const hero = state.heroes[ui.squadHeroIndex] ?? state.heroes[0];
  const lingshis = state.lingshis ?? [];
  const fbLevels = state.fabaoLevels ?? {};
  const gSkills = state.guildSkills ?? {};
  const comp = computeHeroStats(
    hero,
    state.equipments,
    lingshis,
    fbLevels,
    gSkills,
    state.activeCostume ?? 'none',
    state.sworn?.formed ? state.sworn.level : 0,
    state.tempBuffs && state.tempBuffs.battlesLeft > 0 ? state.tempBuffs.tier : 0,
    state.huashengLevel ?? 0,
    Math.max(state.stats.shengsijieBestCleared ?? 0, state.stats.shengsijieCleared ?? 0),
    state.unlockedDyeThemes?.length ?? 0,
    state.child?.adopted ? state.child.arts : undefined,
    state.tier4Fabaos,
    state.cooking?.unlockedDishes,
    state.stats.zodiacCleared?.length ?? 0,
    state.antiques?.ownedIds,
    state.biwu?.championships ?? 0,
    state.pillAlchemy?.unlockedElixirs,
    state.honorHall?.claimedRank ?? 0,
    state.stats.dishaStarsCleared?.length ?? 0,
    getCardCodexTotalStars(state),
    state.stats.schoolChiefsClaimed,
    state.caravan?.guildLevel ?? 0,
    state.stats.damingCleared ?? 0,
    state.cixinBoard?.meritLevel ?? 0,
    getFormationMasteryTotal(state) - 5,
    state.qianyuanOrbs ?? 0,
    state.nobleClan?.virtues,
    state.penglaiMining?.miningLevel ?? 0,
    state.sacredTomes
  );
  const cultCost = (hero.cultivation + 1) * 45000;
  const leftSlots: EquipSlot[] = ['helmet', 'necklace', 'weapon'];
  const rightSlots: EquipSlot[] = ['armor', 'belt', 'boots'];
  const lsSlotOrder: LingShiSlot[] = ['ring', 'earring', 'bracelet', 'pendant'];

  const subTabBar = `
    <div class="tang-modal-tabs">
      <button class="btn ${ui.squadTab === 'paperdoll' ? 'btn-gold' : ''}" data-squad-tab="paperdoll">五开纸娃娃</button>
      <button class="btn ${ui.squadTab === 'fabao' ? 'btn-gold' : ''}" data-squad-tab="fabao">法宝阵法</button>
      <button class="btn ${ui.squadTab === 'mounts' ? 'btn-gold' : ''}" data-squad-tab="mounts">祥瑞锦衣</button>
      <button class="btn ${ui.squadTab === 'stars' ? 'btn-gold' : ''}" data-squad-tab="stars">化圣/星盘</button>
      <button class="btn ${ui.squadTab === 'sworn' ? 'btn-gold' : ''}" data-squad-tab="sworn">结义/神童</button>
      <button class="btn ${ui.squadTab === 'codex' ? 'btn-gold' : ''}" data-squad-tab="codex">珍宝阁估价</button>
    </div>
  `;

  if (ui.squadTab === 'sworn') {
    const sw = state.sworn ?? {
      formed: false,
      presetId: SWORN_PRESETS[0].id,
      groupTitle: SWORN_PRESETS[0].groupTitle,
      memberTitles: [...SWORN_PRESETS[0].memberTitles],
      level: 0,
    };
    const preset = SWORN_PRESETS.find((p) => p.id === sw.presetId) ?? SWORN_PRESETS[0];
    const upCost = getSwornUpgradeCost(sw.level, sw.formed);
    const totalChildArts = getChildTotalArts(state);
    const clan = ensureNobleClan(state);
    const clanTotal = getClanTotalVirtueLevels(state);
    const swornSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.swornSubMode === 'sworn' ? 'active' : ''}" data-sworn-submode="sworn">桃园结义金兰谱 (${sw.formed ? `Lv.${sw.level}` : '未结拜'})</button>
          <button class="tang-subtab-btn ${ui.swornSubMode === 'child' ? 'active' : ''}" data-sworn-submode="child">五开仙童养育阁 (${totalChildArts}/60)</button>
          <button class="tang-subtab-btn ${ui.swornSubMode === 'clan' ? 'active' : ''}" data-sworn-submode="clan">盛唐名门世家 (${clanTotal}/30重)</button>
        </div>
      </div>
    `;
    if (ui.swornSubMode === 'clan') {
      const houseDef = CLAN_HOUSES.find((h) => h.id === clan.houseId) ?? CLAN_HOUSES[0];
      const clanCbg = getClanCBGValue(state);
      const unmaxedCnt = CLAN_VIRTUES.filter((v) => (clan.virtues[v.id] ?? 0) < 5).length;
      const bulkCost = unmaxedCnt * 120000;
      const maxed30 = clanTotal >= 30;
      return `
        ${subTabBar}
        ${swornSubBar}
        <div style="display:grid;grid-template-columns:342px 1fr;gap:12px;margin-bottom:11px;align-items:stretch;">
          <div style="padding:10px 12px;border-radius:12px;background:radial-gradient(ellipse at top,rgba(128,44,32,0.44),rgba(18,13,15,0.98) 78%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            ${getClanPlaqueSvg(houseDef.name, houseDef.motto, houseDef.sealChar, clanTotal)}
            <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">
              ${CLAN_HOUSES.map((h) => {
                const active = h.id === clan.houseId;
                return `<button class="btn btn-sm ${active ? 'btn-gold' : ''}" data-switch-clan-house="${h.id}" style="padding:2px 7px;font-size:10.5px;">${h.name}</button>`;
              }).join('')}
            </div>
          </div>
          <div style="padding:12px 15px;border-radius:12px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.97));border:1.5px solid rgba(232,195,112,0.68);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐名门世家 · 宗族六大家风殿</span>
                <span class="tang-seal ${maxed30 ? 'jade' : clanTotal > 0 ? 'gold' : 'crimson'}">${maxed30 ? '第一名门' : `${clanTotal}/30重`}</span>
              </div>
              <span style="font-size:11.5px;color:#e8c370;font-weight:800;">藏宝阁 +¥${clanCbg.toLocaleString()} / +¥30,000</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;line-height:1.5;">
              自由更易盛唐五姓七望宗族御匾，修习忠/兵/商/医/道/文六大家风！满 30/30 重唤醒 <b style="color:#63cfa7;">【盛唐第一名门】全队血攻额外 +3.0%</b> · 当前战力 <b>${computeSquadPower(state).toLocaleString()}</b>！
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button class="btn btn-sm ${unmaxedCnt > 0 ? 'btn-gold' : ''}" id="btn-bulk-cultivate-clan" ${unmaxedCnt === 0 ? 'disabled' : ''} style="padding:8px 15px;font-weight:900;">
                ${unmaxedCnt === 0 ? '✓ 六大家风 30/30重 圆满传承' : `六大家风齐修 +1重 (${unmaxedCnt}项 · 8折 ${formatSilver(bulkCost)})`}
              </button>
            </div>
          </div>
        </div>
        ${
          ui.lastClanMsg
            ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastClanMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
          ${CLAN_VIRTUES.map((v) => {
            const lv = Math.max(0, Math.min(5, clan.virtues[v.id] ?? 0));
            const isMax = lv >= 5;
            const pips = Array.from({ length: 5 }, (_, idx) =>
              `<span style="height:6px;border-radius:2px;background:${idx < lv ? (isMax ? '#63cfa7' : '#e8c370') : 'rgba(182,166,140,0.22)'};display:block;"></span>`
            ).join('');
            return `
              <div class="tang-card-hover" style="padding:10px 12px;border-radius:11px;background:linear-gradient(160deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${isMax ? 'rgba(99,207,167,0.72)' : lv > 0 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <div style="display:flex;align-items:center;gap:7px;">
                    <span style="width:28px;height:28px;border-radius:50%;background:${isMax ? '#214839' : '#59201a'};border:1.5px solid ${isMax ? '#63cfa7' : '#e8c370'};display:inline-flex;align-items:center;justify-content:center;font-family:KaiTi,STKaiti,serif;font-weight:900;font-size:14px;color:#f6dc96;">${v.glyph}</span>
                    <span style="font-size:13px;font-weight:900;color:#f6dc96;">${v.name}</span>
                  </div>
                  <span class="tang-seal ${isMax ? 'jade' : lv > 0 ? 'gold' : 'crimson'}">${isMax ? '满重' : lv > 0 ? `${lv}重` : '未修'}</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;">${pips}</div>
                <div style="font-size:11px;color:#dfd0b6;line-height:1.4;">${v.desc}</div>
                <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#e8c370;font-weight:800;">
                  <span>传承 ${lv}/5 重</span>
                  <span>+¥${(lv * 1000).toLocaleString()}</span>
                </div>
                <button class="btn btn-sm" data-cultivate-clan="${v.id}" ${isMax ? 'disabled' : ''} style="margin-top:auto;padding:5px 8px;font-size:11px;">
                  ${isMax ? '✓ 五重家风满修' : '修习家风 +1重 (15万)'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
    if (ui.swornSubMode === 'child') {
      const ch = state.child;
      const adopted = Boolean(ch?.adopted);
      const curPath: ChildPathId = ch?.pathId ?? 'huangdi';
      const curDef = CHILD_PATHS[curPath];
      const childCbg = getImmortalChildCBGValue(state);
      const gradCost = Math.min(680000, Math.max(0, 60 - totalChildArts) * 16000);
      return `
        ${subTabBar}
        ${swornSubBar}
        <div style="display:grid;grid-template-columns:310px 1fr;gap:14px;align-items:stretch;">
          <div class="tang-showcase-stage" style="padding:12px;border-radius:12px;background:radial-gradient(circle at top,rgba(116,44,34,0.42),rgba(16,12,14,0.98) 78%);border:1.5px solid ${totalChildArts >= 60 ? '#f6dc96' : curDef.color};display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px;">
            ${getImmortalChildSvg(curPath, totalChildArts)}
            <div style="text-align:center;">
              <div style="font-size:15.5px;font-weight:900;color:#f6dc96;">${adopted ? escapeHtml(ch!.name) : '待领养 · 五开天命神童'}</div>
              <div style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:${curDef.color};font-weight:800;margin-top:3px;"><span class="tang-seal gold" style="font-size:9px;padding:0 4px;">仙童</span><span>${curDef.name}</span></div>
              <div style="font-size:11px;color:#dfd0b6;margin-top:3px;line-height:1.4;">${curDef.desc}</div>
            </div>
            <div style="width:100%;display:flex;flex-direction:column;gap:6px;">
              <button class="btn btn-gold" id="btn-graduate-child-all" ${totalChildArts >= 60 || state.inventory.silver < gradCost ? 'disabled' : ''} style="width:100%;">
                ${totalChildArts >= 60 ? '六艺大圆满 · 已成年毕业' : `一键六艺速成毕业 (${formatSilver(adopted ? gradCost : gradCost + 180000)})`}
              </button>
              <div style="text-align:center;font-size:11px;color:#e8c370;font-weight:900;">神童藏宝阁估价：+¥${childCbg.toLocaleString()}（毕业满分 +¥22,000）</div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            <!-- 3 Classic Child Archetype Paths -->
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              ${Object.values(CHILD_PATHS)
                .map((p) => {
                  const isCur = adopted && curPath === p.id;
                  return `
                    <button class="btn tang-card-hover" data-child-path="${p.id}" ${isCur ? 'disabled' : ''} style="flex-direction:column;align-items:flex-start;gap:3px;padding:9px 10px;border-radius:11px;text-align:left;white-space:normal;background:${isCur ? 'linear-gradient(155deg,rgba(26,64,50,0.58),rgba(20,15,17,0.96))' : 'rgba(25,18,20,0.92)'};border:1.5px solid ${isCur ? '#e8c370' : `${p.color}77`};">
                      <div style="font-size:12.5px;font-weight:900;color:${p.color};">${p.name.split('·')[0].trim()}</div>
                      <div style="font-size:10px;color:#dfd0b6;">${p.raceTag} · 战中30%助阵</div>
                      <div style="font-size:10px;font-weight:900;color:${isCur ? '#63cfa7' : '#f6dc96'};margin-top:2px;">${isCur ? '✓ 当前携行神童' : adopted ? '转修秘籍 (6万)' : '领养神童 (18万)'}</div>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <!-- 6 Classic Tang Six-Arts Classroom (礼/乐/射/御/书/数) -->
            <div style="padding:10px 12px;border-radius:13px;background:rgba(20,15,17,0.94);border:1.5px solid rgba(232,195,112,0.38);flex:1;display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">盛唐六艺私塾修行（礼乐射御书数 · 五开全队永久共享属性）</span>
                <span style="font-size:11px;color:#63cfa7;font-weight:900;">总修为 ${totalChildArts}/60（≥24级激活战中助阵）</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:1;">
                ${SIX_ARTS.map((art) => {
                  const lv = adopted ? ch!.arts[art.id] ?? 0 : 0;
                  const pct = Math.round((lv / 10) * 100);
                  return `
                    <div class="tang-card-hover" style="padding:9px;border-radius:11px;background:rgba(34,25,25,0.92);border:1.5px solid ${lv >= 10 ? '#f6dc96' : `${art.color}66`};display:flex;flex-direction:column;gap:5px;font-variant-numeric:tabular-nums;">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:12.5px;font-weight:900;color:${art.color};">${art.name}</span>
                        <span style="font-size:11px;font-weight:900;color:${lv >= 10 ? '#63cfa7' : '#f6dc96'};">${lv}/10</span>
                      </div>
                      <div style="height:6px;border-radius:3px;background:#151012;overflow:hidden;">
                        <div style="height:100%;width:${pct}%;background:${art.color};"></div>
                      </div>
                      <div style="font-size:10.5px;color:#dfd0b6;">${art.statLabel} <b style="color:${art.color};">+${lv * art.perLevel}</b>（满级 +${art.perLevel * 10}）</div>
                      <button class="btn btn-sm ${lv >= 10 ? '' : 'btn-gold'}" data-train-art="${art.id}" ${!adopted || lv >= 10 || state.inventory.silver < 60000 ? 'disabled' : ''} style="margin-top:auto;padding:3px 6px;font-size:10.5px;">
                        ${lv >= 10 ? '✓ 已大圆满' : adopted ? '拜师修行+1 (6万)' : '请先领养神童'}
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }
    return `
      ${subTabBar}
      ${swornSubBar}
      <div style="display:grid;grid-template-columns:1.22fr 1fr;gap:14px;align-items:stretch;">
        <!-- Left: Illustrated Tang Peach-Blossom Sworn Brotherhood Scroll -->
        <div style="padding:14px;border-radius:12px;background:radial-gradient(circle at top,rgba(104,36,34,0.44),rgba(18,13,15,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;justify-content:space-between;gap:10px;position:relative;overflow:hidden;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <div>
              <div style="font-size:16px;font-weight:900;color:#f6dc96;">桃园结义 · 【${escapeHtml(sw.groupTitle)}】金兰同心谱</div>
              <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">${escapeHtml(preset.motto)}</div>
            </div>
            <span class="tang-seal ${sw.formed ? 'jade' : 'crimson'}">
              ${sw.formed ? `金兰 Lv.${sw.level}/10` : '未结金兰'}
            </span>
          </div>

          <!-- 5-Hero Golden Bond Pentagram + Portraits -->
          <div style="position:relative;padding:10px 6px;border-radius:13px;background:rgba(20,15,17,0.84);border:1px solid rgba(232,195,112,0.42);">
            <svg width="100%" height="58" viewBox="0 0 500 58" preserveAspectRatio="none" style="display:block;margin-bottom:-28px;pointer-events:none;">
              <path d="M50,48 Q150,8 250,36 T450,48" fill="none" stroke="${sw.formed ? '#f6dc96' : 'rgba(214,174,98,0.45)'}" stroke-width="2.4" stroke-dasharray="${sw.formed ? 'none' : '6 5'}"/>
              <circle cx="88" cy="18" r="4.5" fill="#e89c8a" opacity="0.82"/><circle cx="195" cy="14" r="3.8" fill="#f3d58d" opacity="0.8"/>
              <circle cx="315" cy="16" r="4.5" fill="#e89c8a" opacity="0.82"/><circle cx="418" cy="20" r="3.8" fill="#f6dc96" opacity="0.85"/>
              <text x="250" y="24" text-anchor="middle" fill="#f6dc96" font-size="13.5" font-weight="900" font-family="KaiTi,STKaiti,serif">${sw.formed ? `结拜同心 · ${sw.groupTitle}` : '待焚香结义'}</text>
            </svg>
            <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;position:relative;z-index:2;padding-top:16px;">
              ${state.heroes
                .map((h, i) => {
                  const nick = sw.memberTitles[i] ?? preset.memberTitles[i];
                  return `
                    <div class="tang-card-hover" style="text-align:center;padding:7px 4px;border-radius:11px;background:linear-gradient(180deg,rgba(34,25,25,0.92),rgba(20,15,17,0.96));border:1.5px solid ${sw.formed ? preset.color : 'rgba(214,174,98,0.28)'};">
                      <div class="model-plinth-wrap" style="width:68px;height:66px;">
                        <span class="model-plinth-shadow" style="height:9px;"></span>
                        <img src="/assets/sprites/${h.spriteKey}.png" style="position:relative;z-index:2;width:62px;height:62px;object-fit:contain;margin-bottom:2px;display:block;filter:${sw.formed ? `drop-shadow(0 0 8px ${preset.color})` : 'none'};" />
                      </div>
                      <div style="font-size:11.5px;font-weight:900;color:#f4ead6;margin-top:2px;">${escapeHtml(h.name)}</div>
                      <div style="font-size:10px;font-weight:900;color:${preset.color};background:rgba(23,17,19,0.85);padding:1px 5px;border-radius:99px;margin-top:3px;display:inline-block;">${escapeHtml(nick)}</div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-gold" id="btn-sworn-upgrade" ${sw.formed && sw.level >= 10 ? 'disabled' : ''} style="flex:1.3;font-size:13.5px;">
              ${!sw.formed ? `焚香桃园结义 (${formatSilver(upCost)})` : sw.level >= 10 ? '✓ 金兰义气已满 10 级' : `敬酒升至 Lv.${sw.level + 1} (${formatSilver(upCost)})`}
            </button>
            ${
              sw.formed
                ? `<button class="btn btn-purple" id="btn-equip-sworn-title" style="flex:1;font-size:12.5px;" title="将【${sw.groupTitle}·${sw.memberTitles[0]}】佩戴在世界地图队长头顶！">头顶佩戴结拜雅号</button>`
                : ''
            }
          </div>
        </div>

        <!-- Right: 5 Classic Sworn Title Presets & 5-Tier Bond Resonance Ladder -->
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="padding:11px 13px;border-radius:13px;background:rgba(23,17,19,0.94);border:1.5px solid rgba(232,195,112,0.4);">
            <div style="font-size:13px;font-weight:900;color:#f6dc96;margin-bottom:7px;">自选经典五开结拜雅号（免费随时换刻金兰谱）</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              ${SWORN_PRESETS.map(
                (p) => `
                <button class="btn btn-sm ${sw.presetId === p.id ? 'btn-gold' : ''}" data-sworn-preset="${p.id}" style="justify-content:flex-start;padding:6px 8px;border-color:${sw.presetId === p.id ? p.color : ''};">
                  <span style="color:${sw.presetId === p.id ? '#151012' : p.color};font-weight:900;">${p.groupTitle}</span>
                </button>
              `
              ).join('')}
            </div>
          </div>

          <div style="padding:11px 13px;border-radius:12px;background:rgba(23,17,19,0.94);border:1.5px solid rgba(214,174,98,0.42);flex:1;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:13px;font-weight:900;color:#f3d58d;">金兰五阶同心共鸣（五开全队永久生效！）</div>
            ${SWORN_MILESTONES.map((ms) => {
              const active = sw.formed && sw.level >= ms.level;
              return `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:9px;background:${active ? 'rgba(124,42,32,0.38)' : 'rgba(16,12,14,0.85)'};border:1px solid ${active ? '#ecc97b' : 'rgba(214,174,98,0.24)'};">
                  <span style="font-size:12px;font-weight:900;color:${active ? '#f6dc96' : '#b3a288'};">Lv.${ms.level} ${ms.name}</span>
                  <span style="font-size:11px;font-weight:800;color:${active ? '#63cfa7' : '#8a7a68'};">${ms.desc}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (ui.squadTab === 'mounts') {
    const activeM = state.activeMount ?? 'xiangyun';
    const mLevels = state.mountLevels ?? { xiangyun: 1 };
    const unlockedThemes = state.unlockedDyeThemes ?? [];
    const themeCbg = getSquadDyeThemeCBGValue(state);
    const activeCos = state.activeCostume && state.activeCostume !== 'none' ? LIMITED_COSTUMES[state.activeCostume] : null;
    const totalCardStars = getCardCodexTotalStars(state);
    const cardCodexCbg = getCardCodexCBGValue(state);
    const mountsSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.mountsSubMode === 'runway' ? 'active' : ''}" data-mounts-submode="runway">五开霓裳走秀台 (${unlockedThemes.length}/${SQUAD_DYE_THEMES.length})</button>
          <button class="tang-subtab-btn ${ui.mountsSubMode === 'mounts' ? 'active' : ''}" data-mounts-submode="mounts">祥瑞坐骑与锦衣 (${(state.ownedCostumes ?? []).length}/5)</button>
          <button class="tang-subtab-btn ${ui.mountsSubMode === 'cards' ? 'active' : ''}" data-mounts-submode="cards">七十二变 · 变身卡殿 (${totalCardStars}/60★)</button>
        </div>
      </div>
    `;
    if (ui.mountsSubMode === 'cards') {
      const cardMap = state.cardCodex ?? {};
      const unmaxedCnt = CARD_CODEX_LIST.filter((c) => (cardMap[c.id] ?? 0) < 5).length;
      const bulkCost = unmaxedCnt * 96000;
      const pctBonus = (totalCardStars * 0.1).toFixed(1);
      const critBonusTxt = totalCardStars >= 60 ? '+2.5%' : totalCardStars >= 30 ? '+1.0%' : '+0.0%';
      const nextCritHint = totalCardStars >= 60 ? '满 60★ 宗师大圆满' : totalCardStars >= 30 ? `距满 60★ (+2.5%双暴) 差 ${60 - totalCardStars}★` : `达 30★ 激活 +1.0%双暴 (差 ${30 - totalCardStars}★)`;
      return `
        ${subTabBar}
        ${mountsSubBar}
        <div style="margin-bottom:11px;padding:12px 15px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(120,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">七十二变 · 盛唐十二变身玉符殿</span>
              <span class="tang-seal ${totalCardStars >= 60 ? 'jade' : totalCardStars >= 30 ? 'gold' : 'crimson'}">${totalCardStars >= 60 ? '宗师满星' : `${totalCardStars}/60★`}</span>
              <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${cardCodexCbg.toLocaleString()} / +¥30,000</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;">
              当前永久五开增益：全队气血 <b style="color:#63cfa7;">+${pctBonus}%</b> · 双攻 <b style="color:#f6dc96;">+${pctBonus}%</b> · 双暴 <b style="color:#f3b568;">${critBonusTxt}</b>
              <span style="color:#b3a288;margin-left:6px;">（${nextCritHint}）</span>
            </div>
          </div>
          <button class="btn btn-sm ${unmaxedCnt > 0 ? 'btn-gold' : ''}" id="btn-bulk-refine-cards" ${unmaxedCnt === 0 ? 'disabled' : ''} style="padding:8px 14px;font-weight:900;">
            ${unmaxedCnt === 0 ? '✓ 十二玉符 60/60★ 满星大圆满' : `十二变身玉符齐炼 +1★ (${unmaxedCnt}枚 · 8折 ${formatSilver(bulkCost)})`}
          </button>
        </div>
        ${
          ui.lastCardCodexMsg
            ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastCardCodexMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;">
          ${CARD_CODEX_LIST.map((card) => {
            const st = Math.max(0, Math.min(5, cardMap[card.id] ?? 0));
            const isMax = st >= 5;
            const starsHtml = Array.from({ length: 5 }, (_, i) =>
              `<span style="color:${i < st ? '#f3cc6b' : 'rgba(182,166,140,0.28)'};font-size:12px;line-height:1;">★</span>`
            ).join('');
            return `
              <div class="tang-card-hover" style="padding:9px 10px;border-radius:11px;background:linear-gradient(160deg,rgba(32,24,25,0.96),rgba(19,14,16,0.98));border:1.5px solid ${isMax ? 'rgba(99,207,167,0.72)' : st > 0 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                  <span style="font-size:12px;font-weight:900;color:#f4d892;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${card.name}</span>
                  <span class="tang-seal ${isMax ? 'jade' : st > 0 ? 'gold' : 'crimson'}">${isMax ? '满星' : st > 0 ? `${st}星` : '未启'}</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="position:relative;width:62px;height:62px;flex:0 0 62px;border-radius:9px;background:radial-gradient(circle at 50% 62%,rgba(216,174,94,0.18),rgba(14,10,12,0.92) 74%);border:1px solid rgba(214,174,98,0.34);display:flex;align-items:flex-end;justify-content:center;overflow:hidden;">
                    <span class="model-plinth-shadow" style="bottom:3px;height:8px;"></span>
                    <img src="/assets/sprites/${card.spriteKey}.png" alt="${card.name}" style="position:relative;z-index:2;width:54px;height:54px;object-fit:contain;margin-bottom:3px;filter:${st > 0 ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.65))' : 'grayscale(0.55) opacity(0.76)'};" />
                  </div>
                  <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:3px;">
                    <div style="font-size:10.5px;color:#dfd0b6;font-weight:800;">${card.tierTag} · ${card.skillTag}</div>
                    <div style="font-size:10px;color:#b3a288;">${card.title}</div>
                    <div style="display:flex;align-items:center;gap:2px;margin-top:1px;">${starsHtml}<span style="font-size:10px;color:#c9b89c;margin-left:3px;">${st}/5</span></div>
                    <div style="font-size:10px;color:#63cfa7;font-weight:800;">+¥${(st * 500).toLocaleString()} · +${(st * 0.1).toFixed(1)}%</div>
                  </div>
                </div>
                <button class="btn btn-sm" data-refine-card-codex="${card.id}" ${isMax ? 'disabled' : ''} style="margin-top:auto;padding:4px 6px;font-size:11px;">
                  ${isMax ? '✓ 五星满炼' : `炼化升星 +1★ (12万)`}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
    if (ui.mountsSubMode === 'runway') {
      const hsLv = state.huashengLevel ?? 0;
      const themeBonusPct = (unlockedThemes.length * 0.5).toFixed(1);
      return `
        ${subTabBar}
        ${mountsSubBar}
        <!-- GOLDEN SPRINT 50 -> Tang Imperial Wardrobe Gallery Stage! -->
        <div style="margin-bottom:12px;padding:13px 16px;border-radius:13px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.42),rgba(22,15,17,0.96) 62%,rgba(14,10,12,0.99) 100%);border:1.5px solid rgba(232,195,112,0.72);box-shadow:0 12px 30px rgba(0,0,0,0.52),inset 0 1px 0 rgba(248,224,166,0.16);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐霓裳 · 五开御苑走秀台（${escapeHtml(state.squadName)}）</span>
                <span class="tang-seal ${unlockedThemes.length >= 6 ? 'jade' : 'gold'}">${unlockedThemes.length}/6套</span>
              </div>
              <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">全队永久气血/速度 <b style="color:#63cfa7;">+${themeBonusPct}%</b> · 藏宝阁 <b style="color:#e8c370;">+¥${themeCbg.toLocaleString()}</b>（染色体现于角色背后流动仙气披帛，人脸保持自然画质）</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="res-chip">${MYTHIC_MOUNTS[activeM].name}</span>
              ${activeCos ? `<span class="res-chip">${activeCos.name}</span>` : ''}
              ${hsLv > 0 ? `<span class="res-chip">化圣${hsLv}层</span>` : ''}
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;padding:12px 8px 8px;border-radius:11px;background:linear-gradient(180deg,rgba(24,17,18,0.62) 0%,rgba(54,28,24,0.34) 72%,rgba(140,94,34,0.22) 100%);border:1px solid rgba(214,174,98,0.32);">
            ${state.heroes
              .map((h, idx) => {
                const dye = PET_DYES[h.dye ?? 'none'] ?? PET_DYES.none;
                const glow = getHeroWeaponGlow(h, state.equipments);
                const glowLabel = glow === 'mythic_wjb' ? '无级别光武' : glow === 'dragon160' ? '160龙魂光武' : glow === 'gold150' ? '150金焰光武' : glow === 'cyan130' ? '130青蓝光武' : '本命常武';
                const rwOrbitCol =
                  glow === 'mythic_wjb'
                    ? '#f6dc96'
                    : glow === 'dragon160'
                    ? '#d489c5'
                    : glow === 'gold150'
                    ? '#e8c370'
                    : glow === 'cyan130'
                    ? '#6cb4d8'
                    : null;
                return `
                  <div class="tang-card-hover" style="position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 5px 7px;border-radius:10px;background:radial-gradient(circle at 50% 48%,${dye.cssColor}36 0%,rgba(232,195,112,0.12) 48%,rgba(16,12,14,0.92) 78%);border:1.5px solid ${rwOrbitCol ? `${rwOrbitCol}99` : 'rgba(214,174,98,0.46)'};text-align:center;overflow:hidden;">
                    <span class="tang-seal crimson" style="position:absolute;top:5px;left:5px;z-index:3;font-size:9px;padding:0 4px;">${idx + 1}位</span>
                    <span style="position:absolute;top:5px;right:5px;z-index:3;font-size:9.5px;font-weight:800;color:#f4ead6;background:rgba(18,13,15,0.9);padding:0 5px;border-radius:4px;border:1px solid ${dye.cssColor}99;">${dye.name}</span>
                    <div class="model-plinth-wrap" style="width:128px;height:130px;margin-top:16px;">
                      ${rwOrbitCol ? `<div class="paperdoll-weapon-orbit" style="width:104px;height:34px;margin-left:-52px;margin-top:-17px;top:62%;color:${rwOrbitCol};border-color:${rwOrbitCol}88;"></div>` : ''}
                      <span class="model-plinth-shadow" style="width:76%;height:14px;bottom:2px;background:radial-gradient(ellipse,rgba(8,6,8,0.88) 38%,${dye.cssColor}66 74%,transparent 100%);"></span>
                      <img class="runway-hero-img" src="/assets/sprites/${h.spriteKey}.png" style="position:relative;z-index:2;width:124px;height:124px;object-fit:contain;margin-bottom:3px;transform-origin:center bottom;animation-delay:${(idx * 0.36).toFixed(2)}s;filter:drop-shadow(0 0 12px ${dye.cssColor}55) drop-shadow(0 8px 12px rgba(0,0,0,0.75));" />
                    </div>
                    <div style="font-size:12.5px;font-weight:900;color:#f6dc96;margin-top:2px;">${escapeHtml(h.name)}</div>
                    <div style="font-size:10px;color:${rwOrbitCol ?? '#b3a288'};font-weight:${rwOrbitCol ? '800' : '600'};">${h.schoolName} · ${glowLabel}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
          ${SQUAD_DYE_THEMES.map((th) => {
            const owned = unlockedThemes.includes(th.id);
            const active = state.activeDyeTheme === th.id;
            return `
              <div class="tang-card-hover" style="padding:11px 12px;border-radius:11px;background:linear-gradient(155deg,rgba(34,25,25,0.96),rgba(17,13,15,0.98));border:1.5px solid ${active ? 'rgba(99,207,167,0.75)' : owned ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">${th.name}</span>
                  <span class="tang-seal ${active ? 'jade' : 'gold'}">+¥${th.cbgValue.toLocaleString()}</span>
                </div>
                <div style="display:flex;align-items:center;gap:5px;">
                  <span style="font-size:10px;color:#b3a288;font-weight:800;">披帛配色：</span>
                  ${th.dyes
                    .map((dId) => `<span style="width:14px;height:14px;border-radius:50%;background:${PET_DYES[dId].cssColor};border:1.5px solid #f4ead6;display:inline-block;" title="${PET_DYES[dId].name}"></span>`)
                    .join('')}
                </div>
                <div style="font-size:11px;color:#dfd0b6;line-height:1.35;min-height:30px;">${th.tagline}</div>
                <button class="btn btn-sm ${active ? '' : owned ? 'btn-gold' : ''}" data-apply-dye-theme="${th.id}" ${active ? 'disabled' : ''} style="margin-top:auto;">
                  ${active ? '✓ 当前战队穿戴中' : owned ? '免费一键五开换装' : `五开统一染色 (${formatSilver(th.cost)})`}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
    return `
      ${subTabBar}
      ${mountsSubBar}
      <div style="margin-bottom:12px;padding:11px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <div style="font-size:15px;font-weight:900;color:#f3d58d;">五开珍稀祥瑞坐骑阁（统御全部出战召唤兽）</div>
          <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">当前乘骑统御：<b style="color:#f6dc96;">${MYTHIC_MOUNTS[activeM].name} Lv.${mLevels[activeM] ?? 1}</b>（切换坐骑立换世界地图五开祥云光韵）</div>
        </div>
        <span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;">五开战力 ${computeSquadPower(state).toLocaleString()}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:11px;">
        ${Object.values(MYTHIC_MOUNTS)
          .map((m) => {
            const lv = mLevels[m.id] ?? 0;
            const unlocked = lv > 0;
            const riding = activeM === m.id && unlocked;
            const upCost = unlocked ? Math.round(m.upgradeBase * (1 + lv * 0.35)) : m.unlockPrice;
            const pct = Math.round((lv / 10) * 100);
            return `
              <div class="tang-card-hover" style="padding:12px;border-radius:12px;background:linear-gradient(160deg,rgba(34,25,25,0.95),rgba(18,13,15,0.98));border:2px solid ${riding ? m.color : unlocked ? 'rgba(232,187,94,0.45)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="model-plinth-wrap" style="width:66px;height:66px;margin:0;flex-shrink:0;">
                    <span class="model-plinth-shadow" style="height:9px;"></span>
                    <img src="/assets/sprites/${m.spriteKey}.png" style="position:relative;z-index:2;width:62px;height:62px;object-fit:contain;margin-bottom:2px;filter:${unlocked ? `drop-shadow(0 0 10px ${m.color})` : 'grayscale(0.8) opacity(0.65)'};" />
                  </div>
                  <div style="flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <span style="font-size:15px;font-weight:900;color:${m.color};">${m.name}</span>
                      <span style="font-size:10px;padding:1px 6px;border-radius:99px;background:rgba(23,17,19,0.85);color:#f6dc96;border:1px solid ${m.color};">${m.roleTag}</span>
                    </div>
                    <div style="font-size:12px;font-weight:800;color:#fff;margin-top:3px;">${unlocked ? `统御等级 Lv.${lv} / 10${riding ? ' · ✓ 乘骑中' : ''}` : '未解锁'}</div>
                    <div style="height:6px;border-radius:3px;background:#151012;margin-top:4px;overflow:hidden;">
                      <div style="height:100%;width:${pct}%;background:${m.color};"></div>
                    </div>
                  </div>
                </div>
                <div style="font-size:11.5px;color:#dfd0b6;line-height:1.45;min-height:34px;">${m.desc}</div>
                <div style="display:flex;gap:6px;margin-top:auto;">
                  ${
                    unlocked
                      ? `<button class="btn btn-sm ${riding ? 'btn-jade' : ''}" data-ride-mount="${m.id}" ${riding ? 'disabled' : ''} style="flex:1;">${riding ? '✓ 统御中' : '乘骑统御'}</button>`
                      : ''
                  }
                  <button class="btn btn-sm btn-gold" data-upgrade-mount="${m.id}" ${lv >= 10 ? 'disabled' : ''} style="flex:1;">
                    ${lv >= 10 ? '✓ 已满10级' : unlocked ? `培养 Lv.${lv + 1} (${formatSilver(upCost)})` : `解锁 (${formatSilver(upCost)})`}
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <!-- Limited Edition Costumes Closet -->
      <div style="margin-top:15px;padding:12px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.52),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.68);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <div style="font-size:15px;font-weight:900;color:#f3d58d;">梦幻绝版限量锦衣霓裳阁（五开全队共享披帛光韵与估价）</div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">已收藏 ${(state.ownedCostumes ?? []).length} / 5 套限量锦衣 · 当前穿戴：<b style="color:#f6dc96;">${state.activeCostume && state.activeCostume !== 'none' ? LIMITED_COSTUMES[state.activeCostume].name : '原版门派常服'}</b></div>
          </div>
          <span class="res-chip" style="background:rgba(116,44,30,0.82);color:#f6dc96;">锦衣估价 +¥${getOwnedCostumesCBGValue(state).toLocaleString()}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;">
          ${Object.values(LIMITED_COSTUMES)
            .map((cos) => {
              const owned = (state.ownedCostumes ?? []).includes(cos.id);
              const wearing = state.activeCostume === cos.id;
              return `
                <div class="tang-card-hover" style="padding:10px 8px;border-radius:12px;text-align:center;background:linear-gradient(180deg,rgba(34,25,25,0.95),rgba(16,12,14,0.98));border:2px solid ${wearing ? '#f6dc96' : owned ? cos.color : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:5px;">
                  <div style="width:42px;height:42px;margin:0 auto;border-radius:50%;background:radial-gradient(circle,${cos.color}44 0%,rgba(20,14,16,0.94) 76%);border:1.5px solid ${cos.color};display:flex;align-items:center;justify-content:center;font-family:'KaiTi','STKaiti',serif;font-size:19px;font-weight:900;color:${cos.color};text-shadow:0 2px 6px rgba(0,0,0,0.8);">${cos.name.slice(0, 1)}</div>
                  <div style="font-size:12.5px;font-weight:900;color:${cos.color};">${cos.name}</div>
                  <div style="font-size:10px;color:#e8c370;font-weight:800;">估价 +¥${cos.cbgValue.toLocaleString()}</div>
                  <div style="font-size:10px;color:#dfd0b6;line-height:1.35;min-height:42px;">${cos.desc}</div>
                  <button class="btn btn-sm ${wearing ? 'btn-jade' : owned ? 'btn-gold' : 'btn-purple'}" data-costume-action="${cos.id}" ${wearing ? 'disabled' : ''} style="margin-top:auto;font-size:10.5px;padding:4px 6px;">
                    ${wearing ? '✓ 穿戴中' : owned ? '换装穿戴' : `收藏 (${formatSilver(cos.price)})`}
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (ui.squadTab === 'stars') {
    const hsLv = state.huashengLevel ?? 0;
    const qyCnt = state.qianyuanOrbs ?? 0;
    const starsSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:11px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.starsSubMode === 'stars' ? 'active' : ''}" data-stars-submode="stars">潜能果星盘与帮派技能</button>
          <button class="tang-subtab-btn ${ui.starsSubMode === 'huasheng' ? 'active' : ''}" data-stars-submode="huasheng">化圣九层金莲台 (化圣${hsLv}层)</button>
          <button class="tang-subtab-btn ${ui.starsSubMode === 'qianyuan' ? 'active' : ''}" data-stars-submode="qianyuan">奇经九丹周天殿 (${qyCnt}/9丹)</button>
        </div>
      </div>
    `;
    if (ui.starsSubMode === 'qianyuan') {
      const nextQy = qyCnt < 9 ? QIANYUAN_ORBS[qyCnt] : null;
      const qyCbg = getQianyuanCBGValue(state);
      return `
        ${subTabBar}
        ${starsSubBar}
        <div style="display:grid;grid-template-columns:382px 1fr;gap:14px;align-items:stretch;">
          <div style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(128,44,32,0.42),rgba(18,13,15,0.98) 78%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;justify-content:space-between;gap:9px;">
            ${getQianyuanOrbitSvg(qyCnt, QIANYUAN_ORBS)}
            <div style="padding:8px 10px;border-radius:9px;background:rgba(18,13,15,0.94);border:1px solid rgba(214,174,98,0.34);font-size:11.5px;color:#dfd0b6;line-height:1.5;text-align:center;">
              <div>永久九丹底蕴：<b style="color:#63cfa7;">血攻 +${(qyCnt * 0.8).toFixed(1)}% · 速 +${qyCnt * 8} · 双暴 +${(qyCnt * 0.4).toFixed(1)}%</b></div>
              <div>藏宝阁估价：<b style="color:#f6dc96;">+¥${qyCbg.toLocaleString()}</b>（满9丹 +¥31,500 · 开局怒气+25）</div>
            </div>
            <button class="btn ${nextQy ? 'btn-gold' : ''}" id="btn-condense-qianyuan" ${!nextQy ? 'disabled' : ''} style="width:100%;padding:9px 12px;font-weight:900;">
              ${nextQy ? `凝炼【${nextQy.name}】(${formatSilver(nextQy.costSilver)})` : '✓ 奇经九丹周天大圆满 (开局怒气+25已启)'}
            </button>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            <div style="padding:10px 13px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.97));border:1.5px solid rgba(232,195,112,0.62);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <div>
                <span style="font-size:15px;font-weight:900;color:#f6dc96;">奇经八脉 · 九重乾元丹周天星轨</span>
                <span class="tang-seal ${qyCnt >= 9 ? 'jade' : qyCnt > 0 ? 'gold' : 'crimson'}" style="margin-left:6px;">${qyCnt >= 9 ? '九丹归元' : `${qyCnt}/9丹`}</span>
                <div style="font-size:11px;color:#dfd0b6;margin-top:2px;">每凝炼 1 颗乾元丹永久增益全队五开；集齐九丹觉醒【九丹开局满怒】，首回合即可瞬发罗汉/晶清/破血！</div>
              </div>
            </div>
            ${
              ui.lastQianyuanMsg
                ? `<div style="padding:7px 11px;border-radius:8px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:11.5px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastQianyuanMsg))}</div>`
                : ''
            }
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:1;">
              ${QIANYUAN_ORBS.map((orb) => {
                const done = qyCnt >= orb.tier;
                const isNext = qyCnt + 1 === orb.tier;
                return `
                  <div class="tang-card-hover" style="padding:9px 10px;border-radius:10px;background:${done ? 'linear-gradient(160deg,rgba(30,54,44,0.62),rgba(18,13,15,0.97))' : isNext ? 'linear-gradient(160deg,rgba(98,38,28,0.66),rgba(20,14,16,0.98))' : 'rgba(22,16,18,0.92)'};border:1.5px solid ${done ? 'rgba(99,207,167,0.72)' : isNext ? 'rgba(232,195,112,0.82)' : 'rgba(214,174,98,0.22)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                      <span style="font-size:12px;font-weight:900;color:${done ? '#63cfa7' : '#f6dc96'};">${orb.name}</span>
                      <span class="tang-seal ${done ? 'jade' : isNext ? 'crimson' : 'gold'}">${done ? '已凝' : isNext ? '可凝' : '待修'}</span>
                    </div>
                    <div style="font-size:10.5px;color:#b3a288;">窍穴：${orb.acupoint}</div>
                    <div style="font-size:10px;color:${orb.tier === 9 ? '#f6dc96' : '#dfd0b6'};line-height:1.4;font-weight:800;">${orb.bonusDesc}</div>
                    <div style="font-size:10px;color:#e8c370;font-weight:800;">${done ? '✓ 已贯通 (+¥3,500)' : `耗银 ${formatSilver(orb.costSilver)}`}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }
    if (ui.starsSubMode === 'huasheng') {
      const nextDef = hsLv < 9 ? HUASHENG_TIERS[hsLv] : null;
      const hsCbg = getHuashengCBGValue(state);
      const statPct = (hsLv * 2.2).toFixed(1);
      const critPct = (hsLv * 0.8).toFixed(1);
      const cx = 185;
      const cy = 158;
      const orbR = 112;
      return `
        ${subTabBar}
        ${starsSubBar}
        <div style="display:grid;grid-template-columns:382px 1fr;gap:15px;align-items:stretch;">
          <!-- Left: Custom SVG Nine-Petal Golden Saint Lotus Altar -->
          <div style="background:radial-gradient(circle at center,rgba(120,53,15,0.52) 0%,rgba(34,25,25,0.95) 58%,rgba(14,10,12,0.99) 100%);border:2px solid ${hsLv >= 9 ? '#f6dc96' : hsLv > 0 ? '#e8c370' : 'var(--border-gold)'};border-radius:16px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:${hsLv >= 9 ? '0 0 28px rgba(232,195,112,0.42)' : 'none'};">
            <svg width="362" height="310" viewBox="0 0 370 316" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="lotusCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="${hsLv > 0 ? '#f6dc96' : '#382b27'}"/>
                  <stop offset="100%" stop-color="${hsLv > 0 ? '#b45309' : '#151012'}"/>
                </radialGradient>
              </defs>
              <circle class="svg-slow-spin" cx="${cx}" cy="${cy}" r="134" fill="none" stroke="rgba(232,195,112,0.32)" stroke-width="1.5" stroke-dasharray="6 4"/>
              <circle cx="${cx}" cy="${cy}" r="${orbR}" fill="none" stroke="${hsLv > 0 ? '#f6dc96' : 'rgba(214,174,98,0.28)'}" stroke-width="1.8" stroke-opacity="0.6"/>
              ${HUASHENG_TIERS.map((t, idx) => {
                const ang = -Math.PI / 2 + (idx * Math.PI * 2) / 9;
                const ox = cx + Math.cos(ang) * orbR;
                const oy = cy + Math.sin(ang) * orbR;
                const lit = hsLv >= t.level;
                const isNext = hsLv + 1 === t.level;
                return `
                  <line x1="${cx}" y1="${cy}" x2="${ox.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="${lit ? t.color : 'rgba(214,174,98,0.18)'}" stroke-width="${lit ? 2.4 : 1.2}"/>
                  ${isNext ? `<circle class="svg-orbit-pulse" cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="26" fill="none" stroke="#f6dc96" stroke-width="1.8" stroke-dasharray="4 3"/>` : ''}
                  <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="${lit ? 22 : isNext ? 21 : 18}" fill="${lit ? 'rgba(34,25,25,0.96)' : 'rgba(20,15,17,0.9)'}" stroke="${lit ? '#f6dc96' : isNext ? t.color : '#5c4c44'}" stroke-width="${lit ? 2.8 : isNext ? 2.2 : 1.4}"/>
                  <text x="${ox.toFixed(1)}" y="${(oy + 5).toFixed(1)}" text-anchor="middle" fill="${lit ? '#f6dc96' : isNext ? t.color : '#8c7b6b'}" font-size="14" font-weight="900" font-family="KaiTi,STKaiti,serif">${t.glyph}</text>
                `;
              }).join('')}
              <circle cx="${cx}" cy="${cy}" r="54" fill="none" stroke="rgba(246,220,150,0.28)" stroke-width="1" stroke-dasharray="4 3"/>
              <circle cx="${cx}" cy="${cy}" r="48" fill="url(#lotusCore)" stroke="#f6dc96" stroke-width="${hsLv >= 9 ? 3.5 : 2.2}"/>
              <text x="${cx}" y="${cy - 6}" text-anchor="middle" fill="${hsLv > 0 ? '#1a1112' : '#dfd0b6'}" font-size="16" font-weight="900" font-family="KaiTi,STKaiti,serif">${hsLv > 0 ? `化圣${hsLv}层` : '未化圣'}</text>
              <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="${hsLv > 0 ? '#451a03' : '#b3a288'}" font-size="11.5" font-weight="900">全属性+${statPct}%</text>
            </svg>
            <div style="text-align:center;font-size:12px;font-weight:900;color:#f6dc96;">
              ${hsLv >= 9 ? '已证道【三界化圣九重天】！队长脚下绽放九瓣金莲圣环' : hsLv > 0 ? `2.5D 世界队长已亮起【化圣${hsLv}】金莲光环与专属前缀` : '渡劫突破化圣一层，立刻在 2.5D 世界解锁队长脚下金莲圣环'}
            </div>
          </div>

          <!-- Right: 9-Tier Saint Ascension Ladder & Breakthrough Action -->
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="padding:11px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(116,44,30,0.52),rgba(20,14,16,0.96));border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                  <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">五开乾元化圣渡劫殿</span>
                  <span class="tang-seal ${hsLv >= 9 ? 'jade' : 'gold'}">化圣 ${hsLv}/9 层</span>
                </div>
                <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">当前永久加持：全队气血/双攻/双防/速度 <b style="color:#63cfa7;">+${statPct}%</b> · 双暴 <b style="color:#f3d58d;">+${critPct}%</b> · 藏宝阁 <b style="color:#e8c370;">+¥${hsCbg.toLocaleString()}</b></div>
              </div>
              <button class="btn btn-gold" id="btn-ascend-huasheng" ${!nextDef || state.inventory.silver < nextDef.cost ? 'disabled' : ''}>
                ${nextDef ? `渡劫突破·${nextDef.name.split('·')[0].trim()} (${formatSilver(nextDef.cost)})` : '化圣九层功德圆满'}
              </button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:1;">
              ${HUASHENG_TIERS.map((t) => {
                const done = hsLv >= t.level;
                const isNext = hsLv + 1 === t.level;
                return `
                  <div style="padding:8px 9px;border-radius:10px;background:${done ? 'linear-gradient(155deg,rgba(28,58,46,0.52),rgba(18,13,15,0.96))' : isNext ? 'linear-gradient(155deg,rgba(104,44,24,0.58),rgba(20,14,16,0.96))' : 'rgba(20,15,17,0.88)'};border:1.5px solid ${done ? 'rgba(99,207,167,0.7)' : isNext ? 'rgba(232,195,112,0.82)' : 'rgba(214,174,98,0.22)'};display:flex;flex-direction:column;justify-content:space-between;gap:4px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:12px;font-weight:900;color:${done ? '#63cfa7' : '#f6dc96'};">${t.name}</span>
                      <span class="tang-seal ${done ? 'jade' : isNext ? 'crimson' : 'gold'}">${done ? '已证道' : isNext ? '下一重' : formatSilver(t.cost)}</span>
                    </div>
                    <div style="font-size:10.5px;color:#dfd0b6;">全属性 +${(t.level * 2.2).toFixed(1)}% · 估价 +¥${(t.level * 3000).toLocaleString()}</div>
                    ${t.milestoneNote ? `<div style="font-size:10px;font-weight:900;color:#e8c370;">${t.milestoneNote}</div>` : `<div style="font-size:10px;color:#b3a288;">双暴 +${(t.level * 0.8).toFixed(1)}% · 金莲光环进阶</div>`}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }
    const pStars = hero.potentialStars ?? {};
    const starMeta: Array<{ key: keyof BaseStats; title: string; beast: string; color: string; cx: number; cy: number }> = [
      { key: 'mag', title: '朱雀·魔力星', beast: '朱', color: '#e66a5e', cx: 180, cy: 42 },
      { key: 'str', title: '青龙·力量星', beast: '青', color: '#f6dc96', cx: 312, cy: 136 },
      { key: 'end', title: '白虎·耐力星', beast: '白', color: '#f4ead6', cx: 262, cy: 274 },
      { key: 'vit', title: '玄武·体质星', beast: '玄', color: '#63cfa7', cx: 98, cy: 274 },
      { key: 'agi', title: '麒麟·敏捷星', beast: '麒', color: '#6cb4d8', cx: 48, cy: 136 },
    ];
    const totalFruits = starMeta.reduce((s, m) => s + (pStars[m.key] ?? 0), 0);
    const resonanceOn = starMeta.every((m) => (pStars[m.key] ?? 0) >= 5);

    return `
      ${subTabBar}
      ${starsSubBar}
      <div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;flex-wrap:wrap;">
        ${state.heroes
          .map(
            (h, i) => `
          <button class="btn ${ui.squadHeroIndex === i ? 'btn-gold' : ''}" data-squad-hero="${i}" style="padding:5px 11px;">
            <span class="hero-tab-bust"><img src="/assets/sprites/${h.spriteKey}.png" /></span>
            ${i + 1}. ${escapeHtml(h.name)}
          </button>
        `
          )
          .join('')}
      </div>
      <div style="display:grid;grid-template-columns:380px 1fr;gap:16px;align-items:center;">
        <div style="background:radial-gradient(circle at center,#2a1820 0%,#120d11 80%);border:1.5px solid ${resonanceOn ? '#ecc97b' : 'var(--border-gold)'};border-radius:13px;padding:12px;text-align:center;box-shadow:${resonanceOn ? '0 0 24px rgba(232,195,112,0.3)' : 'none'};">
          <svg width="356" height="316" viewBox="0 0 360 320" xmlns="http://www.w3.org/2000/svg">
            <circle class="svg-slow-spin" cx="180" cy="168" r="128" fill="none" stroke="rgba(232,195,112,0.28)" stroke-width="1.5" stroke-dasharray="5 5"/>
            <circle cx="180" cy="168" r="78" fill="none" stroke="${resonanceOn ? '#f6dc96' : 'rgba(214,174,98,0.34)'}" stroke-width="1.5"/>
            ${starMeta
              .map((a, idx) => {
                const b = starMeta[(idx + 1) % 5];
                const lit = (pStars[a.key] ?? 0) >= 5 && (pStars[b.key] ?? 0) >= 5;
                return `<line x1="${a.cx}" y1="${a.cy}" x2="${b.cx}" y2="${b.cy}" stroke="${lit ? '#f6dc96' : 'rgba(214,174,98,0.25)'}" stroke-width="${lit ? 3 : 1.5}"/>`;
              })
              .join('')}
            ${starMeta
              .map((a, idx) => {
                const b = starMeta[(idx + 2) % 5];
                const lit = resonanceOn;
                return `<line x1="${a.cx}" y1="${a.cy}" x2="${b.cx}" y2="${b.cy}" stroke="${lit ? 'rgba(232,195,112,0.75)' : 'rgba(214,174,98,0.14)'}" stroke-width="${lit ? 2.2 : 1}"/>`;
              })
              .join('')}
            ${resonanceOn ? `<circle class="svg-orbit-pulse" cx="180" cy="168" r="42" fill="none" stroke="#f6dc96" stroke-width="1.8" stroke-dasharray="4 3"/>` : ''}
            <circle cx="180" cy="168" r="34" fill="${resonanceOn ? 'rgba(232,195,112,0.24)' : 'rgba(23,17,19,0.85)'}" stroke="${resonanceOn ? '#f6dc96' : '#6e5c50'}" stroke-width="2.4"/>
            <text x="180" y="164" text-anchor="middle" fill="${resonanceOn ? '#f6dc96' : '#b3a288'}" font-size="13.5" font-weight="900" font-family="KaiTi,STKaiti,serif">${resonanceOn ? '天象共鸣' : '五行未齐'}</text>
            <text x="180" y="182" text-anchor="middle" fill="${resonanceOn ? '#63cfa7' : '#8c7b6b'}" font-size="11" font-weight="800">${resonanceOn ? '全属性+8%' : `${totalFruits}/100果`}</text>
            ${starMeta
              .map((m) => {
                const v = pStars[m.key] ?? 0;
                const lit = v >= 5;
                return `
                  <g>
                    <circle cx="${m.cx}" cy="${m.cy}" r="${lit ? 26 : 22}" fill="${lit ? 'rgba(34,25,25,0.95)' : 'rgba(23,17,19,0.9)'}" stroke="${lit ? m.color : '#5c4c44'}" stroke-width="${lit ? 3 : 1.8}"/>
                    <text x="${m.cx}" y="${m.cy - 2}" text-anchor="middle" fill="${m.color}" font-family="'KaiTi','STKaiti',serif" font-size="16" font-weight="900">${m.beast}</text>
                    <text x="${m.cx}" y="${m.cy + 14}" text-anchor="middle" fill="#fef9c3" font-size="10.5" font-weight="900">${v}/20</text>
                  </g>
                `;
              })
              .join('')}
          </svg>
          <div style="font-size:12px;font-weight:900;color:${resonanceOn ? '#63cfa7' : '#f6dc96'};">
            ${resonanceOn ? '五行天象共鸣已激活：气血 / 物伤 / 法伤 / 速度 +8%' : '五大星位均凝结 ≥5 枚潜能果即可点亮【五行天象共鸣】'}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <div style="font-size:15px;font-weight:900;color:#f6dc96;">${escapeHtml(hero.name)} · 凝结潜能果 (${totalFruits} / 100)</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-gold" id="btn-condense-all-stars" title="为当前角色五大星位一键各凝结 +5 枚潜能果（75万银两，瞬间激活天象共鸣！）">单人五星+5果 (75万)</button>
              <button class="btn btn-sm btn-purple" id="btn-condense-squad-stars" title="五开全队 5 人同步为五大星位各凝结 +5 潜能果（打包特惠 180 万，全员瞬间激活 +8% 五行天象共鸣！）">五开齐激活共鸣 (180万)</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr;gap:8px;">
            ${starMeta
              .map((m) => {
                const v = pStars[m.key] ?? 0;
                return `
                  <div class="tang-card-hover" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:11px;background:rgba(25,18,20,0.92);border:1.5px solid ${v >= 5 ? m.color : 'rgba(214,174,98,0.28)'};">
                    <div style="display:flex;align-items:center;gap:9px;">
                      <span style="width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:rgba(38,26,24,0.95);border:1.5px solid ${m.color};font-family:'KaiTi','STKaiti',serif;font-size:14px;font-weight:900;color:${m.color};flex-shrink:0;">${m.beast}</span>
                      <div>
                        <div style="font-size:13.5px;font-weight:900;color:${m.color};">${m.title} <span style="color:#f4ead6;">(${v} / 20 果)</span></div>
                        <div style="font-size:11.5px;color:#dfd0b6;">已永久转化：${STAT_LABELS[m.key]} +${Math.round(v * 1.5)} 点${v >= 5 ? ' · ✓ 已达共鸣门槛' : ' · 需 5 果激活共鸣'}</div>
                      </div>
                    </div>
                    <button class="btn btn-sm btn-purple" data-condense-star="${m.key}" ${v >= 20 ? 'disabled' : ''}>
                      ${v >= 20 ? '已圆满' : '+5 潜能果 (18万)'}
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>

      <div style="margin-top:16px;padding:14px 16px;border-radius:14px;background:linear-gradient(135deg,rgba(32,24,24,0.96),rgba(20,15,17,0.98));border:1.5px solid rgba(232,187,94,0.45);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <div style="font-size:15px;font-weight:900;color:#f6dc96;">帮派四大辅助技能（五开全队共享 · 永久战力增益）</div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:2px;">点满【强身术 / 强壮 / 神速 / 冥想】全队 5 位角色立享顶级属性加成。</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:11.5px;color:#63cfa7;font-weight:800;">金香玉×${state.inventory.hpPills} · 五龙×${state.inventory.cleansePills} · 九转×${state.inventory.revivePills} · 蓝药×${state.inventory.mpPills}</span>
            <button class="btn btn-sm btn-gold" id="btn-bulk-guild-skills" title="一键为未满 20 级的四大帮派技能（强身/强壮/神速/冥想）同步齐升 +1 级！">四技齐升+1级</button>
            <button class="btn btn-sm btn-jade" id="btn-refill-pills" title="一次性补齐五开常用战斗神药（各+10枚）">一键满补五开药囊 (8万)</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
          ${Object.values(GUILD_SKILLS)
            .map((gs) => {
              const maxLv = 20;
              const lv = gSkills[gs.id] ?? 0;
              const pct = Math.round((lv / maxLv) * 100);
              const cost1 = Math.round(gs.costPerLevel * (1 + lv * 0.25));
              const steps5 = Math.min(5, maxLv - lv);
              let cost5 = 0;
              for (let i = 0; i < steps5; i++) cost5 += Math.round(gs.costPerLevel * (1 + (lv + i) * 0.25));
              const bonusSummary =
                gs.id === 'qiangshen'
                  ? `全队气血上限 +${lv * 2}%`
                  : gs.id === 'qiangzhuang'
                  ? `全队气血 +${lv * 55} · 防御 +${lv * 6}`
                  : gs.id === 'shensu'
                  ? `全队速度 +${lv * 5}`
                  : `全队魔法 +${lv * 3}% · 法伤 +${lv * 8}`;
              const gsGlyph = gs.id === 'qiangshen' ? '身' : gs.id === 'qiangzhuang' ? '壮' : gs.id === 'shensu' ? '速' : '冥';
              return `
                <div class="tang-card-hover" style="padding:10px 12px;border-radius:11px;background:rgba(20,15,17,0.92);border:1.5px solid ${lv >= 10 ? gs.color : 'rgba(214,174,98,0.28)'};display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span style="display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:900;color:${gs.color};"><span class="tang-seal gold" style="font-size:10px;">${gsGlyph}</span>${gs.name} <span style="color:#f4ead6;">Lv.${lv} / ${maxLv}</span></span>
                    <span style="font-size:11px;font-weight:800;color:#63cfa7;">${bonusSummary}</span>
                  </div>
                  <div style="height:7px;border-radius:4px;background:rgba(23,17,19,0.9);overflow:hidden;border:1px solid rgba(214,174,98,0.25);">
                    <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,${gs.color},#f6dc96);transition:width 0.25s ease;"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span style="font-size:11px;color:#b3a288;flex:1;min-width:120px;">${gs.desc}</span>
                    <div style="display:flex;gap:5px;">
                      <button class="btn btn-sm" data-guild-skill="${gs.id}:1" ${lv >= maxLv ? 'disabled' : ''}>${lv >= maxLv ? '满级' : `+1 (${formatSilver(cost1)})`}</button>
                      ${steps5 > 1 ? `<button class="btn btn-sm btn-gold" data-guild-skill="${gs.id}:${steps5}">+${steps5} (${formatSilver(cost5)})</button>` : ''}
                    </div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (ui.squadTab === 'fabao') {
    const heroFbs = hero.fabao ?? [];
    const t4Map = state.tier4Fabaos ?? {};
    const t4TotalLv = (Object.keys(TIER4_FABAOS) as Tier4FabaoId[]).reduce((s, id) => s + Math.min(9, t4Map[id] ?? 0), 0);
    const t4Cbg = getTier4FabaoCBGValue(state);
    const totalFormLv = getFormationMasteryTotal(state);
    const formCbg = getFormationMasteryCBGValue(state);
    const fabaoSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.fabaoSubMode === 'classic' ? 'active' : ''}" data-fabao-submode="classic">经典八法宝</button>
          <button class="tang-subtab-btn ${ui.fabaoSubMode === 'tier4' ? 'active' : ''}" data-fabao-submode="tier4">四级至尊法宝殿 (${t4TotalLv}/45层)</button>
          <button class="tang-subtab-btn ${ui.fabaoSubMode === 'formations' ? 'active' : ''}" data-fabao-submode="formations">奇门兵法阵图殿 (${totalFormLv}/25级)</button>
        </div>
      </div>
    `;
    if (ui.fabaoSubMode === 'formations') {
      const curForm = FORMATIONS[state.formation] ?? FORMATIONS.tianfu;
      const curFormLv = state.formationLevels?.[curForm.id] ?? 1;
      const extraLv = Math.max(0, totalFormLv - 5);
      const unmaxedForms = (Object.keys(FORMATIONS) as FormationId[]).filter((id) => (state.formationLevels?.[id] ?? 1) < 5);
      const bulkFormCost = unmaxedForms.reduce((s, id) => s + Math.round((state.formationLevels?.[id] ?? 1) * 220000 * 0.8), 0);
      const allMax25 = totalFormLv >= 25;
      const counterRows = (Object.values(FORMATIONS))
        .filter((other) => other.id !== curForm.id)
        .map((other) => {
          const ct = getFormationCounter(curForm.id, other.id);
          const cls = ct.modifier > 0 ? '#63cfa7' : ct.modifier < 0 ? '#d65a4f' : '#b3a288';
          return `<span style="font-size:10.5px;padding:2px 7px;border-radius:6px;background:rgba(16,12,14,0.9);border:1px solid rgba(214,174,98,0.26);color:${cls};font-weight:800;">vs ${other.name}: ${ct.modifier > 0 ? `+${Math.round(ct.modifier * 100)}%` : `${Math.round(ct.modifier * 100)}%`}</span>`;
        })
        .join('');
      return `
        ${subTabBar}
        ${fabaoSubBar}
        <div style="display:grid;grid-template-columns:390px 1fr;gap:14px;align-items:stretch;">
          <div style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(128,44,32,0.42),rgba(18,13,15,0.98) 78%);border:1.5px solid rgba(232,195,112,0.72);display:flex;flex-direction:column;justify-content:space-between;gap:9px;">
            ${getFormationTacticalSvg(curForm.id, curForm.name, curFormLv, state.heroes)}
            <div style="padding:8px 10px;border-radius:9px;background:rgba(18,13,15,0.94);border:1px solid rgba(214,174,98,0.32);font-size:11px;color:#dfd0b6;line-height:1.45;">
              <div style="color:#f6dc96;font-weight:900;margin-bottom:3px;">${curForm.name} · 阵法兵书效果</div>
              <div>${curForm.desc}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;">${counterRows}</div>
          </div>

          <div style="display:flex;flex-direction:column;gap:9px;">
            <div style="padding:11px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(20,14,16,0.97));border:1.5px solid rgba(232,195,112,0.68);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span style="font-size:15px;font-weight:900;color:#f6dc96;">奇门兵法总悟 · 五阵齐修</span>
                  <span class="tang-seal ${allMax25 ? 'jade' : extraLv > 0 ? 'gold' : 'crimson'}">${allMax25 ? '兵法宗师' : `${totalFormLv}/25级`}</span>
                  <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${formCbg.toLocaleString()} / +¥28,000</span>
                </div>
                <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">
                  当前永久总悟：全队气血与双攻 <b style="color:#63cfa7;">+${(extraLv * 0.25).toFixed(2)}%</b> · 速度 <b style="color:#f6dc96;">+${extraLv * 2}</b>（满25级 +5.0%血攻 · +40速）
                </div>
              </div>
              <button class="btn btn-sm ${unmaxedForms.length > 0 ? 'btn-gold' : ''}" id="btn-bulk-upgrade-formations" ${unmaxedForms.length === 0 ? 'disabled' : ''} style="padding:8px 13px;font-weight:900;">
                ${unmaxedForms.length === 0 ? '✓ 五阵 25/25 满级圆满' : `五阵奇门齐研 +1级 (8折 ${formatSilver(bulkFormCost)})`}
              </button>
            </div>
            ${
              ui.lastFormationMsg
                ? `<div style="padding:7px 11px;border-radius:8px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:11.5px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastFormationMsg))}</div>`
                : ''
            }
            <div style="display:flex;flex-direction:column;gap:7px;flex:1;justify-content:space-between;">
              ${Object.values(FORMATIONS)
                .map((f) => {
                  const flv = state.formationLevels?.[f.id] ?? 1;
                  const active = state.formation === f.id;
                  const upCost = flv * 220000;
                  const pips = Array.from({ length: 5 }, (_, idx) =>
                    `<span style="width:14px;height:6px;border-radius:2px;background:${idx < flv ? (flv >= 5 ? '#63cfa7' : '#e8c370') : 'rgba(182,166,140,0.22)'};display:inline-block;"></span>`
                  ).join('');
                  return `
                    <div class="tang-card-hover" style="padding:8px 11px;border-radius:10px;background:linear-gradient(160deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${active ? 'rgba(99,207,167,0.75)' : flv >= 5 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;align-items:center;justify-content:space-between;gap:10px;">
                      <div style="min-width:0;flex:1;">
                        <div style="display:flex;align-items:center;gap:7px;">
                          <span style="font-size:13px;font-weight:900;color:#f6dc96;">${f.name}</span>
                          <span class="tang-seal ${active ? 'jade' : flv >= 5 ? 'gold' : 'crimson'}">${active ? '启用中' : flv >= 5 ? '满级' : `Lv.${flv}/5`}</span>
                          <span style="display:inline-flex;gap:3px;align-items:center;">${pips}</span>
                        </div>
                        <div style="font-size:10.5px;color:#b3a288;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f.desc}</div>
                      </div>
                      <div style="display:flex;gap:6px;flex-shrink:0;">
                        <button class="btn btn-sm" data-select-formation="${f.id}" ${active ? 'disabled' : ''} style="padding:4px 9px;font-size:11px;">${active ? '✓ 出战阵' : '切换阵法'}</button>
                        <button class="btn btn-sm" data-upgrade-formation="${f.id}" ${flv >= 5 ? 'disabled' : ''} style="padding:4px 9px;font-size:11px;">${flv >= 5 ? '已满级' : `研习 (${formatSilver(upCost)})`}</button>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      `;
    }
    if (ui.fabaoSubMode === 'tier4') {
      const t4List = Object.values(TIER4_FABAOS);
      const needsBulk = t4List.filter((d) => (t4Map[d.id] ?? 0) < 9);
      let bulkRaw = 0;
      for (const d of needsBulk) {
        const cur = Math.min(9, t4Map[d.id] ?? 0);
        bulkRaw += cur === 0 ? d.unlockCost : Math.round(d.upgradeBase * (1 + cur * 0.22));
      }
      const bulkCost = Math.round(bulkRaw * 0.8);
      const t4SilverBonusPct = Math.round((getTier4SilverBonusMult(state) - 1) * 100);
      return `
        ${subTabBar}
        ${fabaoSubBar}
        <div style="margin-bottom:12px;padding:12px 15px;border-radius:12px;background:radial-gradient(ellipse at top,rgba(128,44,32,0.48),rgba(20,14,16,0.97) 72%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">梦幻四级至尊法宝炼化殿</span>
              <span class="tang-seal ${t4TotalLv >= 45 ? 'jade' : 'gold'}">${t4TotalLv}/45 层</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;margin-top:3px;">
              五开全队共享光环无需抢栏位 · 藏宝阁 <b style="color:#e8c370;">+¥${t4Cbg.toLocaleString()}</b>（满45层 +¥25,000）· 落雨金钱打金 <b style="color:#63cfa7;">+${t4SilverBonusPct}%</b>
            </div>
          </div>
          <button class="btn btn-gold" id="btn-bulk-tier4-fabaos" ${needsBulk.length === 0 || state.inventory.silver < bulkCost ? 'disabled' : ''}>
            ${needsBulk.length === 0 ? '五件四级至尊法宝全部满9层' : `五宝齐炼/齐升+1层 (8折 ${formatSilver(bulkCost)})`}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;">
          ${t4List
            .map((d) => {
              const lv = Math.min(9, t4Map[d.id] ?? 0);
              const pct = Math.round((lv / 9) * 100);
              const cost = lv === 0 ? d.unlockCost : Math.round(d.upgradeBase * (1 + lv * 0.22));
              const liveStat =
                d.id === 'sumuxinghe'
                  ? lv > 0
                    ? `法伤 +${90 + (lv - 1) * 18} · 法暴 +${(4 + (lv - 1) * 0.6).toFixed(1)}%`
                    : '未炼化（满9层法伤+234/法暴+8.8%）'
                  : d.id === 'lingboxianfu'
                  ? lv > 0
                    ? `物伤 +${85 + (lv - 1) * 18} · 速度 +${35 + (lv - 1) * 6}`
                    : '未炼化（满9层物伤+229/速度+83）'
                  : d.id === 'hetuluoshu'
                  ? lv > 0
                    ? `封中 +${(5 + (lv - 1) * 0.5).toFixed(1)}% · 血 +${420 + (lv - 1) * 75}`
                    : '未炼化（满9层抗封+14%/血+1020）'
                  : d.id === 'panlongyubi'
                  ? lv > 0
                    ? `双防 +${90 + (lv - 1) * 15} · 18%减伤35%`
                    : '未炼化（战中18%玉璧减伤35%）'
                  : lv > 0
                  ? `银两 +${20 + (lv - 1) * 3}% · 每回合+${Math.min(8, 3 + Math.ceil(lv / 2))}怒`
                  : '未炼化（满9层银两+44% & 回怒）';
              return `
                <div class="tang-card-hover" style="padding:11px 9px;border-radius:14px;background:linear-gradient(180deg,rgba(34,25,25,0.96),rgba(16,12,14,0.99));border:2px solid ${lv >= 9 ? '#f6dc96' : lv > 0 ? d.color : 'rgba(214,174,98,0.26)'};display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;box-shadow:${lv >= 9 ? `0 0 18px ${d.color}55` : 'none'};">
                  ${getTier4FabaoSvg(d.glyph, d.color, lv, 64)}
                  <div>
                    <div style="font-size:14px;font-weight:900;color:${d.color};">${d.name}</div>
                    <div style="font-size:10px;font-weight:800;color:#f3d58d;margin-top:1px;">${d.roleTag}</div>
                  </div>
                  <div style="width:100%;height:7px;border-radius:4px;background:#151012;overflow:hidden;border:1px solid rgba(214,174,98,0.24);">
                    <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,${d.color},#f6dc96);"></div>
                  </div>
                  <div style="font-size:10.5px;font-weight:900;color:${lv > 0 ? '#63cfa7' : '#b3a288'};min-height:28px;line-height:1.3;">${liveStat}</div>
                  <div style="font-size:10px;color:#dfd0b6;line-height:1.35;min-height:54px;">${d.desc}</div>
                  <button class="btn btn-sm ${lv === 0 ? 'btn-purple' : 'btn-gold'}" data-refine-tier4="${d.id}" ${lv >= 9 || state.inventory.silver < cost ? 'disabled' : ''} style="width:100%;margin-top:auto;font-size:10.5px;padding:5px 4px;">
                    ${lv >= 9 ? '✓ 9层大圆满' : lv === 0 ? `炼化 (${formatSilver(cost)})` : `升${lv + 1}层 (${formatSilver(cost)})`}
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }
    return `
      ${subTabBar}
      ${fabaoSubBar}
      <div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;flex-wrap:wrap;">
        ${state.heroes
          .map(
            (h, i) => `
          <button class="btn ${ui.squadHeroIndex === i ? 'btn-gold' : ''}" data-squad-hero="${i}" style="padding:5px 11px;">
            <span class="hero-tab-bust"><img src="/assets/sprites/${h.spriteKey}.png" /></span>
            ${i + 1}. ${escapeHtml(h.name)} (${(h.fabao ?? []).length}/2)
          </button>
        `
          )
          .join('')}
      </div>
      <div style="margin-bottom:10px;padding:9px 14px;border-radius:10px;background:rgba(24,18,19,0.92);border:1.5px solid var(--border-gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <div style="font-size:12.5px;font-weight:900;color:#f3d58d;">
          当前为 <span style="color:${SCHOOLS[hero.school].color};">${escapeHtml(hero.name)} (${hero.schoolName})</span> 配置法宝（最多同时佩戴 2 件 · 法宝层数全队共享）
        </div>
        <div style="display:flex;gap:6px;">
          ${heroFbs.length === 0 ? `<span style="font-size:11.5px;color:#b3a288;">暂未佩戴法宝</span>` : heroFbs.map((id) => `<span class="tang-seal gold">已戴·${FABAOS[id].name} Lv.${fbLevels[id] ?? 1}</span>`).join('')}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:11px;">
        ${(Object.values(FABAOS))
          .map((fb) => {
            const lv = fbLevels[fb.id] ?? 0;
            const equipped = heroFbs.includes(fb.id);
            const nextCost = lv === 0 ? fb.unlockPrice : fb.upgradeBasePrice * lv;
            return `
              <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(34,25,25,0.92),rgba(20,15,17,0.96));border:1.5px solid ${equipped ? '#46b28a' : lv > 0 ? fb.color : 'rgba(214,174,98,0.28)'};border-radius:13px;padding:11px;display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  ${getFabaoIconSvg(fb.id, 52)}
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                      <span style="font-size:14.5px;font-weight:900;color:${fb.color};">${fb.name}</span>
                      <span style="font-size:11px;font-weight:800;color:${lv >= 9 ? '#f6dc96' : '#8ecae6'};">${lv === 0 ? '未炼化' : `第 ${lv}/9 层${lv >= 9 ? ' ★满层' : ''}`}</span>
                    </div>
                    <div style="font-size:10.5px;color:#f3d58d;font-weight:800;">${fb.roleTag}</div>
                  </div>
                </div>
                <div style="font-size:11.5px;color:#dfd0b6;line-height:1.45;min-height:34px;">${escapeHtml(fb.desc)}</div>
                <div style="display:flex;gap:6px;margin-top:auto;">
                  <button class="btn btn-sm ${lv === 0 ? 'btn-purple' : 'btn-gold'}" data-upgrade-fabao="${fb.id}" ${lv >= 9 ? 'disabled' : ''} style="flex:1;">
                    ${lv === 0 ? `炼化 (${formatSilver(nextCost)})` : lv >= 9 ? '✓ 已满层' : `升${lv + 1}层 (${formatSilver(nextCost)})`}
                  </button>
                  <button class="btn btn-sm ${equipped ? 'btn-crimson' : 'btn-jade'}" data-toggle-fabao="${fb.id}" ${lv === 0 ? 'disabled' : ''}>
                    ${equipped ? '卸下' : '佩戴'}
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <!-- 五大阵法书升级 1→5级 (战场地面激活发光阵法符阵！) -->
      <div style="margin-top:14px;padding:12px;border-radius:13px;background:rgba(25,18,20,0.92);border:1.5px solid var(--border-gold);">
        <div style="font-size:13.5px;font-weight:900;color:#f6dc96;margin-bottom:8px;">五大阵法书升级（每升1级额外 +2.5% 全队阵法加成，战斗脚底浮现石刻符阵）</div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;">
          ${Object.values(FORMATIONS)
            .map((f) => {
              const flv = state.formationLevels?.[f.id] ?? 1;
              const isActive = state.formation === f.id;
              const upCost = flv * 220000;
              return `
                <div class="tang-card-hover" style="padding:9px;border-radius:10px;background:${isActive ? 'rgba(120,53,15,0.45)' : 'rgba(34,25,25,0.88)'};border:1.5px solid ${isActive ? '#f6dc96' : 'rgba(214,174,98,0.28)'};text-align:center;display:flex;flex-direction:column;gap:5px;">
                  <div style="font-size:13.5px;font-weight:900;color:${isActive ? '#f6dc96' : '#f4ead6'};">${f.name}</div>
                  <div style="font-size:11.5px;font-weight:800;color:#8ecae6;">Lv.${flv} / 5</div>
                  <button class="btn btn-sm ${isActive ? 'btn-jade' : ''}" data-select-formation="${f.id}" style="padding:3px 6px;font-size:10.5px;">${isActive ? '✓ 当前启用' : '启用阵法'}</button>
                  <button class="btn btn-sm btn-gold" data-upgrade-formation="${f.id}" ${flv >= 5 ? 'disabled' : ''} style="padding:3px 6px;font-size:10.5px;">${flv >= 5 ? '✓ 满级' : `升级 (${formatSilver(upCost)})`}</button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (ui.squadTab === 'codex') {
    const ownedSpecies = new Set(state.pets.map((p) => p.speciesId));
    const totalPetVal = state.pets.reduce((s, p) => s + appraisePetCBG(p), 0);
    const totalEqVal = state.equipments.reduce((s, e) => s + appraiseEquipmentCBG(e), 0);
    const totalLsVal = lingshis.reduce((s, l) => s + appraiseLingShiCBG(l), 0);
    const totalCosVal = getOwnedCostumesCBGValue(state);
    const totalSwornVal = getSwornCBGValue(state);
    const totalRuneVal = getRunestonesCBGValue(state);
    const totalSpiritRingVal = getSpiritRingCBGValue(state);
    const totalZhonglingVal = getZhonglingCBGValue(state);
    const totalHuashengVal = getHuashengCBGValue(state);
    const totalSsjVal = getShengSiJieCBGValue(state);
    const totalThemeVal = getSquadDyeThemeCBGValue(state);
    const totalChildVal = getImmortalChildCBGValue(state);
    const totalT4Val = getTier4FabaoCBGValue(state);
    const totalCookVal = getCookingCBGValue(state);
    const totalZodiacVal = getZodiacCBGValue(state);
    const totalAntiqueVal = getAntiquesCBGValue(state);
    const totalBiwuVal = getBiwuCBGValue(state);
    const totalElixirVal = getPillAlchemyCBGValue(state);
    const totalHonorVal = getHonorHallCBGValue(state);
    const totalDishaVal = getDishaCBGValue(state);
    const totalCardCodexVal = getCardCodexCBGValue(state);
    const totalWeaponSoulVal = getWeaponSoulCBGValue(state);
    const totalChiefVal = getSchoolChiefCBGValue(state);
    const totalCaravanVal = getCaravanCBGValue(state);
    const totalBloodlineVal = getPetBloodlineCBGValue(state);
    const totalDamingVal = getDamingPalaceCBGValue(state);
    const totalCixinVal = getCixinCBGValue(state);
    const totalFormationVal = getFormationMasteryCBGValue(state);
    const totalQianyuanVal = getQianyuanCBGValue(state);
    const totalClanVal = getClanCBGValue(state);
    const totalMiningVal = getPenglaiMiningCBGValue(state);
    const totalTomesVal = getSacredTomesCBGValue(state);
    const grandTotal = totalPetVal + totalEqVal + totalLsVal + totalCosVal + totalSwornVal + totalRuneVal + totalSpiritRingVal + totalZhonglingVal + totalHuashengVal + totalSsjVal + totalThemeVal + totalChildVal + totalT4Val + totalCookVal + totalZodiacVal + totalAntiqueVal + totalBiwuVal + totalElixirVal + totalHonorVal + totalDishaVal + totalCardCodexVal + totalWeaponSoulVal + totalChiefVal + totalCaravanVal + totalBloodlineVal + totalDamingVal + totalCixinVal + totalFormationVal + totalQianyuanVal + totalClanVal + totalMiningVal + totalTomesVal;
    const topPet = [...state.pets].sort((a, b) => appraisePetCBG(b) - appraisePetCBG(a))[0];
    const topEq = [...state.equipments].filter((e) => e.identified).sort((a, b) => appraiseEquipmentCBG(b) - appraiseEquipmentCBG(a))[0];
    const topLs = [...lingshis].filter((l) => l.identified).sort((a, b) => appraiseLingShiCBG(b) - appraiseLingShiCBG(a))[0];
    const clearedTier = state.stats.arenaTierCleared ?? 0;
    const rankName = clearedTier > 0 ? ARENA_TIERS[clearedTier - 1].rewardTitle : '初出茅庐少侠';
    const honorBd = computeHonorBreakdown(state);
    const tomeChapters = getSacredTomesTotalChapters(state);
    const codexSubBar = `
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        <div class="tang-subtabs">
          <button class="tang-subtab-btn ${ui.codexSubMode === 'halloffame' ? 'active' : ''}" data-codex-submode="halloffame">凌烟阁功勋殿${honorBd.pendingPromotions > 0 ? ` (+${honorBd.pendingPromotions}阶可受封!)` : ` (${honorBd.claimedRank}/8阶)`}</button>
          <button class="tang-subtab-btn ${ui.codexSubMode === 'tomes' ? 'active' : ''}" data-codex-submode="tomes">盛唐天书九卷 (${tomeChapters}/45章)</button>
          <button class="tang-subtab-btn ${ui.codexSubMode === 'cbg' ? 'active' : ''}" data-codex-submode="cbg">藏宝阁估值 (¥${grandTotal.toLocaleString()})</button>
        </div>
      </div>
    `;

    if (ui.codexSubMode === 'tomes') {
      const tmMap = state.sacredTomes ?? {};
      const unmaxedCnt = SACRED_TOME_DEFS.filter((t) => (tmMap[t.id] ?? 0) < 5).length;
      const bulkCost = unmaxedCnt * 128000;
      const maxed45 = tomeChapters >= 45;
      return `
        ${subTabBar}
        ${codexSubBar}
        <div style="margin-bottom:11px;padding:12px 15px;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,rgba(128,44,32,0.44),rgba(20,14,16,0.97) 68%);border:1.5px solid rgba(232,195,112,0.72);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:15.5px;font-weight:900;color:#f6dc96;">盛唐天书九卷 · 贞观传世藏经阁</span>
              <span class="tang-seal ${maxed45 ? 'jade' : tomeChapters > 0 ? 'gold' : 'crimson'}">${maxed45 ? '文武大圣' : `${tomeChapters}/45章`}</span>
              <span style="font-size:11px;color:#e8c370;font-weight:800;">藏宝阁 +¥${totalTomesVal.toLocaleString()} / +¥36,000</span>
            </div>
            <div style="font-size:11.5px;color:#dfd0b6;">
              研读九部盛唐镇国典籍（每卷 5 章），满 45/45 章唤醒 <b style="color:#63cfa7;">【盛唐文武大圣】全队血攻额外 +3.5% · 双暴 +1.5%</b>（当前战力 <b>${computeSquadPower(state).toLocaleString()}</b>）！
            </div>
          </div>
          <button class="btn btn-sm ${unmaxedCnt > 0 ? 'btn-gold' : ''}" id="btn-bulk-study-tomes" ${unmaxedCnt === 0 ? 'disabled' : ''} style="padding:8px 14px;font-weight:900;">
            ${unmaxedCnt === 0 ? '✓ 九卷天书 45/45章 通读圆满' : `九卷天书齐读 +1章 (${unmaxedCnt}卷 · 8折 ${formatSilver(bulkCost)})`}
          </button>
        </div>
        ${
          ui.lastTomeMsg
            ? `<div style="margin-bottom:10px;padding:7px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.62);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastTomeMsg))}</div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
          ${SACRED_TOME_DEFS.map((t) => {
            const ch = Math.max(0, Math.min(5, tmMap[t.id] ?? 0));
            const isMax = ch >= 5;
            const pips = Array.from({ length: 5 }, (_, idx) =>
              `<span style="height:5px;border-radius:2px;background:${idx < ch ? (isMax ? '#63cfa7' : '#e8c370') : 'rgba(182,166,140,0.2)'};display:block;"></span>`
            ).join('');
            return `
              <div class="tang-card-hover" style="padding:9px 11px;border-radius:10px;background:linear-gradient(160deg,rgba(32,24,25,0.96),rgba(18,13,15,0.98));border:1.5px solid ${isMax ? 'rgba(99,207,167,0.72)' : ch > 0 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.24)'};display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;align-items:center;gap:9px;">
                  ${getSacredTomeSvg(t.sealChar, ch, 46)}
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                      <span style="font-size:12.5px;font-weight:900;color:#f6dc96;">${t.name}</span>
                      <span class="tang-seal ${isMax ? 'jade' : ch > 0 ? 'gold' : 'crimson'}">${isMax ? '通读' : ch > 0 ? `${ch}/5章` : '未阅'}</span>
                    </div>
                    <div style="font-size:10px;color:#b3a288;margin-top:1px;">${t.subtitle} · +¥${(ch * 800).toLocaleString()}</div>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin-top:4px;">${pips}</div>
                  </div>
                </div>
                <div style="font-size:10.5px;color:#dfd0b6;">${t.perChapterDesc}</div>
                <button class="btn btn-sm" data-study-tome="${t.id}" ${isMax ? 'disabled' : ''} style="margin-top:auto;padding:4px 8px;font-size:11px;">
                  ${isMax ? '✓ 五章满读' : '研读 +1章 (16万)'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (ui.codexSubMode === 'halloffame') {
      const curRank = honorBd.currentRankDef;
      const nxtRank = honorBd.nextRankDef;
      return `
        ${subTabBar}
        ${codexSubBar}
        <div style="display:grid;grid-template-columns:344px 1fr;gap:14px;align-items:stretch;">
          <div class="tang-showcase-stage" style="padding:11px;border-radius:12px;background:radial-gradient(circle at top,rgba(136,44,32,0.42),rgba(18,13,15,0.98) 76%);border:1.5px solid rgba(232,195,112,0.68);display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            ${getGrandmasterSealSvg(honorBd.claimedRank, curRank ? curRank.name : '布衣少侠', curRank ? curRank.sealGlyph : '凡', honorBd.totalPoints, nxtRank?.minPoints ?? null)}
            <div style="padding:9px 11px;border-radius:9px;background:rgba(22,16,18,0.94);border:1px solid rgba(214,174,98,0.34);font-size:11.5px;color:#dfd0b6;line-height:1.5;text-align:center;">
              <div>已敕封品秩：<b style="color:#f6dc96;">${curRank ? `第 ${curRank.rank} 阶 · ${curRank.name}` : '尚未受封 (0/8)'}</b></div>
              <div style="color:#63cfa7;font-size:11px;margin-top:2px;">
                ${curRank ? `双攻 +${(curRank.atkPct * 100).toFixed(1)}% · 气血 +${(curRank.hpPct * 100).toFixed(1)}% · 速 +${curRank.spdFlat}${curRank.critBonus > 0 ? ` · 暴 +${(curRank.critBonus * 100).toFixed(1)}%` : ''}` : '积累八大盛唐功勋即可免费登殿受封晋阶！'}
              </div>
              <div style="color:#e8c370;font-size:11px;margin-top:2px;">藏宝阁印玺估价：<b style="color:#f3d58d;">+¥${totalHonorVal.toLocaleString()}</b>（满8阶 +¥28,000）</div>
            </div>
            <button class="btn ${honorBd.pendingPromotions > 0 ? 'btn-gold' : ''}" id="btn-promote-honor-rank" ${honorBd.pendingPromotions <= 0 ? 'disabled' : ''} style="width:100%;padding:9px 10px;">
              ${
                honorBd.pendingPromotions > 0
                  ? `登殿受封晋阶 (+${honorBd.pendingPromotions}阶 · 免费领巨赏)`
                  : honorBd.claimedRank >= 8
                  ? '✓ 盛唐武神大帝 · 八阶大圆满'
                  : `距下一阶【${nxtRank?.name ?? ''}】差 ${Math.max(0, (nxtRank?.minPoints ?? 0) - honorBd.totalPoints)} 功勋`
              }
            </button>
          </div>

          <div style="display:flex;flex-direction:column;gap:9px;">
            ${
              ui.lastHonorMsg
                ? `<div style="padding:8px 12px;border-radius:9px;background:rgba(68,32,24,0.9);border:1px solid rgba(232,195,112,0.68);color:#f6dc96;font-size:12px;font-weight:800;text-align:center;">${escapeHtml(stripUiEmoji(ui.lastHonorMsg))}</div>`
                : ''
            }
            <div style="padding:10px 12px;border-radius:10px;background:rgba(18,13,15,0.92);border:1.5px solid rgba(214,174,98,0.34);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
                <span style="font-size:13px;font-weight:900;color:#f3d58d;">盛唐八大宗师功勋柱（总计 ${honorBd.totalPoints} / 1,880 功勋）</span>
                <span style="font-size:11px;color:#b3a288;">全玩法进度自动折算功勋</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">
                ${honorBd.pillars
                  .map((p) => {
                    const pct = Math.min(100, Math.round((p.pts / p.maxPts) * 100));
                    return `
                      <div class="tang-card-hover" style="padding:7px 8px;border-radius:8px;background:rgba(30,22,22,0.92);border:1px solid rgba(214,174,98,0.24);font-variant-numeric:tabular-nums;">
                        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;color:#f4d892;">
                          <span>${p.label}</span>
                          <span style="color:${pct >= 80 ? '#63cfa7' : '#e8c370'};">${p.pts}</span>
                        </div>
                        <div style="font-size:9.5px;color:#b3a288;margin:2px 0 4px;">${p.detail}</div>
                        <div style="height:4px;border-radius:3px;background:#140f11;overflow:hidden;">
                          <div style="height:100%;width:${pct}%;background:${pct >= 80 ? '#46b28a' : '#d8a441'};"></div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <div style="padding:10px 12px;border-radius:10px;background:rgba(18,13,15,0.92);border:1.5px solid rgba(214,174,98,0.34);flex:1;">
              <div style="font-size:13px;font-weight:900;color:#f3d58d;margin-bottom:7px;">凌烟阁八阶敕封官印一览</div>
              <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">
                ${TANG_HONOR_RANKS.map((rk) => {
                  const claimed = honorBd.claimedRank >= rk.rank;
                  const ready = !claimed && honorBd.totalPoints >= rk.minPoints;
                  return `
                    <div class="tang-card-hover ${ready ? 'tang-rank-ready' : ''}" style="padding:7px 8px;border-radius:8px;background:linear-gradient(180deg,${claimed ? 'rgba(42,32,26,0.96)' : ready ? 'rgba(72,38,24,0.88)' : 'rgba(22,17,19,0.9)'},rgba(15,11,13,0.98));border:1.5px solid ${claimed ? 'rgba(70,178,138,0.68)' : ready ? '#ecc97b' : 'rgba(214,174,98,0.2)'};display:flex;flex-direction:column;gap:3px;font-variant-numeric:tabular-nums;">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="tang-seal ${claimed ? 'jade' : ready ? 'crimson' : 'gold'}">${rk.sealGlyph}</span>
                        <span style="font-size:9.5px;font-weight:800;color:${claimed ? '#63cfa7' : ready ? '#f6dc96' : '#8c7b6b'};">${claimed ? '已受封' : ready ? '可晋阶!' : `${rk.minPoints}分`}</span>
                      </div>
                      <div style="font-size:11.5px;font-weight:900;color:${claimed || ready ? '#f6dc96' : '#9c8b78'};">${rk.name}</div>
                      <div style="font-size:9.5px;color:#63cfa7;">攻+${(rk.atkPct * 100).toFixed(1)}% 血+${(rk.hpPct * 100).toFixed(1)}% 速+${rk.spdFlat}</div>
                      <div style="font-size:9.5px;color:#c9b89c;">赏：${rk.rewardDesc}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      ${subTabBar}
      ${codexSubBar}
      <!-- Custom Squad Name & Wearable Achievement Title Bar -->
      <div style="margin-bottom:12px;padding:10px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(82,36,28,0.56),rgba(22,16,18,0.96));border:1.5px solid rgba(232,195,112,0.62);display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:13px;font-weight:900;color:#f3d58d;">五开战队名称：</span>
            <input id="input-squad-name" type="text" maxlength="14" value="${escapeHtml(state.squadName)}" style="padding:4px 9px;border-radius:7px;border:1.5px solid rgba(214,174,98,0.5);background:#151012;color:#f6dc96;font-size:12.5px;font-weight:900;width:170px;" />
            <button class="btn btn-sm btn-gold" id="btn-save-squad-name">改名</button>
          </div>
          <span style="font-size:12px;color:#e8c370;font-weight:800;">当前佩戴头衔：${state.equippedTitle ? `【${escapeHtml(stripUiEmoji(state.equippedTitle))}】` : '未佩戴（点击下方成就一键戴上！）'}</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
          <span style="font-size:11px;color:#c9b89c;font-weight:800;">头衔（显示在世界地图队长头顶）：</span>
          ${Array.from(new Set(['长安精锐五开', '盛唐无级别欧皇', ...state.achievements.map((a) => a.title)]))
            .slice(0, 12)
            .map((t) => {
              const worn = state.equippedTitle === t;
              return `<button class="btn btn-sm ${worn ? 'btn-gold' : ''}" data-equip-title="${escapeHtml(t)}" style="padding:2px 8px;font-size:10.5px;">${worn ? '✓ ' : ''}${escapeHtml(stripUiEmoji(t))}</button>`;
            })
            .join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:14px;font-variant-numeric:tabular-nums;">
        <div style="background:linear-gradient(135deg,rgba(82,36,28,0.58),rgba(22,16,18,0.95));border:1.5px solid rgba(232,195,112,0.72);border-radius:11px;padding:12px;text-align:center;">
          <div style="font-size:12px;color:#dfd0b6;">藏宝阁五开全号总估价</div>
          <div style="font-size:24px;font-weight:900;color:#f6dc96;margin-top:4px;">¥${grandTotal.toLocaleString()}</div>
        </div>
        <div style="background:rgba(25,18,20,0.92);border:1.5px solid var(--border-gold);border-radius:11px;padding:12px;text-align:center;">
          <div style="font-size:12px;color:#c9b89c;">武神坛最高称号</div>
          <div style="font-size:20px;font-weight:900;color:#63cfa7;margin-top:6px;">${escapeHtml(stripUiEmoji(rankName))}</div>
        </div>
        <div style="background:rgba(25,18,20,0.92);border:1.5px solid var(--border-gold);border-radius:11px;padding:12px;text-align:center;">
          <div style="font-size:12px;color:#c9b89c;">神兽召唤兽图鉴收集</div>
          <div style="font-size:22px;font-weight:900;color:#f3d58d;margin-top:4px;">${ownedSpecies.size} / ${Object.keys(PET_SPECIES).length} 种</div>
        </div>
      </div>

      <!-- Sprint 48: CBG 9-Bucket Asset Composition Stacked Bar (珍宝阁九维资产构成透视图!) -->
      ${(() => {
        const buckets = [
          { label: '召唤兽 / 血脉', val: totalPetVal + totalBloodlineVal, color: '#e08cb4' },
          { label: '军火装备', val: totalEqVal, color: '#6cb4d8' },
          { label: '灵饰', val: totalLsVal, color: '#f6dc96' },
          { label: '化圣 / 乾元', val: totalHuashengVal + totalQianyuanVal, color: '#e59a4a' },
          { label: '副本 / 功勋 / 印玺', val: totalSsjVal + totalDamingVal + totalDishaVal + totalZodiacVal + totalBiwuVal + totalChiefVal + totalHonorVal, color: '#d9a441' },
          { label: '仙童', val: totalChildVal, color: '#63cfa7' },
          { label: '四级法宝 / 阵法', val: totalT4Val + totalFormationVal, color: '#e8c370' },
          { label: '钟灵石', val: totalZhonglingVal, color: '#c78bd4' },
          { label: '器灵 / 铸魂', val: totalSpiritRingVal + totalWeaponSoulVal, color: '#b57ac4' },
          { label: '锦衣 / 典籍 / 世家等', val: totalCosVal + totalThemeVal + totalCardCodexVal + totalCaravanVal + totalCixinVal + totalClanVal + totalMiningVal + totalTomesVal + totalCookVal + totalElixirVal + totalAntiqueVal + totalRuneVal + totalSwornVal, color: '#46b28a' },
        ].filter((b) => b.val > 0);
        const safeTotal = Math.max(1, grandTotal);
        return `
          <div style="margin-bottom:13px;padding:10px 13px;border-radius:11px;background:rgba(20,15,17,0.94);border:1.5px solid rgba(214,174,98,0.42);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
              <span style="font-size:12.5px;font-weight:900;color:#f6dc96;font-variant-numeric:tabular-nums;">珍宝阁十维资产构成透视（每项估值精准加总 = ¥${grandTotal.toLocaleString()}）</span>
              <span style="font-size:11px;color:#b3a288;">悬停彩条查看各项资产占比</span>
            </div>
            <div style="display:flex;height:16px;border-radius:999px;overflow:hidden;background:#151012;border:1px solid rgba(214,174,98,0.32);box-shadow:inset 0 2px 5px rgba(0,0,0,0.65);">
              ${buckets
                .map((b) => {
                  const pct = ((b.val / safeTotal) * 100).toFixed(2);
                  return `<div style="width:${pct}%;background:${b.color};height:100%;transition:width 0.3s;" title="${b.label}：¥${b.val.toLocaleString()} (${Math.round((b.val / safeTotal) * 100)}%)"></div>`;
                })
                .join('')}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:7px;">
              ${buckets
                .map((b) => {
                  const pct = Math.round((b.val / safeTotal) * 100);
                  return `<span style="display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:800;color:#f4ead6;background:rgba(23,17,19,0.85);padding:2px 7px;border-radius:999px;border:1px solid ${b.color}66;"><span style="width:8px;height:8px;border-radius:50%;background:${b.color};display:inline-block;"></span>${b.label} <b style="color:${b.color};">¥${b.val.toLocaleString()}</b> (${pct}%)</span>`;
                })
                .join('')}
            </div>
          </div>
        `;
      })()}

      <!-- Sprint 20: 5-Axis Squad Pentagon Radar SVG + Panoramic Progress Rings & Achievement Milestone Vault -->
      ${(() => {
        const radar = computeSquadRadarMetrics(state);
        const totalAchPts = state.achievements.reduce((s, a) => s + a.points, 0);
        const claimed = state.claimedMilestones ?? [];
        const cx = 148;
        const cy = 122;
        const maxR = 82;
        const axes: Array<{ label: string; val: number; rawLabel: string; color: string }> = [
          { label: '物理爆发', val: radar.phys, rawLabel: `${radar.raw.phys}`, color: '#e66a5e' },
          { label: '法术群秒', val: radar.magic, rawLabel: `${radar.raw.magic}`, color: '#6cb4d8' },
          { label: '先手速度', val: radar.speed, rawLabel: `均${radar.raw.speed}`, color: '#f6dc96' },
          { label: '神兽实力', val: radar.pets, rawLabel: `${radar.raw.pets}`, color: '#d489c5' },
          { label: '气血坦度', val: radar.tank, rawLabel: `均${radar.raw.tank}`, color: '#63cfa7' },
        ];
        const ptFor = (idx: number, ratio: number) => {
          const ang = ((idx * 72 - 90) * Math.PI) / 180;
          return [cx + maxR * ratio * Math.cos(ang), cy + maxR * ratio * Math.sin(ang)];
        };
        const polyPts = axes.map((a, i) => ptFor(i, a.val / 100).map((n) => n.toFixed(1)).join(',')).join(' ');
        const ringGrid = [0.33, 0.66, 1.0]
          .map((r) => `<polygon points="${axes.map((_, i) => ptFor(i, r).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="rgba(214,174,98,0.26)" stroke-width="1"/>`)
          .join('');
        const guildSum = Object.values(state.guildSkills ?? {}).reduce((s, v) => s + (v ?? 0), 0);
        const rings = [
          { label: '神兽图鉴', cur: ownedSpecies.size, max: Object.keys(PET_SPECIES).length, color: '#6cb4d8' },
          { label: '十二天罡', cur: (state.stats.tianxingCleared ?? []).length, max: 12, color: '#f6dc96' },
          { label: '武神坛阶', cur: clearedTier, max: 5, color: '#d489c5' },
          { label: '帮派总级', cur: guildSum, max: 80, color: '#63cfa7' },
        ];
        return `
          <div style="display:grid;grid-template-columns:305px 1fr;gap:12px;margin-bottom:14px;align-items:stretch;">
            <div style="background:radial-gradient(circle at center,#281c1d 0%,#140f11 85%);border:1.5px solid rgba(214,174,98,0.52);border-radius:12px;padding:10px;text-align:center;box-shadow:inset 0 0 0 2px rgba(14,10,12,0.72);">
              <div style="font-size:12.5px;font-weight:900;color:#f3d58d;font-family:'KaiTi','STKaiti',serif;letter-spacing:0.6px;">五开战力五维雷达图</div>
              <svg width="286" height="236" viewBox="0 0 296 244" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
                <defs>
                  <radialGradient id="radarGoldFill" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#f6dc96" stop-opacity="0.44"/>
                    <stop offset="100%" stop-color="#b83228" stop-opacity="0.18"/>
                  </radialGradient>
                </defs>
                <circle class="svg-slow-spin" cx="${cx}" cy="${cy}" r="${maxR + 10}" fill="none" stroke="rgba(232,195,112,0.22)" stroke-width="1" stroke-dasharray="5 4"/>
                ${ringGrid}
                ${axes
                  .map((_, i) => {
                    const [x, y] = ptFor(i, 1);
                    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(214,174,98,0.26)" stroke-width="1"/>`;
                  })
                  .join('')}
                <polygon points="${polyPts}" fill="url(#radarGoldFill)" stroke="#f6dc96" stroke-width="2.4"/>
                <circle cx="${cx}" cy="${cy}" r="3" fill="#f6dc96" opacity="0.75"/>
                ${axes
                  .map((a, i) => {
                    const [vx, vy] = ptFor(i, a.val / 100);
                    const [lx, ly] = ptFor(i, 1.24);
                    return `
                      <circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="4.2" fill="${a.color}" stroke="#151012" stroke-width="1.4"/>
                      <text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" fill="${a.color}" font-size="10.5" font-weight="900">${a.label}</text>
                      <text x="${lx.toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="middle" fill="#dfd0b6" font-size="9.5" font-weight="800">${a.val}分</text>
                    `;
                  })
                  .join('')}
              </svg>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
                ${rings
                  .map((rg) => {
                    const pct = Math.min(100, Math.round((rg.cur / Math.max(1, rg.max)) * 100));
                    const dash = 138.2;
                    const offset = (dash * (1 - pct / 100)).toFixed(1);
                    return `
                      <div class="tang-card-hover" style="background:rgba(25,18,20,0.92);border:1px solid rgba(214,174,98,0.28);border-radius:11px;padding:7px 4px;text-align:center;">
                        <svg width="54" height="54" viewBox="0 0 54 54" style="display:block;margin:0 auto;">
                          <circle cx="27" cy="27" r="22" fill="none" stroke="rgba(42,32,31,0.9)" stroke-width="5"/>
                          <circle cx="27" cy="27" r="22" fill="none" stroke="${rg.color}" stroke-width="5" stroke-dasharray="${dash}" stroke-dashoffset="${offset}" stroke-linecap="round" transform="rotate(-90 27 27)"/>
                          <text x="27" y="30" text-anchor="middle" fill="#f4ead6" font-size="11" font-weight="900">${pct}%</text>
                        </svg>
                        <div style="font-size:11px;font-weight:900;color:${rg.color};margin-top:2px;">${rg.label}</div>
                        <div style="font-size:10px;color:#b3a288;">${rg.cur}/${rg.max}</div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <div style="padding:10px 12px;border-radius:11px;background:linear-gradient(135deg,rgba(78,38,22,0.44),rgba(20,15,17,0.96));border:1.5px solid rgba(232,195,112,0.62);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;flex-wrap:wrap;gap:6px;">
                  <span style="font-size:13px;font-weight:900;color:#f6dc96;">梦幻成就秀 · 里程碑豪礼宝箱（当前总成就：<b style="color:#63cfa7;">${totalAchPts} 点</b> · 已解锁 ${state.achievements.length} 项）</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;">
                  ${ACHIEVEMENT_MILESTONES.map((ms) => {
                    const isClaimed = claimed.includes(ms.points);
                    const canClaim = !isClaimed && totalAchPts >= ms.points;
                    return `
                      <div class="tang-card-hover ${canClaim ? 'tang-rank-ready' : ''}" style="padding:6px 5px;border-radius:9px;text-align:center;background:${canClaim ? 'rgba(136,84,22,0.42)' : 'rgba(20,15,17,0.9)'};border:1.5px solid ${isClaimed ? '#46b28a' : canClaim ? '#e8c370' : 'rgba(214,174,98,0.22)'};display:flex;flex-direction:column;align-items:center;gap:3px;font-variant-numeric:tabular-nums;">
                        <span class="tang-seal ${isClaimed ? 'jade' : canClaim ? 'crimson' : 'gold'}" style="width:24px;height:24px;border-radius:50%;font-size:12px;">勋</span>
                        <div style="font-size:10.5px;font-weight:900;color:${ms.color};">${ms.points}点成就</div>
                        <div style="font-size:9.5px;color:#dfd0b6;min-height:24px;line-height:1.25;">${ms.desc}</div>
                        <button class="btn btn-sm ${canClaim ? 'btn-gold' : ''}" data-claim-milestone="${ms.points}" ${!canClaim ? 'disabled' : ''} style="padding:2px 4px;font-size:10px;margin-top:auto;width:100%;">
                          ${isClaimed ? '✓ 已领' : canClaim ? '领取礼盒' : `差${ms.points - totalAchPts}点`}
                        </button>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      })()}

      <div style="font-size:13.5px;font-weight:900;color:#f3d58d;margin-bottom:8px;">全服召唤兽图鉴（16种神兽胚子 · 全员 512×512 高清盛唐画卷）</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;margin-bottom:14px;">
        ${Object.values(PET_SPECIES)
          .map((sp) => {
            const has = ownedSpecies.has(sp.id);
            return `
              <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(34,25,25,0.94),rgba(18,13,15,0.98));border:1.5px solid ${has ? 'rgba(232,195,112,0.68)' : 'rgba(214,174,98,0.2)'};border-radius:10px;padding:8px;text-align:center;">
                <div class="model-plinth-wrap" style="width:80px;height:78px;">
                  <span class="model-plinth-shadow" style="height:10px;"></span>
                  <img src="/assets/sprites/${sp.spriteKey}.png" style="position:relative;z-index:2;width:74px;height:74px;object-fit:contain;margin-bottom:2px;filter:${has ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.55))' : 'brightness(0.18) opacity(0.55)'};" />
                </div>
                <div style="font-size:12px;font-weight:900;color:${has ? '#f6dc96' : '#786858'};">${sp.name}</div>
                <div style="font-size:10px;color:${has ? '#63cfa7' : '#66584c'};font-weight:800;">${has ? '✓ 已收录' : '未收录'}</div>
              </div>
            `;
          })
          .join('')}
      </div>

      <div style="font-size:13.5px;font-weight:900;color:#f3d58d;margin-bottom:8px;">镇馆之宝 · 全号最高估价藏品</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
        <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(232,195,112,0.62);border-radius:11px;padding:10px;display:flex;align-items:center;gap:10px;">
          ${
            topPet
              ? `<div class="model-plinth-wrap" style="width:68px;height:68px;margin:0;flex-shrink:0;"><span class="model-plinth-shadow" style="height:9px;"></span><img src="/assets/sprites/${getPetSpriteKey(topPet)}.png" style="position:relative;z-index:2;width:64px;height:64px;object-fit:contain;margin-bottom:2px;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));" /></div>
                 <div><div style="font-size:11px;color:#e8c370;font-weight:800;">第一神宠</div><div style="font-size:14px;font-weight:900;color:#f6dc96;">${escapeHtml(topPet.name)} (${topPet.skills.length}技)</div><div style="font-size:13px;font-weight:900;color:#63cfa7;">¥${appraisePetCBG(topPet).toLocaleString()}</div></div>`
              : `<div style="color:#8c7b6b;">暂无召唤兽</div>`
          }
        </div>
        <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.46);border-radius:11px;padding:10px;display:flex;align-items:center;gap:10px;">
          ${
            topEq
              ? `${getEquipmentTileSvg(topEq, 58)}
                 <div><div style="font-size:11px;color:#c9b89c;font-weight:800;">第一神装</div><div style="font-size:14px;font-weight:900;color:#f6dc96;">${escapeHtml(topEq.name)}</div><div style="font-size:13px;font-weight:900;color:#63cfa7;">¥${appraiseEquipmentCBG(topEq).toLocaleString()}</div></div>`
              : `<div style="color:#8c7b6b;">暂无已鉴定装备</div>`
          }
        </div>
        <div class="tang-card-hover" style="background:linear-gradient(180deg,rgba(35,26,26,0.95),rgba(18,13,15,0.98));border:1.5px solid rgba(214,174,98,0.46);border-radius:11px;padding:10px;display:flex;align-items:center;gap:10px;">
          ${
            topLs
              ? `${getLingShiTileSvg(topLs, 58)}
                 <div><div style="font-size:11px;color:#c9b89c;font-weight:800;">第一灵饰</div><div style="font-size:14px;font-weight:900;color:#f6dc96;">${escapeHtml(topLs.name)}${topLs.isTripleSame ? '(三同)' : ''}</div><div style="font-size:13px;font-weight:900;color:#63cfa7;">¥${appraiseLingShiCBG(topLs).toLocaleString()}</div></div>`
              : `<div style="color:#8c7b6b;">快去打铁铺鉴定灵饰！</div>`
          }
        </div>
      </div>

      ${(() => {
        const activePetSet = new Set(state.heroes.map((h) => h.activePetUid).filter(Boolean));
        const listings: Array<{ kind: 'pet' | 'equip' | 'lingshi'; uid: string; title: string; thumb: string; rmb: number; silver: number }> = [];
        for (const p of state.pets) {
          if (activePetSet.has(p.uid)) continue;
          const rmb = appraisePetCBG(p);
          if (rmb >= 600) {
            listings.push({
              kind: 'pet',
              uid: p.uid,
              title: `${p.skills.length}技 ${p.name}`,
              thumb: `<div class="model-plinth-wrap" style="width:48px;height:48px;margin:0;"><span class="model-plinth-shadow" style="width:74%;height:8px;"></span><img src="/assets/sprites/${getPetSpriteKey(p)}.png" style="position:relative;z-index:2;width:44px;height:44px;object-fit:contain;margin-bottom:2px;" /></div>`,
              rmb,
              silver: Math.max(120000, Math.min(8000000, Math.round(rmb * 260))),
            });
          }
        }
        for (const e of state.equipments) {
          if (e.equippedBy || !e.identified) continue;
          const rmb = appraiseEquipmentCBG(e);
          if (rmb >= 500) {
            listings.push({
              kind: 'equip',
              uid: e.uid,
              title: `${e.level}级 ${e.name}`,
              thumb: getEquipmentTileSvg(e, 42),
              rmb,
              silver: Math.max(120000, Math.min(8000000, Math.round(rmb * 260))),
            });
          }
        }
        for (const l of lingshis) {
          if (l.equippedBy || !l.identified) continue;
          const rmb = appraiseLingShiCBG(l);
          if (rmb >= 600) {
            listings.push({
              kind: 'lingshi',
              uid: l.uid,
              title: `${l.level}级 ${l.name}${l.isTripleSame ? '(三同!)' : ''}`,
              thumb: getLingShiTileSvg(l, 42),
              rmb,
              silver: Math.max(120000, Math.min(8000000, Math.round(rmb * 260))),
            });
          }
        }
        listings.sort((a, b) => b.rmb - a.rmb);
        const topListings = listings.slice(0, 6);
        return `
          <div style="margin-top:14px;padding:12px 14px;border-radius:11px;background:linear-gradient(135deg,rgba(62,36,20,0.65),rgba(20,15,17,0.96));border:1.5px solid rgba(214,174,98,0.58);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">梦幻藏宝阁极速寄售行</span>
                <span class="tang-seal gold">可寄售 ${listings.length} 件</span>
              </div>
              <span style="font-size:11px;color:#dfd0b6;">仅展示未穿戴 / 未出战闲置极品，一键卖给全服豪门变现</span>
            </div>
            ${
              topListings.length === 0
                ? `<div style="font-size:12px;color:#b3a288;">暂无闲置极品可寄售（去八卦炼妖炉一车五连合，或长安打铁铺十连鉴定，闲置神货将自动陈列于此）</div>`
                : `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                    ${topListings
                      .map(
                        (it) => `
                      <div class="tang-card-hover" style="display:flex;align-items:center;gap:8px;padding:8px;border-radius:10px;background:rgba(20,15,17,0.94);border:1px solid rgba(214,174,98,0.38);">
                        ${it.thumb}
                        <div style="flex:1;min-width:0;">
                          <div style="font-size:11.5px;font-weight:900;color:#f4ead6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(it.title)}</div>
                          <div style="font-size:11px;color:#e8c370;font-weight:800;font-variant-numeric:tabular-nums;">估价 ¥${it.rmb.toLocaleString()}</div>
                          <button class="btn btn-sm btn-gold" data-cbg-sell="${it.kind}:${it.uid}" style="margin-top:3px;padding:2px 7px;font-size:10.5px;width:100%;">寄售 +${formatSilver(it.silver)}</button>
                        </div>
                      </div>
                    `
                      )
                      .join('')}
                  </div>`
            }
          </div>
        `;
      })()}

      ${(() => {
        const myPower = computeSquadPower(state);
        const combined = [
          ...SERVER_LEADERBOARD.map((x) => ({ ...x, isPlayer: false })),
          { rankTag: '本服玩家', server: '长安幻梦', squadName: state.squadName, power: myPower, title: rankName, isPlayer: true },
        ].sort((a, b) => b.power - a.power);
        const myRank = combined.findIndex((x) => x.isPlayer) + 1;
        return `
          <div style="margin-top:14px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span style="font-size:13.5px;font-weight:900;color:#f6dc96;">全服十大豪门战力天梯榜</span>
              <span class="tang-seal jade">当前第 #${myRank} 名</span>
              <span class="tang-seal gold" style="font-variant-numeric:tabular-nums;">战力 ${myPower.toLocaleString()}</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
              ${combined
                .map(
                  (row, idx) => `
                <div class="tang-card-hover" style="display:flex;align-items:center;justify-content:space-between;padding:7px 11px;border-radius:10px;background:${row.isPlayer ? 'linear-gradient(90deg,rgba(26,64,50,0.68),rgba(20,15,17,0.96))' : 'rgba(24,18,20,0.92)'};border:1.5px solid ${row.isPlayer ? '#46b28a' : idx < 3 ? 'rgba(232,195,112,0.52)' : 'rgba(214,174,98,0.18)'};">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                    <span class="tang-seal ${idx === 0 ? 'gold' : idx < 3 ? 'crimson' : ''}" style="font-size:10.5px;padding:1px 6px;min-width:28px;text-align:center;font-variant-numeric:tabular-nums;${idx >= 3 ? 'background:rgba(38,29,28,0.88);border-color:rgba(214,174,98,0.28);color:#b3a288;' : ''}">#${idx + 1}</span>
                    <div style="min-width:0;">
                      <div style="font-size:12px;font-weight:900;color:${row.isPlayer ? '#63cfa7' : '#f4ead6'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">[${row.server}] ${escapeHtml(row.squadName)}${row.isPlayer ? ' (你)' : ''}</div>
                      <div style="font-size:10px;color:#b3a288;">${escapeHtml(stripUiEmoji(row.title))}</div>
                    </div>
                  </div>
                  <span style="font-size:12.5px;font-weight:900;color:#f6dc96;flex-shrink:0;font-variant-numeric:tabular-nums;">${row.power.toLocaleString()}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      })()}
    `;
  }

  const renderSlotBox = (sl: EquipSlot) => {
    const eq = state.equipments.find((e) => e.uid === hero.equipment[sl]);
    if (!eq) {
      return `<div class="paperdoll-slot" data-open-modal="forge" title="点击去打铁铺打造${EQUIP_SLOTS[sl].label}">${EQUIP_SLOTS[sl].label}</div>`;
    }
    const isMythicSlot = eq.specialEffect === 'wujibie' || eq.level >= 160 || Boolean(eq.specialEffect && eq.stunt);
    const tip = `${eq.name} (${eq.level}级)${eq.stunt ? ` [${STUNTS[eq.stunt].name}]` : ''}${eq.specialEffect ? ` [${SPECIAL_EFFECTS[eq.specialEffect].name}]` : ''}`;
    const cornerTag = eq.specialEffect === 'wujibie' ? '无' : eq.level >= 160 ? '160' : eq.stunt && eq.specialEffect ? '双' : '';
    return `
      <div class="paperdoll-slot filled ${isMythicSlot ? 'mythic' : ''}" title="${escapeHtml(tip)}" data-open-modal="forge">
        ${cornerTag ? `<span class="slot-pip-tl ${eq.specialEffect === 'wujibie' ? 'crimson' : 'gold'}">${cornerTag}</span>` : ''}
        ${eq.gemLevel > 0 ? `<span class="slot-pip-br">+${eq.gemLevel}</span>` : ''}
        ${getEquipmentTileSvg(eq, 58)}
      </div>
    `;
  };

  const renderLsBox = (sl: LingShiSlot) => {
    const ls = lingshis.find((x) => x.uid === hero.lingshi?.[sl]);
    if (!ls) {
      return `<div class="paperdoll-slot" data-open-ls-forge="1" style="width:52px;height:52px;font-size:10px;" title="点击去鉴定${LINGSHI_SLOTS[sl].label}">${LINGSHI_SLOTS[sl].label}</div>`;
    }
    return `
      <div class="paperdoll-slot filled ${ls.isTripleSame ? 'mythic' : ''}" data-open-ls-forge="1" style="width:52px;height:52px;" title="${escapeHtml(ls.name)} (${ls.subAttrs.map((a) => LINGSHI_STAT_META[a.key].label).join('/')})">
        ${ls.isTripleSame ? `<span class="slot-pip-tl crimson">三</span>` : ''}
        ${ls.starLevel > 0 ? `<span class="slot-pip-br">+${ls.starLevel}</span>` : ''}
        ${getLingShiTileSvg(ls, 44)}
      </div>
    `;
  };

  return `
    ${subTabBar}
    <div style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${state.heroes
          .map(
            (h, i) => `
          <button class="btn btn-sm ${ui.squadHeroIndex === i ? 'btn-gold' : ''}" data-squad-hero="${i}" style="padding:4px 10px;">
            <span class="hero-tab-bust"><img src="/assets/sprites/${h.spriteKey}.png" /></span>
            <span>${i + 1}. ${escapeHtml(h.name)}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="tang-subtabs">
        <button class="tang-subtab-btn ${state.activePreset !== 'boss' ? 'active' : ''}" data-apply-preset="farm" title="一键切换天覆阵 + 全队 AOE 秒怪技能 + 抓鬼速刷法宝！">抓鬼全秒套</button>
        <button class="tang-subtab-btn ${state.activePreset === 'boss' ? 'active' : ''}" data-apply-preset="boss" title="一键切换虎翼阵 + 失心点杀/化生推血 + 金甲斗篷玄火塔抗压法宝！">武神坛抗压套</button>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:396px 1fr;gap:15px;">
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="paperdoll-layout">
          <div style="display:flex;flex-direction:column;gap:10px;">${leftSlots.map(renderSlotBox).join('')}</div>
          <div class="paperdoll-pedestal">
            ${(() => {
              const wGlow = getHeroWeaponGlow(hero, state.equipments);
              const dye = PET_DYES[hero.dye ?? 'none'] ?? PET_DYES.none;
              const costumeDef = state.activeCostume && state.activeCostume !== 'none' ? LIMITED_COSTUMES[state.activeCostume] : null;
              const orbitColor =
                wGlow === 'mythic_wjb'
                  ? '#f6dc96'
                  : wGlow === 'dragon160'
                  ? '#d489c5'
                  : wGlow === 'gold150'
                  ? '#e8c370'
                  : wGlow === 'cyan130'
                  ? '#6cb4d8'
                  : null;
              const glowSeal =
                wGlow === 'mythic_wjb'
                  ? `<span class="tang-seal crimson">无级别光武</span>`
                  : wGlow === 'dragon160'
                  ? `<span class="tang-seal gold">160龙魂光武</span>`
                  : wGlow === 'gold150'
                  ? `<span class="tang-seal gold">150金焰光武</span>`
                  : wGlow === 'cyan130'
                  ? `<span class="tang-seal jade">130青蓝光武</span>`
                  : '';
              const badgeRow =
                glowSeal || costumeDef
                  ? `<div style="display:flex;gap:4px;align-items:center;justify-content:center;flex-wrap:wrap;margin-bottom:4px;">${glowSeal}${costumeDef ? `<span class="tang-seal gold">${escapeHtml(costumeDef.name)}</span>` : ''}</div>`
                  : '';
              return `
                ${badgeRow}
                <div class="paperdoll-hero-stage">
                  <div class="paperdoll-hero-halo" style="border-color:${dye.cssColor}66;"></div>
                  ${orbitColor ? `<div class="paperdoll-weapon-orbit" style="color:${orbitColor};border-color:${orbitColor}88;"></div>` : ''}
                  <div class="paperdoll-hero-plinth" style="border-color:${orbitColor ?? dye.cssColor}77;${wGlow === 'mythic_wjb' || wGlow === 'dragon160' ? `box-shadow:0 0 14px ${orbitColor}44;` : ''}"></div>
                  <img class="paperdoll-hero-img" src="/assets/sprites/${hero.spriteKey}.png" alt="${escapeHtml(hero.name)}" />
                </div>
              `;
            })()}
            <div style="font-size:15.5px;font-weight:900;color:#f6dc96;margin-top:4px;">${escapeHtml(hero.name)} · ${hero.schoolName}</div>
            <div style="font-size:11.5px;color:#c9b89c;">Lv.${hero.level} · 修炼 ${hero.cultivation}/20级</div>
            <div style="display:flex;align-items:center;justify-content:center;gap:5px;margin-top:6px;">
              <span style="font-size:10px;color:#d8c29a;font-weight:800;">披帛彩果</span>
              ${(Object.values(PET_DYES))
                .map(
                  (d) => `
                <button class="dye-swatch ${(hero.dye ?? 'none') === d.id ? 'active' : ''}" data-dye-hero="${hero.id}:${d.id}" style="width:17px;height:17px;background:${d.cssColor};" title="披帛彩果·${d.name}${d.price > 0 ? ` (${formatSilver(d.price)})` : ''}"></button>
              `
                )
                .join('')}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">${rightSlots.map(renderSlotBox).join('')}</div>
        </div>

        <!-- 4-Slot LingShi + 2-Slot Fabao Visual Bar right under Paper-Doll (crisp single row!) -->
        <div style="display:flex;justify-content:center;gap:6px;flex-wrap:nowrap;">
          ${lsSlotOrder.map(renderLsBox).join('')}
          ${[0, 1]
            .map((slotIdx) => {
              const fid = (hero.fabao ?? [])[slotIdx];
              if (!fid) {
                return `<div class="paperdoll-slot" data-squad-tab="fabao" style="width:52px;height:52px;font-size:10px;" title="点击前往法宝殿佩戴经典法宝">法宝${slotIdx + 1}</div>`;
              }
              return `<div class="paperdoll-slot filled" data-squad-tab="fabao" style="width:52px;height:52px;" title="${FABAOS[fid].name} (第${fbLevels[fid] ?? 1}层)：${escapeHtml(FABAOS[fid].desc)}"><span class="slot-pip-br">${fbLevels[fid] ?? 1}层</span>${getFabaoIconSvg(fid, 44)}</div>`;
            })
            .join('')}
        </div>

        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-sm btn-gold" id="btn-bulk-cult-all" ${state.heroes.every((h) => h.cultivation >= 20) ? 'disabled' : ''} title="一键为五开全员未满 20 级的角色同时点修 +1 级！">
            全队点修+1
          </button>
          <button class="btn btn-sm" id="btn-upgrade-cult" ${hero.cultivation >= 20 ? 'disabled' : ''}>
            单人点修 ${hero.cultivation}→${hero.cultivation + 1} (${formatSilver(cultCost)})
          </button>
          <button class="btn btn-sm" id="btn-squad-boost-lv" ${hero.level >= 155 ? 'disabled' : ''} title="消耗30万银两，五开全队立即提升5级并获得25点潜力点！">
            飞升+5级 (30万)
          </button>
          ${(() => {
            const totalPts = state.heroes.reduce((s, h) => s + h.unspentPoints, 0);
            return `<button class="btn btn-sm" id="btn-bulk-alloc-stats" ${totalPts <= 0 ? 'disabled' : ''} title="按各门派武神坛经典配点一键分配全队全部潜力点！">一键加点 (${totalPts})</button>`;
          })()}
          <select id="sel-hero-autoskill" class="btn btn-sm" style="background:#1c1415;color:#f3d58d;">
            ${SCHOOL_SKILL_IDS[hero.school]
              .map((sid) => `<option value="${sid}" ${hero.autoAction.skillId === sid ? 'selected' : ''}>挂机：${HERO_SKILLS[sid].name}</option>`)
              .join('')}
          </select>
        </div>

        <!-- Transformation Cards Selector (变身卡系统!) -->
        <div style="background:rgba(24,18,19,0.92);border:1px solid rgba(214,174,98,0.38);border-radius:11px;padding:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
            <span style="font-size:12px;font-weight:900;color:#f3d58d;">变身卡加持（点击即变，永久生效）</span>
            <span class="tang-seal gold">五开变身</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            ${(Object.values(TRANSFORM_CARDS))
              .filter((c) => c.id !== 'none')
              .map(
                (c) => `
              <button class="tcard-btn ${(hero.transformCard ?? 'none') === c.id ? 'active' : ''}" data-apply-tcard="${c.id}" title="${escapeHtml(c.desc)}">
                <img src="/assets/sprites/${c.spriteKey}.png" style="width:36px;height:36px;object-fit:contain;" />
                <span style="font-size:10.5px;font-weight:800;color:#f4ead6;">${c.name}</span>
                <span style="font-size:9.5px;color:#b3a288;">${formatSilver(c.price)}</span>
              </button>
            `
              )
              .join('')}
            <button class="tcard-btn" id="btn-auto-transform-cards" style="border-color:rgba(232,195,112,0.72);background:linear-gradient(155deg,rgba(98,42,24,0.62),rgba(20,14,16,0.96));" title="五开全员一键贴上各自门派武神坛最优变身卡（打包优惠仅 24 万！）">
              <span class="tang-seal gold" style="margin:6px 0 4px;">打包最优</span>
              <span style="font-size:10.5px;font-weight:900;color:#f6dc96;">一键五开贴卡</span>
              <span style="font-size:9.5px;color:#63cfa7;">24万打包</span>
            </button>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-variant-numeric:tabular-nums;">
          <div style="background:rgba(24,18,19,0.92);border:1px solid rgba(214,174,98,0.42);border-radius:11px;padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-weight:900;color:#f3d58d;font-family:'KaiTi','STKaiti',serif;font-size:14px;">实时战斗面板</span>
              <span class="tang-seal gold" style="font-size:9.5px;">Lv.${hero.level}</span>
            </div>
            <div class="hero-stat-grid">
              <div class="hero-stat-cell"><span>气血</span><b style="color:#63cfa7;">${comp.combat.maxHp.toLocaleString()}</b></div>
              <div class="hero-stat-cell"><span>魔法</span><b style="color:#7ac4e6;">${comp.combat.maxMp.toLocaleString()}</b></div>
              <div class="hero-stat-cell"><span>物伤</span><b style="color:#f6dc96;">${comp.combat.atk.toLocaleString()}</b></div>
              <div class="hero-stat-cell"><span>法伤</span><b style="color:#8ecae6;">${comp.combat.matk.toLocaleString()}</b></div>
              <div class="hero-stat-cell"><span>物防</span><b style="color:#f4ead6;">${comp.combat.def.toLocaleString()}</b></div>
              <div class="hero-stat-cell"><span>法防</span><b style="color:#f4ead6;">${comp.combat.mdef.toLocaleString()}</b></div>
              <div class="hero-stat-cell"><span>速度</span><b style="color:#63cfa7;">${comp.combat.spd}</b></div>
              <div class="hero-stat-cell"><span>暴击</span><b style="color:#f3c284;">${Math.round(comp.combat.critRate * 100)}%</b></div>
            </div>
            ${
              comp.activeSets.length > 0
                ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;padding-top:7px;border-top:1px solid rgba(214,174,98,0.18);">${comp.activeSets
                    .map(
                      (s) => `<span class="tang-seal gold" style="padding:2px 7px;font-family:inherit;">${s.name} (${s.count}件 · ${s.tier}阶)</span>`
                    )
                    .join('')}</div>`
                : ''
            }
          </div>

          <div style="background:rgba(24,18,19,0.92);border:1px solid rgba(214,174,98,0.38);border-radius:11px;padding:12px;">
            <div style="font-weight:900;color:#f3d58d;margin-bottom:6px;">潜力分配 (${hero.unspentPoints})</div>
            ${(Object.keys(STAT_LABELS) as Array<keyof BaseStats>)
              .map(
                (k) => `
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#dfd0b6;margin-bottom:3px;">
                <span>${STAT_LABELS[k]} <b style="color:#f4ead6;">${comp.totalStats[k]}</b></span>
                <div style="display:flex;gap:4px;">
                  <button class="btn btn-sm" data-add-stat="${k}:1" ${hero.unspentPoints < 1 ? 'disabled' : ''} style="padding:1px 7px;">+1</button>
                  <button class="btn btn-sm" data-add-stat="${k}:5" ${hero.unspentPoints < 5 ? 'disabled' : ''} style="padding:1px 7px;">+5</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Sprint 33: Chang'an Palace Temporary Attribute Talismans (六道皇宫临时属性符) -->
        ${(() => {
          const tb = state.tempBuffs ?? { tier: 0, battlesLeft: 0 };
          const isOn = tb.battlesLeft > 0 && tb.tier > 0;
          return `
            <div style="background:linear-gradient(135deg,rgba(62,32,24,0.52),rgba(20,15,17,0.96));border:1px solid rgba(214,174,98,0.44);border-radius:11px;padding:9px 11px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:7px;">
                <div style="display:flex;align-items:center;gap:7px;">
                  <span style="font-size:12.5px;font-weight:900;color:#f3d58d;">皇宫临时属性符</span>
                  <span class="tang-seal ${isOn ? 'jade' : 'crimson'}">${isOn ? `${tb.tier}级·剩${tb.battlesLeft}场` : '未打符'}</span>
                </div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;">
                  <button class="btn btn-sm" data-apply-talismans="150" ${state.inventory.silver < 120000 ? 'disabled' : ''} style="padding:2px 8px;font-size:10.5px;">150满符 (12万)</button>
                  <button class="btn btn-sm" data-apply-talismans="186" ${state.inventory.silver < 260000 ? 'disabled' : ''} style="padding:2px 8px;font-size:10.5px;">186满符 (26万)</button>
                  <button class="btn btn-sm ${state.autoRenewTalismans ? 'btn-jade' : ''}" data-toggle-auto-talismans="1" style="padding:2px 8px;font-size:10.5px;" title="耗尽时自动续满 10 场 186 临时符 (26万)">${state.autoRenewTalismans ? '自动续符:开' : '自动续符:关'}</button>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;">
                ${TEMP_TALISMANS.map(
                  (tm) => `
                  <div style="padding:4px 2px;border-radius:7px;text-align:center;background:rgba(16,12,14,0.88);border:1px solid ${isOn ? 'rgba(214,174,98,0.44)' : 'rgba(182,166,140,0.2)'};" title="${tm.schoolTag} · ${tm.name}">
                    <div style="display:flex;justify-content:center;">${getTalismanIconSvg(tm.id, isOn, 30)}</div>
                    <div style="font-size:9.5px;font-weight:800;color:${isOn ? '#f3d58d' : '#8c7b6b'};margin-top:2px;">${tb.tier === 150 ? tm.val150 : tm.val186}</div>
                  </div>
                `
                ).join('')}
              </div>
            </div>
          `;
        })()}

        <!-- 奇经八脉 · 门派经脉星图 -->
        <div style="background:rgba(24,18,19,0.92);border:1px solid rgba(214,174,98,0.38);border-radius:11px;padding:10px;">
          ${(() => {
            const remM = getRemainingMeridiansCost(state);
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:7px;flex-wrap:wrap;">
                <div style="font-size:12.5px;font-weight:900;color:#f3d58d;">${hero.schoolName} · 奇经八脉（永久实战神技）</div>
                <button class="btn btn-sm ${remM.remainingNodes > 0 ? 'btn-gold' : ''}" id="btn-unlock-all-meridians" ${remM.remainingNodes === 0 || state.inventory.silver < remM.discountedCost ? 'disabled' : ''} style="padding:2px 8px;font-size:10.5px;">
                  ${remM.remainingNodes === 0 ? '✓ 五开全脉贯通' : `五开一键全通 (${remM.remainingNodes}脉 · ${formatSilver(remM.discountedCost)})`}
                </button>
              </div>
            `;
          })()}
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            ${SCHOOL_MERIDIAN_IDS[hero.school]
              .map((mid) => {
                const m = MERIDIANS[mid];
                const unlocked = (hero.meridians ?? []).includes(mid);
                return `
                  <button class="tcard-btn ${unlocked ? 'active' : ''}" data-unlock-meridian="${mid}" style="padding:8px 7px;text-align:center;" title="${escapeHtml(m.desc)}">
                    <span style="width:28px;height:28px;border-radius:50%;background:${unlocked ? 'rgba(34,88,68,0.85)' : 'rgba(42,30,28,0.92)'};border:1.5px solid ${unlocked ? '#63cfa7' : 'rgba(232,195,112,0.58)'};display:inline-flex;align-items:center;justify-content:center;font-family:'KaiTi','STKaiti',serif;font-size:13.5px;font-weight:900;color:${unlocked ? '#e9fbf4' : '#f6dc96'};">${m.name.slice(0, 1)}</span>
                    <span style="font-size:12px;font-weight:900;color:${unlocked ? '#63cfa7' : '#f6dc96'};">${m.name}</span>
                    <span style="font-size:9.5px;color:#dfd0b6;line-height:1.35;max-height:2.7em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-clamp:2;overflow:hidden;">${escapeHtml(m.desc)}</span>
                    <span style="font-size:10px;font-weight:800;color:${unlocked ? '#63cfa7' : '#e8c370'};margin-top:2px;">${unlocked ? '✓ 已打通' : formatSilver(m.costSilver)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div style="background:rgba(24,18,19,0.92);border:1px solid rgba(214,174,98,0.38);border-radius:11px;padding:11px 12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
            <span style="font-weight:900;color:#f3d58d;font-size:12.5px;">成就勋章 (${state.achievements.length}) · 抓鬼${state.stats.zhuaguiCompleted ?? 0}环 · 最高${state.stats.maxPetSkillsRolled}技 · 无级别${state.stats.wujibieCount}</span>
            <div style="display:flex;gap:5px;">
              <button class="btn btn-sm" id="btn-export-save" title="导出完整五开存档 JSON 文件">导出存档</button>
              <button class="btn btn-sm" id="btn-import-save" title="导入之前备份的 JSON 存档">导入存档</button>
              <button class="btn btn-sm btn-crimson" id="btn-reset-save">重置</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:7px;max-height:192px;overflow-y:auto;">
            ${
              state.achievements.length === 0
                ? `<div style="color:#8c7b6b;font-size:12px;">快去抓鬼十环、挖宝、炼妖、十连鉴定解锁金色成就勋章！</div>`
                : state.achievements
                    .map(
                      (a) => `
                  <div style="background:linear-gradient(160deg,rgba(44,30,27,0.94),rgba(19,14,16,0.97));border:1px solid rgba(214,174,98,0.48);border-radius:9px;padding:7px 10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:5px;">
                      <span style="font-weight:900;color:#f6dc96;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(stripUiEmoji(a.title))}</span>
                      <span class="tang-seal gold" style="font-size:9.5px;">+${a.points}</span>
                    </div>
                    <div style="font-size:10.5px;color:#cbbba0;margin-top:3px;line-height:1.35;">${escapeHtml(stripUiEmoji(a.desc))}</div>
                  </div>
                `
                    )
                    .join('')
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// Event Wiring
// ============================================================

function bindHudAndModalEvents(): void {
  document.getElementById('btn-toggle-bgm')?.addEventListener('click', () => {
    sfx.toggleBgm();
    renderHudAndModal();
  });
  document.getElementById('btn-toggle-sfx')?.addEventListener('click', () => {
    sfx.muted = !sfx.muted;
    renderHudAndModal();
  });

  document.querySelectorAll<HTMLElement>('[data-avatar-hero]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.avatarHero);
      sfx.click();
      if (ui.mode === 'battle') {
        ui.selectedSlotIndex = idx;
        ui.commandingKind = 'hero';
        syncDefaultPendingActionForActor();
        const actor = getCurrentCommandActor();
        battleStage?.setSelection(actor?.battleId ?? null, ui.selectedTargetId);
        renderHudAndModal();
      } else {
        ui.squadHeroIndex = idx;
        ui.activeModal = 'squad';
        renderHudAndModal();
      }
    });
  });

  // World HUD controls
  document.getElementById('btn-toggle-incense')?.addEventListener('click', () => {
    state.incenseEnabled = !(state.incenseEnabled !== false);
    worldStage?.setIncenseEnabled(state.incenseEnabled);
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-toggle-fly')?.addEventListener('click', () => {
    state.flyingMount = !state.flyingMount;
    worldStage?.setFlyingMount(Boolean(state.flyingMount));
    sfx.magic('buff');
    showAchievementToast(
      state.flyingMount ? '☁️ 召唤金色飞行祥云！' : '🚶 降落步行模式',
      state.flyingMount ? '五开全队踏云飞驰，大地图奔跑速度大幅提升 +55%！' : '已收回祥云坐骑',
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-cycle-time')?.addEventListener('click', () => {
    const order: TimeOfDay[] = ['day', 'sunset', 'night'];
    const cur = state.timeOfDay ?? 'day';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    state.timeOfDay = next;
    worldStage?.setTimeOfDay(next);
    sfx.click();
    showAchievementToast(
      next === 'night' ? '🌙 盛唐子夜 · 灯火萤火虫' : next === 'sunset' ? '🌇 酉时晚霞 · 暮色长安' : '☀️ 辰时白昼 · 晴空万里',
      next === 'night' ? '暖灯晕与流萤亮起！夜间无【高级夜战】的物理宝宝伤害降低 10%' : '大地图实时光影已切换！',
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-track-zhuagui')?.addEventListener('click', () => flyAndHuntCurrentZhuagui());
  document.getElementById('btn-toggle-quest-scroll')?.addEventListener('click', () => {
    ui.questScrollCollapsed = !ui.questScrollCollapsed;
    sfx.click();
    renderHudAndModal();
  });
  document.getElementById('btn-toggle-world-drawer')?.addEventListener('click', () => {
    ui.worldDrawerOpen = !ui.worldDrawerOpen;
    if (!ui.worldDrawerOpen) ui.emoteMenuOpen = false;
    sfx.click();
    renderHudAndModal();
  });
  document.getElementById('btn-start-escort')?.addEventListener('click', () => {
    state.escortTask = generateEscortTask('gold');
    sfx.innerCoreChime();
    if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
    showAchievementToast(
      '🚚 郑镖头派发【五级黄金镖】！',
      `队长已升起金色【镖】旗！护送至【${state.escortTask.receiverName}】，点击「飞交镖」瞬移直达！`,
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-fly-deliver-escort')?.addEventListener('click', () => {
    const et = state.escortTask;
    if (!et) return;
    sfx.portal();
    ui.activeModal = null;
    ui.worldMap = et.targetMap;
    if (worldStage && ui.mode === 'world') {
      worldStage.loadMap(et.targetMap, state);
      worldStage.commandWalkTo(et.x, et.y, { type: 'deliver_escort' });
    }
    renderHudAndModal();
  });
  document.getElementById('btn-start-bandit-raid')?.addEventListener('click', () => {
    startChanganBanditRaid(state);
    sfx.portal();
    ui.worldMap = 'changan';
    if (worldStage && ui.mode === 'world') {
      worldStage.loadMap('changan', state);
      worldStage.playSquadCelebration('🚨 帮派强盗入侵长安！速速清剿！');
    }
    pushServerBroadcast('全服红警 · 强盗袭城', `🚨 大批帮派强盗正大举袭扰长安城！请「${state.squadName}」速回长安清剿全部 3 伙贼寇！`, true);
    showAchievementToast('🚨 帮派强盗入侵长安城！', '3 伙红警强盗已现身 2.5D 长安街头！点击强盗或「瞬移清剿」立赢 140 灵饰 + 高级红书！', 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-fly-bandit-raid')?.addEventListener('click', () => {
    if (!state.banditRaid?.active || state.banditRaid.raiders.length === 0) return;
    sfx.portal();
    ui.activeModal = null;
    ui.worldMap = 'changan';
    if (worldStage && ui.mode === 'world') {
      worldStage.loadMap('changan', state);
      worldStage.autoNavigateToBanditRaider();
    }
    renderHudAndModal();
  });
  document.getElementById('btn-summon-zodiac')?.addEventListener('click', () => {
    const z = summonZodiacSpiritOnWorld(state);
    sfx.jackpotFanfare();
    if (worldStage && ui.mode === 'world') {
      worldStage.loadMap(ui.worldMap, state);
      worldStage.launchFireworksShow(3);
      worldStage.playSquadCelebration(`${z.icon} 十二生肖 · ${z.name} 降临！`);
    }
    showAchievementToast(`🌟 十二生肖降世 · ${z.name}！`, `【${z.title}】已带着紫金星阵现身 2.5D 地图！点击星宿或点上方按钮立即开战！`, 0);
    pushServerBroadcast('十二生肖天降星宿', `🌟 紫气降临！【${z.icon} ${z.name}】已空降【${WORLD_MAPS[ui.worldMap].name}】，请「${state.squadName}」速速斩星夺宝！`, true);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-fight-active-zodiac')?.addEventListener('click', () => {
    if (!state.activeZodiacIndex) summonZodiacSpiritOnWorld(state);
    sfx.click();
    enterBattleMode('zodiac_spirit');
  });
  document.querySelectorAll<HTMLElement>('[data-stars-tab-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.starsTabSubMode = btn.dataset.starsTabSubmode as 'tianxing' | 'zodiac' | 'disha7';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-select-disha-star]').forEach((node) => {
    node.addEventListener('click', () => {
      ui.selectedDishaStar = Number(node.dataset.selectDishaStar ?? 1);
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-modal-summon-next-zodiac')?.addEventListener('click', () => {
    const z = summonZodiacSpiritOnWorld(state);
    ui.activeModal = null;
    sfx.jackpotFanfare();
    if (worldStage && ui.mode === 'world') {
      worldStage.loadMap(ui.worldMap, state);
      worldStage.launchFireworksShow(3);
      worldStage.playSquadCelebration(`${z.icon} 天降生肖 · ${z.name}！`);
    }
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-fight-zodiac]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.fightZodiac ?? 1);
      summonZodiacSpiritOnWorld(state, idx);
      sfx.click();
      enterBattleMode('zodiac_spirit');
    });
  });
  document.getElementById('btn-toggle-zhuagui-loop')?.addEventListener('click', () => {
    ui.autoZhuaguiLoop = !ui.autoZhuaguiLoop;
    sfx.click();
    renderHudAndModal();
    if (ui.autoZhuaguiLoop) flyAndHuntCurrentZhuagui();
  });
  document.querySelectorAll<HTMLElement>('[data-treasure-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.treasureTab = btn.dataset.treasureTab as AppUiState['treasureTab'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-estate-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.estateSubMode = btn.dataset.estateSubmode as 'courtyard' | 'kitchen' | 'pillfurnace';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-brew-one-elixir')?.addEventListener('click', () => {
    try {
      const res = brewTangElixir(state);
      ui.lastElixirMsg = res.summary;
      if (res.isNewFormula || res.completedApothecary) sfx.jackpotFanfare();
      else sfx.innerCoreChime();
      showAchievementToast(`🌿 丹成 · ${res.elixir.name}！`, res.summary, res.completedApothecary ? 4 : res.isNewFormula ? 1 : 0);
      unlockAchievement('ach_elixir_first', '百草谷初试炼丹', '在太上老君八卦丹房亲手炼成第一味盛唐传世三药！', 1);
      if (res.completedApothecary) {
        unlockAchievement('ach_elixir_master', '三界药王丹尊', '集齐太上老君八卦丹房全部 6 味经典仙丹，激活每回合+4%回春！', 5);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-brew-elixir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.brewElixir as ElixirId;
      try {
        const res = brewTangElixir(state, id);
        ui.lastElixirMsg = res.summary;
        if (res.isNewFormula || res.completedApothecary) sfx.jackpotFanfare();
        else sfx.innerCoreChime();
        unlockAchievement('ach_elixir_first', '百草谷初试炼丹', '在太上老君八卦丹房亲手炼成第一味盛唐传世三药！', 1);
        if (res.completedApothecary) {
          unlockAchievement('ach_elixir_master', '三界药王丹尊', '集齐太上老君八卦丹房全部 6 味经典仙丹，激活每回合+4%回春！', 5);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-brew-grand-cauldron')?.addEventListener('click', () => {
    try {
      const res = brewGrandElixirCauldron(state);
      ui.lastElixirMsg = res.summary;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(4);
        worldStage.playSquadCelebration('🌿 太上八卦丹炉六味齐成 · 药王回春！');
      }
      showAchievementToast('🌿 三界药王丹尊 · 六味仙丹圆满！', `${res.summary} 当前总战力飙升至 ${res.powerAfter.toLocaleString()}！`, 5);
      unlockAchievement('ach_elixir_first', '百草谷初试炼丹', '在太上老君八卦丹房亲手炼成第一味盛唐传世三药！', 1);
      unlockAchievement('ach_elixir_master', '三界药王丹尊', '集齐太上老君八卦丹房全部 6 味经典仙丹，激活每回合+4%回春！', 5);
      pushServerBroadcast('三界药王丹尊', `丹香满长安！「${state.squadName}」在太上八卦丹房炼成六味传世仙丹，激活战斗每回合回春光环（估价 +¥19,000）！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-cook-one-dish')?.addEventListener('click', () => {
    try {
      const res = cookTangDish(state);
      ui.lastCookingMsg = res.summary;
      if (res.isNewRecipe || res.completedCodex) sfx.jackpotFanfare();
      else sfx.innerCoreChime();
      showAchievementToast(`${res.dish.icon} 出锅 · ${res.dish.name}！`, res.summary, res.completedCodex ? 4 : res.isNewRecipe ? 1 : 0);
      unlockAchievement('ach_cooking_first', '长安初试掌勺', '在盛唐百味烹饪灶台亲手烹制出第一道梦幻珍馐！', 1);
      if (res.completedCodex) {
        unlockAchievement('ach_cooking_master', '长安御膳大厨宗师', '集齐盛唐百味坊全部 6 道经典梦幻御膳名菜图鉴！', 4);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-cook-grand-banquet')?.addEventListener('click', () => {
    try {
      const res = hostGrandBanquet(state);
      ui.lastCookingMsg = res.summary;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(5);
        worldStage.playSquadCelebration('👑 五开满汉全席开席 · 战力飞升！');
      }
      showAchievementToast('👑 盛唐五开满汉全席圆满！', `${res.summary} 当前总战力飙升至 ${res.powerAfter.toLocaleString()}！`, 4);
      unlockAchievement('ach_cooking_first', '长安初试掌勺', '在盛唐百味烹饪灶台亲手烹制出第一道梦幻珍馐！', 1);
      unlockAchievement('ach_cooking_master', '长安御膳大厨宗师', '集齐盛唐百味坊全部 6 道经典梦幻御膳名菜图鉴！', 4);
      pushServerBroadcast('长安御膳大厨', `香飘十里！「${state.squadName}」在长安豪宅摆下【五开满汉全席】，6 道盛唐名菜齐聚一堂，估价暴涨 +¥15,000！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-cook-dish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dishId = btn.dataset.cookDish as CookingDishId;
      try {
        const res = cookTangDish(state, dishId);
        ui.lastCookingMsg = res.summary;
        sfx.innerCoreChime();
        showAchievementToast(`${res.dish.icon} 重烹 · ${res.dish.name}`, res.summary, 0);
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-estate-tree')?.addEventListener('click', () => {
    state.estate = state.estate ?? { fengshuiLevel: 1, treeStage: 0, treesHarvested: 0, elixirClaimedCount: 0 };
    if (state.estate.treeStage === 0) {
      if (state.inventory.silver < 50000) {
        showAchievementToast('银两不足', '栽种摇钱树苗需要 5 万银两', 0);
        return;
      }
      state.inventory.silver -= 50000;
      state.estate.treeStage = 1;
      ui.lastEstateMessage = '🌱 摇钱树苗已种入紫气庭院，快浇灵泉吧！';
      sfx.magic('heal');
    } else if (state.estate.treeStage === 1) {
      state.estate.treeStage = 2;
      ui.lastEstateMessage = '💧 浇灌灵泉后枝繁叶茂，再施一次仙露即可挂满金元宝！';
      sfx.magic('water');
    } else if (state.estate.treeStage === 2) {
      state.estate.treeStage = 3;
      ui.lastEstateMessage = '✨ 金果满枝！快点击【摇动摇钱树】降下漫天元宝雨！';
      sfx.innerCoreChime();
    } else {
      const res = harvestMoneyTree(state);
      ui.lastEstateMessage = res.summary;
      if (res.jackpot) {
        sfx.jackpotFanfare();
        pushServerBroadcast('豪宅摇钱树', `紫气临门！「${state.squadName}」在长安豪宅摇出早熟大丰收：${res.summary}`, true);
        if (ui.mode === 'world') worldStage?.launchFireworksShow(5);
      } else {
        sfx.achievement();
      }
      showAchievementToast(res.jackpot ? '🌟 摇钱树特大丰收！' : '💰 摇钱树元宝雨！', res.summary, res.jackpot ? 2 : 0);
      if (state.estate.treesHarvested === 1) {
        unlockAchievement('ach_money_tree', '摇钱树发财户', '在长安紫气豪宅庭院成功收获第一棵摇钱树！', 2);
      }
    }
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-estate-elixir')?.addEventListener('click', () => {
    state.estate = state.estate ?? { fengshuiLevel: 1, treeStage: 1, treesHarvested: 0, elixirClaimedCount: 0 };
    state.estate.elixirClaimedCount += 1;
    state.inventory.silver += 120000;
    state.inventory.enhanceStones += 5;
    for (const h of state.heroes) h.exp += 80000;
    ui.lastEstateMessage = `🔥 八卦丹炉收丹成功！全队 +8万经验 + 12万银两 + 5 强化石！`;
    addDailyActivity(state, 10);
    sfx.magic('buff');
    showAchievementToast('🔥 八卦丹炉收仙丹', '五开全队喜获 +8万经验 + 12万银两 + 5 强化石！', 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-feed-pasture')?.addEventListener('click', () => {
    try {
      const res = feedActivePetsInPasture(state);
      if (res.fedCount === 0) return;
      addDailyActivity(state, 10);
      if (res.maxedCount >= 5) {
        sfx.jackpotFanfare();
        unlockAchievement('ach_pet_intimacy', '心意相通五宠满亲密', '在紫气豪宅神兽牧场将全部 5 只出战召唤兽亲密度培养至 100 满级！', 3);
      } else {
        sfx.innerCoreChime();
      }
      showAchievementToast(
        '🍖 庭院灵果投喂成功！',
        `已为 ${res.fedCount} 只出战神兽提升 +20 亲密度（当前满亲密 ${res.maxedCount}/5 只 · 战力 ${res.powerAfter.toLocaleString()}）！`,
        res.maxedCount >= 5 ? 2 : 0
      );
      scheduleSave();
      renderHudAndModal();
    } catch {
      showAchievementToast('银两不足', '庭院牧场灵果投喂全队五宠需要 8 万银两', 0);
    }
  });
  document.getElementById('btn-estate-upgrade')?.addEventListener('click', () => {
    state.estate = state.estate ?? { fengshuiLevel: 1, treeStage: 1, treesHarvested: 0, elixirClaimedCount: 0 };
    if (state.estate.fengshuiLevel >= 3) return;
    const cost = state.estate.fengshuiLevel === 1 ? 450000 : 880000;
    if (state.inventory.silver < cost) {
      showAchievementToast('银两不足', `扩建豪宅需要 ${formatSilver(cost)} 银两`, 0);
      return;
    }
    state.inventory.silver -= cost;
    state.estate.fengshuiLevel += 1;
    sfx.jackpotFanfare();
    ui.lastEstateMessage = `🏯 豪宅已晋升至 Lv.${state.estate.fengshuiLevel}！摇钱树产出与爆率大幅飞跃！`;
    showAchievementToast('🏯 长安豪宅扩建成功！', state.estate.fengshuiLevel === 3 ? '已建成【紫气东来豪宅】！' : '已升级为【盛唐华宅】！', state.estate.fengshuiLevel === 3 ? 3 : 1);
    if (state.estate.fengshuiLevel === 3) {
      unlockAchievement('ach_purple_mansion', '紫气东来长安豪宅', '将长安私家宅邸扩建至满级【紫气东来豪宅】！', 3);
      if (ui.mode === 'world') worldStage?.launchFireworksShow(6);
    }
    scheduleSave();
    renderHudAndModal();
  });

  const spinPrizeWheel = (useTicket: boolean) => {
    if (ui.wheelSpinning) return;
    if (useTicket) {
      if ((state.inventory.wheelTickets ?? 0) <= 0) return;
      state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) - 1;
    } else {
      if (state.inventory.silver < 260000) return;
      state.inventory.silver -= 260000;
    }

    const sliceIdx = Math.floor(Math.random() * 8);
    // Align chosen slice center (sliceIdx * 45 + 22.5) straight under top pointer (0 deg)!
    const targetMod = (360 - (sliceIdx * 45 + 22.5)) % 360;
    const baseSpin = Math.ceil(ui.wheelAngle / 360) * 360 + 360 * 4;
    ui.wheelAngle = baseSpin + targetMod;
    ui.wheelSpinning = true;
    renderHudAndModal();

    // Tactile ticking peg clicks while decelerating
    [120, 260, 430, 640, 900, 1220, 1600].forEach((ms) => {
      setTimeout(() => sfx.click(), ms);
    });

    setTimeout(() => {
      ui.wheelSpinning = false;
      state.stats.wheelSpins = (state.stats.wheelSpins ?? 0) + 1;
      let prizeText = '';
      if (sliceIdx === 0) {
        state.inventory.books.h_bisha = (state.inventory.books.h_bisha ?? 0) + 1;
        prizeText = '📕 高级魔兽要诀【高级必杀】！';
        pushServerBroadcast('鸿运大转盘', `欧气爆棚！「${state.squadName}」在鸿运大转盘一发抽中【高级必杀】！`, true);
      } else if (sliceIdx === 1) {
        state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
        prizeText = '🌟 高级藏宝图 (特赦令牌) ×1！';
      } else if (sliceIdx === 2) {
        const ls = craftUnidentifiedLingShi(pick<LingShiSlot>(['ring', 'earring', 'bracelet', 'pendant']), 140);
        state.lingshis = state.lingshis ?? [];
        state.lingshis.unshift(ls);
        prizeText = `💍 140级未鉴定灵饰【${ls.name}】！`;
      } else if (sliceIdx === 3) {
        const eq = craftUnidentifiedEquipment('weapon', 150, true, '鸿运转盘');
        state.equipments.unshift(eq);
        prizeText = `⚔️ 150级强化未鉴定武器【${eq.name}】！`;
        pushServerBroadcast('鸿运大转盘', `神兵天降！「${state.squadName}」在鸿运大转盘抽中 150级强化【${eq.name}】！`, true);
      } else if (sliceIdx === 4) {
        const sp = pick(['diting', 'baize', 'jiuweihu', 'sunwukong', 'qilin']);
        const pet = createPet(sp, 75, '鸿运转盘特奖', { isMutant: true, minSkills: 5 });
        state.pets.unshift(pet);
        prizeText = `🐾 变异 5+技神宠【${pet.name}】！`;
        pushServerBroadcast('鸿运大转盘', `全服沸腾！「${state.squadName}」转盘一发入魂抽中变异【${pet.name}】！`, true);
      } else if (sliceIdx === 5) {
        state.inventory.silver += 1000000;
        prizeText = '💰 100万 银两巨奖！';
      } else if (sliceIdx === 6) {
        state.inventory.c66 += 10;
        prizeText = '🧪 超级金柳露 ×10！';
      } else {
        state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 5;
        prizeText = '🎁 全套五宝 ×5（可立刻合高级藏宝图）！';
      }
      ui.lastWheelPrize = prizeText;
      sfx.achievement();
      unlockAchievement('ach_wheel_spin', '梦幻鸿运转盘达人', `启动梦幻鸿运大转盘并斩获 ${prizeText}`, 2);
      scheduleSave();
      renderHudAndModal();
    }, 2180);
  };

  document.getElementById('btn-spin-wheel-ticket')?.addEventListener('click', () => spinPrizeWheel(true));
  document.getElementById('btn-spin-wheel-silver')?.addEventListener('click', () => spinPrizeWheel(false));
  document.getElementById('btn-dig-normal-map')?.addEventListener('click', () => triggerTreasureMapDig());
  document.getElementById('btn-dig-high-map')?.addEventListener('click', () => triggerHighTreasureMapDig());
  document.getElementById('btn-craft-high-map')?.addEventListener('click', () => {
    const five = state.inventory.fiveTreasures ?? 0;
    if (five < 5) return;
    state.inventory.fiveTreasures = five - 5;
    state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
    sfx.achievement();
    showAchievementToast('✨ 特赦令牌合成成功！', '五宝合一兑换 1 张【高级藏宝图】，快去大地图放七彩光柱挖宝！', 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-buy-five-treasures')?.addEventListener('click', () => {
    if (state.inventory.silver < 450000) {
      showAchievementToast('银两不足', '购入全套五宝需要 45 万银两', 0);
      return;
    }
    state.inventory.silver -= 450000;
    state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 5;
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('radar-clickable-canvas')?.addEventListener('click', (e) => {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0.15, Math.min(0.92, (e.clientY - rect.top) / rect.height));
    sfx.click();
    worldStage?.commandWalkNormalized(nx, ny);
  });
  document.querySelectorAll<HTMLElement>('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      sfx.click();
      ui.activeModal = el.dataset.openModal as ModalKind;
      renderHudAndModal();
    });
  });

  // World Map Teleport Modal
  document.querySelectorAll<HTMLElement>('[data-teleport-map]').forEach((el) => {
    el.addEventListener('click', () => {
      const mapId = el.dataset.teleportMap as WorldMapId;
      ui.activeModal = null;
      handleWorldInteraction({ type: 'switch_map', mapId });
    });
  });
  document.querySelectorAll<HTMLElement>('[data-teleport-npc]').forEach((el) => {
    el.addEventListener('click', () => {
      const npc = QUICK_NPC_TELEPORTS.find((n) => n.id === el.dataset.teleportNpc);
      if (!npc) return;
      sfx.portal();
      ui.worldMap = npc.mapId;
      ui.activeModal = npc.modal ?? null;
      if (worldStage && ui.mode === 'world') {
        worldStage.loadMap(npc.mapId, state);
        worldStage.commandWalkTo(npc.x, npc.y + 42, null);
      }
      showAchievementToast(`🧭 导标旗直达 · ${npc.name}`, `已瞬移至【${WORLD_MAPS[npc.mapId].name}】${npc.name}身旁！`, 0);
      renderHudAndModal();
    });
  });

  // Battle HUD controls
  document.getElementById('btn-leave-battle')?.addEventListener('click', () => {
    ui.autoZhuaguiLoop = false;
    ui.autoChainBattle = false;
    if (autoLoopTimer) window.clearTimeout(autoLoopTimer);
    sfx.click();
    enterWorldMode();
  });
  document.getElementById('btn-return-world-after')?.addEventListener('click', () => {
    ui.autoZhuaguiLoop = false;
    ui.autoChainBattle = false;
    if (autoLoopTimer) window.clearTimeout(autoLoopTimer);
    sfx.click();
    enterWorldMode();
  });
  document.getElementById('btn-toggle-chain-battle')?.addEventListener('click', () => {
    ui.autoChainBattle = !ui.autoChainBattle;
    if (ui.autoChainBattle) state.autoBattle = true;
    sfx.click();
    showAchievementToast(
      ui.autoChainBattle ? '🔁 五开自动连战已开启！' : '⏹ 自动连战已关闭',
      ui.autoChainBattle ? '本场胜利后将 1.6 秒无缝连战下一关/下一阶，解放双手！' : '已恢复单场手动结算',
      0
    );
    scheduleSave();
    renderHudAndModal();
    if (ui.autoChainBattle && ui.session && !ui.session.finished && !ui.battleBusy) executeBattleTurn();
  });
  document.getElementById('btn-toggle-auto-stunts')?.addEventListener('click', () => {
    state.autoCastStunts = state.autoCastStunts === false ? true : false;
    sfx.click();
    showAchievementToast(
      state.autoCastStunts ? '✨ 智能特技 AI 已开启' : '🖐️ 智能特技 AI 已关闭',
      state.autoCastStunts ? '自动战斗时怒气足够将自动施放罗汉金钟、晶清诀、破血狂攻等大特技！' : '自动战斗仅施放常规门派技能，怒气留待手动释放',
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-quick-stunt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!ui.session || ui.battleBusy || ui.session.finished) return;
      const [casterId, stuntId] = (btn.dataset.quickStunt ?? '').split(':');
      const caster = ui.session.units.find((u) => u.battleId === casterId && u.alive);
      const def = STUNTS[stuntId];
      if (!caster || !def) return;
      const targetId =
        def.targetType === 'enemy'
          ? ui.selectedTargetId ?? ui.session.units.find((u) => u.side === 'enemy' && u.alive)?.battleId
          : caster.battleId;
      ui.playerOrders[caster.battleId] = { actorId: caster.battleId, type: 'stunt', skillId: stuntId, targetId };
      sfx.magic('stunt');
      executeBattleTurn();
    });
  });
  document.getElementById('btn-stop-chain-battle')?.addEventListener('click', () => {
    ui.autoChainBattle = false;
    if (autoLoopTimer) window.clearTimeout(autoLoopTimer);
    sfx.click();
    renderHudAndModal();
  });
  document.getElementById('btn-next-zhuagui')?.addEventListener('click', () => flyAndHuntCurrentZhuagui());
  document.getElementById('btn-next-chuangguan')?.addEventListener('click', (e) => {
    const nextWave = Number((e.currentTarget as HTMLElement).dataset.nextWave ?? 2);
    sfx.click();
    enterBattleMode(`chuangguan_${nextWave}` as BattleEncounterId);
  });
  document.getElementById('btn-start-chuangguan')?.addEventListener('click', () => {
    ui.chuangguanRun = { wave: 1, totalTurns: 0, startedAt: Date.now() };
    sfx.click();
    enterBattleMode('chuangguan_1');
  });
  document.getElementById('btn-shimen-patrol')?.addEventListener('click', () => {
    const ring = state.stats.shimenRing ?? 1;
    const silverGain = 35000 + ring * 14000;
    const contribGain = ring === 10 ? 120 : 18 + ring * 3;
    state.inventory.silver += silverGain;
    state.inventory.sectContrib = (state.inventory.sectContrib ?? 0) + contribGain;
    for (const h of state.heroes) {
      h.exp += 6500 + ring * 2200;
    }
    if (ring >= 10) {
      state.stats.shimenRing = 1;
      state.stats.shimenRoundsCompleted = (state.stats.shimenRoundsCompleted ?? 0) + 1;
      state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
      state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 1;
      sfx.achievement();
      showAchievementToast(
        '📜 五开师门十环大圆满！',
        `豪夺 ${formatSilver(silverGain)} + 门贡 +${contribGain} + 五宝×2 + 鸿运转盘券×1！`,
        2
      );
      unlockAchievement('ach_shimen_round', '师门十环勤勉五开', '圆满完成一整轮 10 环五开每日师门巡逻！', 2);
      if (ui.mode === 'world' && worldStage) worldStage.playSquadCelebration('📜 师门十环大圆满！');
    } else {
      state.stats.shimenRing = ring + 1;
      sfx.magic('buff');
      showAchievementToast(
        `📜 师门第 ${ring} 环完成！`,
        `获得 ${formatSilver(silverGain)} + 门派贡献 +${contribGain}（距十环大礼包还差 ${10 - ring} 环）`,
        0
      );
    }
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-shimen-redeem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.shimenRedeem;
      const contrib = state.inventory.sectContrib ?? 0;
      if (kind === 'highmap' && contrib >= 180) {
        state.inventory.sectContrib = contrib - 180;
        state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
        sfx.achievement();
        showAchievementToast('🗺️ 门贡兑换成功', '消耗 180 门贡，换得【高级藏宝图×1】！', 0);
      } else if (kind === 'wheel3' && contrib >= 120) {
        state.inventory.sectContrib = contrib - 120;
        state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 3;
        sfx.achievement();
        showAchievementToast('🎡 门贡兑换成功', '消耗 120 门贡，换得【鸿运转盘券×3】！', 0);
      } else if (kind === 'mats' && contrib >= 100) {
        state.inventory.sectContrib = contrib - 100;
        state.inventory.enhanceStones += 60;
        state.inventory.c66 += 10;
        sfx.magic('buff');
        showAchievementToast('💎 门贡兑换成功', '消耗 100 门贡，换得【强化石×60 + 超级金柳露×10】！', 0);
      } else {
        return;
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-refresh-ghostmarket')?.addEventListener('click', () => {
    if (state.inventory.silver < 80000) {
      showAchievementToast('银两不足', '刷新长安鬼市货摊需要 8 万银两', 0);
      return;
    }
    state.inventory.silver -= 80000;
    ui.ghostOffers = rollGhostMarketOffers();
    sfx.magic('buff');
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-ghost-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.ghostTab = btn.dataset.ghostTab as AppUiState['ghostTab'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-refresh-antiques')?.addEventListener('click', () => {
    refreshAntiqueStall(state);
    ui.antiqueLastMsg = '长安西市古玩掌柜已换上三只全新封蜡秘匣！';
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-appraise-crate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.appraiseCrate ?? 0) as 0 | 1 | 2;
      try {
        const res = appraiseAntiqueCrate(state, idx);
        ui.antiqueLastMsg = res.summary;
        if (res.isAuthentic) {
          sfx.jackpotFanfare();
          if (res.isNewRelic && res.antique) {
            unlockAchievement('ach_antique_first', '长安琉璃鉴宝眼', `在盛唐古玩阁首次鉴得传世真品【${res.antique.name}】入藏博古架！`, 2);
            pushServerBroadcast('长安鉴宝喜报', `火眼金睛！「${state.squadName}」在长安古玩阁鉴出稀世真品【${res.antique.name}】（藏宝阁 +¥${res.antique.cbgValue.toLocaleString()}）！`, res.completedMuseum);
          }
          if (res.completedMuseum) {
            unlockAchievement('ach_antique_8', '大唐博物鉴宝宗师', '集齐盛唐八大传世国宝入藏紫檀百宝博古架，藏宝阁 +¥32,000！', 6);
          }
        } else {
          sfx.click();
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-appraise-all-crates')?.addEventListener('click', () => {
    try {
      const res = appraiseAllThreeAntiqueCrates(state);
      ui.antiqueLastMsg = res.summary;
      if (res.authenticCount > 0) sfx.jackpotFanfare();
      else sfx.click();
      if (res.newRelics.length > 0) {
        unlockAchievement('ach_antique_first', '长安琉璃鉴宝眼', `在盛唐古玩阁鉴得传世真品【${res.newRelics[0].name}】入藏博古架！`, 2);
      }
      if (res.completedMuseum) {
        unlockAchievement('ach_antique_8', '大唐博物鉴宝宗师', '集齐盛唐八大传世国宝入藏紫檀百宝博古架，藏宝阁 +¥32,000！', 6);
        pushServerBroadcast('大唐博物宗师', `名震长安！「${state.squadName}」集齐八大传世国宝，荣膺【🏺 大唐博物鉴宝宗师】！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLSelectElement>('[data-pet-arena-slot]').forEach((sel) => {
    sel.addEventListener('change', () => {
      const slotIdx = Number(sel.dataset.petArenaSlot ?? 0) as 0 | 1 | 2;
      const petUid = sel.value;
      if (!petUid) return;
      try {
        setPetArenaSlot(state, slotIdx, petUid);
        sfx.click();
        scheduleSave();
        renderHudAndModal();
      } catch {
        // ignore invalid selection
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-pet-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.petSortMode = btn.dataset.petSort as AppUiState['petSortMode'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-memory-peek')?.addEventListener('click', () => {
    if (ui.memoryPeeking || state.inventory.silver < 80000) return;
    state.inventory.silver -= 80000;
    ui.memoryPeeking = true;
    ui.memoryLastMsg = '👁️ 天眼通符显灵！快记住全部 12 枚神兽玉牌的位置！';
    sfx.magic('seal');
    scheduleSave();
    renderHudAndModal();
    setTimeout(() => {
      ui.memoryPeeking = false;
      renderHudAndModal();
    }, 1250);
  });
  document.getElementById('btn-memory-new')?.addEventListener('click', () => {
    const mg = state.memoryGame;
    const free = Boolean(mg && mg.pairsMatched >= 6);
    if (!free) {
      if (state.inventory.silver < 150000) return;
      state.inventory.silver -= 150000;
    }
    state.memoryGame = createMemoryBoard(mg?.roundsCleared ?? 0);
    ui.memoryFlipped = [];
    ui.memoryPeeking = false;
    ui.memoryLastMsg = '🃏 已重洗 12 枚盛唐秘宝玉牌，开始配对寻宝！';
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-memory-tile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (ui.memoryPeeking || ui.memoryFlipped.length >= 2) return;
      const idx = Number(btn.dataset.memoryTile ?? -1);
      if (idx < 0 || ui.memoryFlipped.includes(idx)) return;
      ui.memoryFlipped = [...ui.memoryFlipped, idx];
      sfx.click();
      if (ui.memoryFlipped.length < 2) {
        renderHudAndModal();
        return;
      }
      const [a, b] = ui.memoryFlipped;
      const res = resolveMemoryPairMatch(state, a, b);
      ui.memoryLastMsg = res.rewardText;
      if (res.matched) {
        ui.memoryFlipped = [];
        addDailyActivity(state, res.clearedAll ? 20 : 5);
        if (res.clearedAll) {
          sfx.jackpotFanfare();
          showAchievementToast('👑 秘宝翻翻乐大满贯！', res.rewardText, 3);
          unlockAchievement('ach_memory_master', '火眼金睛鉴宝王', '完整清空一局盛唐三界秘宝翻翻乐 6 对神兽玉牌！', 3);
          pushServerBroadcast('火眼金睛鉴宝', `慧眼识珠！「${state.squadName}」通关盛唐秘宝翻翻乐，斩获高级藏宝图与 🐉神兜兜×8！`, true);
        } else {
          sfx.innerCoreChime();
        }
        scheduleSave();
        renderHudAndModal();
      } else {
        renderHudAndModal();
        setTimeout(() => {
          ui.memoryFlipped = [];
          renderHudAndModal();
        }, 620);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-buy-doudou]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qty = Number(btn.dataset.buyDoudou ?? 15);
      const cost = qty === 99 ? 2200000 : 360000;
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `购入 ${qty} 枚神兜兜需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      state.inventory.shenDouDou = (state.inventory.shenDouDou ?? 0) + qty;
      sfx.innerCoreChime();
      showAchievementToast(`🐉 购得神兜兜 ×${qty}`, `当前持有 ${state.inventory.shenDouDou} / 99 枚神兜兜！`, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-exchange-mythic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetId = btn.dataset.exchangeMythic!;
      try {
        const res = exchangeShenDouDouForMythic(state, presetId);
        ui.selectedPetUid = res.pet.uid;
        sfx.jackpotFanfare();
        showAchievementToast(
          `🐉 永生超级神兽降临 · ${res.pet.name}！`,
          `成功迎请 ${res.pet.skills.length}红满成长【${res.pet.name}】，藏宝阁估价 ¥${res.cbgValue.toLocaleString()}！`,
          5
        );
        unlockAchievement('ach_super_mythic', '永生超级神兽御主', `集齐 99 神兜兜成功迎请永生毕业神兽【${res.pet.name}】！`, 5);
        pushServerBroadcast('99神兜兜神兽出世', `紫霄龙吟震长安！「${state.squadName}」集齐 99 神兜兜迎请永生【${res.pet.name}】，估价 ¥${res.cbgValue.toLocaleString()}！`, true);
        if (ui.mode === 'world' && worldStage) worldStage.launchFireworksShow(7);
        scheduleSave();
        renderHudAndModal();
      } catch {
        showAchievementToast('神兜兜不足', '迎请永生超级神兽需要 99 枚神兜兜！', 0);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-buy-ghost]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const offer = ui.ghostOffers.find((o) => o.id === btn.dataset.buyGhost);
      if (!offer || offer.sold) return;
      if (state.inventory.silver < offer.price) {
        showAchievementToast('银两不足', `购入【${offer.title}】需要 ${formatSilver(offer.price)} 银两`, 0);
        return;
      }
      state.inventory.silver -= offer.price;
      offer.sold = true;
      if (offer.kind === 'book') {
        state.inventory.books[offer.payload] = (state.inventory.books[offer.payload] ?? 0) + 1;
      } else if (offer.kind === 'equip150') {
        state.equipments.unshift(craftUnidentifiedEquipment(offer.payload as EquipSlot, 150, true, '长安鬼市'));
      } else if (offer.kind === 'lingshi140') {
        state.lingshis = state.lingshis ?? [];
        state.lingshis.unshift(craftUnidentifiedLingShi(offer.payload as LingShiSlot, 140));
      } else if (offer.kind === 'highmap') {
        state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
        state.inventory.fiveTreasures = (state.inventory.fiveTreasures ?? 0) + 2;
      } else if (offer.kind === 'pet') {
        const baby = createPet(offer.payload, 75, '长安鬼市直拍', { isMutant: true, minSkills: 5 });
        state.pets.unshift(baby);
        pushServerBroadcast('鬼市捡漏', `暗市惊现神兽！「${state.squadName}」在鬼市阿织处拍下 5+技变异【${baby.name}】！`, true);
      } else {
        state.inventory.c66 += 15;
        state.inventory.enhanceStones += 45;
        state.inventory.identifyScrolls += 25;
      }
      sfx.achievement();
      unlockAchievement('ach_ghost_market', '长安鬼市捡漏王', `在长安鬼市以暗市特惠价抢购【${offer.title}】！`, 2);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-battle-again')?.addEventListener('click', () => {
    sfx.click();
    enterBattleMode(ui.encounterId);
  });
  document.getElementById('btn-stop-loop')?.addEventListener('click', () => {
    ui.autoZhuaguiLoop = false;
    if (autoLoopTimer) window.clearTimeout(autoLoopTimer);
    sfx.click();
    renderHudAndModal();
  });
  document.getElementById('sel-battle-formation')?.addEventListener('change', (e) => {
    state.formation = (e.target as HTMLSelectElement).value as FormationId;
    battleStage?.previewFormationSigil(state.formation, FORMATIONS[state.formation]?.name ?? state.formation);
    scheduleSave();
    enterBattleMode(ui.encounterId, ui.activeZhuaguiBattleTask);
  });
  document.getElementById('btn-battle-auto')?.addEventListener('click', () => {
    state.autoBattle = !state.autoBattle;
    sfx.click();
    scheduleSave();
    renderHudAndModal();
    if (state.autoBattle && ui.session && !ui.session.finished && !ui.battleBusy) executeBattleTurn();
  });
  document.getElementById('btn-battle-speed')?.addEventListener('click', () => {
    state.battleSpeed = state.battleSpeed === 1 ? 2 : state.battleSpeed === 2 ? 3 : 1;
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-monopoly-roll-1')?.addEventListener('click', () => {
    try {
      const res = rollMonopolyDice(state);
      ui.lastMonopolyDice = res.dice;
      ui.lastMonopolyMsg = `🎲 掷出 ${res.dice} 点，落于【${res.tileLabel}】：${res.rewardText}`;
      if (res.jackpot || res.passedStart) sfx.jackpotFanfare();
      else sfx.innerCoreChime();
      showAchievementToast(`🎲 大富翁掷出 ${res.dice} 点！`, res.rewardText, res.passedStart ? 1 : 0);
      if (res.passedStart) {
        unlockAchievement('ach_monopoly_lap', '长安大富翁首圈大赏', '在长安三界寻宝大富翁棋盘完成整圈环游！', 2);
      }
      scheduleSave();
      renderHudAndModal();
    } catch {
      showAchievementToast('银两不足', '掷骰子前进需要 10 万银两', 0);
    }
  });
  document.getElementById('btn-monopoly-roll-5')?.addEventListener('click', () => {
    if (state.inventory.silver < 500000) {
      showAchievementToast('银两不足', '极速五连掷需要 50 万银两', 0);
      return;
    }
    const notes: string[] = [];
    let anyJackpot = false;
    for (let i = 0; i < 5; i++) {
      const res = rollMonopolyDice(state);
      ui.lastMonopolyDice = res.dice;
      if (res.jackpot || res.passedStart) anyJackpot = true;
      notes.push(`${res.tileLabel}`);
    }
    ui.lastMonopolyMsg = `🔥 五连极速环游依次踩中：${notes.join(' → ')}（全部奖励已入库！）`;
    if (anyJackpot) sfx.jackpotFanfare();
    else sfx.achievement();
    showAchievementToast('🔥 大富翁五连掷大丰收！', ui.lastMonopolyMsg, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-fishing-cast')?.addEventListener('click', () => {
    ui.fishingActive = true;
    fishingPhase = Math.random() * Math.PI * 2;
    sfx.magic('water');
    renderHudAndModal();
  });
  document.getElementById('btn-fishing-reel')?.addEventListener('click', () => {
    if (!ui.fishingActive) return;
    ui.fishingActive = false;
    stopFishingLoop();
    const res = resolveFishingCatch(state, ui.fishingNeedle);
    const qualLabel = res.quality === 'perfect' ? '🌟 黄金完美提竿！' : res.quality === 'good' ? '✨ 精准起竿！' : '🎣 顺手起竿！';
    ui.fishingLastQuality = res.quality;
    ui.fishingLastIcon = res.species.icon;
    ui.fishingLastMsg = `${qualLabel}钓获【${res.species.name}】！+${formatSilver(res.silverGain)} 银两 · ${res.bonusText}${res.isNewSpecies ? ' (🆕新图鉴!)' : ''}`;
    if (res.quality === 'perfect' || res.species.id === 'sunken_chest') {
      sfx.jackpotFanfare();
    } else {
      sfx.innerCoreChime();
    }
    showAchievementToast(`${res.species.icon} ${res.species.name}`, ui.fishingLastMsg, res.isNewSpecies ? 1 : 0);
    if (res.species.id === 'sunken_chest') {
      pushServerBroadcast('傲来海钓传说', `东海泛金光！「${state.squadName}」在傲来垂钓黄金提竿起获【沉底古宝箱】，开出 ${res.bonusText}`, true);
    }
    if (res.completedCodex) {
      unlockAchievement('ach_aolai_angler', '傲来渔王', '集齐傲来海湾全部 6 种奇珍海产与沉底古宝箱，荣膺【傲来渔王】！', 4);
    }
    addDailyActivity(state, 10);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-fishing-boat5')?.addEventListener('click', () => {
    if (state.inventory.silver < 120000) {
      showAchievementToast('银两不足', '渔船五连捕需要 12 万银两', 0);
      return;
    }
    ui.fishingActive = false;
    stopFishingLoop();
    state.inventory.silver -= 120000;
    let totalSilver = 0;
    const names: string[] = [];
    let anyRare = false;
    let completed = false;
    for (let i = 0; i < 5; i++) {
      // Simulate skilled crew hitting good/perfect sweet spots!
      const pos = i === 0 || i === 4 ? 50 : 35 + Math.random() * 30;
      const r = resolveFishingCatch(state, pos);
      totalSilver += r.silverGain;
      names.push(`${r.species.icon}${r.species.name}`);
      if (r.species.id === 'sunken_chest' || r.species.id === 'golden_arowana') anyRare = true;
      if (r.completedCodex) completed = true;
    }
    ui.fishingLastQuality = anyRare ? 'perfect' : 'good';
    ui.fishingLastIcon = '⛵';
    ui.fishingLastMsg = `⛵ 东海渔船五连满载而归！收获 ${names.join('、')}，共得 +${formatSilver(totalSilver)} 银两与全套珍宝！`;
    if (anyRare) sfx.jackpotFanfare();
    else sfx.achievement();
    showAchievementToast('⛵ 渔船五连满载归航！', ui.fishingLastMsg, anyRare ? 1 : 0);
    if (completed) {
      unlockAchievement('ach_aolai_angler', '傲来渔王', '集齐傲来海湾全部 6 种奇珍海产与沉底古宝箱，荣膺【傲来渔王】！', 4);
    }
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-costume-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.costumeAction as Exclude<CostumeId, 'none'>;
      const cos = LIMITED_COSTUMES[cid];
      if (!cos) return;
      state.ownedCostumes = state.ownedCostumes ?? [];
      const owned = state.ownedCostumes.includes(cid);
      if (!owned) {
        if (state.inventory.silver < cos.price) {
          showAchievementToast('银两不足', `抢购限量锦衣【${cos.name}】需要 ${formatSilver(cos.price)} 银两`, 0);
          return;
        }
        state.inventory.silver -= cos.price;
        state.ownedCostumes.push(cid);
        state.activeCostume = cid;
        sfx.jackpotFanfare();
        showAchievementToast(`👘 抢购绝版锦衣 · ${cos.name}`, `五开全队已换装【${cos.name}】，藏宝阁总价飙升 +¥${cos.cbgValue.toLocaleString()}！`, 3);
        unlockAchievement(`ach_costume_${cid}`, `绝版收藏 · ${cos.name}`, `为五开战队收藏限量绝版锦衣【${cos.name}】！`, 3);
        pushServerBroadcast('霓裳阁绝版', `全服瞩目！「${state.squadName}」全员换上限量绝版锦衣【${cos.name}】，行走长安星辉闪耀！`, true);
      } else {
        state.activeCostume = cid;
        sfx.innerCoreChime();
        showAchievementToast(`👘 已换装【${cos.name}】`, '五开全队已在世界地图与 10v10 战场激活锦衣光环！', 0);
      }
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-exam-answer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (ui.examFinished) return;
      const choice = Number(btn.dataset.examAnswer ?? -1);
      const q = IMPERIAL_EXAM_QUESTIONS[ui.examIndex % IMPERIAL_EXAM_QUESTIONS.length];
      const ok = choice === q.correctIndex;
      if (ok) {
        ui.examScore += 1;
        sfx.innerCoreChime();
        ui.examLastFeedback = `✅ 回答正确！【${q.options[q.correctIndex].label}】博学多才！`;
      } else {
        sfx.click();
        ui.examLastFeedback = `❌ 略差一步，正确答案是【${q.options[q.correctIndex].label}】！`;
      }
      if (ui.examIndex + 1 >= 5) {
        ui.examFinished = true;
        if (ui.examScore === 5) {
          state.inventory.silver += 680000;
          state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 1;
          state.inventory.wheelTickets = (state.inventory.wheelTickets ?? 0) + 2;
          ui.examLastFeedback = '🏆 5/5 满分高中金科状元！御赐 68万银两 + 高级藏宝图×1 + 鸿运转盘券×2！';
          sfx.jackpotFanfare();
          unlockAchievement('ach_imperial_zhuangyuan', '御赐金科状元', '盛唐科举殿试五题全对，高中金科状元！', 4);
          pushServerBroadcast('金榜题名', `喜报传长安！「${state.squadName}」在盛唐科举殿试五题全中，荣膺【御赐金科状元】！`, true);
        } else {
          const prize = ui.examScore * 90000;
          state.inventory.silver += prize;
          ui.examLastFeedback = `📜 殿试圆满！按成绩赐予 ${formatSilver(prize)} 银两鼓励！`;
          sfx.achievement();
        }
        scheduleSave();
      } else {
        ui.examIndex += 1;
      }
      renderHudAndModal();
    });
  });
  document.getElementById('btn-exam-restart')?.addEventListener('click', () => {
    ui.examIndex = 0;
    ui.examScore = 0;
    ui.examFinished = false;
    ui.examLastFeedback = null;
    sfx.click();
    renderHudAndModal();
  });
  document.getElementById('btn-auto-assign-pets')?.addEventListener('click', () => {
    const res = autoAssignBestPetsForSquad(state);
    sfx.jackpotFanfare();
    showAchievementToast('⚡ 最强五宠自动出战！', `已为五开智能分配最强五宠，战力飙至 ${res.powerAfter.toLocaleString()}！`, 0);
    if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-alchemy-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.alchemyTab = btn.dataset.alchemyTab as 'furnace' | 'ornaments' | 'bloodline';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-awaken-bloodline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const blId = btn.dataset.awakenBloodline as PetBloodlineId;
      try {
        const res = awakenPetBloodline(state, blId);
        ui.lastBloodlineMsg = res.summary;
        sfx.innerCoreChime();
        if (res.newLevel >= 10 || res.allMaxed50) sfx.jackpotFanfare();
        unlockAchievement('ach_pet_bl_first', '圣兽血脉初醒', `首次唤醒【${res.def.name}】圣兽血脉！`, 2);
        if (res.allMaxed50) {
          unlockAchievement('ach_pet_bl_master', '五行圣兽血脉之主', '青龙/白虎/朱雀/玄武/麒麟五大圣兽血脉全满 50/50 重！', 8);
          pushServerBroadcast('五行圣兽血脉归元', `万兽共鸣！「${state.squadName}」五行圣兽血脉 50/50 重归元大圆满，荣膺【🐉 五行圣兽血脉之主】！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('材料不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-awaken-bloodline')?.addEventListener('click', () => {
    try {
      const res = bulkAwakenAllPetBloodlines(state);
      ui.lastBloodlineMsg = res.summary;
      if (res.upgradedCount > 0) {
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(res.allMaxed50 ? 6 : 3);
          worldStage.playSquadCelebration(`🐉 五行圣兽血脉齐觉醒 · ${res.totalLevels}/50重`);
        }
        unlockAchievement('ach_pet_bl_first', '圣兽血脉初醒', '开启五行圣兽血脉十重觉醒！', 2);
        if (res.allMaxed50) {
          unlockAchievement('ach_pet_bl_master', '五行圣兽血脉之主', '青龙/白虎/朱雀/玄武/麒麟五大圣兽血脉全满 50/50 重！', 8);
          pushServerBroadcast('五行圣兽血脉归元', `万兽共鸣！「${state.squadName}」五行圣兽血脉 50/50 重归元大圆满，荣膺【🐉 五行圣兽血脉之主】！`, true);
        }
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('材料不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-forge-pet-ornament]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, slot] = (btn.dataset.forgePetOrnament ?? '').split(':');
      if (!petUid || !slot) return;
      try {
        const res = forgePetOrnament(state, petUid, slot as PetOrnamentSlot);
        ui.lastOrnamentMsg = res.summary;
        if (res.reachedFull30) sfx.jackpotFanfare();
        else sfx.forgeHammer();
        unlockAchievement('ach_pet_ornament_first', '神兽天罡初锻', `为【${res.petName}】淬炼出第一锻天罡精魄饰品！`, 1);
        if (res.reachedFull30) {
          unlockAchievement('ach_pet_ornament_30', '神兽天罡满饰', `将【${res.petName}】的项圈/护腕/战铠全部淬满 10 锻！`, 4);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('材料不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-forge-pet-ornaments')?.addEventListener('click', () => {
    try {
      const res = bulkForgeActivePetsOrnaments(state);
      ui.lastOrnamentMsg = res.summary;
      if (res.upgradedPieces === 0) return;
      if (res.maxedPetsCount >= 5) sfx.jackpotFanfare();
      else sfx.forgeHammer();
      unlockAchievement('ach_pet_ornament_first', '神兽天罡初锻', '为五开出战神兽淬炼天罡精魄饰品！', 1);
      if (res.maxedPetsCount >= 5) {
        unlockAchievement('ach_pet_ornament_all5', '五兽天罡鎏金铠', '五只出战神兽全部达成 30/30 天罡满饰共振（+¥25,000）！', 6);
        pushServerBroadcast('五兽天罡满饰', `金甲映长安！「${state.squadName}」五只出战神兽全部淬满 10 锻天罡饰品，神兽估值暴涨 +¥25,000！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('材料不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-bless-all-five-pets')?.addEventListener('click', () => {
    try {
      const res = autoBlessAllFiveActivePets(state);
      if (res.blessedCount === 0) return;
      sfx.jackpotFanfare();
      ui.lastBookMessage = `👑 【五宠齐四赐福大满贯！】为 ${res.petNames.join('、')} 全部洗出四超级赐福！藏宝阁 +¥${res.cbgGain.toLocaleString()}，总战力飙至 ${res.powerAfter.toLocaleString()}！`;
      showAchievementToast(
        `🌟 五出战宠齐洗四赐福！`,
        `已为 ${res.blessedCount} 只出战神兽全部激活【四超级赐福】，藏宝阁暴涨 +¥${res.cbgGain.toLocaleString()}！`,
        4
      );
      unlockAchievement('ach_five_pets_four_bless', '五神兽齐四赐福', '将五开全员 5 只出战神兽全部洗练成【四超级赐福】终极形态！', 5);
      pushServerBroadcast('五神兽全四赐福', `万兽臣服！「${state.squadName}」一口气将五只出战神兽全部洗成【四超级赐福】，单队宠物估价暴涨 +¥${res.cbgGain.toLocaleString()}！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-toggle-dps')?.addEventListener('click', () => {
    ui.dpsPopoverOpen = !ui.dpsPopoverOpen;
    sfx.click();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-fast-dig]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isHigh = btn.dataset.fastDig === 'high';
      const cards = fastDigTreasureMaps(state, isHigh, 5);
      if (cards.length === 0) return;
      ui.lastFastDigCards = cards;
      const jackpots = cards.filter((c) => c.jackpot).length;
      if (jackpots >= 2) sfx.jackpotFanfare();
      else sfx.treasureDig();
      showAchievementToast(
        `${isHigh ? '🔥 五连极速挖高图！' : '⚡ 五连极速挖宝图！'}`,
        `瞬间开启 ${cards.length} 张宝图，爆出 ${jackpots} 件极品：${cards.map((c) => c.title).join(' / ')}`,
        isHigh && jackpots >= 3 ? 2 : 0
      );
      if (isHigh && jackpots >= 3) {
        pushServerBroadcast('五连挖高图', `金光漫天！「${state.squadName}」五连极速挖高图狂爆 ${cards.slice(0, 3).map((c) => c.title).join('、')}！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-align-all-artifacts')?.addEventListener('click', () => {
    try {
      const res = alignAllFiveArtifactsLingxi(state);
      sfx.jackpotFanfare();
      showAchievementToast('🌟 五门三同色灵犀大圆满！', `五开全员齐洗本命三同色灵犀玉，当前总战力飙至 ${res.powerAfter.toLocaleString()}！`, 3);
      unlockAchievement('ach_artifact_5all', '五门灵犀大圆满', '让五开全员本命神器同时激活三同色耀眼灵犀共鸣！', 4);
      scheduleSave();
      renderHudAndModal();
    } catch {
      showAchievementToast('银两不足', '一键五门齐洗本命三同色需要 30 万银两', 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-quench-spiritring]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [heroId, setId] = (btn.dataset.quenchSpiritring ?? '').split(':');
      if (!heroId || !setId) return;
      try {
        const res = quenchHeroSpiritRing(state, heroId, setId as Exclude<SpiritRingSetId, 'none'>);
        if (res.ascended || res.pieces === 6) sfx.jackpotFanfare();
        else sfx.magic('buff');
        const tierLabel = SPIRIT_RING_TIER_LABELS[res.tier].name;
        showAchievementToast(
          `🔮 ${res.heroName} · ${res.setName} ${res.pieces}/6件 (${tierLabel})`,
          `${res.ascended ? '器灵星环破境飞升！' : '天工淬炼成功！'}当前五开总战力跃升至 ${res.powerAfter.toLocaleString()}！`,
          res.pieces >= 6 && res.tier >= 3 ? 3 : 0
        );
        if (res.pieces >= 6 && res.tier >= 3) {
          unlockAchievement('ach_spiritring_legend', '天工开物传说器灵', '将任意角色六件器灵套装淬炼至【传说·天工开物】巅峰！', 4);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法淬炼器灵', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-quench-spiritrings')?.addEventListener('click', () => {
    try {
      const res = autoQuenchAllFiveSpiritRings(state);
      if (res.upgradedCount === 0) return;
      sfx.jackpotFanfare();
      showAchievementToast(
        '🔮 五开天工器灵齐淬大升！',
        `为 ${res.upgradedCount} 位角色同步淬炼/升阶本命六件器灵，总战力跃至 ${res.powerAfter.toLocaleString()}！`,
        2
      );
      if (state.heroes.every((h) => h.spiritRing && h.spiritRing.pieces >= 6 && h.spiritRing.tier >= 3)) {
        unlockAchievement('ach_spiritring_5legend', '盛唐天工五神环', '五开全员集齐 6 件【传说·天工开物】器灵神环！', 5);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-lingshi-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.lingshiSubMode = btn.dataset.lingshiSubmode as 'craft' | 'zhongling';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-upgrade-zhongling]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [heroId, setId] = (btn.dataset.upgradeZhongling ?? '').split(':');
      if (!heroId || !setId) return;
      try {
        const res = upgradeHeroZhongling(state, heroId, setId as Exclude<ZhonglingSetId, 'none'>);
        if (res.level >= 8) sfx.jackpotFanfare();
        else sfx.magic('buff');
        showAchievementToast(
          `💎 ${res.heroName} · ${res.setName} ${res.level}级`,
          `超级灵饰钟灵石套装镶嵌成功！当前五开总战力跃至 ${res.powerAfter.toLocaleString()}！`,
          res.level >= 8 ? 3 : 0
        );
        if (res.level >= 8) {
          unlockAchievement('ach_zhongling_8', '服战8级顶级钟灵石', `为【${res.heroName}】打满 8 级超级钟灵石套装【${res.setName}】！`, 4);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法升级钟灵石', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-zhongling-all')?.addEventListener('click', () => {
    try {
      const res = autoUpgradeAllFiveZhongling(state);
      if (res.upgradedCount === 0) return;
      sfx.jackpotFanfare();
      showAchievementToast(
        '💎 五开超级钟灵石齐升大进！',
        `为 ${res.upgradedCount} 位角色同步镶嵌本命钟灵石套装 +1 级（163/心源/健步如飞/血气方刚），总战力飙至 ${res.powerAfter.toLocaleString()}！`,
        2
      );
      if (state.heroes.every((h) => h.zhongling && h.zhongling.level >= 8)) {
        unlockAchievement('ach_zhongling_5all', '武神坛五套8级钟灵石', '五开全队全员打满 8 级顶级钟灵石套装！', 6);
        pushServerBroadcast('顶级钟灵石', `服战级豪门！「${state.squadName}」五开全员齐打 8 级【163/心源/健步如飞/血气方刚】顶级钟灵石套！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-claim-all-free-rewards')?.addEventListener('click', () => {
    const res = claimAllFreeRewards(state);
    if (res.claimedCount === 0) {
      showAchievementToast('已全部领完', res.totalSummary, 0);
      return;
    }
    sfx.jackpotFanfare();
    if (worldStage && ui.mode === 'world') {
      worldStage.launchFireworksShow(5);
      worldStage.playSquadCelebration(`🎁 一键收割 ${res.claimedCount} 项福利宝箱！`);
    }
    showAchievementToast('🎁 一键全收免费福利大丰收！', `${res.totalSummary}（${res.summaryLines.slice(0, 3).join(' / ')}）`, 2);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-power-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [modal, tab, subMode] = (btn.dataset.powerJump ?? '').split(':');
      if (!modal) return;
      sfx.click();
      ui.activeModal = modal as ModalKind;
      if (modal === 'forge' && tab) {
        ui.forgeTab = tab as AppUiState['forgeTab'];
        if (tab === 'lingshi' && subMode === 'zhongling') ui.lingshiSubMode = 'zhongling';
      } else if (modal === 'squad' && tab) {
        ui.squadTab = tab as AppUiState['squadTab'];
        if (tab === 'stars' && subMode === 'huasheng') ui.starsSubMode = 'huasheng';
        if (tab === 'fabao' && subMode === 'tier4') ui.fabaoSubMode = 'tier4';
        if (tab === 'sworn' && subMode === 'child') ui.swornSubMode = 'child';
      } else if (modal === 'treasure' && tab) {
        ui.treasureTab = tab as AppUiState['treasureTab'];
      } else if (modal === 'quests' && tab) {
        ui.questsTab = tab as AppUiState['questsTab'];
        if (tab === 'worldboss' && subMode === 'shengsijie') ui.worldBossSubMode = 'shengsijie';
      }
      renderHudAndModal();
    });
  });
  document.getElementById('btn-all-defend')?.addEventListener('click', () => {
    if (!ui.session || ui.battleBusy || ui.session.finished) return;
    const orders: Record<string, UnitOrder> = {};
    for (const u of ui.session.units) {
      if (u.side === 'ally' && u.alive) {
        orders[u.battleId] = { actorId: u.battleId, type: 'defend' };
      }
    }
    ui.playerOrders = orders;
    sfx.click();
    executeBattleTurn();
  });
  document.getElementById('btn-focus-fire')?.addEventListener('click', () => {
    if (!ui.session || ui.battleBusy || ui.session.finished) return;
    const target =
      ui.session.units.find((u) => u.battleId === ui.selectedTargetId && u.side === 'enemy' && u.alive) ??
      ui.session.units.find((u) => u.side === 'enemy' && u.alive);
    if (!target) return;
    const orders: Record<string, UnitOrder> = {};
    for (const u of ui.session.units) {
      if (u.side !== 'ally' || !u.alive) continue;
      if (u.kind === 'hero') {
        if (u.school === 'datang' && u.hp >= u.stats.maxHp * 0.5) {
          orders[u.battleId] = { actorId: u.battleId, type: 'skill', skillId: 'hengsao', targetId: target.battleId };
        } else if (u.school === 'longgong' && u.mp >= 55) {
          orders[u.battleId] = { actorId: u.battleId, type: 'skill', skillId: 'longteng', targetId: target.battleId };
        } else if (u.school === 'mowang' && u.mp >= 55) {
          orders[u.battleId] = { actorId: u.battleId, type: 'skill', skillId: 'sanmei', targetId: target.battleId };
        } else if (u.school === 'fangcun' && u.mp >= 45) {
          orders[u.battleId] = { actorId: u.battleId, type: 'skill', skillId: target.sealedTurns === 0 ? 'shixin' : 'wulei', targetId: target.battleId };
        } else if (u.school === 'huasheng' && u.mp >= 60) {
          orders[u.battleId] = { actorId: u.battleId, type: 'skill', skillId: 'tuiqi' };
        } else {
          orders[u.battleId] = { actorId: u.battleId, type: 'attack', targetId: target.battleId };
        }
      } else {
        const bestPetSkill = ['guanzhao', 'longhun_xiao', 'dangtou', 'shane', 'lipi', 'taishan', 'liehuo', 'shuiman', 'benlei'].find(
          (sid) => u.skills.includes(sid) && u.mp >= (PET_SKILLS[sid]?.mpCost ?? 0)
        );
        orders[u.battleId] = bestPetSkill
          ? { actorId: u.battleId, type: 'skill', skillId: bestPetSkill, targetId: target.battleId }
          : { actorId: u.battleId, type: 'attack', targetId: target.battleId };
      }
    }
    ui.playerOrders = orders;
    sfx.magic('stunt');
    executeBattleTurn();
  });
  document.getElementById('btn-repeat-orders')?.addEventListener('click', () => {
    if (ui.battleBusy || !ui.session || ui.session.finished) return;
    ui.playerOrders = { ...ui.lastTurnOrders };
    sfx.click();
    executeBattleTurn();
  });
  document.querySelectorAll<HTMLElement>('[data-cmd-kind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.commandingKind = btn.dataset.cmdKind as 'hero' | 'pet';
      syncDefaultPendingActionForActor();
      const actor = getCurrentCommandActor();
      battleStage?.setSelection(actor?.battleId ?? null, ui.selectedTargetId);
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-toggle-pills')?.addEventListener('click', () => {
    ui.itemMenuOpen = !ui.itemMenuOpen;
    ui.summonMenuOpen = false;
    sfx.click();
    renderHudAndModal();
  });
  document.getElementById('btn-toggle-summon')?.addEventListener('click', () => {
    ui.summonMenuOpen = !ui.summonMenuOpen;
    ui.itemMenuOpen = false;
    sfx.click();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-summon-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.pendingAction = { type: 'summon', summonPetUid: btn.dataset.summonPet };
      assignOrderToCurrentActor();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-pick-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [type, arg] = (btn.dataset.pickAction ?? 'attack').split(':');
      if (type === 'skill') ui.pendingAction = { type: 'skill', skillId: arg };
      else if (type === 'stunt') ui.pendingAction = { type: 'stunt', skillId: arg };
      else if (type === 'item') ui.pendingAction = { type: 'item', itemId: arg as UnitOrder['itemId'] };
      else ui.pendingAction = { type: type as UnitOrder['type'] };
      ui.itemMenuOpen = false;
      ui.summonMenuOpen = false;
      sfx.click();
      if (
        type === 'defend' ||
        (type === 'stunt' && arg && STUNTS[arg]?.targetType === 'all_allies') ||
        (type === 'skill' && arg && ['tuiqi', 'jingang', 'niujin'].includes(arg))
      ) {
        assignOrderToCurrentActor();
      } else {
        renderHudAndModal();
      }
    });
  });
  document.getElementById('btn-execute-turn')?.addEventListener('click', () => executeBattleTurn());

  // Modal Close
  document.getElementById('btn-close-modal')?.addEventListener('click', () => {
    sfx.click();
    ui.activeModal = null;
    renderHudAndModal();
  });
  document.getElementById('modal-backdrop')?.addEventListener('click', () => {
    sfx.click();
    ui.activeModal = null;
    renderHudAndModal();
  });

  // Quests & Arena Sub-Tab Events
  document.querySelectorAll<HTMLElement>('[data-quests-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.questsTab = btn.dataset.questsTab as AppUiState['questsTab'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-maze-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.mazeSubMode = btn.dataset.mazeSubmode as 'maze' | 'guildwar' | 'caravan';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-caravan-travel]').forEach((el) => {
    el.addEventListener('click', () => {
      const cityId = el.dataset.caravanTravel as TradeCityId;
      try {
        const res = travelCaravanToCity(state, cityId);
        ui.lastCaravanMsg = res.summary;
        sfx.portal();
        scheduleSave();
        renderHudAndModal();
      } catch {
        /* already in city */
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-caravan-buy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goodId = btn.dataset.caravanBuy as TradeGoodId;
      try {
        const res = buyCaravanGood(state, goodId);
        ui.lastCaravanMsg = res.summary;
        sfx.click();
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法购入', (err as Error).message, 0);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-caravan-sell]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goodId = btn.dataset.caravanSell as TradeGoodId;
      try {
        const res = sellCaravanGood(state, goodId);
        ui.lastCaravanMsg = res.summary;
        sfx.innerCoreChime();
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法售出', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-caravan-auto-step')?.addEventListener('click', () => {
    try {
      const res = executeAutoCaravanArbitrageStep(state);
      ui.lastCaravanMsg = res.summary;
      if (res.turnedIn) {
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(4);
          worldStage.playSquadCelebration(`🐫 白虎堂交票大捷 · 商号 Lv.${state.caravan?.guildLevel ?? 1}/10！`);
        }
        unlockAchievement('ach_caravan_first', '白虎堂金牌跑商', '在盛唐丝路跑商首次满额 15 万银票回帮交票！', 2);
        if ((state.caravan?.guildLevel ?? 0) >= 10) {
          unlockAchievement('ach_caravan_tycoon', '盛唐丝路第一巨贾', '帮派商号晋升至满阶 Lv.10，全队永久血攻+4%·战银+20%！', 8);
          pushServerBroadcast('盛唐丝路巨贾', `富甲三界！「${state.squadName}」帮派跑商商号满级 Lv.10，荣膺【🐫 盛唐丝路第一巨贾】！`, true);
        }
      } else if (res.action === 'travel') {
        sfx.portal();
      } else {
        sfx.innerCoreChime();
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('跑商提示', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-worldboss-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.worldBossSubMode = btn.dataset.worldbossSubmode as 'chiyou' | 'shengsijie' | 'daming';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-arena-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.arenaSubMode = btn.dataset.arenaSubmode as 'biwu' | 'chiefs' | 'jianhui' | 'wushentan';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-reset-shengsijie')?.addEventListener('click', () => {
    try {
      const res = resetShengSiJieCycle(state);
      sfx.portal();
      showAchievementToast(`🗼 生死劫第 ${res.cycle} 轮轮回开启！`, '永久九关属性与 +¥18,000 估价完全保留，可从第一关重刷 130/140/150 神兵与海量神兜兜！', 0);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('暂无法轮回重修', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-claim-guildwar-chest')?.addEventListener('click', () => {
    try {
      const res = claimGuildWarSeasonChest(state);
      sfx.jackpotFanfare();
      showAchievementToast(`🏆 第 ${res.season} 届帮派联赛总冠军！`, res.summary, 4);
      pushServerBroadcast('帮派联赛总冠军', `盛唐第一帮！「${state.squadName}」喜领第 ${res.season} 届帮派联赛冠军分红大金箱（150神兵+150万银+10神兜兜）！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('暂不可领', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-next-guildwar-season')?.addEventListener('click', () => {
    const res = startNextGuildWarSeason(state);
    sfx.portal();
    showAchievementToast(`🚩 第 ${res.season} 届帮派联赛启幕！`, '三路战旗已重置，速速点兵再夺盛唐帮派联赛总冠军！', 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-bulk-guild-skills')?.addEventListener('click', () => {
    const res = upgradeAllGuildSkillsOneStep(state);
    if (res.upgradedCount === 0) {
      showAchievementToast('无法齐升帮派技能', '四大帮派技能均已满 20 级，或当前银两不足', 0);
      return;
    }
    sfx.jackpotFanfare();
    showAchievementToast(
      '🏯 四大帮派技能齐升大进！',
      `已同步提升 ${res.upgradedCount} 项帮派辅助技能 +1 级（共耗 ${formatSilver(res.totalSpent)}），五开总战力飙至 ${res.powerAfter.toLocaleString()}！`,
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-claim-activity]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = Number(btn.dataset.claimActivity ?? 0);
      try {
        const res = claimDailyActivityChest(state, tier);
        if (res.jackpot) sfx.jackpotFanfare();
        else sfx.achievement();
        showAchievementToast(`🎁 活跃度 ${tier} 宝箱已开启！`, res.summary, res.tier >= 100 ? 3 : 1);
        if (res.tier >= 100) {
          unlockAchievement('ach_daily_100', '长安全勤百点活跃王', '达成 100 每日活跃度并开启【长安至尊龙箱】！', 3);
          pushServerBroadcast('每日活跃龙箱', `勤勉致富！「${state.squadName}」满额达成 100 活跃度，开启【长安至尊龙箱】狂爆神兵神胚！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch {
        // already claimed or insufficient
      }
    });
  });
  document.getElementById('btn-reset-activity')?.addEventListener('click', () => {
    resetDailyActivityCycle(state);
    sfx.magic('buff');
    showAchievementToast('🔄 活跃新日已开启！', '每日活跃度已刷新为 0/100，继续抓鬼、下本、扫迷宫再夺五档金箱！', 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-claim-jianhui]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const minRating = Number(btn.dataset.claimJianhui ?? 0);
      try {
        const res = claimJianhuiRankReward(state, minRating);
        if (res.jackpot) sfx.jackpotFanfare();
        else sfx.achievement();
        showAchievementToast(`🏆 剑会段位豪礼 · ${res.rankName}`, res.summary, minRating >= 2400 ? 4 : 2);
        scheduleSave();
        renderHudAndModal();
      } catch {
        // already claimed or below rating
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-maze-tile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mazeTile ?? -1);
      if (idx < 0) return;
      if (!state.guildMaze || state.guildMaze.tiles.length !== 12) {
        state.guildMaze = createGuildMazeFloor(1, 0);
      }
      const existing = state.guildMaze.tiles[idx];
      if (existing?.revealed && existing.kind === 'boss' && !state.guildMaze.bossDefeated) {
        sfx.click();
        enterBattleMode('maze_guardian');
        return;
      }
      const res = exploreMazeTile(state, idx);
      ui.mazeLastMsg = res.rewardText;
      if (res.isBoss) {
        sfx.jackpotFanfare();
        showAchievementToast('👹 惊现帮派迷宫守护尊！', '再次点击魔将石室或上方按钮即可迎战，斩获第 ' + state.guildMaze.floor + ' 层终极大宝箱！', 0);
      } else if (res.jackpot) {
        sfx.jackpotFanfare();
        showAchievementToast('📕 秘藏书阁大爆！', res.rewardText, 1);
      } else {
        sfx.innerCoreChime();
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-maze-sweep')?.addEventListener('click', () => {
    const res = sweepRemainingMazeSafeTiles(state);
    if (res.exploredCount === 0) return;
    addDailyActivity(state, 15);
    ui.mazeLastMsg = `⚡ 一键扫荡 ${res.exploredCount} 间迷雾石室！${res.highlights.slice(0, 3).join(' ｜ ')}${res.bossRevealed ? ' 【👹守护尊已现身！】' : ''}`;
    sfx.jackpotFanfare();
    showAchievementToast('⚡ 迷宫迷雾一键扫荡完成！', ui.mazeLastMsg, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-maze-next-floor')?.addEventListener('click', () => {
    const curFloor = state.guildMaze?.floor ?? 1;
    const totalCleared = state.guildMaze?.totalFloorsCleared ?? 1;
    state.guildMaze = createGuildMazeFloor(curFloor + 1, totalCleared);
    ui.mazeLastMsg = `🚪 五开踏入帮派秘境迷宫第 ${curFloor + 1} 层！本层银两与经验奖励再提升 +15%！`;
    sfx.portal();
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-victory-next-maze')?.addEventListener('click', () => {
    const curFloor = state.guildMaze?.floor ?? 1;
    const totalCleared = state.guildMaze?.totalFloorsCleared ?? 1;
    state.guildMaze = createGuildMazeFloor(curFloor + 1, totalCleared);
    ui.mazeLastMsg = `🚪 已凯旋并自动迈入第 ${curFloor + 1} 层帮派秘境迷宫！`;
    ui.questsTab = 'maze';
    sfx.portal();
    scheduleSave();
    enterWorldMode();
    ui.activeModal = 'quests';
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-select-star]').forEach((el) => {
    el.addEventListener('click', () => {
      ui.selectedStarIndex = Number(el.dataset.selectStar ?? 1);
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-toggle-emote')?.addEventListener('click', () => {
    ui.emoteMenuOpen = !ui.emoteMenuOpen;
    sfx.click();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-apply-talismans]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = (Number(btn.dataset.applyTalismans) === 150 ? 150 : 186) as 150 | 186;
      try {
        const res = applyFullSquadTempTalismans(state, tier);
        addDailyActivity(state, 10);
        sfx.jackpotFanfare();
        showAchievementToast(
          `📜 皇宫 ${res.tier} 级六道临时符已打满！`,
          `全队 5 人获 10 场顶级临时加成（战力飙升至 ${res.powerAfter.toLocaleString()}）！`,
          res.tier === 186 ? 2 : 0
        );
        if (res.tier === 186) {
          unlockAchievement('ach_talisman_186', '皇宫186满符战神', '在长安皇宫门口为五开全员打满 186 级顶级六道临时属性符！', 2);
        }
        scheduleSave();
        renderHudAndModal();
      } catch {
        showAchievementToast('银两不足', `打满 ${tier} 级五开全套临时符需要 ${tier === 186 ? '26万' : '12万'} 银两`, 0);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-toggle-auto-talismans]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.autoRenewTalismans = !state.autoRenewTalismans;
      sfx.click();
      showAchievementToast(
        state.autoRenewTalismans ? '🔄 186临时符自动续费已开启！' : '⏸ 186临时符自动续费已关闭',
        state.autoRenewTalismans
          ? '今后每当 10 场皇宫临时符用尽时，将自动消耗 26 万银两续满 10 场 186 级顶级满符！'
          : '186 级临时符耗尽后需手动点击补符',
        0
      );
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-send-emote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [emId, scope] = (btn.dataset.sendEmote ?? '').split(':') as [EmoteId, string];
      const em = BAOZI_EMOTES[emId];
      if (!em) return;
      const allFive = scope === 'all';
      ui.emoteMenuOpen = false;
      sfx.emotePop();
      if (ui.mode === 'world' && worldStage) {
        worldStage.spawnEmoteBubble(em.code, em.face, em.caption, allFive);
      } else if (ui.mode === 'battle' && battleStage) {
        battleStage.spawnEmoteBubble(em.code, em.face, em.caption, allFive);
      }
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-apply-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.applyPreset as 'farm' | 'boss';
      const res = applySquadPreset(state, preset);
      sfx.achievement();
      showAchievementToast('📋 五开战术方案已切换！', res.summary, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-daoist-pull]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cnt = (Number(btn.dataset.daoistPull) === 5 ? 5 : 1) as 1 | 5;
      try {
        const res = pullWanderingDaoistBooks(state, cnt);
        ui.lastDaoistPulls = res.pulledIds;
        if (res.hasMythic) {
          sfx.jackpotFanfare();
          pushServerBroadcast('云游道人炸服', `仙缘逆天！「${state.squadName}」在云游道人盲盒中开出绝世神技【龙魂啸天】高兽决！`, true);
        } else {
          sfx.achievement();
        }
        const names = res.pulledIds.map((id) => PET_SKILLS[id]?.name ?? id).join('、');
        showAchievementToast(`🧙‍♂️ 云游道人开出 ${cnt} 本高兽决！`, `获得：${names}`, res.hasMythic ? 3 : 0);
        unlockAchievement('ach_wandering_daoist', '云游道人有缘人', '成功在云游道人处开出高级兽决感叹号盲盒！', 2);
        scheduleSave();
        renderHudAndModal();
      } catch {
        showAchievementToast('银两不足', `云游道人${cnt === 5 ? '五连抽盲盒需要 180 万' : '单抽需要 38 万'}银两`, 0);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-upgrade-artifact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hero = state.heroes.find((h) => h.id === btn.dataset.upgradeArtifact);
      if (!hero) return;
      hero.artifact = hero.artifact ?? { level: 1, jades: ['red', 'red', 'blue'] };
      if (hero.artifact.level >= 5) return;
      const cost = (hero.artifact.level + 1) * 320000;
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `升星神器需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      hero.artifact.level += 1;
      const artDef = SCHOOL_ARTIFACTS[hero.school];
      sfx.jackpotFanfare();
      showAchievementToast(`🏺 神器升星 · ${artDef.name}`, `${hero.name} 的本命神器【${artDef.name}】升至 ${hero.artifact.level} 星！`, hero.artifact.level >= 5 ? 3 : 0);
      if (hero.artifact.level >= 5) {
        unlockAchievement(`ach_artifact_5_${hero.school}`, `五星神器 · ${artDef.name}`, `将【${artDef.name}】锻造至满 5 星！`, 3);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-cycle-jade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [heroId, idxStr] = (btn.dataset.cycleJade ?? '').split(':');
      const hero = state.heroes.find((h) => h.id === heroId);
      const jIdx = Number(idxStr) as 0 | 1 | 2;
      if (!hero || state.inventory.silver < 60000) {
        showAchievementToast('银两不足', '重塑灵犀玉属性需要 6 万银两', 0);
        return;
      }
      hero.artifact = hero.artifact ?? { level: 1, jades: ['red', 'red', 'blue'] };
      const order: LingxiJadeType[] = ['red', 'blue', 'gold', 'green'];
      const curIdx = order.indexOf(hero.artifact.jades[jIdx]);
      const nextType = order[(curIdx + 1) % order.length];
      state.inventory.silver -= 60000;
      hero.artifact.jades[jIdx] = nextType;
      const same3 = hero.artifact.jades[0] === hero.artifact.jades[1] && hero.artifact.jades[1] === hero.artifact.jades[2];
      if (same3) {
        sfx.jackpotFanfare();
        showAchievementToast(`✨ 三色同辉灵犀共鸣！`, `${hero.name} 激活【${LINGXI_JADES[nextType].name}】三孔同色 1.5× 耀眼共鸣！`, 2);
        unlockAchievement('ach_lingxi_3same', '耀眼灵犀三同色', `为五门本命神器镶嵌三枚同色灵犀玉，触发 1.5× 共鸣！`, 2);
      } else {
        sfx.innerCoreChime();
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-forge-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.forgeTab = btn.dataset.forgeTab as AppUiState['forgeTab'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-artifact-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.artifactSubMode = btn.dataset.artifactSubmode as 'artifact' | 'spiritring' | 'weaponsoul';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-awaken-weaponsoul]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const heroId = btn.dataset.awakenWeaponsoul!;
      try {
        const res = awakenHeroWeaponSoul(state, heroId);
        ui.lastWeaponSoulMsg = res.summary;
        sfx.forgeHammer();
        if (res.newLayer >= 10 || res.allMaxed50) {
          sfx.jackpotFanfare();
          if (worldStage && ui.mode === 'world') {
            worldStage.launchFireworksShow(res.allMaxed50 ? 6 : 3);
            worldStage.playSquadCelebration(`🐉 ${res.heroName} · ${res.soulDef.soulName}满10重觉醒！`);
          }
        }
        unlockAchievement('ach_ws_first', '神兵铸魂初醒', `首次为【${res.heroName}】淬炼【${res.soulDef.soulName}】！`, 2);
        if (res.allMaxed50) {
          unlockAchievement('ach_ws_supreme', '五门神兵铸魂至尊', '五门全员神兵铸魂达成 50/50 重十重觉醒大圆满！', 10);
          pushServerBroadcast('五门神兵器魂觉醒', `恭喜「${state.squadName}」五门神兵 50/50 重铸魂大圆满，荣膺【🐉 五门神兵铸魂至尊】！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('铸魂受阻', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-awaken-weaponsoul')?.addEventListener('click', () => {
    try {
      const res = bulkAwakenSquadWeaponSouls(state);
      ui.lastWeaponSoulMsg = res.summary;
      if (res.upgradedHeroes > 0) {
        sfx.forgeHammer();
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(res.allMaxed50 ? 6 : 3);
          worldStage.playSquadCelebration(`🐉 五门神兵齐铸魂 · ${res.totalLayers}/50重`);
        }
        unlockAchievement('ach_ws_first', '神兵铸魂初醒', '开启五门神兵铸魂觉醒十重淬炼！', 2);
        if (res.allMaxed50) {
          unlockAchievement('ach_ws_supreme', '五门神兵铸魂至尊', '五门全员神兵铸魂达成 50/50 重十重觉醒大圆满！', 10);
          pushServerBroadcast('五门神兵器魂觉醒', `恭喜「${state.squadName}」五门神兵 50/50 重铸魂大圆满，荣膺【🐉 五门神兵铸魂至尊】！`, true);
        }
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('材料不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-smelt-eq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.equipments.findIndex((e) => e.uid === btn.dataset.smeltEq);
      if (idx < 0 || state.inventory.silver < 60000) return;
      const res = smeltEquipmentWithTungsten(state.equipments[idx]);
      if (res.gain <= 0) return;
      state.inventory.silver -= 60000;
      state.equipments[idx] = res.updated;
      addDailyActivity(state, 10);
      sfx.forgeHammer();
      if (res.crit || res.maxed) sfx.jackpotFanfare();
      ui.lastSmeltMsg = `${res.crit ? '✨ 暴击双倍熔炼！' : '🔥 钨金熔炼成功！'}【${res.updated.name}】${res.label} +${res.gain}（当前熔炼 +${res.updated.smeltBonus}/${res.cap} · 战力 ${computeSquadPower(state).toLocaleString()}）`;
      showAchievementToast(res.crit ? '✨ 暴击钨金熔炼！' : '🔥 装备熔炼提升', ui.lastSmeltMsg, res.maxed ? 2 : 0);
      if (res.maxed) {
        unlockAchievement('ach_smelt_max', '满熔炼打铁宗师', `成功将神兵【${res.updated.name}】钨金熔炼至满值 +${res.cap}${res.label}！`, 3);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-bulk-smelt-all')?.addEventListener('click', () => {
    const res = bulkSmeltSquadEquipped(state);
    if (res.smeltedCount === 0) return;
    addDailyActivity(state, 15);
    sfx.forgeHammer();
    sfx.jackpotFanfare();
    ui.lastSmeltMsg = `🔥 全队神装极速熔炼完成！共熔炼 ${res.smeltedCount} 件穿戴神装（触发 ${res.critCount} 次双倍暴击熔炼 · 耗 ${formatSilver(res.totalSpent)}），五开战力飙至 ${res.powerAfter.toLocaleString()}！`;
    showAchievementToast('🔥 全队神装熔炼暴涨！', ui.lastSmeltMsg, 1);
    unlockAchievement('ach_bulk_smelt', '盛唐钨金熔炼大师', '为五开战队全员穿戴装备完成整轮钨金熔炼强化！', 2);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-inlay-rune]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [heroId, comboId] = (btn.dataset.inlayRune ?? '').split(':') as [string, Exclude<RunestoneComboId, 'none'>];
      try {
        const res = inlayOrUpgradeHeroRunestone(state, heroId, comboId);
        addDailyActivity(state, 10);
        if (res.level >= 4) sfx.jackpotFanfare();
        else sfx.innerCoreChime();
        showAchievementToast(
          `💎 符石组合 · ${res.comboName} Lv.${res.level}`,
          `${res.heroName} 成功激活【${res.comboName} Lv.${res.level}】，五开战力飙至 ${res.powerAfter.toLocaleString()}！`,
          res.level >= 4 ? 2 : 0
        );
        if (res.level >= 4) {
          unlockAchievement(`ach_rune_${comboId}`, `无双符石 · ${res.comboName}`, `成功将五色符石组合【${res.comboName}】升至满 4 级！`, 3);
        }
        scheduleSave();
        renderHudAndModal();
      } catch {
        showAchievementToast('银两不足', '镶嵌/升级五色符石组合银两不足', 0);
      }
    });
  });
  document.getElementById('btn-bulk-runes-all')?.addEventListener('click', () => {
    try {
      const res = autoInlayAllFiveRunestones(state);
      if (res.upgradedCount === 0) return;
      addDailyActivity(state, 15);
      sfx.jackpotFanfare();
      showAchievementToast(
        '💎 五门本命符石齐鸣！',
        `一键为五开 ${res.upgradedCount} 位角色同步镶嵌/升级本命符石（百步穿杨/隔山打牛/日落西山/慈悲为怀），战力飙至 ${res.powerAfter.toLocaleString()}！`,
        2
      );
      unlockAchievement('ach_runes_5all', '五门无双符石大阵', '为五开战队全员激活本命五色符石组合大阵！', 3);
      scheduleSave();
      renderHudAndModal();
    } catch {
      showAchievementToast('银两不足', '一键五开本命符石齐升需要 36 万银两', 0);
    }
  });
  document.getElementById('btn-world-fireworks')?.addEventListener('click', () => {
    if (state.inventory.silver < 30000) {
      showAchievementToast('银两不足', '燃放长安盛世烟花秀需要 3 万银两', 0);
      return;
    }
    state.inventory.silver -= 30000;
    ui.emoteMenuOpen = false;
    sfx.jackpotFanfare();
    worldStage?.launchFireworksShow(6);
    pushServerBroadcast('长安烟花庆典', `烟花璀璨映盛唐！「${state.squadName}」在【${WORLD_MAPS[ui.worldMap].name}】燃放了漫天盛世烟花！`, false);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-imperial-gala')?.addEventListener('click', () => {
    try {
      const res = launchImperialLanternGala(state);
      ui.worldDrawerOpen = false;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(8);
        worldStage.playSquadCelebration('🏮 长安盛世花灯烟花大典 · 普天同庆！');
      }
      showAchievementToast('🏮 长安盛世灯会烟花大典！', res.summary, 2);
      unlockAchievement('ach_imperial_gala', '盛唐长安花灯大典', '在 2.5D 长安大世界举办盛世花灯烟花大典，漫天烟火普天同庆！', 3);
      pushServerBroadcast('长安盛世花灯大典', `盛世欢歌！「${state.squadName}」在【${WORLD_MAPS[ui.worldMap].name}】举办盛世花灯烟花大典，获御赐红利 +${(res.blessingSilver / 10000).toFixed(1)}万银与🐉神兜兜×${res.shenDouDouGain}！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-action-red-rain]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!worldStage || ui.mode !== 'world') return;
      const active = worldStage.getActiveEnvelopeCount();
      if (active > 0) {
        worldStage.collectAllSkyEnvelopes();
        sfx.jackpotFanfare();
        return;
      }
      try {
        const rain = launchRedEnvelopeRain(state, false);
        ui.worldDrawerOpen = false;
        sfx.jackpotFanfare();
        worldStage.spawnSkyRedEnvelopes(rain.waveCount, rain.kingIndex);
        worldStage.spawnEmoteBubble('#28', '🧧', '长安财神发红包雨啦！', true);
        showAchievementToast('🧧 长安天降财神红包雨！', '6 个发光红封（含 1 个👑金顶大红包）正飘落长安！直接点击地图红封或点右上按钮一键全收！', 0);
        pushServerBroadcast('长安天降红包雨', `喜从天降！「${state.squadName}」在【${WORLD_MAPS[ui.worldMap].name}】豪洒 6 个财神红包，漫天烟花迎福来！`, false);
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    })
  );
  document.querySelectorAll<HTMLElement>('[data-action-kindergarten]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!worldStage || ui.mode !== 'world') return;
      const active = worldStage.getActiveKindergartenCount();
      if (active > 0) {
        worldStage.catchAllKindergartenBabies();
        sfx.jackpotFanfare();
        return;
      }
      try {
        const wave = launchPetKindergartenWave(state, false);
        ui.worldDrawerOpen = false;
        sfx.jackpotFanfare();
        worldStage.spawnKindergartenBabies(wave.babies);
        worldStage.spawnEmoteBubble('#28', '🌈', '有人挖塌宝宝幼儿园啦!快捉变异!', true);
        showAchievementToast(
          '🌈 野外宝宝幼儿园奇遇降临！',
          `3 只七彩变异神宠（${wave.babies.map((b) => `${b.isRareJackpot ? '👑' : ''}${b.name}`).join(' / ')}）正蹦跳在地图上！点谁捉谁或点右上按钮一键全捉！`,
          0
        );
        pushServerBroadcast(
          '突发奇遇 · 宝宝幼儿园',
          `🌈 有人挖塌了神兽幼儿园！3 只变异神宠宝宝（${wave.babies.map((b) => b.name).join('、')}）逃窜至【${WORLD_MAPS[ui.worldMap].name}】，速速点击捕捉！`,
          true
        );
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    })
  );
  document.querySelectorAll<HTMLElement>('[data-speed-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.speedUnit;
      if (!uid || !ui.session) return;
      const u = ui.session.units.find((x) => x.battleId === uid && x.alive);
      if (!u) return;
      if (u.side === 'enemy') {
        ui.selectedTargetId = u.battleId;
        battleStage?.setSelection(getCurrentCommandActor()?.battleId ?? null, ui.selectedTargetId);
        sfx.click();
        renderHudAndModal();
      } else if (u.kind === 'hero') {
        ui.selectedSlotIndex = u.slotIndex;
        ui.commandingKind = 'hero';
        syncDefaultPendingActionForActor();
        battleStage?.setSelection(getCurrentCommandActor()?.battleId ?? null, ui.selectedTargetId);
        sfx.click();
        renderHudAndModal();
      }
    });
  });
  document.getElementById('btn-release-junk-pets')?.addEventListener('click', () => {
    const prot = new Set<string>();
    if (ui.alchemyMainUid) prot.add(ui.alchemyMainUid);
    if (ui.alchemySubUid) prot.add(ui.alchemySubUid);
    const { releasedCount, refundSilver } = releaseJunkPets(state, prot);
    if (releasedCount === 0) return;
    if (!state.pets.some((p) => p.uid === ui.selectedPetUid)) {
      ui.selectedPetUid = state.pets[0]?.uid ?? null;
    }
    sfx.click();
    showAchievementToast('🧹 放生回收完成', `已安全放生 ${releasedCount} 只低技闲置废胚，返还银两 +${formatSilver(refundSilver)}！`, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-bulk-gem-all')?.addEventListener('click', () => {
    const { upgradedCount, totalSpent } = upgradeAllEquippedGemsOneStep(state);
    if (upgradedCount === 0) {
      showAchievementToast('宝石锻造提示', '五开全队已穿戴装备均已满 10 锻，或当前银两不足。', 0);
      return;
    }
    sfx.forgeHammer();
    sfx.jackpotFanfare();
    showAchievementToast('💎 全队装备宝石飞升！', `一键为五开 ${upgradedCount} 件穿戴装备镶嵌 +1 锻最优宝石（共耗 ${formatSilver(totalSpent)}），战力飙至 ${computeSquadPower(state).toLocaleString()}！`, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-bulk-star-all')?.addEventListener('click', () => {
    const { upgradedCount, totalSpent } = upgradeAllEquippedLingShiOneStep(state);
    if (upgradedCount === 0) {
      showAchievementToast('星辉石提示', '五开全队已佩戴灵饰均已满 8 锻，或当前银两不足。', 0);
      return;
    }
    sfx.forgeHammer();
    sfx.innerCoreChime();
    showAchievementToast('⭐ 全队灵饰星辉石飞升！', `一键为五开 ${upgradedCount} 件佩戴灵饰镶嵌 +1 锻星辉石（共耗 ${formatSilver(totalSpent)}），战力飙至 ${computeSquadPower(state).toLocaleString()}！`, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-auto-equip-squad')?.addEventListener('click', () => {
    const res = autoEquipBestForSquad(state);
    sfx.achievement();
    showAchievementToast('⚡ 五开一键智能配装成功', res.summary, 0);
    if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-fabao-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.fabaoSubMode = btn.dataset.fabaoSubmode as 'classic' | 'tier4' | 'formations';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-bulk-upgrade-formations')?.addEventListener('click', () => {
    try {
      const res = bulkUpgradeAllFormationsOneStep(state);
      ui.lastFormationMsg = res.summary;
      if (res.upgradedCount > 0) {
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(res.allMaxed25 ? 6 : 3);
          worldStage.playSquadCelebration(`🧭 五阵奇门齐研 · ${res.totalLevel}/25级`);
        }
        unlockAchievement('ach_form_bulk', '奇门阵图大成', '同步研习盛唐五大奇门兵法阵图！', 2);
        if (res.allMaxed25) {
          unlockAchievement('ach_form_all25', '奇门遁甲 · 五阵兵法宗师', '五大奇门阵法全部研习至满阶 Lv.5（25/25），永久血攻+5%·速+40！', 8);
          pushServerBroadcast('奇门兵法宗师', `运筹帷幄！「${state.squadName}」五大奇门阵法全满 25/25 级，荣膺【🧭 奇门遁甲 · 五阵兵法宗师】！`, true);
        }
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-refine-tier4]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.refineTier4 as Tier4FabaoId;
      try {
        const res = refineTier4Fabao(state, id);
        if (res.level >= 9 || res.unlockedNew) sfx.jackpotFanfare();
        else sfx.innerCoreChime();
        showAchievementToast(
          `👑 四级至尊法宝 · ${res.name} Lv.${res.level}`,
          `${res.unlockedNew ? '炼化出世！' : `精进至第 ${res.level} 层！`}五开总战力飙升至 ${res.powerAfter.toLocaleString()}！`,
          res.level >= 9 ? 4 : res.unlockedNew ? 2 : 0
        );
        if (res.unlockedNew) {
          unlockAchievement('ach_tier4_fabao_first', '四级至尊法宝传人', `在法宝炼化殿成功炼化首件四级至尊法宝【${res.name}】！`, 3);
        }
        if (res.level >= 9) {
          pushServerBroadcast('四级法宝大圆满', `神光冲霄！「${state.squadName}」将四级至尊法宝【${res.name}】修炼至第 9 层大圆满！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('暂无法炼化', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-tier4-fabaos')?.addEventListener('click', () => {
    try {
      const res = bulkRefineAllTier4Fabaos(state);
      if (res.upgradedCount === 0) return;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(5);
        worldStage.playSquadCelebration('👑 五件四级至尊法宝齐鸣！');
      }
      const allMax = (Object.keys(TIER4_FABAOS) as Tier4FabaoId[]).every((k) => (state.tier4Fabaos?.[k] ?? 0) >= 9);
      showAchievementToast(
        allMax ? '👑 五件四级至尊法宝全部满9层！' : '👑 五件四级法宝齐炼大进！',
        `已同步炼化/精进 ${res.upgradedCount} 件四级至尊法宝（8折耗 ${formatSilver(res.cost)}），战力飙至 ${res.powerAfter.toLocaleString()}！`,
        allMax ? 6 : 2
      );
      unlockAchievement('ach_tier4_fabao_first', '四级至尊法宝传人', '在法宝炼化殿成功炼化四级至尊法宝！', 3);
      if (allMax) {
        unlockAchievement('ach_tier4_fabao_allmax', '三界四级法宝大宗师', '将全部五件四级至尊法宝（宿幕星河/凌波仙符/河图洛书/蟠龙玉璧/落雨金钱）修满第 9 层！', 6);
        pushServerBroadcast('五宝齐满九层', `惊天动地！「${state.squadName}」将全部五件四级至尊法宝修至满 9 层大圆满，藏宝阁暴涨 +¥25,000！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-upgrade-fabao]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fbId = btn.dataset.upgradeFabao as FabaoId;
      const fb = FABAOS[fbId];
      if (!fb) return;
      state.fabaoLevels = state.fabaoLevels ?? {};
      const curLv = state.fabaoLevels[fbId] ?? 0;
      if (curLv >= 9) return;
      const cost = curLv === 0 ? fb.unlockPrice : fb.upgradeBasePrice * curLv;
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `炼化/升级【${fb.name}】需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      state.fabaoLevels[fbId] = curLv + 1;
      sfx.achievement();
      showAchievementToast(`🔮 法宝【${fb.name}】${curLv === 0 ? '炼化成功' : `升至第 ${curLv + 1} 层`}`, fb.desc, curLv + 1 === 9 ? 2 : 0);
      if (curLv + 1 === 9) {
        unlockAchievement(`ach_fabao_max_${fbId}`, `满层法宝 · ${fb.name}`, `将经典法宝【${fb.name}】修炼至第 9 层大圆满！`, 2);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-toggle-fabao]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fbId = btn.dataset.toggleFabao as FabaoId;
      const hero = state.heroes[ui.squadHeroIndex];
      const fb = FABAOS[fbId];
      if (!hero || !fb) return;
      hero.fabao = hero.fabao ?? [];
      if (hero.fabao.includes(fbId)) {
        hero.fabao = hero.fabao.filter((x) => x !== fbId);
        sfx.click();
      } else {
        if (hero.fabao.length >= 2) hero.fabao.shift();
        hero.fabao.push(fbId);
        sfx.magic('buff');
        showAchievementToast(`🔮 ${hero.name} 佩戴【${fb.name}】`, fb.desc, 0);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-condense-star]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.condenseStar as keyof BaseStats;
      const hero = state.heroes[ui.squadHeroIndex];
      if (!hero || !key) return;
      hero.potentialStars = hero.potentialStars ?? {};
      const cur = hero.potentialStars[key] ?? 0;
      if (cur >= 20 || state.inventory.silver < 180000) return;
      state.inventory.silver -= 180000;
      hero.potentialStars[key] = Math.min(20, cur + 5);
      const allLit = (['vit', 'mag', 'str', 'end', 'agi'] as Array<keyof BaseStats>).every((k) => (hero.potentialStars?.[k] ?? 0) >= 5);
      if (allLit) {
        sfx.achievement();
        unlockAchievement('ach_star_resonance', '五行天象共鸣', `${hero.name} 点亮潜能果五星天象，激活永久全属性 +8% 共鸣！`, 3);
      } else {
        sfx.magic('buff');
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-condense-all-stars')?.addEventListener('click', () => {
    const hero = state.heroes[ui.squadHeroIndex];
    if (!hero || state.inventory.silver < 750000) {
      showAchievementToast('银两不足', '一键凝结五星各 +5 潜能果需要 75 万银两', 0);
      return;
    }
    state.inventory.silver -= 750000;
    hero.potentialStars = hero.potentialStars ?? {};
    for (const k of ['vit', 'mag', 'str', 'end', 'agi'] as Array<keyof BaseStats>) {
      hero.potentialStars[k] = Math.min(20, (hero.potentialStars[k] ?? 0) + 5);
    }
    sfx.achievement();
    unlockAchievement('ach_star_resonance', '五行天象共鸣', `${hero.name} 点亮潜能果五星天象，激活永久全属性 +8% 共鸣！`, 3);
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-condense-squad-stars')?.addEventListener('click', () => {
    try {
      const res = autoCondenseSquadPotentialStars(state);
      if (res.heroesUpgraded === 0) {
        showAchievementToast('🌌 五开星盘已大圆满', '全队 5 位角色的五大星位均已达到 20/20 满果！', 0);
        return;
      }
      sfx.jackpotFanfare();
      showAchievementToast(
        '🌌 五开全员五行天象共鸣达成！',
        `为 ${res.heroesUpgraded} 位角色同步凝结五星潜能果（+8% 全属性），五开总战力飙至 ${res.powerAfter.toLocaleString()}！`,
        4
      );
      unlockAchievement('ach_star_resonance_5all', '盛唐五星齐辉大圆满', '让五开全队 5 位角色同时点亮【五行天象共鸣】！', 4);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-stars-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.starsSubMode = btn.dataset.starsSubmode as 'stars' | 'huasheng' | 'qianyuan';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-condense-qianyuan')?.addEventListener('click', () => {
    try {
      const res = condenseNextQianyuanOrb(state);
      ui.lastQianyuanMsg = res.summary;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(res.reachedMax9 ? 6 : 3);
        worldStage.playSquadCelebration(`☯️ 乾元凝丹 · ${res.def.name} (${res.newCount}/9)`);
      }
      unlockAchievement('ach_qianyuan_first', '乾元丹初成', `成功在奇经九丹周天殿凝炼第一颗乾元丹【${res.def.name}】！`, 2);
      if (res.reachedMax9) {
        unlockAchievement('ach_qianyuan_9', '九丹归元 · 飞升大天尊', '圆满凝炼全部九颗奇经乾元丹，激活全员开局怒气+25！', 10);
        pushServerBroadcast('奇经九丹归元', `仙气冲霄！「${state.squadName}」圆满凝炼全部九颗乾元丹，荣膺【☯️ 九丹归元 · 飞升大天尊】！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-mounts-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.mountsSubMode = btn.dataset.mountsSubmode as 'runway' | 'mounts' | 'cards';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-refine-card-codex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cardId = btn.dataset.refineCardCodex as CardCodexId;
      try {
        const res = refineTransformCardCodex(state, cardId);
        ui.lastCardCodexMsg = res.summary;
        sfx.innerCoreChime();
        unlockAchievement('ach_card_codex_first', '七十二变初启', `首次在盛唐变身卡殿炼化【${res.def.name}】！`, 2);
        if (res.reachedMax60) {
          sfx.jackpotFanfare();
          if (worldStage && ui.mode === 'world') {
            worldStage.launchFireworksShow(5);
            worldStage.playSquadCelebration('🎭 七十二变幻化宗师 · 60★满炼！');
          }
          unlockAchievement('ach_card_codex_master', '七十二变幻化宗师', '十二枚盛唐变身玉符全炼满 60/60★，永久全队血攻+6%·双暴+2.5%！', 8);
          pushServerBroadcast('七十二变幻化大成', `恭喜「${state.squadName}」十二变身玉符全满 60★，荣膺【🎭 七十二变幻化宗师】！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('炼化受阻', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-refine-cards')?.addEventListener('click', () => {
    try {
      const res = bulkRefineAllTransformCards(state);
      ui.lastCardCodexMsg = res.summary;
      if (res.refinedCount > 0) {
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(res.reachedMax60 ? 5 : 3);
          worldStage.playSquadCelebration(`🎭 十二玉符齐炼 · ${res.totalStars}/60★`);
        }
        unlockAchievement('ach_card_codex_first', '七十二变初启', '开启盛唐十二变身玉符图鉴炼化！', 2);
        if (res.totalStars >= 30) {
          unlockAchievement('ach_card_codex_30', '变化通神三十星', '盛唐变身卡殿突破 30/60★，激活全队 +1.0% 双暴光环！', 4);
        }
        if (res.reachedMax60) {
          unlockAchievement('ach_card_codex_master', '七十二变幻化宗师', '十二枚盛唐变身玉符全炼满 60/60★，永久全队血攻+6%·双暴+2.5%！', 8);
          pushServerBroadcast('七十二变幻化大成', `恭喜「${state.squadName}」十二变身玉符全满 60★，荣膺【🎭 七十二变幻化宗师】！`, true);
        }
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-sworn-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.swornSubMode = btn.dataset.swornSubmode as 'sworn' | 'child' | 'clan';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-switch-clan-house]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hId = btn.dataset.switchClanHouse as ClanHouseId;
      ui.lastClanMsg = switchNobleClanHouse(state, hId);
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-cultivate-clan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vId = btn.dataset.cultivateClan as ClanVirtueId;
      try {
        const res = cultivateClanVirtue(state, vId);
        ui.lastClanMsg = res.summary;
        sfx.innerCoreChime();
        if (res.allMaxed30) sfx.jackpotFanfare();
        unlockAchievement('ach_clan_first', '盛唐世家立宗', `首次在名门世家祠堂修习【${res.def.name}】！`, 2);
        if (res.allMaxed30) {
          unlockAchievement('ach_clan_master', '盛唐第一名门世家', '圆满传承宗族六大家风 30/30 重，全队血攻额外 +3%！', 8);
          pushServerBroadcast('盛唐第一名门', `万世流芳！「${state.squadName}」宗族六大家风 30/30 重圆满传承，荣膺【🏯 盛唐第一名门世家】！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-cultivate-clan')?.addEventListener('click', () => {
    try {
      const res = bulkCultivateAllClanVirtues(state);
      ui.lastClanMsg = res.summary;
      if (res.upgradedCount > 0) {
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(res.allMaxed30 ? 6 : 3);
          worldStage.playSquadCelebration(`🏯 名门六风齐修 · ${res.totalLevels}/30重`);
        }
        unlockAchievement('ach_clan_first', '盛唐世家立宗', '开启盛唐名门世家宗族六大家风修习！', 2);
        if (res.allMaxed30) {
          unlockAchievement('ach_clan_master', '盛唐第一名门世家', '圆满传承宗族六大家风 30/30 重，全队血攻额外 +3%！', 8);
          pushServerBroadcast('盛唐第一名门', `万世流芳！「${state.squadName}」宗族六大家风 30/30 重圆满传承，荣膺【🏯 盛唐第一名门世家】！`, true);
        }
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-codex-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.codexSubMode = btn.dataset.codexSubmode as 'cbg' | 'halloffame' | 'tomes';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-study-tome]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.studyTome as SacredTomeId;
      try {
        const res = studySacredTome(state, tid);
        ui.lastTomeMsg = res.summary;
        sfx.innerCoreChime();
        if (res.allMaxed45) sfx.jackpotFanfare();
        unlockAchievement('ach_tome_first', '藏经阁初卷', `首次研读盛唐传世典籍${res.def.name}！`, 2);
        if (res.allMaxed45) {
          unlockAchievement('ach_tome_all45', '天书九卷 · 盛唐文武大圣', '通读盛唐天书九卷 45/45 章，全队血攻+3.5%·双暴+1.5%！', 10);
          pushServerBroadcast('天书九卷大成', `文武兼修！「${state.squadName}」通读盛唐天书九卷 45/45 章，荣膺【📜 天书九卷 · 盛唐文武大圣】！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-bulk-study-tomes')?.addEventListener('click', () => {
    try {
      const res = bulkStudyAllSacredTomes(state);
      ui.lastTomeMsg = res.summary;
      if (res.studiedCount > 0) {
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world') {
          worldStage.launchFireworksShow(res.allMaxed45 ? 8 : 4);
          worldStage.playSquadCelebration(`📜 天书九卷齐读 · ${res.totalChapters}/45章`);
        }
        unlockAchievement('ach_tome_first', '藏经阁初卷', '开启盛唐天书九卷传世典籍研读！', 2);
        if (res.allMaxed45) {
          unlockAchievement('ach_tome_all45', '天书九卷 · 盛唐文武大圣', '通读盛唐天书九卷 45/45 章，全队血攻+3.5%·双暴+1.5%！', 10);
          pushServerBroadcast('天书九卷大成', `文武兼修！「${state.squadName}」通读盛唐天书九卷 45/45 章，荣膺【📜 天书九卷 · 盛唐文武大圣】！`, true);
        }
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-promote-honor-rank')?.addEventListener('click', () => {
    try {
      const res = promoteAllEligibleHonorRanks(state);
      ui.lastHonorMsg = res.summary;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(5);
        worldStage.playSquadCelebration(`👑 凌烟阁敕封 · ${res.newRankDef.name}！`);
      }
      showAchievementToast(`👑 敕封晋阶 · ${res.newRankDef.name}！`, res.summary, res.newRank >= 6 ? 6 : 3);
      unlockAchievement('ach_honor_first', '凌烟阁初受敕封', `在盛唐凌烟阁功勋殿首次获封【${res.newRankDef.name}】！`, 2);
      if (res.newRank >= 8) {
        unlockAchievement('ach_honor_emperor', '盛唐武神大帝', '在盛唐凌烟阁功勋殿荣膺至高八阶【盛唐武神大帝】，全队双攻血+10%·速+75！', 10);
      }
      pushServerBroadcast('凌烟阁敕封大典', `圣旨到！「${state.squadName}」功勋卓著，荣膺【👑 ${res.newRankDef.name}】（全号总战力 ${res.powerAfter.toLocaleString()}）！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('暂未满足品阶', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-child-path]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.childPath as ChildPathId;
      try {
        const res = adoptOrSwitchChild(state, pid);
        sfx.jackpotFanfare();
        showAchievementToast(
          res.isNewAdopt ? `👶 喜迎神童 · ${res.name}！` : `🔄 转修神童 · ${res.name}！`,
          `已激活【${res.pathName}】，总战力飙至 ${res.powerAfter.toLocaleString()}！`,
          res.isNewAdopt ? 2 : 0
        );
        if (res.isNewAdopt) {
          unlockAchievement('ach_adopt_child', '盛唐喜添神童', '在五开仙童养育阁领养第一位六艺神童！', 2);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-train-art]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const artId = btn.dataset.trainArt as SixArtId;
      try {
        const res = trainChildSixArt(state, artId);
        if (res.graduated) sfx.jackpotFanfare();
        else sfx.innerCoreChime();
        showAchievementToast(
          `📚 六艺精进 · ${res.artName} Lv.${res.level}`,
          `六艺总修为 ${res.totalArts}/60，五开总战力提升至 ${res.powerAfter.toLocaleString()}！`,
          res.graduated ? 4 : 0
        );
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('暂无法修行', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-graduate-child-all')?.addEventListener('click', () => {
    try {
      const res = graduateChildAllSixArts(state);
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(6);
        worldStage.playSquadCelebration('👑 六艺成年毕业神童出师 · 战力飞升！');
      }
      showAchievementToast(
        '👑 六艺毕业神童 · 功德圆满！',
        `六艺全部冲满 60/60 级！全队+900血/+160双攻/+140双防/+50速 · 藏宝阁 +¥${res.cbgValue.toLocaleString()} · 战力 ${res.powerAfter.toLocaleString()}！`,
        5
      );
      unlockAchievement('ach_child_graduate', '六艺状元神童宗师', '将五开仙童的礼乐射御书数六艺全部修满 60/60 成年毕业！', 5);
      pushServerBroadcast('六艺神童出师', `瑞彩满长安！「${state.squadName}」门下神童【${state.child?.name ?? '仙童'}】六艺 60/60 大圆满毕业，藏宝阁暴涨 +¥22,000！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-apply-dye-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const themeId = btn.dataset.applyDyeTheme as SquadDyeThemeId;
      try {
        const res = applySquadDyeTheme(state, themeId);
        if (res.newlyUnlocked) sfx.jackpotFanfare();
        else sfx.magic('buff');
        if (worldStage && ui.mode === 'world') {
          worldStage.loadMap(ui.worldMap, state);
          if (res.newlyUnlocked) worldStage.launchFireworksShow(4);
          worldStage.spawnEmoteBubble('#28', '🎨', `五开换装【${res.theme.name}】！`, true);
        }
        showAchievementToast(
          `${res.theme.icon} 五开换装 · ${res.theme.name}！`,
          res.newlyUnlocked
            ? `五开全队统一染色成功！永久全队气血/速度 +0.5% · 藏宝阁 +¥3,000（当前战力 ${res.powerAfter.toLocaleString()}）！`
            : `已免费将五开全员切换为【${res.theme.name}】配色并同步 2.5D 世界队列！`,
          res.newlyUnlocked ? 2 : 0
        );
        if (res.unlockedCount === 1) {
          unlockAchievement('ach_squad_theme_1', '盛唐五开时尚天团', '在五开霓裳走秀台解锁首套五开战队统一主题染色！', 2);
        } else if (res.unlockedCount >= SQUAD_DYE_THEMES.length) {
          unlockAchievement('ach_squad_theme_all', '三界霓裳炫彩宗师', '集齐全部 6 套五开战队染色主题，永久气血/速度 +3% 与藏宝阁 +¥18,000！', 5);
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-ascend-huasheng')?.addEventListener('click', () => {
    try {
      const res = ascendHuashengLayer(state);
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.loadMap(ui.worldMap, state);
        worldStage.launchFireworksShow(res.level >= 9 ? 6 : 3);
        worldStage.playSquadCelebration(`🪷 证道【${res.tierName}】！`);
      }
      showAchievementToast(
        `🪷 渡劫成功 · ${res.tierName}！`,
        `五开全属性永久 +${(res.level * 2.2).toFixed(1)}%，总战力飙升至 ${res.powerAfter.toLocaleString()}！${res.milestoneReward}`,
        res.level >= 9 ? 6 : res.level % 3 === 0 ? 3 : 1
      );
      if (res.level === 1) {
        unlockAchievement('ach_huasheng_1', '初入化圣金莲境', '五开小队渡劫突破【化圣一层】，在 2.5D 世界解锁队长金莲圣环！', 3);
      }
      if (res.level >= 9) {
        unlockAchievement('ach_huasheng_9', '三界化圣九重天', '证道梦幻最高荣耀【化圣九层 · 天尊】，全队全属性 +19.8%！', 8);
        pushServerBroadcast('三界化圣九层', `九天祥云齐聚！「${state.squadName}」功德圆满证道梦幻巅峰【化圣九层 · 天尊】，藏宝阁暴涨 +¥27,000！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('暂无法突破化圣', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-guild-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [gid, stepStr] = (btn.dataset.guildSkill ?? '').split(':') as [GuildSkillId, string];
      const def = GUILD_SKILLS[gid];
      if (!def) return;
      state.guildSkills = state.guildSkills ?? {};
      const cur = state.guildSkills[gid] ?? 0;
      const steps = Math.min(Number(stepStr) || 1, 20 - cur);
      if (steps <= 0) return;
      let totalCost = 0;
      for (let i = 0; i < steps; i++) totalCost += Math.round(def.costPerLevel * (1 + (cur + i) * 0.25));
      if (state.inventory.silver < totalCost) {
        showAchievementToast('银两不足', `研习【${def.name}】+${steps} 级需要 ${formatSilver(totalCost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= totalCost;
      state.guildSkills[gid] = cur + steps;
      sfx.achievement();
      showAchievementToast(
        `🏯 帮派技能提升 · ${def.name}`,
        `全队共享【${def.name}】已升至 Lv.${state.guildSkills[gid]} / 20！`,
        0
      );
      if (state.guildSkills[gid]! >= 10) {
        unlockAchievement(`ach_guild_${gid}`, `帮派绝学 · ${def.name}大成`, `将全队共享帮派辅助技能【${def.name}】研习至 Lv.10+！`, 2);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-refill-pills')?.addEventListener('click', () => {
    if (state.inventory.silver < 80000) {
      showAchievementToast('银两不足', '一键满补五开战斗药囊需要 8 万银两', 0);
      return;
    }
    state.inventory.silver -= 80000;
    state.inventory.hpPills += 10;
    state.inventory.cleansePills += 10;
    state.inventory.revivePills += 10;
    state.inventory.mpPills += 10;
    sfx.magic('heal');
    showAchievementToast('💊 五开药囊已满补！', '大金香玉 / 五龙丹 / 九转还魂丹 / 蛇胆酒各 +10 枚！', 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-select-formation]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.formation = btn.dataset.selectFormation as FormationId;
      sfx.click();
      showAchievementToast(`🧭 已切换【${FORMATIONS[state.formation].name}】`, FORMATIONS[state.formation].desc, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-upgrade-formation]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fid = btn.dataset.upgradeFormation as FormationId;
      state.formationLevels = state.formationLevels ?? {};
      const cur = state.formationLevels[fid] ?? 1;
      if (cur >= 5) return;
      const cost = cur * 220000;
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `升级【${FORMATIONS[fid].name}】至 Lv.${cur + 1} 需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      state.formationLevels[fid] = cur + 1;
      sfx.achievement();
      showAchievementToast(`🧭 ${FORMATIONS[fid].name} 升至 Lv.${cur + 1}！`, '全队实战阵法加成 +2.5%，战场地面激活发光符阵！', cur + 1 === 5 ? 2 : 0);
      if (cur + 1 === 5) {
        unlockAchievement(`ach_form_max_${fid}`, `满级阵法 · ${FORMATIONS[fid].name}`, `将【${FORMATIONS[fid].name}】研习至 Lv.5 大圆满！`, 2);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-export-save')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `menghuan-solo-save-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    sfx.click();
    showAchievementToast('💾 存档导出成功', '已将当前五开全量存档下载为本地 JSON 文件！', 0);
  });
  document.getElementById('btn-import-save')?.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result)) as GameState;
          if (!parsed || !Array.isArray(parsed.heroes) || parsed.heroes.length !== 5) {
            showAchievementToast('导入失败', '无效的五开存档 JSON 格式', 0);
            return;
          }
          state = hydrateMissingFields(parsed);
          scheduleSave();
          if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
          sfx.achievement();
          showAchievementToast('📂 存档导入成功', `已恢复五开队伍「${state.squadName}」，战力 ${computeSquadPower(state).toLocaleString()}！`, 0);
          renderHudAndModal();
        } catch {
          showAchievementToast('导入失败', 'JSON 文件解析异常', 0);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  });
  document.querySelectorAll<HTMLElement>('[data-claim-milestone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pts = Number(btn.dataset.claimMilestone ?? 0);
      try {
        const res = claimAchievementMilestone(state, pts);
        sfx.jackpotFanfare();
        showAchievementToast(`🏅 领取【${res.title}】！`, `获得豪礼：${res.rewardSummary}`, 0);
        if (pts >= 50) {
          pushServerBroadcast('成就殿堂捷报', `荣耀加身！「${state.squadName}」成就点突破 ${pts} 点，喜提【${res.title}】：${res.rewardSummary}！`, true);
        }
        scheduleSave();
        renderHudAndModal();
      } catch {
        // already claimed or insufficient points
      }
    });
  });
  document.getElementById('btn-save-squad-name')?.addEventListener('click', () => {
    const inp = document.getElementById('input-squad-name') as HTMLInputElement | null;
    const next = (inp?.value ?? '').trim().slice(0, 14);
    if (!next) return;
    state.squadName = next;
    sfx.achievement();
    showAchievementToast('✏️ 五开战队改名成功', `全服天梯榜与三界传音已更新为【${next}】！`, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-equip-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.equipTitle ?? '';
      state.equippedTitle = state.equippedTitle === t ? '' : t;
      sfx.innerCoreChime();
      showAchievementToast(
        state.equippedTitle ? `🎖️ 佩戴称号【${state.equippedTitle}】` : '已卸下称号',
        state.equippedTitle ? '紫金炫彩头衔已悬浮在世界地图队长头顶！' : '已隐藏头顶称号',
        0
      );
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-cbg-sell]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [kind, uid] = (btn.dataset.cbgSell ?? '').split(':') as ['pet' | 'equip' | 'lingshi', string];
      try {
        const res = consignSurplusOnCBG(state, kind, uid);
        if (kind === 'pet' && ui.selectedPetUid === uid) ui.selectedPetUid = state.pets[0]?.uid ?? null;
        sfx.jackpotFanfare();
        showAchievementToast(
          `🏛️ 藏宝阁秒拍成交！`,
          `【${res.soldTitle}】(估¥${res.rmbValue.toLocaleString()}) 已被全服豪门秒拍，实收银两 +${formatSilver(res.silverEarned)}！`,
          res.rmbValue >= 5000 ? 2 : 0
        );
        pushServerBroadcast(
          '藏宝阁成交',
          `重磅秒拍！「${state.squadName}」寄售的【${res.soldTitle}】以 ¥${res.rmbValue.toLocaleString()} 成交，净赚 ${formatSilver(res.silverEarned)} 银两！`,
          res.rmbValue >= 5000
        );
        scheduleSave();
        renderHudAndModal();
      } catch {
        // protected item
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-squad-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.squadTab = btn.dataset.squadTab as AppUiState['squadTab'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-sworn-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.swornPreset!;
      switchSwornPreset(state, pid);
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-sworn-upgrade')?.addEventListener('click', () => {
    try {
      const res = formOrUpgradeSwornBond(state);
      addDailyActivity(state, 15);
      if (res.formedNow || res.level % 2 === 0) sfx.jackpotFanfare();
      else sfx.innerCoreChime();
      showAchievementToast(
        res.formedNow ? `🏮 桃园结义大典 · ${res.groupTitle}！` : `🍶 金兰义气升至 Lv.${res.level}！`,
        res.formedNow
          ? `五开结成金兰【${res.groupTitle}】！当前全队战力 ${res.powerAfter.toLocaleString()}！`
          : `【${res.groupTitle}】金兰同心共鸣增强！当前全队战力 ${res.powerAfter.toLocaleString()}！`,
        res.formedNow ? 3 : res.level === 10 ? 5 : 0
      );
      if (res.formedNow) {
        unlockAchievement('ach_sworn_formed', '桃园结义五开同心', `五开小队焚香结义，共谱金兰【${res.groupTitle}】！`, 3);
        pushServerBroadcast('桃园结义大典', `桃花灼灼映长安！「${state.squadName}」焚香结义立下金兰【${res.groupTitle}】，义震三界！`, true);
      }
      if (res.level === 10) {
        unlockAchievement('ach_sworn_max', '义震三界金兰满级', `将五开桃园结义金兰义气提升至满级 Lv.10！`, 5);
        if (ui.mode === 'world' && worldStage) worldStage.launchFireworksShow(6);
      }
      scheduleSave();
      renderHudAndModal();
    } catch {
      const need = getSwornUpgradeCost(state.sworn?.level ?? 0, Boolean(state.sworn?.formed));
      showAchievementToast('银两不足', `结义/敬酒升级需要 ${formatSilver(need)} 银两`, 0);
    }
  });
  document.getElementById('btn-equip-sworn-title')?.addEventListener('click', () => {
    if (!state.sworn?.formed) return;
    state.equippedTitle = `${state.sworn.groupTitle}·${state.sworn.memberTitles[0] ?? '队长'}`;
    sfx.innerCoreChime();
    if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
    showAchievementToast('👑 已佩戴结拜雅号', `世界地图队长头顶已亮起炫彩称号【${state.equippedTitle}】！`, 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-ride-mount]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mid = btn.dataset.rideMount as MountId;
      if (!MYTHIC_MOUNTS[mid] || (state.mountLevels?.[mid] ?? 0) <= 0) return;
      state.activeMount = mid;
      state.flyingMount = true;
      sfx.innerCoreChime();
      showAchievementToast(`🐎 乘骑祥瑞 · ${MYTHIC_MOUNTS[mid].name}`, `已统御全队出战召唤兽并开启彩色祥瑞光云！`, 0);
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-upgrade-mount]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mid = btn.dataset.upgradeMount as MountId;
      const m = MYTHIC_MOUNTS[mid];
      if (!m) return;
      state.mountLevels = state.mountLevels ?? { xiangyun: 1 };
      const curLv = state.mountLevels[mid] ?? 0;
      if (curLv >= 10) return;
      const cost = curLv === 0 ? m.unlockPrice : Math.round(m.upgradeBase * (1 + curLv * 0.35));
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `${curLv === 0 ? '解锁' : '培养'}【${m.name}】需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      state.mountLevels[mid] = curLv + 1;
      state.activeMount = mid;
      state.flyingMount = true;
      sfx.jackpotFanfare();
      showAchievementToast(`🐎 祥瑞坐骑${curLv === 0 ? '解锁' : '升级'} · ${m.name}`, `【${m.name}】已达 Lv.${curLv + 1}/10 并自动乘骑统御全队召唤兽！`, curLv === 0 ? 2 : 0);
      if (curLv === 0 && mid === 'qinglongnian') {
        unlockAchievement('ach_qinglong_mount', '九天青龙辇至尊', '成功解锁长安顶级神豪祥瑞坐骑【九天青龙辇】！', 4);
      }
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-open-ls-forge]').forEach((el) => {
    el.addEventListener('click', () => {
      ui.activeModal = 'forge';
      ui.forgeTab = 'lingshi';
      sfx.click();
      renderHudAndModal();
    });
  });

  // LingShi Forge & Appraisal Events
  document.querySelectorAll<HTMLElement>('[data-ls-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.lsCraftSlot = btn.dataset.lsSlot as LingShiSlot;
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-ls-lv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.lsCraftLevel = Number(btn.dataset.lsLv);
      sfx.click();
      renderHudAndModal();
    });
  });

  const identifyLsList = (uids: string[]) => {
    state.lingshis = state.lingshis ?? [];
    let anyTriple = false;
    ui.justRevealedUids = new Set();
    for (const id of uids) {
      const idx = state.lingshis.findIndex((x) => x.uid === id);
      if (idx < 0 || state.lingshis[idx].identified) continue;
      const out = identifyLingShi(state.lingshis[idx]);
      state.lingshis[idx] = out.item;
      ui.justRevealedUids.add(out.item.uid);
      if (out.isTripleSame) {
        anyTriple = true;
        state.stats.tripleLingShiCount = (state.stats.tripleLingShiCount ?? 0) + 1;
        if (out.achievement) unlockAchievement(out.achievement.id, out.achievement.title, out.achievement.desc, out.achievement.points);
        pushServerBroadcast('灵饰三同', `欧皇炸屏！「${state.squadName}」鉴定出 ${out.item.level}级三同属性极品灵饰【${out.item.name}】，藏宝阁估价 ¥${appraiseLingShiCBG(out.item).toLocaleString()}！`, true);
      }
    }
    sfx.identify(anyTriple ? 'mythic' : 'good');
    scheduleSave();
    renderHudAndModal();
  };

  const craftLsBatch = (count: number, autoId: boolean) => {
    const cost = (LINGSHI_CRAFT_COST[ui.lsCraftLevel] ?? 360000) * count;
    if (state.inventory.silver < cost) {
      showAchievementToast('银两不足', `打造 ${count} 件灵饰需要 ${formatSilver(cost)} 银两`, 0);
      return;
    }
    state.inventory.silver -= cost;
    state.lingshis = state.lingshis ?? [];
    const created: LingShiItem[] = [];
    for (let i = 0; i < count; i++) {
      const ls = craftUnidentifiedLingShi(ui.lsCraftSlot, ui.lsCraftLevel);
      created.push(ls);
      state.lingshis.unshift(ls);
    }
    ui.anvilStriking = true;
    sfx.forgeHammer();
    setTimeout(() => {
      ui.anvilStriking = false;
    }, 340);
    if (autoId) identifyLsList(created.map((x) => x.uid));
    else {
      scheduleSave();
      renderHudAndModal();
    }
  };

  document.getElementById('btn-ls-craft-1')?.addEventListener('click', () => craftLsBatch(1, false));
  document.getElementById('btn-ls-craft-5')?.addEventListener('click', () => craftLsBatch(5, false));
  document.getElementById('btn-ls-craft-id-10')?.addEventListener('click', () => craftLsBatch(10, true));
  document.getElementById('btn-ls-identify-all')?.addEventListener('click', () => {
    const ids = (state.lingshis ?? []).filter((l) => !l.identified).map((l) => l.uid);
    if (ids.length > 0) identifyLsList(ids);
  });
  document.querySelectorAll<HTMLElement>('[data-identify-ls]').forEach((el) => {
    el.addEventListener('click', () => identifyLsList([el.dataset.identifyLs!]));
  });
  document.querySelectorAll<HTMLElement>('[data-quick-equip-ls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [lsUid, heroId] = (btn.dataset.quickEquipLs ?? '').split(':');
      const ls = (state.lingshis ?? []).find((x) => x.uid === lsUid);
      const hero = state.heroes.find((h) => h.id === heroId);
      if (!ls || !hero) return;
      if (ls.equippedBy) {
        const oldH = state.heroes.find((h) => h.id === ls.equippedBy);
        if (oldH?.lingshi?.[ls.slot] === ls.uid) oldH.lingshi[ls.slot] = undefined;
      }
      hero.lingshi = hero.lingshi ?? {};
      const prevUid = hero.lingshi[ls.slot];
      if (prevUid) {
        const prev = (state.lingshis ?? []).find((x) => x.uid === prevUid);
        if (prev) prev.equippedBy = undefined;
      }
      hero.lingshi[ls.slot] = ls.uid;
      ls.equippedBy = hero.id;
      const updated = computeHeroStats(hero, state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}).combat;
      showAchievementToast(`佩戴灵饰 · ${hero.name}`, `已佩戴【${ls.name}】｜物伤${updated.atk} · 法伤${updated.matk} · 暴击${Math.round(updated.critRate * 100)}%`, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-star-ls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ls = (state.lingshis ?? []).find((x) => x.uid === btn.dataset.starLs);
      if (!ls || ls.starLevel >= 10 || state.inventory.silver < 80000) return;
      state.inventory.silver -= 80000;
      ls.starLevel += 1;
      sfx.forgeHammer();
      showAchievementToast(`⭐ 星辉石镶嵌成功`, `【${ls.name}】已升至 ${ls.starLevel} 锻星辉石！`, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-ls-sell-trash')?.addEventListener('click', () => {
    let gain = 0;
    state.lingshis = (state.lingshis ?? []).filter((l) => {
      const trash = l.identified && !l.equippedBy && !l.isTripleSame && l.subAttrs.length < 3;
      if (trash) {
        gain += l.level * 600;
        return false;
      }
      return true;
    });
    if (gain > 0) {
      state.inventory.silver += gain;
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    }
  });

  // Quests Modal
  document.getElementById('btn-modal-fly-zhuagui')?.addEventListener('click', () => flyAndHuntCurrentZhuagui());
  document.getElementById('btn-modal-auto-loop')?.addEventListener('click', () => {
    ui.autoZhuaguiLoop = true;
    flyAndHuntCurrentZhuagui();
  });
  document.querySelectorAll<HTMLElement>('[data-launch-encounter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      enterBattleMode(btn.dataset.launchEncounter as BattleEncounterId);
    });
  });

  // Alchemy & Pet Dye Modal
  document.querySelectorAll<HTMLElement>('[data-select-pet]').forEach((el) => {
    el.addEventListener('click', () => {
      ui.selectedPetUid = el.dataset.selectPet ?? null;
      ui.lastBookHighlightSkill = null;
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-buy-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spId = btn.dataset.buyPet!;
      const sp = PET_SPECIES[spId];
      if (!sp || state.inventory.silver < sp.buyPrice) return;
      state.inventory.silver -= sp.buyPrice;
      const pet = createPet(spId, 65, '集市购入', { minSkills: 3 });
      state.pets.unshift(pet);
      ui.selectedPetUid = pet.uid;
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-levelup-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pet = state.pets.find((p) => p.uid === btn.dataset.levelupPet);
      if (!pet) return;
      const targetLv = Math.min(155, Math.max(pet.level + 10, state.heroes[0].level + 10));
      if (pet.level >= targetLv || state.inventory.silver < 60000) return;
      state.inventory.silver -= 60000;
      pet.level = targetLv;
      pet.allocStats = getPetRecommendedAlloc(pet.speciesId, pet.level, pet.skills);
      sfx.magic('buff');
      showAchievementToast('🍬 超级月华露生效！', `【${pet.name}】直升至 Lv.${pet.level}，属性大幅暴涨！`, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-pet-yuanxiao]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, statKey] = (btn.dataset.petYuanxiao ?? '').split(':') as [string, 'atk' | 'mag' | 'hp' | 'spd'];
      const idx = state.pets.findIndex((p) => p.uid === petUid);
      if (idx < 0 || state.inventory.silver < 60000) {
        showAchievementToast('银两不足', '服用梦幻元宵提升资质需要 6 万银两', 0);
        return;
      }
      const res = eatPetYuanxiao(state.pets[idx], statKey);
      if (res.gain <= 0) return;
      state.inventory.silver -= 60000;
      state.pets[idx] = res.updated;
      sfx.magic('buff');
      ui.lastBookMessage = res.message;
      showAchievementToast('🥟 召唤兽资质暴涨！', res.message, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-pet-zhenjing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.pets.findIndex((p) => p.uid === btn.dataset.petZhenjing);
      if (idx < 0 || state.inventory.silver < 120000) {
        showAchievementToast('银两不足', '研习炼兽真经提升成长需要 12 万银两', 0);
        return;
      }
      const res = eatPetZhenjing(state.pets[idx]);
      if (res.gain <= 0) return;
      state.inventory.silver -= 120000;
      state.pets[idx] = res.updated;
      sfx.achievement();
      ui.lastBookMessage = res.message;
      showAchievementToast('📜 炼兽真经成长突破！', res.message, 0);
      if (res.updated.aptitudes.growth >= 1.295) {
        unlockAchievement('ach_max_growth', '满成长神宠培育师', `成功将【${res.updated.name}】成长突破至 ${res.updated.aptitudes.growth.toFixed(3)}！`, 2);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-advance-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.pets.findIndex((p) => p.uid === btn.dataset.advancePet);
      if (idx < 0 || state.pets[idx].advanced) return;
      if (state.inventory.silver < 380000) {
        showAchievementToast('银两不足', '易经丹 110 灵性进阶需要 38 万银两', 0);
        return;
      }
      state.inventory.silver -= 380000;
      state.pets[idx] = advancePetWithYijing(state.pets[idx]);
      state.stats.petsAdvanced = (state.stats.petsAdvanced ?? 0) + 1;
      sfx.achievement();
      unlockAchievement('ach_pet_advance', '110灵性进阶神宠', `成功将【${state.pets[idx].name}】服用易经丹进阶至 110 灵性大圆满！`, 4);
      pushServerBroadcast('灵性进阶', `紫气东来！「${state.squadName}」成功将【${state.pets[idx].name}】易经丹进阶 110 灵性，藏宝阁估价 ¥${appraisePetCBG(state.pets[idx]).toLocaleString()}！`, true);
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-auto-pad-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.pets.findIndex((p) => p.uid === btn.dataset.autoPadPet);
      if (idx < 0) return;
      const res = autoPadInnateSkills(state.pets[idx], state.inventory.silver);
      state.pets[idx] = res.updated;
      state.inventory.silver -= res.silverSpent;
      state.stats.booksUsed += res.booksUsed;
      ui.lastBookMessage = res.summary;
      sfx.bookSlap(res.droppedSpecial);
      if (res.clearedAll && res.booksUsed > 0) {
        showAchievementToast('🎯 一键垫必带大成功！', `【${res.updated.name}】已清空必带技能（耗 ${res.booksUsed} 本蓝书），合宠必多搏格子！`, 0);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-auto-book-fullred')?.addEventListener('click', () => {
    const petUid = ui.selectedPetUid ?? state.pets[0]?.uid;
    const idx = state.pets.findIndex((p) => p.uid === petUid);
    if (idx < 0) return;
    const res = autoBookPetToFullRed(state.pets[idx], state.inventory.silver, state.inventory.books);
    state.pets[idx] = res.updated;
    state.inventory.silver -= res.silverSpent;
    state.stats.booksUsed += res.booksSlapped;
    ui.lastBookMessage = res.summary;
    if (res.isFullRed) {
      sfx.jackpotFanfare();
      unlockAchievement('ach_full_red_pet', '长安全红打书圣手', `一键智能打成全红毕业神宠【${res.updated.name}】！`, 3);
      pushServerBroadcast('全红毕业', `全服沸腾！「${state.squadName}」在炼妖仙子处一键打成 ${res.updated.skills.length}技全红神宠【${res.updated.name}】（估价 ¥${res.cbgAfter.toLocaleString()}）！`, true);
    } else {
      sfx.bookSlap(res.droppedSpecial);
    }
    showAchievementToast(res.isFullRed ? '🔥 全红神宠打书毕业！' : '📕 智能自动打书战报', res.summary, res.isFullRed ? 2 : 0);
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-pet-inner-core]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, coreId] = (btn.dataset.petInnerCore ?? '').split(':') as [string, PetInnerCoreId];
      const idx = state.pets.findIndex((p) => p.uid === petUid);
      const def = PET_INNER_CORES[coreId];
      if (idx < 0 || !def) return;
      const curLv = state.pets[idx].innerCore?.id === coreId ? state.pets[idx].innerCore!.level : 0;
      if (curLv >= 5) return;
      const cost = Math.round(def.baseCost * (1 + curLv * 0.45));
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `镶嵌/领悟【${def.name}】第 ${curLv + 1} 层需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      const res = upgradePetInnerCore(state.pets[idx], coreId);
      state.pets[idx] = res.updated;
      sfx.innerCoreChime();
      ui.lastBookMessage = res.message;
      showAchievementToast(`🔮 高级内丹 · ${def.name} Lv.${res.level}`, res.message, res.level >= 5 ? 2 : 0);
      if (res.level >= 5) {
        unlockAchievement(`ach_core_${coreId}`, `满层高内丹 · ${def.name}`, `将【${res.updated.name}】的高级内丹【${def.name}】领悟至满 5 层！`, 3);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-roll-blessing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, mode] = (btn.dataset.rollBlessing ?? '').split(':');
      const idx = state.pets.findIndex((p) => p.uid === petUid);
      if (idx < 0) return;
      const guaranteeFour = mode === 'four';
      const cost = guaranteeFour ? 580000 : 180000;
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `${guaranteeFour ? '必出四赐福' : '洗练超级赐福'}需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      try {
        const res = rollPetSuperBlessings(state.pets[idx], guaranteeFour);
        state.inventory.silver -= cost;
        state.pets[idx] = res.updated;
        ui.lastBookMessage = res.summary;
        if (res.isFourBlessing) {
          sfx.jackpotFanfare();
          unlockAchievement('ach_pet_four_blessing', '三界四赐福超级神兽', `为【${res.updated.name}】洗出满格 4 条超级赐福神技！`, 4);
          pushServerBroadcast('四赐福神宠', `金光贯日！「${state.squadName}」在炼妖仙子处洗出四赐福【${res.updated.name}】（${res.blessedNames.join('/')}，估价 ¥${res.cbgAfter.toLocaleString()}）！`, true);
        } else {
          sfx.innerCoreChime();
        }
        showAchievementToast(res.isFourBlessing ? '👑 四赐福神宠诞生！' : `🌟 ${res.blessedIds.length}赐福洗练成功！`, res.summary, res.isFourBlessing ? 3 : 0);
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法赐福', (err as Error).message, 0);
      }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-wash-trait]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, traitArg] = (btn.dataset.washTrait ?? '').split(':');
      const idx = state.pets.findIndex((p) => p.uid === petUid);
      if (idx < 0 || !state.pets[idx].advanced) return;
      const isRandom = traitArg === 'random';
      const cost = isRandom ? 150000 : 380000;
      if (state.inventory.silver < cost) {
        showAchievementToast('银两不足', `${isRandom ? '玉露随机洗练' : '定向领悟'} 110 灵性进阶特性需要 ${formatSilver(cost)} 银两`, 0);
        return;
      }
      state.inventory.silver -= cost;
      const res = washPetTrait(state.pets[idx], isRandom ? undefined : (traitArg as Exclude<PetTraitId, 'none'>));
      state.pets[idx] = res.updated;
      ui.lastBookMessage = res.message;
      sfx.jackpotFanfare();
      showAchievementToast(
        `${res.traitDef.icon} 110灵性进阶特性 · ${res.traitDef.name}`,
        `${res.updated.name} 领悟【${res.traitDef.name}】：${res.traitDef.shortTag}（藏宝阁 +¥${res.traitDef.cbgValue}）！`,
        2
      );
      unlockAchievement('ach_pet_trait', '110灵性神兽特性大师', `成功为进阶召唤兽洗练出武神坛顶级特性【${res.traitDef.name}】！`, 3);
      pushServerBroadcast('神兽特性出世', `灵性冲天！「${state.squadName}」为 110 灵性【${res.updated.name}】洗出顶级特性【${res.traitDef.name}】，估价 ¥${appraisePetCBG(res.updated).toLocaleString()}！`, true);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-batch-alchemy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const recipe = BATCH_ALCHEMY_RECIPES.find((r) => r.id === btn.dataset.batchAlchemy);
      if (!recipe || ui.alchemyAnimating) return;
      if (state.inventory.silver < recipe.costSilver) {
        showAchievementToast('银两不足', `一车五组合宠【${recipe.label}】需要 ${formatSilver(recipe.costSilver)} 银两`, 0);
        return;
      }
      state.inventory.silver -= recipe.costSilver;
      const summary = runBatchAlchemy5x(recipe.mainId, recipe.subId);
      state.inventory.silver += summary.rebateSilver;
      const kept = summary.bestResult.pet;
      state.pets.unshift(kept);
      state.stats.alchemyCount += 5;
      if (kept.skills.length > state.stats.maxPetSkillsRolled) state.stats.maxPetSkillsRolled = kept.skills.length;
      ui.selectedPetUid = kept.uid;
      ui.lastBatchAlchemy = summary;
      ui.lastAlchemyResult = summary.bestResult;
      const isBig = kept.skills.length >= 8;
      if (isBig) sfx.jackpotFanfare();
      else sfx.alchemyBoom(kept.skills.length >= 7);
      showAchievementToast(
        `🎰 一车五连合出货！保留 ${kept.skills.length}技【${kept.name}】`,
        `其余 4 组已自动回收返还 ${formatSilver(summary.rebateSilver)}！保留神宠估价 ¥${appraisePetCBG(kept).toLocaleString()}`,
        isBig ? 2 : 0
      );
      if (isBig) {
        pushServerBroadcast('五连炼妖出货', `炼妖主播现场炸锅！「${state.squadName}」一车五连合炸出 ${kept.skills.length} 技能【${kept.name}】，估价 ¥${appraisePetCBG(kept).toLocaleString()}！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-pet-gear-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, setId] = (btn.dataset.petGearSet ?? '').split(':') as [string, PetGearSetId];
      const pet = state.pets.find((p) => p.uid === petUid);
      const gear = PET_GEAR_SETS[setId];
      if (!pet || !gear || pet.gearSetId === setId) return;
      if (state.inventory.silver < gear.price) return;
      state.inventory.silver -= gear.price;
      pet.gearSetId = setId;
      sfx.forgeHammer();
      showAchievementToast(`🛡️ 穿戴【${gear.name}】`, `【${pet.name}】获得套装加持：${gear.desc}`, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-dye-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, dyeId] = (btn.dataset.dyePet ?? '').split(':') as [string, PetDyeId];
      const pet = state.pets.find((p) => p.uid === petUid);
      const dye = PET_DYES[dyeId];
      if (!pet || !dye || (pet.dye ?? 'none') === dyeId) return;
      if (state.inventory.silver < dye.price) return;
      state.inventory.silver -= dye.price;
      pet.dye = dyeId;
      sfx.magic('buff');
      showAchievementToast('🎨 丹青染色完成', `${pet.name} 已焕然一新染为【${dye.name}】！`, 0);
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-set-alchemy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [slot, uid] = (btn.dataset.setAlchemy ?? '').split(':');
      if (slot === 'main') {
        if (ui.alchemySubUid === uid) ui.alchemySubUid = null;
        ui.alchemyMainUid = uid;
      } else {
        if (ui.alchemyMainUid === uid) ui.alchemyMainUid = null;
        ui.alchemySubUid = uid;
      }
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-clear-alchemy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.clearAlchemy === 'main') ui.alchemyMainUid = null;
      else ui.alchemySubUid = null;
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-do-alchemy')?.addEventListener('click', () => {
    const main = state.pets.find((p) => p.uid === ui.alchemyMainUid);
    const sub = state.pets.find((p) => p.uid === ui.alchemySubUid);
    if (!main || !sub || state.inventory.silver < 50000 || ui.alchemyAnimating) return;

    ui.alchemyAnimating = true;
    sfx.alchemySwirl();
    renderHudAndModal();

    setTimeout(() => {
      state.inventory.silver -= 50000;
      const res = performAlchemy(main, sub);
      state.pets = state.pets.filter((p) => p.uid !== main.uid && p.uid !== sub.uid);
      state.pets.unshift(res.pet);
      state.stats.alchemyCount += 1;
      if (res.pet.skills.length > state.stats.maxPetSkillsRolled) state.stats.maxPetSkillsRolled = res.pet.skills.length;

      ui.alchemyAnimating = false;
      ui.alchemyMainUid = null;
      ui.alchemySubUid = null;
      ui.selectedPetUid = res.pet.uid;
      ui.lastAlchemyResult = res;

      sfx.alchemyBoom(res.pet.skills.length >= 7 || res.outcomeType === 'paopao_jackpot');
      if (res.outcomeType === 'turtle_fail') unlockAchievement('ach_turtle', '龟丞相的微笑', '炼妖翻车合出一只大海龟！', 1);
      else if (res.outcomeType === 'paopao_jackpot') {
        unlockAchievement('ach_paopao', '天降超级泡泡', '炼妖炉金光暴涨，合出极品欧皇泡泡！', 4);
        pushServerBroadcast('神兽降临', `炼妖炉紫气冲霄！「${state.squadName}」合出极品【${res.pet.name} (${res.pet.skills.length}技)】！`, true);
      }
      if (res.pet.skills.length >= 8) {
        unlockAchievement('ach_8skill', '八技神胚出世', `合出 ${res.pet.skills.length} 技能 ${res.pet.name}！`, 3);
        pushServerBroadcast('翻页神宠', `全服轰动！「${state.squadName}」在八卦炼妖炉合出 ${res.pet.skills.length}技能【${res.pet.name}】，估价 ¥${appraisePetCBG(res.pet).toLocaleString()}！`, true);
      }
      if (res.pet.skills.length >= 10) unlockAchievement('ach_10skill', '翻页神宠缔造者', `合出 ${res.pet.skills.length} 技能翻页神宠！`, 5);

      scheduleSave();
      renderHudAndModal();
    }, 760);
  });
  document.querySelectorAll<HTMLElement>('[data-wash-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.pets.findIndex((p) => p.uid === btn.dataset.washPet);
      if (idx < 0 || state.inventory.c66 <= 0) return;
      state.inventory.c66 -= 1;
      const { updated, mutantHit } = washPetWithC66(state.pets[idx]);
      state.pets[idx] = updated;
      ui.lastBookMessage = updated.bookLog?.[0] ?? '洗练完成';
      if (mutantHit) unlockAchievement('ach_mutant_wash', '超级金柳露显灵', `洗练出极品【${updated.name}】！`, 2);
      else sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-toggle-lock-skill]').forEach((el) => {
    el.addEventListener('click', () => {
      const [petUid, sid] = (el.dataset.toggleLockSkill ?? '').split(':');
      const pet = state.pets.find((p) => p.uid === petUid);
      if (!pet || !sid) return;
      pet.lockedSkillId = pet.lockedSkillId === sid ? undefined : sid;
      sfx.click();
      showAchievementToast(
        pet.lockedSkillId ? `🔒 已锁定【${PET_SKILLS[sid]?.name ?? sid}】` : '🔓 已取消技能锁定',
        pet.lockedSkillId ? '打书时额外消耗 15 万护符费，确保此技能 100% 永不被顶掉！' : '恢复普通自由打书模式',
        0
      );
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-slap-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const skillId = btn.dataset.slapBook!;
      const sk = PET_SKILLS[skillId];
      const idx = state.pets.findIndex((p) => p.uid === ui.selectedPetUid);
      if (idx < 0 || !sk) return;
      const pet = state.pets[idx];
      const hasActiveLock = Boolean(pet.lockedSkillId && pet.skills.includes(pet.lockedSkillId) && pet.skills.length >= 2);
      const lockFee = hasActiveLock ? 150000 : 0;
      const stock = state.inventory.books[skillId] ?? 0;
      const totalSilverNeeded = lockFee + (stock > 0 ? 0 : sk.bookPrice);
      if (state.inventory.silver < totalSilverNeeded) {
        showAchievementToast('银两不足', `本次${hasActiveLock ? '锁技' : ''}打书需要 ${formatSilver(totalSilverNeeded)} 银两`, 0);
        return;
      }
      if (stock > 0) state.inventory.books[skillId] = stock - 1;
      state.inventory.silver -= totalSilverNeeded;

      const res = slapBookOnPet(pet, skillId, hasActiveLock ? pet.lockedSkillId : undefined);
      state.pets[idx] = res.updated;
      state.stats.booksUsed += 1;
      ui.lastBookHighlightSkill = skillId;
      ui.lastBookMessage = res.message;
      sfx.bookSlap(Boolean(res.droppedSpecial));

      if (res.updated.skills.length >= 5 && res.updated.skills.every((s) => PET_SKILLS[s]?.tier !== 'low')) {
        unlockAchievement('ach_all_red', '全红神宠毕业', `成功打成 ${res.updated.skills.length} 技全红 ${res.updated.name}！`, 4);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-assign-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [petUid, heroId] = (btn.dataset.assignPet ?? '').split(':');
      for (const h of state.heroes) if (h.activePetUid === petUid) h.activePetUid = undefined;
      const hero = state.heroes.find((h) => h.id === heroId);
      if (hero) hero.activePetUid = petUid;
      if (ui.alchemyMainUid === petUid) ui.alchemyMainUid = null;
      if (ui.alchemySubUid === petUid) ui.alchemySubUid = null;
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });

  // Forge Modal Events
  document.querySelectorAll<HTMLElement>('[data-craft-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.craftSlot = btn.dataset.craftSlot as EquipSlot;
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-craft-lv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.craftLevel = Number(btn.dataset.craftLv);
      sfx.click();
      renderHudAndModal();
    });
  });
  document.getElementById('chk-reinforce')?.addEventListener('change', (e) => {
    ui.craftReinforced = (e.target as HTMLInputElement).checked;
    renderHudAndModal();
  });

  const identifyList = (uids: string[]) => {
    let highest: 'normal' | 'good' | 'epic' | 'mythic' = 'normal';
    const rank = { normal: 0, good: 1, epic: 2, mythic: 3 };
    ui.justRevealedUids = new Set();

    for (const id of uids) {
      const idx = state.equipments.findIndex((e) => e.uid === id);
      if (idx < 0 || state.equipments[idx].identified) continue;
      if (state.inventory.identifyScrolls > 0) state.inventory.identifyScrolls -= 1;
      const out = identifyEquipment(state.equipments[idx]);
      state.equipments[idx] = out.item;
      state.stats.itemsIdentified += 1;
      if (out.item.specialEffect === 'wujibie') {
        state.stats.wujibieCount += 1;
        pushServerBroadcast('无级别出世', `全服沸腾！「${state.squadName}」在长安打铁炉鉴定出 ${out.item.level}级【无级别限制·${out.item.name}】，藏宝阁估价 ¥${appraiseEquipmentCBG(out.item).toLocaleString()}！`, true);
      }
      if (rank[out.highlightLevel] > rank[highest]) highest = out.highlightLevel;
      ui.justRevealedUids.add(out.item.uid);
      for (const a of out.unlockedAchievements) unlockAchievement(a.id, a.title, a.desc, a.points);
    }
    sfx.identify(highest);
    scheduleSave();
    renderHudAndModal();
  };

  const craftBatch = (count: number, autoId: boolean) => {
    const c = getCraftCost(ui.craftLevel, ui.craftReinforced);
    if (state.inventory.silver < c.silver * count || state.inventory.enhanceStones < c.stones * count) {
      showAchievementToast('材料不足', `需要 ${formatSilver(c.silver * count)} 银两与 ${c.stones * count} 强化石`, 0);
      return;
    }
    state.inventory.silver -= c.silver * count;
    state.inventory.enhanceStones -= c.stones * count;
    const created: EquipmentItem[] = [];
    for (let i = 0; i < count; i++) {
      const eq = craftUnidentifiedEquipment(ui.craftSlot, ui.craftLevel, ui.craftReinforced, state.squadName);
      created.push(eq);
      state.equipments.unshift(eq);
    }
    ui.anvilStriking = true;
    sfx.forgeHammer();
    setTimeout(() => {
      ui.anvilStriking = false;
    }, 340);

    if (autoId) identifyList(created.map((x) => x.uid));
    else {
      scheduleSave();
      renderHudAndModal();
    }
  };

  document.getElementById('btn-craft-1')?.addEventListener('click', () => craftBatch(1, false));
  document.getElementById('btn-craft-5')?.addEventListener('click', () => craftBatch(5, false));
  document.getElementById('btn-craft-and-id-10')?.addEventListener('click', () => craftBatch(10, true));
  document.getElementById('btn-forge-five-160')?.addEventListener('click', () => {
    try {
      const res = forgeSquadFive160Weapons(state);
      ui.justRevealedUids = new Set(res.weapons.map((w) => w.uid));
      ui.anvilStriking = true;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.loadMap(ui.worldMap, state);
        worldStage.launchFireworksShow(6);
      }
      showAchievementToast(
        '🐉 五开五把 160 绝世龙魂光武铸成！',
        `全队 5 人已直接穿戴满 10 锻专属特性【160级擎天龙魂剑】，总战力飙升至 ${res.powerAfter.toLocaleString()}！`,
        5
      );
      unlockAchievement('ach_squad_five_160', '五开五把160龙魂光武', '在长安打铁铺以元身战魄为五开全员铸造穿戴 5 把 160 级专属蓝字龙魂光武！', 5);
      pushServerBroadcast('160元身神兵出世', `紫金龙吟撼长安！「${state.squadName}」一口气铸成 5 把 160 级【擎天龙魂剑】配齐五开全队！`, true);
      scheduleSave();
      renderHudAndModal();
      setTimeout(() => {
        ui.anvilStriking = false;
        renderHudAndModal();
      }, 360);
    } catch (err) {
      showAchievementToast('暂无法铸造160光武', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-transcend-five-160')?.addEventListener('click', () => {
    try {
      const res = transcendSquadFiveEquippedTo160(state);
      if (res.upgradedCount === 0) return;
      ui.justRevealedUids = new Set(res.items.map((w) => w.uid));
      ui.anvilStriking = true;
      sfx.forgeHammer();
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.loadMap(ui.worldMap, state);
        worldStage.launchFireworksShow(5);
      }
      showAchievementToast(
        `🔥 穿戴神装批量幻化升 160 元身 (${res.total160Equipped}/30件)！`,
        `无损升阶 ${res.upgradedCount} 件穿戴神装（100%保留宝石蓝字熔炼 + 必赠160专属特性），藏宝阁 +¥${res.cbgGain.toLocaleString()}，总战力飙至 ${res.powerAfter.toLocaleString()}！`,
        res.total160Equipped >= 30 ? 6 : 3
      );
      unlockAchievement('ach_transcend_160_first', '160元身幻化宗师', '首次将旧级神装无损幻化升阶为 160 级专属蓝字元身神装！', 3);
      if (res.total160Equipped >= 30) {
        unlockAchievement('ach_full_30_160', '三界满套30件160元身神装', '将五开全员全部 30 个装备栏位悉数幻化升阶至 160 级元身终极神装！', 8);
        pushServerBroadcast('满套30件160元身', `前无古人！「${state.squadName}」五开全队 30 件穿戴神装全部幻化升至【160级元身神装】，威震三界！`, true);
      }
      scheduleSave();
      renderHudAndModal();
      setTimeout(() => {
        ui.anvilStriking = false;
        renderHudAndModal();
      }, 360);
    } catch (err) {
      showAchievementToast('暂无法幻化升160', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-transcend-160]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.transcend160;
      if (!uid) return;
      try {
        const res = transcendEquipmentTo160(state, uid);
        ui.justRevealedUids.add(res.updated.uid);
        sfx.forgeHammer();
        sfx.jackpotFanfare();
        if (worldStage && ui.mode === 'world' && res.updated.slot === 'weapon') {
          worldStage.loadMap(ui.worldMap, state);
        }
        showAchievementToast(
          `🔥 160元身幻化成功 · ${res.updated.name}！`,
          `${res.oldLevel}级【${res.oldName}】无损升阶 160级并觉醒【${res.traitDef.icon}${res.traitDef.shortLabel}】！估价 ¥${res.cbgBefore.toLocaleString()}→¥${res.cbgAfter.toLocaleString()}！`,
          2
        );
        unlockAchievement('ach_transcend_160_first', '160元身幻化宗师', '首次将旧级神装无损幻化升阶为 160 级专属蓝字元身神装！', 3);
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('暂无法幻化升160', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-identify-all')?.addEventListener('click', () => {
    const allUnid = state.equipments.filter((e) => !e.identified).map((e) => e.uid);
    if (allUnid.length > 0) identifyList(allUnid);
  });
  document.querySelectorAll<HTMLElement>('[data-identify-one]').forEach((el) => {
    el.addEventListener('click', () => identifyList([el.dataset.identifyOne!]));
  });
  document.querySelectorAll<HTMLElement>('[data-eq-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.equipFilter = btn.dataset.eqFilter as AppUiState['equipFilter'];
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-quick-equip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [eqUid, heroId] = (btn.dataset.quickEquip ?? '').split(':');
      const eq = state.equipments.find((e) => e.uid === eqUid);
      const hero = state.heroes.find((h) => h.id === heroId);
      if (!eq || !hero) return;
      if (eq.equippedBy) {
        const oldH = state.heroes.find((h) => h.id === eq.equippedBy);
        if (oldH && oldH.equipment[eq.slot] === eq.uid) oldH.equipment[eq.slot] = undefined;
      }
      const prevUid = hero.equipment[eq.slot];
      if (prevUid) {
        const prevEq = state.equipments.find((e) => e.uid === prevUid);
        if (prevEq) prevEq.equippedBy = undefined;
      }
      hero.equipment[eq.slot] = eq.uid;
      eq.equippedBy = hero.id;
      const updatedStats = computeHeroStats(hero, state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}).combat;
      showAchievementToast(`穿戴成功 · ${hero.name}`, `已装备【${eq.name}】｜物伤${updatedStats.atk} · 法伤${updatedStats.matk} · 速度${updatedStats.spd}`, 0);
      if (worldStage && ui.mode === 'world' && eq.slot === 'weapon') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-fishing-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.fishingSubMode = btn.dataset.fishingSubmode as 'rod' | 'diving' | 'mining';
      if (ui.fishingSubMode !== 'rod') ui.fishingActive = false;
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-mine-vein]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mineVein ?? -1);
      if (idx < 0) return;
      try {
        const res = minePenglaiVein(state, idx, false);
        ui.lastMiningMsg = res.summary;
        if (res.tier === 'pangu' || res.boardCleared) sfx.jackpotFanfare();
        else sfx.forgeHammer();
        if (res.boardCleared) {
          unlockAchievement('ach_penglai_first', '蓬莱玄矿初采', '完成整片蓬莱十二玄矿开采并晋升天工寻脉等级！', 2);
          if (res.reachedMax10) {
            unlockAchievement('ach_penglai_master', '蓬莱神矿 · 天工寻脉宗师', '蓬莱天工寻脉晋升至满阶 Lv.10，永久全队血防+4%·速+40！', 8);
            pushServerBroadcast('蓬莱神矿宗师', `神石现世！「${state.squadName}」蓬莱灵脉寻矿达满阶 Lv.10，荣膺【⛏️ 蓬莱神矿 · 天工寻脉宗师】！`, true);
          }
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('银两不足', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-mine-all-penglai')?.addEventListener('click', () => {
    try {
      const res = mineAllRemainingPenglaiVeins(state);
      ui.lastMiningMsg = res.summary;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(res.reachedMax10 ? 6 : 3);
        worldStage.playSquadCelebration(`⛏️ 蓬莱五开齐采 · 寻脉 Lv.${res.newLevel}/10`);
      }
      unlockAchievement('ach_penglai_first', '蓬莱玄矿初采', '完成整片蓬莱十二玄矿开采并晋升天工寻脉等级！', 2);
      if (res.reachedMax10) {
        unlockAchievement('ach_penglai_master', '蓬莱神矿 · 天工寻脉宗师', '蓬莱天工寻脉晋升至满阶 Lv.10，永久全队血防+4%·速+40！', 8);
        pushServerBroadcast('蓬莱神矿宗师', `神石现世！「${state.squadName}」蓬莱灵脉寻矿达满阶 Lv.10，荣膺【⛏️ 蓬莱神矿 · 天工寻脉宗师】！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-reset-penglai-board')?.addEventListener('click', () => {
    const pm = ensurePenglaiMining(state);
    state.penglaiMining = createPenglaiMiningBoard(pm.miningLevel, pm.veinsCleared, pm.panguFound);
    ui.lastMiningMsg = '⛏️ 已免费踏入全新蓬莱仙岛十二玄矿灵脉！';
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-exam-submode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.examSubMode = btn.dataset.examSubmode as 'lantern' | 'cixin' | 'quiz';
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-cixin-flip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.cixinFlip ?? -1);
      if (idx < 0) return;
      try {
        const res = flipCixinStone(state, idx);
        ui.lastCixinMsg = res.summary;
        if (res.cleared) {
          sfx.jackpotFanfare();
          if (worldStage && ui.mode === 'world') {
            worldStage.launchFireworksShow(res.reachedMax12 ? 6 : 3);
            worldStage.playSquadCelebration(`🪷 慈心全盘渡化 · 功德莲台 ${res.meritLevel}/12 层！`);
          }
          unlockAchievement('ach_cixin_first', '慈心渡鬼善士', '在盛唐周六慈心渡鬼棋盘首次全盘白莲渡化！', 2);
          if (res.reachedMax12) {
            unlockAchievement('ach_cixin_12', '慈心渡鬼 · 功德无量尊', '慈心功德莲台圆满 12/12 层，永久全队血防+4.8%·双暴+3.6%！', 8);
            pushServerBroadcast('慈心功德无量', `佛光普照长安！「${state.squadName}」慈心渡鬼功德莲台 12/12 层大圆满，荣膺【🪷 慈心渡鬼 · 功德无量尊】！`, true);
          }
        } else {
          sfx.innerCoreChime();
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('落子提示', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-cixin-auto-enlighten')?.addEventListener('click', () => {
    try {
      const res = autoEnlightenCixinBoard(state);
      ui.lastCixinMsg = res.summary;
      sfx.jackpotFanfare();
      if (worldStage && ui.mode === 'world') {
        worldStage.launchFireworksShow(res.reachedMax12 ? 6 : 3);
        worldStage.playSquadCelebration(`🪷 佛光普照 · 慈心功德 ${res.meritLevel}/12 层！`);
      }
      unlockAchievement('ach_cixin_first', '慈心渡鬼善士', '在盛唐周六慈心渡鬼棋盘首次全盘白莲渡化！', 2);
      if (res.reachedMax12) {
        unlockAchievement('ach_cixin_12', '慈心渡鬼 · 功德无量尊', '慈心功德莲台圆满 12/12 层，永久全队血防+4.8%·双暴+3.6%！', 8);
        pushServerBroadcast('慈心功德无量', `佛光普照长安！「${state.squadName}」慈心渡鬼功德莲台 12/12 层大圆满，荣膺【🪷 慈心渡鬼 · 功德无量尊】！`, true);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('香火不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-cixin-reset-board')?.addEventListener('click', () => {
    const cur = ensureCixinBoard(state);
    state.cixinBoard = createCixinBoard(cur.meritLevel, cur.boardsCleared);
    ui.lastCixinMsg = '🪷 已免费重置全新 4×4 慈心黑白棋局，跟随金环「天眼指路」即可轻松渡化！';
    sfx.click();
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-light-lantern]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.lightLantern ?? -1);
      if (idx < 0) return;
      try {
        const res = lightPalaceLantern(state, idx, false);
        ui.lanternMsg = res.summary;
        addDailyActivity(state, 10);
        if (res.jackpot || res.allLit) {
          sfx.jackpotFanfare();
          showAchievementToast(res.allLit ? '🎆 上元灯会满堂彩！' : '🏮 上元宫灯大吉签！', res.summary, res.allLit ? 3 : 1);
          if (res.allLit) {
            unlockAchievement('ach_lantern_full', '长安上元灯会满堂彩', '点亮长安盛唐上元灯会全部 6 盏古风祈福宫灯！', 3);
            pushServerBroadcast('上元灯会', `万灯齐明！「${state.squadName}」点亮长安上元灯会全部 6 盏祈福宫灯，喜获满堂彩高级藏宝图与 🐉 神兜兜！`, true);
          }
        } else {
          sfx.innerCoreChime();
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法点亮宫灯', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-light-all-lanterns')?.addEventListener('click', () => {
    try {
      const res = lightAllPalaceLanterns(state);
      ui.lanternMsg = res.summary;
      addDailyActivity(state, 20);
      sfx.jackpotFanfare();
      showAchievementToast('🎆 盛唐上元满堂彩大赏！', res.summary, 3);
      unlockAchievement('ach_lantern_full', '长安上元灯会满堂彩', '点亮长安盛唐上元灯会全部 6 盏古风祈福宫灯！', 3);
      pushServerBroadcast('上元灯会', `盛唐满堂彩！「${state.squadName}」一键点亮长安上元灯会满堂六灯，抱走上上签 88万、140灵饰与高级红书！`, true);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-reset-lanterns')?.addEventListener('click', () => {
    const lf = state.lanternFestival;
    const free = Boolean(lf && lf.lanterns.every((l) => l.lit));
    if (!free) {
      if (state.inventory.silver < 80000) return;
      state.inventory.silver -= 80000;
    }
    state.lanternFestival = createLanternFestivalBoard(lf?.roundsCleared ?? 0);
    ui.lanternMsg = '🏮 已悬挂全新 6 盏盛唐祈福宫灯，点击点亮抽上上签！';
    sfx.portal();
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-dive-shell]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.diveShell ?? -1);
      if (idx < 0) return;
      try {
        const res = diveSeaShell(state, idx, false);
        ui.seaDivingMsg = res.summary;
        addDailyActivity(state, 10);
        if (res.foundKing) {
          sfx.jackpotFanfare();
          showAchievementToast('👑 东海龙王夜明珠出世！', res.summary, 3);
          unlockAchievement('ach_sea_pearl_king', '东海龙宫寻珠王', '在东海龙宫 4×4 深海沉船珊瑚礁掘出【东海龙王夜明珠】！', 3);
          pushServerBroadcast('龙宫深海寻珠', `海潮沸腾！「${state.squadName}」在东海龙宫沉船宝礁一举挖出【东海龙王夜明珠】，狂揽 120万银 + 高级藏宝图！`, true);
        } else {
          sfx.treasureDig();
        }
        scheduleSave();
        renderHudAndModal();
      } catch (err) {
        showAchievementToast('无法开启巨贝', (err as Error).message, 0);
      }
    });
  });
  document.getElementById('btn-dive-5x')?.addEventListener('click', () => {
    try {
      const res = diveFiveSeaShells(state);
      ui.seaDivingMsg = res.summary;
      addDailyActivity(state, 15);
      if (res.foundKing) {
        sfx.jackpotFanfare();
        showAchievementToast('👑 五连潜掘出龙王夜明珠！', res.summary, 3);
        unlockAchievement('ach_sea_pearl_king', '东海龙宫寻珠王', '在东海龙宫 4×4 深海沉船珊瑚礁掘出【东海龙王夜明珠】！', 3);
      } else {
        sfx.magic('buff');
        showAchievementToast('🌊 避水珠五连潜凯旋！', res.summary, 0);
      }
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.getElementById('btn-dive-new-reef')?.addEventListener('click', () => {
    const sd = state.seaDiving;
    const free = Boolean(sd && sd.shells[sd.kingIndex]?.opened);
    if (!free) {
      if (state.inventory.silver < 100000) return;
      state.inventory.silver -= 100000;
    }
    state.seaDiving = createSeaDivingBoard(sd?.kingsFound ?? 0, sd?.totalDives ?? 0);
    ui.seaDivingMsg = '🌊 已潜入全新 4×4 深海珊瑚宝礁！快用避水珠声呐锁定龙王夜明珠！';
    sfx.portal();
    scheduleSave();
    renderHudAndModal();
  });
  document.querySelectorAll<HTMLElement>('[data-reroll-blue-eq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.equipments.findIndex((e) => e.uid === btn.dataset.rerollBlueEq);
      if (idx < 0 || !state.equipments[idx].identified) return;
      if (state.inventory.silver < 220000) {
        showAchievementToast('银两不足', '天命洗练双蓝字祈福需要 22 万银两', 0);
        return;
      }
      state.inventory.silver -= 220000;
      const res = rerollEquipmentBlueText(state.equipments[idx]);
      state.equipments[idx] = res.updated;
      ui.justRevealedUids.add(res.updated.uid);
      if (res.isWujibie || res.isDoubleBlue) {
        sfx.jackpotFanfare();
        if (res.isWujibie) state.stats.wujibieCount += 1;
        unlockAchievement('ach_blue_reroll_double', '长安天命双蓝字匠师', `在长安打铁炉洗出极品蓝字神装【${res.updated.name}】！`, res.isWujibie ? 4 : 2);
        pushServerBroadcast('天命洗蓝字', `逆天改命！「${state.squadName}」在长安铁匠炉将 ${res.updated.level}级【${res.updated.name}】洗出 ${res.summary}`, true);
      } else {
        sfx.forgeHammer();
      }
      showAchievementToast(`✨ 天命蓝字祈福 · ${res.updated.name}`, `${res.summary}（藏宝阁现估 ¥${appraiseEquipmentCBG(res.updated).toLocaleString()}）`, res.isWujibie ? 3 : 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-enchant-eq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = state.equipments.findIndex((e) => e.uid === btn.dataset.enchantEq);
      if (idx < 0 || !state.equipments[idx].identified) return;
      if (state.inventory.silver < 180000) {
        showAchievementToast('银两不足', '附魔宝珠点化套装需要 18 万银两', 0);
        return;
      }
      state.inventory.silver -= 180000;
      const updated = enchantEquipmentWithOrb(state.equipments[idx]);
      state.equipments[idx] = updated;
      const setDef = EQUIP_SETS[updated.enchantSet as Exclude<EquipSetId, 'none'>];
      sfx.magic('stunt');
      showAchievementToast(`🔮 附魔点化成功 · ${setDef.name}`, `【${updated.name}】已附加【${setDef.name}】！${setDef.desc}`, 0);
      unlockAchievement('ach_enchant_set', '附魔宝珠点化大师', `成功为神装点化出【${setDef.name}】变身术套装！`, 2);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-socket-gem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [eqUid, gemType] = (btn.dataset.socketGem ?? '').split(':') as [string, GemType];
      const idx = state.equipments.findIndex((e) => e.uid === eqUid);
      if (idx < 0) return;
      try {
        const { updated, costGems } = socketGemOnEquipment(state.equipments[idx], gemType);
        const owned = state.inventory.gems[gemType] ?? 0;
        if (owned >= costGems) state.inventory.gems[gemType] = owned - costGems;
        else if (state.inventory.silver >= costGems * GEMS[gemType].price) state.inventory.silver -= costGems * GEMS[gemType].price;
        else return;
        state.equipments[idx] = updated;
        sfx.forgeHammer();
        scheduleSave();
        renderHudAndModal();
      } catch {
        // max gem level reached
      }
    });
  });
  document.getElementById('btn-sell-trash')?.addEventListener('click', () => {
    let gain = 0;
    state.equipments = state.equipments.filter((e) => {
      const trash = e.identified && !e.equippedBy && !e.specialEffect && !e.stunt && e.qualityScore < 78;
      if (trash) {
        gain += e.level * 500;
        return false;
      }
      return true;
    });
    if (gain > 0) {
      state.inventory.silver += gain;
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    }
  });
  document.querySelectorAll<HTMLElement>('[data-buy-supply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.buySupply;
      if (k === 'stones' && state.inventory.silver >= 320000) {
        state.inventory.silver -= 320000;
        state.inventory.enhanceStones += 40;
      } else if (k === 'scrolls' && state.inventory.silver >= 80000) {
        state.inventory.silver -= 80000;
        state.inventory.identifyScrolls += 20;
      } else if (k === 'c66' && state.inventory.silver >= 250000) {
        state.inventory.silver -= 250000;
        state.inventory.c66 += 10;
      } else if (k === 'maps' && state.inventory.silver >= 150000) {
        state.inventory.silver -= 150000;
        state.inventory.treasureMaps += 5;
      } else return;
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });

  // Squad Paper-Doll & Transformation Card Events
  document.querySelectorAll<HTMLElement>('[data-squad-hero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.squadHeroIndex = Number(btn.dataset.squadHero);
      sfx.click();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-dye-hero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [heroId, dyeId] = (btn.dataset.dyeHero ?? '').split(':') as [string, PetDyeId];
      const hero = state.heroes.find((h) => h.id === heroId);
      const dye = PET_DYES[dyeId];
      if (!hero || !dye || (hero.dye ?? 'none') === dyeId) return;
      if (state.inventory.silver < dye.price) {
        showAchievementToast('银两不足', `彩果染色需要 ${formatSilver(dye.price)} 银两`, 0);
        return;
      }
      state.inventory.silver -= dye.price;
      hero.dye = dyeId;
      sfx.magic('buff');
      showAchievementToast(`🎨 锦衣彩果染色 · ${hero.name}`, `已焕新为【${dye.name}】造型，世界火车队与战场实时生效！`, 0);
      if (worldStage && ui.mode === 'world') worldStage.loadMap(ui.worldMap, state);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-apply-tcard]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cardId = btn.dataset.applyTcard as TransformCardId;
      const card = TRANSFORM_CARDS[cardId];
      const hero = state.heroes[ui.squadHeroIndex];
      if (!hero || !card || hero.transformCard === cardId) return;
      if (state.inventory.silver < card.price) return;
      state.inventory.silver -= card.price;
      hero.transformCard = cardId;
      sfx.magic('buff');
      showAchievementToast(`🎭 变身成功 · ${hero.name}`, `已激活【${card.name}】：${card.desc}`, 0);
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('sel-hero-autoskill')?.addEventListener('change', (e) => {
    const hero = state.heroes[ui.squadHeroIndex];
    if (hero) {
      hero.autoAction = { type: 'skill', skillId: (e.target as HTMLSelectElement).value };
      scheduleSave();
    }
  });
  document.getElementById('btn-unlock-all-meridians')?.addEventListener('click', () => {
    try {
      const res = unlockAllMeridiansForSquad(state);
      if (res.unlockedCount === 0) return;
      sfx.jackpotFanfare();
      showAchievementToast(
        '🌟 五开奇经八脉全脉贯通！',
        `已为全队打通全部剩余 ${res.unlockedCount} 条门派奇经八脉（72折耗 ${formatSilver(res.cost)}），总战力跃升至 ${res.powerAfter.toLocaleString()}！`,
        4
      );
      unlockAchievement('ach_meridian_5all', '五门奇经八脉宗师', '打通五开全队所有 5 大门派的全部奇经八脉节点！', 4);
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-unlock-meridian]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mid = btn.dataset.unlockMeridian!;
      const m = MERIDIANS[mid];
      const hero = state.heroes[ui.squadHeroIndex];
      if (!hero || !m) return;
      hero.meridians = hero.meridians ?? [];
      if (hero.meridians.includes(mid)) return;
      if (state.inventory.silver < m.costSilver) {
        showAchievementToast('银两不足', `打通【${m.name}】需要 ${formatSilver(m.costSilver)} 银两`, 0);
        return;
      }
      state.inventory.silver -= m.costSilver;
      hero.meridians.push(mid);
      sfx.achievement();
      showAchievementToast(`🌟 奇经八脉 · ${m.name}`, `${hero.name} 已打通【${m.name}】：${m.desc}`, 1);
      if (hero.meridians.length === 3) {
        unlockAchievement(`ach_meridian_${hero.school}`, `${hero.schoolName}经脉大成`, `${hero.name} 打通全部三条门派经脉！`, 3);
      }
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-squad-boost-lv')?.addEventListener('click', () => {
    if (state.inventory.silver < 300000) return;
    state.inventory.silver -= 300000;
    for (const h of state.heroes) {
      if (h.level < 155) {
        const gain = Math.min(5, 155 - h.level);
        h.level += gain;
        h.unspentPoints += gain * 5;
      }
    }
    sfx.achievement();
    showAchievementToast('⚡ 全队渡劫修为暴涨！', `五开全队直升至 Lv.${state.heroes[0].level}（各获 25 潜力点）！`, 0);
    if (ui.mode === 'world' && worldStage) {
      worldStage.playSquadCelebration(`⚡ 五开全队飞升 Lv.${state.heroes[0].level}！`);
    }
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-upgrade-cult')?.addEventListener('click', () => {
    const hero = state.heroes[ui.squadHeroIndex];
    if (!hero || hero.cultivation >= 20) return;
    const cost = (hero.cultivation + 1) * 45000;
    if (state.inventory.silver < cost) return;
    state.inventory.silver -= cost;
    hero.cultivation += 1;
    sfx.magic('buff');
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-bulk-cult-all')?.addEventListener('click', () => {
    const res = upgradeSquadCultivationOneStep(state);
    if (res.upgradedCount === 0) {
      showAchievementToast('全队点修提示', '全队修炼已达 20 级满修，或当前银两不足。', 0);
      return;
    }
    sfx.jackpotFanfare();
    showAchievementToast(
      '🧘 全队五开修炼齐升！',
      `已为 ${res.upgradedCount} 位角色同步点修 +1 级（共耗 ${formatSilver(res.totalSpent)}），战力飙至 ${res.powerAfter.toLocaleString()}！`,
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-bulk-alloc-stats')?.addEventListener('click', () => {
    const res = autoAllocateSquadStats(state);
    if (res.totalAllocated === 0) return;
    sfx.innerCoreChime();
    showAchievementToast(
      '⚡ 五开一键门派最优加点完成！',
      `已为 ${res.heroesAllocated} 位角色自动分配全部 ${res.totalAllocated} 点潜力点，战力飙至 ${res.powerAfter.toLocaleString()}！`,
      0
    );
    scheduleSave();
    renderHudAndModal();
  });
  document.getElementById('btn-auto-transform-cards')?.addEventListener('click', () => {
    try {
      const res = applyOptimalTransformCardsForSquad(state);
      if (res.appliedCount === 0) {
        showAchievementToast('🎭 全队已贴满本命神卡', '五开全员均已佩戴各自门派最优变身卡！', 0);
        return;
      }
      sfx.jackpotFanfare();
      showAchievementToast(
        '🎭 五开一键贴满本命变身卡！',
        `已为 ${res.appliedCount} 位角色贴上大唐鬼将/法系画魂/方寸凤凰/化生龙龟神卡，总战力跃升至 ${res.powerAfter.toLocaleString()}！`,
        0
      );
      scheduleSave();
      renderHudAndModal();
    } catch (err) {
      showAchievementToast('银两不足', (err as Error).message, 0);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-add-stat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [key, amtStr] = (btn.dataset.addStat ?? '').split(':');
      const hero = state.heroes[ui.squadHeroIndex];
      const amt = Number(amtStr);
      if (!hero || hero.unspentPoints < amt) return;
      hero.baseStats[key as keyof BaseStats] += amt;
      hero.unspentPoints -= amt;
      sfx.click();
      scheduleSave();
      renderHudAndModal();
    });
  });
  document.getElementById('btn-reset-save')?.addEventListener('click', async () => {
    try {
      const res = await fetch('/api/reset', { method: 'POST' });
      state = res.ok ? hydrateMissingFields((await res.json()) as GameState) : createInitialGameState();
    } catch {
      state = createInitialGameState();
    }
    ui.activeModal = null;
    ui.autoZhuaguiLoop = false;
    ui.selectedPetUid = null;
    ui.alchemyMainUid = null;
    ui.alchemySubUid = null;
    scheduleSave();
    if (worldStage) worldStage.loadMap(ui.worldMap, state);
    renderHudAndModal();
  });
}

// ============================================================
// Global Keyboard Shortcuts (1-5 Switch Hero, Space Fight, R Repeat, M World Map)
// ============================================================

window.addEventListener('keydown', (e) => {
  const tag = (document.activeElement as HTMLElement | null)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (e.key === 'Escape' && ui.activeModal) {
    ui.activeModal = null;
    ui.fishingActive = false;
    stopFishingLoop();
    renderHudAndModal();
    return;
  }
  if (ui.activeModal === 'treasure' && ui.treasureTab === 'fishing' && e.code === 'Space') {
    e.preventDefault();
    if (ui.fishingActive) document.getElementById('btn-fishing-reel')?.click();
    else document.getElementById('btn-fishing-cast')?.click();
    return;
  }
  if (ui.mode === 'world' && e.key.toLowerCase() === 'm') {
    ui.activeModal = ui.activeModal === 'worldmap' ? null : 'worldmap';
    renderHudAndModal();
    return;
  }
  if (ui.mode === 'battle') {
    if (e.key >= '1' && e.key <= '5') {
      ui.selectedSlotIndex = Number(e.key) - 1;
      ui.commandingKind = 'hero';
      syncDefaultPendingActionForActor();
      const actor = getCurrentCommandActor();
      battleStage?.setSelection(actor?.battleId ?? null, ui.selectedTargetId);
      sfx.click();
      renderHudAndModal();
    } else if (e.key.toLowerCase() === 'r' && Object.keys(ui.lastTurnOrders).length > 0 && !ui.battleBusy && ui.session && !ui.session.finished) {
      ui.playerOrders = { ...ui.lastTurnOrders };
      executeBattleTurn();
    } else if (e.key.toLowerCase() === 'f' && !ui.battleBusy && ui.session && !ui.session.finished) {
      document.getElementById('btn-focus-fire')?.click();
    } else if (e.key.toLowerCase() === 'd' && !ui.battleBusy && ui.session && !ui.session.finished) {
      document.getElementById('btn-all-defend')?.click();
    } else if (e.code === 'Space' && !ui.battleBusy && ui.session && !ui.session.finished) {
      e.preventDefault();
      executeBattleTurn();
    }
  }
});

// ============================================================
// Bootstrap
// ============================================================

(async function main() {
  mountShellOnce();
  await loadGameState();
  const host = document.getElementById('canvas-stage-host');
  if (host) {
    worldStage = new WorldStage(host, handleWorldInteraction, (mapId, x, y) => {
      ui.worldMap = mapId;
      ui.coordX = x;
      ui.coordY = y;
      const coordEl = document.getElementById('hud-coord-text');
      if (coordEl) coordEl.textContent = `${WORLD_MAPS[mapId].name} (${x}, ${y})`;
      updateRadarPlayerDot();
    });
    await worldStage.init(state, 'changan');
  }
  renderHudAndModal();
  startAmbientBroadcastLoop();
})();
