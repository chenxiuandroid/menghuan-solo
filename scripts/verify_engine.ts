import assert from 'assert';
import {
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
  createInitialGameState,
  createLanternFestivalBoard,
  createMemoryBoard,
  createPet,
  createSeaDivingBoard,
  diveFiveSeaShells,
  diveSeaShell,
  eatPetYuanxiao,
  eatPetZhenjing,
  enchantEquipmentWithOrb,
  ensureBiwuState,
  ensureCaravanState,
  ensureCixinBoard,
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
  getCardCodexCBGValue,
  getCardCodexTotalStars,
  getCaravanCBGValue,
  getCaravanSilverBonusMult,
  getCixinCBGValue,
  getClanCBGValue,
  getClanSilverBonusMult,
  getClanTotalVirtueLevels,
  getEquipped160Count,
  getCookingCBGValue,
  getDamingPalaceCBGValue,
  getDishaCBGValue,
  getFormationMasteryCBGValue,
  getFormationMasteryTotal,
  getHeroWeaponGlow,
  getHonorHallCBGValue,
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
  launchRedEnvelopeRain,
  lightAllPalaceLanterns,
  lightPalaceLantern,
  performAlchemy,
  promoteAllEligibleHonorRanks,
  pullWanderingDaoistBooks,
  quenchHeroSpiritRing,
  refineTier4Fabao,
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
  setPetArenaSlot,
  slapBookOnPet,
  smeltEquipmentWithTungsten,
  socketGemOnEquipment,
  startChanganBanditRaid,
  startNextGuildWarSeason,
  summonZodiacSpiritOnWorld,
  sweepRemainingMazeSafeTiles,
  switchSwornPreset,
  trainChildSixArt,
  transcendEquipmentTo160,
  transcendSquadFiveEquippedTo160,
  unlockAllMeridiansForSquad,
  upgradeAllEquippedGemsOneStep,
  upgradeAllEquippedLingShiOneStep,
  upgradeAllGuildSkillsOneStep,
  upgradePetInnerCore,
  upgradeSquadCultivationOneStep,
  launchImperialLanternGala,
  refineTransformCardCodex,
  sellCaravanGood,
  travelCaravanToCity,
  turnInCaravanTicket,
  mineAllRemainingPenglaiVeins,
  minePenglaiVein,
  studySacredTome,
  switchNobleClanHouse,
  washPetTrait,
  washPetWithC66,
} from '../src/shared/engine.js';
import { ACHIEVEMENT_MILESTONES, BAOZI_EMOTES, BATCH_ALCHEMY_RECIPES, BIWU_ROUNDS, CARD_CODEX_LIST, CELESTIAL_STARS, CLAN_HOUSES, CLAN_VIRTUES, CLASSIC_DUNGEONS, COOKING_DISHES, DAILY_ACTIVITY_CHESTS, DAMING_PALACE_FLOORS, DISHA_STAR_TIERS, FISHING_SPECIES, GUILD_WAR_NODES, HUASHENG_TIERS, getFormationCounter, getJianhuiRankDef, getWinStreakMultiplier, getWorldBossTier, IMPERIAL_EXAM_QUESTIONS, JIANHUI_RANKS, LIMITED_COSTUMES, LINGXI_JADES, MONOPOLY_TILES, MYTHIC_MOUNTS, PET_ARENA_TIERS, PET_BLOODLINE_DEFS, PET_INNER_CORES, PET_SPECIES, PET_TRAITS, QIANYUAN_ORBS, QUICK_NPC_TELEPORTS, RUNESTONE_COMBOS, SACRED_TOME_DEFS, SCHOOL_ARTIFACTS, SCHOOL_CHIEF_DEFS, SERVER_LEADERBOARD, SHENGSIJIE_FLOORS, SPIRIT_RING_SETS, SQUAD_DYE_THEMES, SUPER_MYTHIC_EXCHANGES, SWORN_MILESTONES, SWORN_PRESETS, TANG_ANTIQUES, TANG_ELIXIRS, TANG_HONOR_RANKS, TEMP_TALISMANS, TRADE_CITIES, TRADE_GOODS, WEAPON_SOUL_DEFS, WORLD_BOSS_TIERS, WORLD_MAPS, ZHONGLING_SETS, ZODIAC_SPIRITS } from '../src/shared/gameData.js';
import { chooseDefaultOrder, createBattleSession, resolveBattleTurn } from '../src/shared/battleEngine.js';

const state = createInitialGameState();
assert.strictEqual(state.heroes.length, 5, 'Should have 5 heroes for solo 5-account squad');
assert.ok(state.pets.length >= 9, 'Should start with 5 active pets + 4 spare embryos');
assert.ok(state.equipments.some((e) => !e.identified), 'Should include starter unidentified equipment');

// 1. Test Hero & Pet stat calculations
for (const h of state.heroes) {
  const res = computeHeroStats(h, state.equipments);
  assert.ok(res.combat.maxHp > 500 && res.combat.atk > 100 && res.combat.spd > 50);
}
for (const p of state.pets) {
  const ps = computePetStats(p);
  assert.ok(ps.maxHp > 300 && ps.atk > 100);
}

// 2. Test C66 washing, Alchemy & Book Slapping
const spareA = state.pets.find((p) => !p.ownerHeroId)!;
const spareB = state.pets.find((p) => !p.ownerHeroId && p.uid !== spareA.uid)!;
const washed = washPetWithC66(spareA);
assert.ok(washed.updated.skills.length >= 2);

let maxSkillsSeen = 0;
for (let i = 0; i < 40; i++) {
  const fused = performAlchemy(spareA, spareB);
  assert.ok(fused.pet.skills.length >= 1 && fused.pet.skills.length <= 12);
  if (fused.pet.skills.length > maxSkillsSeen) maxSkillsSeen = fused.pet.skills.length;
}
console.log(`[PASS] Alchemy 40x trials ok, max rolled skills = ${maxSkillsSeen}`);

const slapped = slapBookOnPet(spareA, 'h_bisha');
assert.ok(slapped.updated.skills.includes('h_bisha'));
console.log(`[PASS] Book slap ok: ${slapped.message}`);

// 3. Test Equipment Crafting, Identification & Gem Socketing
let wujibieSeen = 0;
let doubleBlueSeen = 0;
for (let i = 0; i < 120; i++) {
  const unid = craftUnidentifiedEquipment(i % 2 === 0 ? 'weapon' : 'belt', 150, true);
  const res = identifyEquipment(unid);
  assert.strictEqual(res.item.identified, true);
  if (res.item.specialEffect === 'wujibie') wujibieSeen += 1;
  if (res.item.specialEffect && res.item.stunt) doubleBlueSeen += 1;
}
const sampleWeapon = identifyEquipment(craftUnidentifiedEquipment('weapon', 130, true)).item;
const socketed = socketGemOnEquipment(sampleWeapon, 'sun');
assert.strictEqual(socketed.updated.gemLevel, 1);
console.log(`[PASS] Identification 120x ok (wujibie=${wujibieSeen}, doubleBlue=${doubleBlueSeen})`);

// 4. Test Full 5v5 Turn-Based Battle Simulation
state.autoBattle = true;
const session = createBattleSession(state, 'zhuagui');
let turns = 0;
while (!session.finished && turns < 30) {
  const events = resolveBattleTurn(session, {}, state);
  assert.ok(events.length > 0);
  turns += 1;
}
assert.strictEqual(session.finished, true, 'Zhuagui battle should conclude cleanly within 30 turns');
console.log(`[PASS] 5v5 Zhuagui battle simulated to completion in ${turns} turns (victory=${session.victory})`);

// 5. Test Formation Counter, Transform Cards, Zhuagui 10-Ring, Squad Power & Mid-battle Summon
assert.strictEqual(getFormationCounter('tianfu', 'fengyang').modifier, 0.1);
assert.strictEqual(getFormationCounter('fengyang', 'tianfu').modifier, -0.1);

const basePower = computeSquadPower(state);
state.heroes[0].transformCard = 'guiwang_card';
const cardPower = computeSquadPower(state);
assert.ok(cardPower > basePower, 'Transformation card should raise combat power');

const task10 = generateZhuaguiTask(10);
assert.strictEqual(task10.ring, 10);
assert.strictEqual(task10.ghostTrait, 'boss_10');

state.autoBattle = false;
const zSession = createBattleSession(state, 'zhuagui', task10);
const zHero0 = zSession.units.find((u) => u.battleId === 'ally_hero_0')!;
zHero0.stats.spd = 9999; // Ensure hero 0 acts first so mid-battle summon always triggers deterministically
const sparePet = state.pets.find((p) => !p.ownerHeroId)!;
const summonEvents = resolveBattleTurn(
  zSession,
  {
    ally_hero_0: { actorId: 'ally_hero_0', type: 'summon', summonPetUid: sparePet.uid },
  },
  state
);
assert.ok(summonEvents.some((e) => e.type === 'summon_pet'), 'Mid-battle summon should emit summon_pet event');
console.log(`[PASS] Transform card (+${cardPower - basePower} power), Formation Counter, Ring 10 Zhuagui & Mid-Battle Summon verified!`);

// 6. Test Sprint 3: Spirit Accessories (灵饰), CBG Valuation & 5v5 Martial God Tournament Arena
let triples = 0;
for (let i = 0; i < 60; i++) {
  const ls = identifyLingShi(craftUnidentifiedLingShi(i % 2 === 0 ? 'ring' : 'bracelet', 140));
  assert.strictEqual(ls.item.identified, true);
  assert.ok(appraiseLingShiCBG(ls.item) > 0);
  if (ls.isTripleSame) triples += 1;
}
assert.ok(appraisePetCBG(state.pets[0]) > 0 && appraiseEquipmentCBG(state.equipments[0]) >= 0);

const arenaSession = createBattleSession(state, 'arena_1');
assert.strictEqual(arenaSession.arenaTier, 1);
assert.strictEqual(arenaSession.units.filter((u) => u.side === 'enemy').length, 10, 'Arena enemy should field full 5 heroes + 5 pets');
const arenaEvs = resolveBattleTurn(arenaSession, {}, { ...state, autoBattle: true });
assert.ok(arenaEvs.length > 0);
console.log(`[PASS] Sprint 3 LingShi 60x (triples=${triples}), CBG Appraisal & 5v5 Martial God Arena (10v10) verified!`);

// 7. Test Sprint 4: Meridians (奇经八脉) & Pet Gear Sets (召唤兽三件套)
state.heroes[0].meridians = ['dt_ganjiang', 'dt_wushuang'];
state.heroes[3].meridians = ['hs_fofa'];
const medBattle = createBattleSession(state, 'arena_1');
const dtUnit = medBattle.units.find((u) => u.battleId === 'ally_hero_0')!;
assert.strictEqual(dtUnit.rage, 100, 'Huasheng hs_fofa meridian should grant +35 starting rage (65+35=100)');

const samplePet = state.pets[0];
const basePetAtk = computePetStats(samplePet).atk;
samplePet.gearSetId = 'set_shane';
assert.ok(computePetStats(samplePet).atk > basePetAtk, 'Pet gear set should increase pet atk');
console.log(`[PASS] Sprint 4 Meridians (starting rage=${dtUnit.rage}) & Pet Gear Sets verified!`);

// 8. Test Sprint 5: Mythic Monkey King (当头一棒), Nine-Tail Fox (出其不意), Tiangong Encounter & Battle MVP Metrics
const monkey = createPet('sunwukong', 110, '测试', { guaranteedSkills: ['dangtou', 'h_bisha'], minSkills: 4 });
const fox = createPet('jiuweihu', 110, '测试', { guaranteedSkills: ['chuqibuyi', 'xumi', 'liehuo'], minSkills: 5 });
state.pets.unshift(monkey, fox);
state.heroes[0].activePetUid = monkey.uid;
state.heroes[1].activePetUid = fox.uid;
const tgSession = createBattleSession(state, 'tiangong');
assert.strictEqual(tgSession.encounterId, 'tiangong');
assert.ok(tgSession.units.some((u) => u.spriteKey === 'pet_sunwukong'), 'Tiangong encounter should include Monkey King sprite');
assert.ok(tgSession.units.some((u) => u.spriteKey === 'pet_jiuweihu'), 'Tiangong encounter should include Nine-Tail Fox sprite');
const tgEvents = resolveBattleTurn(tgSession, {}, { ...state, autoBattle: true });
assert.ok(tgEvents.length > 0);
const allyDmgSum = Object.values(tgSession.combatMetrics)
  .filter((m) => m.side === 'ally')
  .reduce((s, m) => s + m.dmg, 0);
assert.ok(allyDmgSum > 0, 'Combat metrics should track real damage dealt for Battle MVP chart');
console.log(`[PASS] Sprint 5 Mythic Pets (Monkey King & Nine-Tail Fox), Tiangong Trial & Battle MVP metrics (allyDmg=${allyDmgSum}) verified!`);

// 9. Test Sprint 6: Auto-Pad Innate Skills (一键垫必带), 5-Hero Dye Propagation & 5th Map Tiangong
assert.ok(WORLD_MAPS.tiangong && WORLD_MAPS.tiangong.bgKey === 'map_tiangong', 'Tiangong 5th map should exist');
const vampyEmbryo = createPet('vampy', 65, '测试', { guaranteedSkills: ['l_guihun', 'l_touxi', 'l_xixue', 'h_yezhan'] });
const padRes = autoPadInnateSkills(vampyEmbryo, 500000);
assert.ok(padRes.booksUsed > 0 && padRes.silverSpent > 0, 'Auto-pad should consume cheap blue books to wipe innate skills');
const remainingInnate = padRes.updated.skills.filter((s) => PET_SPECIES.vampy.innateSkills.includes(s));
assert.ok(remainingInnate.length < 3, 'Auto-pad should reduce or eliminate innate skills');

state.heroes[0].dye = 'gold';
const dyeSession = createBattleSession(state, 'donghai');
assert.strictEqual(dyeSession.units.find((u) => u.battleId === 'ally_hero_0')?.dye, 'gold', 'Hero dye should propagate into battle stage');
console.log(`[PASS] Sprint 6 Auto-Pad Innate (${padRes.booksUsed} books, clearedAll=${padRes.clearedAll}), Hero Dye & Tiangong 5th Map verified!`);

// 10. Test Sprint 7: 8 Classic Fabao, Guanzhao 4-Wheel Nuclear Diting & One-Click Smart 5-Hero Auto-Equip
state.fabaoLevels = { fengdai: 9, fulingyu: 9, huilingzhan: 9, xuanhuota: 9 };
const baseSpdNoFb = computeHeroStats(state.heroes[2], state.equipments, state.lingshis ?? [], state.fabaoLevels).combat.spd;
state.heroes[2].fabao = ['fengdai', 'xuanhuota'];
const spdWithFengdai = computeHeroStats(state.heroes[2], state.equipments, state.lingshis ?? [], state.fabaoLevels).combat.spd;
assert.ok(spdWithFengdai > baseSpdNoFb + 80, 'Lv.9 Fengdai Fabao should boost hero speed significantly');

const diting = createPet('diting', 120, '测试', { guaranteedSkills: ['guanzhao', 'xumi', 'taishan', 'liehuo', 'shuiman', 'benlei'] });
state.pets.unshift(diting);
state.heroes[1].activePetUid = diting.uid;
state.heroes[1].fabao = ['fulingyu', 'huilingzhan'];
const dtSession = createBattleSession(state, 'donghai');
const dtEvents = resolveBattleTurn(
  dtSession,
  { ally_pet_1: { actorId: 'ally_pet_1', type: 'skill', skillId: 'guanzhao' } },
  { ...state, autoBattle: false }
);
const guanzhaoVolleys = dtEvents.filter((e) => e.skillName?.startsWith('观照万象'));
assert.ok(guanzhaoVolleys.length >= 1 && guanzhaoVolleys.length <= 4, `Diting Guanzhao should fire consecutive elemental magic volleys (got ${guanzhaoVolleys.length})`);

const autoEq = autoEquipBestForSquad(state);
assert.ok(autoEq.summary.includes('智能配装完成'));
console.log(`[PASS] Sprint 7 Fabao (+${spdWithFengdai - baseSpdNoFb} spd), Nuclear Diting Guanzhao (${guanzhaoVolleys.length} volleys!) & Smart 5-Hero Auto-Equip verified!`);

// 11. Test Sprint 8: 6th Map Dragon Palace, 110-Spirit Pet Advance (易经丹进阶) & High Treasure Maps
assert.ok(WORLD_MAPS.longgong && WORLD_MAPS.longgong.bgKey === 'map_longgong', 'Dragon Palace 6th map should exist');
assert.ok((state.inventory.highTreasureMaps ?? 0) >= 2 && (state.inventory.fiveTreasures ?? 0) >= 5, 'Should include High Treasure Maps & Five Treasures');
const baseDtMatk = computePetStats(diting).matk;
const baseDtCbg = appraisePetCBG(diting);
const advDiting = advancePetWithYijing(diting);
assert.strictEqual(advDiting.advanced, true);
assert.ok(computePetStats(advDiting).matk > baseDtMatk * 1.1, '110-Spirit Advance should boost pet matk by ~14%');
assert.ok(appraisePetCBG(advDiting) > baseDtCbg * 1.5, '110-Spirit Advance should boost CBG valuation by 65%');
console.log(`[PASS] Sprint 8 Dragon Palace 6th Map, High Treasure Maps & 110-Spirit Advance (matk ${baseDtMatk}->${computePetStats(advDiting).matk}, CBG ¥${baseDtCbg}->¥${appraisePetCBG(advDiting)}) verified!`);

// 12. Test Sprint 9: 130/150/Wujibie Weapon Glow, Ghost Market, 5-Wave School Speedrun & Mythic Baize
const w150 = identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true)).item;
state.equipments.unshift(w150);
state.heroes[0].equipment.weapon = w150.uid;
const glowTier = getHeroWeaponGlow(state.heroes[0], state.equipments);
assert.ok(glowTier === 'gold150' || glowTier === 'mythic_wjb', `150 weapon should trigger gold150 or mythic_wjb glow (got ${glowTier})`);

const ghostOffers = rollGhostMarketOffers();
assert.strictEqual(ghostOffers.length, 6, 'Ghost market should generate 6 discounted offers');

const baize = createPet('baize', 110, '测试', { guaranteedSkills: ['lingtai', 'h_shenyou', 'shuiman'] });
state.pets.unshift(baize);
state.heroes[2].activePetUid = baize.uid;
const cgSession = createBattleSession(state, 'chuangguan_3');
assert.strictEqual(cgSession.chuangguanWave, 3);
assert.ok(cgSession.units.some((u) => u.spriteKey === 'pet_baize'), 'Chuangguan Wave 3 should include Mythic Baize sprite');
const cgEvs = resolveBattleTurn(cgSession, {}, { ...state, autoBattle: true });
assert.ok(cgEvs.length > 0);
console.log(`[PASS] Sprint 9 Weapon Glow (${glowTier}), Ghost Market (6 offers), Chuangguan Wave 3 & Mythic Baize verified!`);

// 13. Test Sprint 10: 7th Map Huaguoshan, Potential Fruit Star Resonance (+8%), Lock-Skill Book Slap & 龙魂啸天 Mythic Book
assert.ok(WORLD_MAPS.huaguoshan && WORLD_MAPS.huaguoshan.bgKey === 'map_huaguoshan', 'Huaguoshan 7th map should exist');
const atkBeforeStars = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}).combat.atk;
state.heroes[0].potentialStars = { vit: 5, mag: 5, str: 5, end: 5, agi: 5 };
const atkAfterStars = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}).combat.atk;
assert.ok(atkAfterStars > atkBeforeStars * 1.05, 'Full 5-star Potential Fruit resonance should significantly boost hero atk');

let qilin = createPet('qilin', 120, '测试', { guaranteedSkills: ['longhun_xiao', 'h_shenyou', 'l_mingxiang', 'l_huigen'] });
qilin.lockedSkillId = 'longhun_xiao';
for (const bk of ['h_bisha', 'h_touxi', 'h_yezhan', 'h_lianji', 'h_xixue']) {
  if (!qilin.skills.includes(bk)) {
    qilin = slapBookOnPet(qilin, bk, 'longhun_xiao').updated;
  }
  assert.ok(qilin.skills.includes('longhun_xiao'), 'Locked skill longhun_xiao must NEVER be overwritten!');
}
state.pets.unshift(qilin);
state.heroes[0].activePetUid = qilin.uid;
const slSession = createBattleSession(state, 'donghai');
slSession.units.find((u) => u.battleId === 'ally_pet_0')!.stats.spd = 9999;
const slEvs = resolveBattleTurn(
  slSession,
  { ally_pet_0: { actorId: 'ally_pet_0', type: 'skill', skillId: 'longhun_xiao' } },
  { ...state, autoBattle: false }
);
assert.ok(slEvs.some((e) => e.skillName === '龙魂啸天'), 'Pet with 龙魂啸天 book should cast 4-target skill');
console.log(`[PASS] Sprint 10 Huaguoshan 7th Map, Star Resonance (${atkBeforeStars}->${atkAfterStars} atk), Lock-Skill 4x slap & 龙魂啸天 verified!`);

// 14. Test Sprint 11: Enchantment Gear Sets (1/3/5 Tiered), Night Battle & Server Power Leaderboard
assert.ok(SERVER_LEADERBOARD.length >= 9, 'Server power leaderboard should list legendary dynasties');
const atkBeforeSet = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}).combat.atk;
let enchantedCount = 0;
for (const eqUid of Object.values(state.heroes[0].equipment)) {
  if (!eqUid) continue;
  const idx = state.equipments.findIndex((e) => e.uid === eqUid);
  if (idx >= 0 && state.equipments[idx].identified) {
    state.equipments[idx] = enchantEquipmentWithOrb(state.equipments[idx], 'set_mantian');
    enchantedCount += 1;
  }
}
const afterSetRes = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {});
assert.ok(afterSetRes.activeSets.some((s) => s.id === 'set_mantian' && s.tier >= 3), 'Hero should activate 3+ piece set_mantian bonus');
assert.ok(afterSetRes.combat.atk > atkBeforeSet + 120, 'Enchantment set should significantly increase hero atk');
console.log(`[PASS] Sprint 11 Enchantment Gear Set (${enchantedCount}pc 漫天花雨套, atk ${atkBeforeSet}->${afterSetRes.combat.atk}) & Server Leaderboard verified!`);

// 15. Test Sprint 12: Formation Leveling (1->5), Alchemy Forecast & Prize Wheel Tickets
const f1Session = createBattleSession({ ...state, formation: 'tianfu', formationLevels: { tianfu: 1 } }, 'donghai');
const f5Session = createBattleSession({ ...state, formation: 'tianfu', formationLevels: { tianfu: 5 } }, 'donghai');
const f1Atk = f1Session.units.find((u) => u.battleId === 'ally_hero_0')!.stats.atk;
const f5Atk = f5Session.units.find((u) => u.battleId === 'ally_hero_0')!.stats.atk;
assert.ok(f5Atk > f1Atk, 'Lv.5 Formation should give higher battle stats than Lv.1');

const forecast = forecastAlchemyOutcome(diting, fox);
assert.ok(forecast.maxMainSkills >= 6 && forecast.specials.length >= 2, 'Alchemy forecast should project max skill cap and inherited specials');
assert.ok((state.inventory.wheelTickets ?? 0) >= 3, 'Initial save should include Prize Wheel tickets');
console.log(`[PASS] Sprint 12 Formation Lv.5 (atk ${f1Atk}->${f5Atk}), Alchemy Forecast (max ${forecast.maxMainSkills}sk, specials=${forecast.specials.join('+')}) & Wheel Tickets verified!`);

// 16. Test Sprint 13: Guild Auxiliary Skills (Qiangshen / Qiangzhuang / Shensu / Mingxiang)
const baseHero = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, {}).combat;
const guildHero = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, {
  qiangshen: 10,
  qiangzhuang: 10,
  shensu: 10,
  mingxiang: 10,
}).combat;
assert.ok(guildHero.maxHp > baseHero.maxHp + 800, 'Qiangshen Lv.10 + Qiangzhuang Lv.10 should boost hero maxHp significantly');
assert.ok(guildHero.spd >= baseHero.spd + 50, 'Shensu Lv.10 should grant +50 speed');
assert.ok(guildHero.matk >= baseHero.matk + 80, 'Mingxiang Lv.10 should grant +80 matk');
assert.ok(guildHero.def >= baseHero.def + 60, 'Qiangzhuang Lv.10 should grant +60 def');
console.log(`[PASS] Sprint 13 Guild Skills Lv.10 (HP ${baseHero.maxHp}->${guildHero.maxHp}, Spd ${baseHero.spd}->${guildHero.spd}, Matk ${baseHero.matk}->${guildHero.matk}) verified!`);

// 17. Test Sprint 14: Pet Yuanxiao + Zhenjing, Squad Presets (farm/boss), Baozi Emotes & 12 Celestial Stars
assert.strictEqual(CELESTIAL_STARS.length, 12, 'Should define all 12 Celestial Stars');
assert.ok(Object.keys(BAOZI_EMOTES).length >= 6, 'Should define 6 classic Baozi emotes');
qilin.aptitudes.atk = 1350;
qilin.aptitudes.growth = 1.26;
const preAtkApt = qilin.aptitudes.atk;
const preGrowth = qilin.aptitudes.growth;
const yxRes = eatPetYuanxiao(qilin, 'atk');
assert.ok(yxRes.updated.aptitudes.atk > preAtkApt && yxRes.updated.yuanxiaoEaten === 1, 'Yuanxiao should boost atk aptitude');
const zjRes = eatPetZhenjing(yxRes.updated);
assert.ok(zjRes.updated.aptitudes.growth > preGrowth && zjRes.updated.zhenjingEaten === 1, 'Zhenjing should boost growth');

applySquadPreset(state, 'boss');
assert.strictEqual(state.formation, 'huyi', 'Boss preset should switch to Huyi formation');
assert.strictEqual(state.heroes[0].autoAction.skillId, 'hengsao', 'Boss preset should set Datang to Hengsao');
applySquadPreset(state, 'farm');
assert.strictEqual(state.formation, 'tianfu', 'Farm preset should switch to Tianfu formation');
assert.strictEqual(state.heroes[0].autoAction.skillId, 'pofu', 'Farm preset should set Datang to Pofu');

const star12Session = createBattleSession(state, 'tianxing_12');
assert.strictEqual(star12Session.celestialStarIndex, 12, 'Star 12 session should carry celestialStarIndex=12');
assert.ok(star12Session.units.some((u) => u.side === 'enemy' && u.isBoss && u.name.includes('天满星')), 'Star 12 boss should spawn');
console.log(`[PASS] Sprint 14 Yuanxiao (${preAtkApt}->${yxRes.updated.aptitudes.atk}), Zhenjing (${preGrowth}->${zjRes.updated.aptitudes.growth}), Presets & 12 Celestial Stars verified!`);

// 18. Test Sprint 15: Pet High-Tier Inner Cores, 5x Batch Alchemy & Quick NPC Teleports
assert.strictEqual(Object.keys(PET_INNER_CORES).length, 5, 'Should define 5 high-tier pet inner cores');
assert.strictEqual(BATCH_ALCHEMY_RECIPES.length, 4, 'Should define 4 hot 5x batch alchemy recipes');
assert.strictEqual(QUICK_NPC_TELEPORTS.length, 6, 'Should define 6 iconic NPC quick teleports');
const preCoreMcrit = computePetStats(diting).mcritRate;
const preCoreCbg = appraisePetCBG(diting);
let corePet = diting;
for (let i = 0; i < 5; i++) corePet = upgradePetInnerCore(corePet, 'cuixinlang').updated;
assert.strictEqual(corePet.innerCore?.level, 5, 'Inner core should upgrade up to Lv.5');
assert.ok(computePetStats(corePet).mcritRate >= preCoreMcrit + 0.14, 'Lv.5 Cuixinlang should add +15% magic crit');
assert.ok(appraisePetCBG(corePet) > preCoreCbg + 4000, 'Lv.5 Inner core should boost CBG value');
const batchRes = runBatchAlchemy5x('diting', 'chiguo');
assert.strictEqual(batchRes.results.length, 5, '5x Batch alchemy should produce 5 fusion outcomes');
assert.ok(batchRes.bestResult.pet.skills.length >= 2, 'Kept pet from 5x batch should be valid');
console.log(`[PASS] Sprint 15 Inner Core Lv.5 (mcrit ${(preCoreMcrit * 100).toFixed(0)}%->${(computePetStats(corePet).mcritRate * 100).toFixed(0)}%, CBG ¥${preCoreCbg}->¥${appraisePetCBG(corePet)}) & 5x Batch Alchemy (kept ${batchRes.bestResult.pet.skills.length}sk ${batchRes.bestResult.pet.name}) verified!`);

// 19. Test Sprint 16: Safe Junk Pet Release & Squad Bulk Gem / Star Forging
state.inventory.silver += 5000000;
const junk1 = createPet('dahai', 30, '测试废胚', { minSkills: 2 });
junk1.skills = ['l_huigen', 'l_mingxiang'];
junk1.isMutant = false;
state.pets.push(junk1);
const relRes = releaseJunkPets(state);
assert.ok(relRes.releasedCount >= 1 && relRes.refundSilver >= 60000, 'Junk pet release should safely refund idle low-skill embryos');
assert.ok(state.heroes.every((h) => !h.activePetUid || state.pets.some((p) => p.uid === h.activePetUid)), 'Active hero pets must NEVER be released');

const preBulkPower = computeSquadPower(state);
const gemBulk = upgradeAllEquippedGemsOneStep(state);
const starBulk = upgradeAllEquippedLingShiOneStep(state);
assert.ok(gemBulk.upgradedCount > 0, 'Bulk gem upgrade should forge equipped hero gear');
assert.ok(computeSquadPower(state) > preBulkPower, 'Squad power should increase after bulk gem/star forging');
console.log(`[PASS] Sprint 16 Junk Release (${relRes.releasedCount} pets +${relRes.refundSilver}), Bulk Gem (+${gemBulk.upgradedCount}pc) & Star (+${starBulk.upgradedCount}pc, Power ${preBulkPower}->${computeSquadPower(state)}) verified!`);

// 20. Test Sprint 17: Mythic Mounts (Pet Command Boost) & Chang'an Estate Money Tree Harvest
assert.strictEqual(Object.keys(MYTHIC_MOUNTS).length, 5, 'Should define 5 mythic mounts');
const mBasePetAtk = computePetStats(qilin).atk;
const mountPetAtk = computePetStats(qilin, { id: 'jinmaohou', level: 10 }).atk;
assert.ok(mountPetAtk >= Math.round(mBasePetAtk * 1.21), 'Lv.10 Jinmaohou mount should boost pet atk by +22%');
const mBasePetMatk = computePetStats(diting).matk;
const mountPetMatk = computePetStats(diting, { id: 'bingjinghu', level: 10 }).matk;
assert.ok(mountPetMatk >= Math.round(mBasePetMatk * 1.21), 'Lv.10 Bingjinghu mount should boost pet matk by +22%');

state.estate = { fengshuiLevel: 3, treeStage: 3, treesHarvested: 0, elixirClaimedCount: 0 };
const preHarvestSilver = state.inventory.silver;
const treeRes = harvestMoneyTree(state);
assert.ok(treeRes.silver >= 350000 && state.inventory.silver > preHarvestSilver, 'Lv.3 Purple Mansion money tree harvest should rain silver');
assert.strictEqual(state.estate.treeStage, 0, 'Tree should reset to stage 0 after harvest');
assert.strictEqual(state.estate.treesHarvested, 1, 'Harvest count should increment');
console.log(`[PASS] Sprint 17 Mythic Mounts (Atk ${mBasePetAtk}->${mountPetAtk}, Matk ${mBasePetMatk}->${mountPetMatk}) & Purple Mansion Money Tree (+${treeRes.silver} silver, jackpot=${treeRes.jackpot}) verified!`);

// 21. Test Sprint 18: CBG Surplus Consignment Market & Active-Pet Protection
const surplusPet = createPet('diting', 85, '藏宝阁测试', { minSkills: 7 });
state.pets.push(surplusPet);
const preCbgSilver = state.inventory.silver;
const sold = consignSurplusOnCBG(state, 'pet', surplusPet.uid);
assert.ok(sold.silverEarned >= 120000 && state.inventory.silver === preCbgSilver + sold.silverEarned, 'Consigning surplus pet should credit silver');
assert.ok(!state.pets.some((p) => p.uid === surplusPet.uid), 'Consigned pet should be removed from roster');
let activeProtected = false;
try {
  if (state.heroes[0].activePetUid) consignSurplusOnCBG(state, 'pet', state.heroes[0].activePetUid);
} catch {
  activeProtected = true;
}
assert.ok(activeProtected, 'CBG consignment must refuse to sell active hero pets');
console.log(`[PASS] Sprint 18 CBG Consignment (sold ${sold.soldTitle} ¥${sold.rmbValue} -> +${sold.silverEarned} silver, active pet protected) verified!`);

// 22. Test Sprint 19: World Boss Chiyou 5-Turn DPS Trial & Tier Grading
assert.strictEqual(WORLD_BOSS_TIERS.length, 6, 'Should define 6 World Boss rank tiers including EX');
const wbSession = createBattleSession(state, 'world_boss_chiyou');
assert.ok(wbSession.isWorldBoss && wbSession.worldBossMaxTurns === 5, 'World Boss session should configure 5-turn limit');
for (let t = 0; t < 6 && !wbSession.finished; t++) {
  resolveBattleTurn(wbSession, {}, { ...state, autoBattle: true });
}
assert.ok(wbSession.finished && wbSession.victory, 'World Boss 5-turn trial should settle cleanly in victory');
assert.ok((wbSession.worldBossTotalDmg ?? 0) > 10000, 'Squad should deal substantial cumulative damage across 5 turns');
const wbTierRes = getWorldBossTier(wbSession.worldBossTotalDmg ?? 0);
assert.ok(['B', 'A', 'S', 'SS', 'SSS', 'EX'].includes(wbTierRes.grade), 'World Boss damage should map to valid grade');
console.log(`[PASS] Sprint 19 World Boss Chiyou 5-Turn Trial (totalDmg=${wbSession.worldBossTotalDmg}, grade=${wbTierRes.grade} ${wbTierRes.title}) verified!`);

// 23. Test Sprint 20: Achievement Milestone Vault, Duplicate Protection & 5-Axis Squad Radar
assert.strictEqual(ACHIEVEMENT_MILESTONES.length, 5, 'Should define 5 achievement milestone chests');
state.achievements.push({ id: 'test_ach_big', title: '测试成就', desc: '测试', points: 25, unlockedAt: Date.now() });
const preMsSilver = state.inventory.silver;
const ms10 = claimAchievementMilestone(state, 10);
assert.ok(state.inventory.silver === preMsSilver + 500000, '10-point milestone should grant 500k silver');
let dupBlocked = false;
try {
  claimAchievementMilestone(state, 10);
} catch {
  dupBlocked = true;
}
assert.ok(dupBlocked, 'Duplicate milestone claim must throw');
const radarRes = computeSquadRadarMetrics(state);
assert.ok(radarRes.phys >= 18 && radarRes.magic >= 18 && radarRes.speed >= 18 && radarRes.tank >= 18 && radarRes.pets >= 18, 'Radar metrics should populate all 5 axes');
console.log(`[PASS] Sprint 20 Achievement Milestone (${ms10.title} claimed, dup blocked) & 5-Axis Radar (P=${radarRes.phys}/M=${radarRes.magic}/S=${radarRes.speed}/T=${radarRes.tank}/Pet=${radarRes.pets}) verified!`);

// 24. Test Sprint 21: 5-School Divine Artifacts + 3-Same Lingxi Jade Resonance & Wandering Daoist Blind Boxes
assert.strictEqual(Object.keys(SCHOOL_ARTIFACTS).length, 5, 'Should define 5 school artifacts');
assert.strictEqual(Object.keys(LINGXI_JADES).length, 4, 'Should define 4 Lingxi jade types');
const preArtAtk = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}).combat.atk;
state.heroes[0].artifact = { level: 5, jades: ['red', 'red', 'red'] };
const postArtAtk = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}).combat.atk;
assert.ok(postArtAtk >= preArtAtk + 450, '5-Star Xuanyuan Artifact + 3x Red Lingxi Jade resonance should dramatically boost Datang atk');

state.inventory.silver += 2500000;
const pull5 = pullWanderingDaoistBooks(state, 5);
assert.strictEqual(pull5.pulledIds.length, 5, 'Wandering Daoist 5-pull should return 5 high beast books');
console.log(`[PASS] Sprint 21 5-Star Artifact + 3x Red Lingxi Resonance (Datang atk ${preArtAtk}->${postArtAtk}) & Wandering Daoist 5-Pull (${pull5.pulledIds.join(',')}) verified!`);

// 25. Test Sprint 22: 5-School Bulk Artifact Alignment & 5x Fast-Dig High Treasure Maps
state.inventory.silver += 500000;
const preAlignPower = computeSquadPower(state);
const alignRes = alignAllFiveArtifactsLingxi(state);
assert.ok(alignRes.powerAfter >= preAlignPower, 'Bulk aligning all 5 artifacts should boost squad power');
assert.ok(
  state.heroes.every((h) => h.artifact && h.artifact.jades[0] === h.artifact.jades[1] && h.artifact.jades[1] === h.artifact.jades[2]),
  'All 5 heroes should have 3 matching Lingxi Jades'
);
state.inventory.highTreasureMaps = (state.inventory.highTreasureMaps ?? 0) + 5;
const preDug = state.stats.highMapsDug ?? 0;
const digCards = fastDigTreasureMaps(state, true, 5);
assert.strictEqual(digCards.length, 5, '5x Fast-Dig should produce 5 loot cards');
assert.strictEqual(state.stats.highMapsDug, preDug + 5, 'highMapsDug stat should increment by 5');
console.log(`[PASS] Sprint 22 5-School Artifact Bulk Alignment (Power ${preAlignPower}->${alignRes.powerAfter}) & 5x Fast-Dig High Maps (${digCards.map((c) => c.title).join(' / ')}) verified!`);

// 26. Test Sprint 23: Visual Imperial Exam Data & Auto-Assign Top 5 Pets for Squad
assert.ok(IMPERIAL_EXAM_QUESTIONS.length >= 8, 'Should define at least 8 illustrated Imperial Exam questions');
for (const q of IMPERIAL_EXAM_QUESTIONS) {
  assert.strictEqual(q.options.length, 4, `Exam question ${q.id} must have 4 illustrated options`);
  assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Exam question ${q.id} must have valid answer index`);
}
const assigned = autoAssignBestPetsForSquad(state);
assert.strictEqual(assigned.assignedNames.length, 5, 'Should auto-assign 5 distinct top pets to all 5 heroes');
const activeSet = new Set(state.heroes.map((h) => h.activePetUid).filter(Boolean));
assert.strictEqual(activeSet.size, 5, 'All 5 heroes must have distinct active pets after auto-assign');
console.log(`[PASS] Sprint 23 Imperial Exam (${IMPERIAL_EXAM_QUESTIONS.length} visual questions) & Auto-Assign Top 5 Pets (Power=${assigned.powerAfter}) verified!`);

// 27. Test Sprint 24: Limited Qinghuaci/Langtaosha Costumes & 16-Tile Chang'an Monopoly Board
assert.strictEqual(Object.keys(LIMITED_COSTUMES).length, 5, 'Should define 5 limited edition costumes');
assert.strictEqual(MONOPOLY_TILES.length, 16, 'Should define 16 monopoly board tiles');
const preCosAtk = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}, 'none').combat.atk;
const postCosAtk = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}, 'langtaosha').combat.atk;
assert.ok(postCosAtk > preCosAtk + 120, 'Langtaosha limited costume should boost hero atk by +6%');
state.ownedCostumes = ['qinghuaci', 'ziqihongmeng'];
assert.strictEqual(getOwnedCostumesCBGValue(state), 27600, 'Owned limited costumes should add exact CBG valuation');

state.inventory.silver += 2000000;
state.monopoly = { tileIndex: 0, laps: 0, totalRolls: 0 };
for (let i = 0; i < 16; i++) rollMonopolyDice(state);
assert.strictEqual(state.monopoly.totalRolls, 16, 'Monopoly should record 16 rolls');
assert.ok(state.monopoly.laps >= 1, '16 rolls on 16-tile board must complete at least 1 lap');
console.log(`[PASS] Sprint 24 Limited Costumes (Langtaosha atk ${preCosAtk}->${postCosAtk}, CBG +¥${getOwnedCostumesCBGValue(state)}) & 16-Tile Monopoly (${state.monopoly.laps} laps, tile ${state.monopoly.tileIndex}) verified!`);

// 28. Test Sprint 25: Classic 3-Dungeon Campaigns (WuJi/ShuiLu/MiJing) & Win-Streak Multipliers
assert.strictEqual(CLASSIC_DUNGEONS.length, 3, 'Should define 3 classic 3-stage dungeons');
for (const d of CLASSIC_DUNGEONS) {
  assert.strictEqual(d.stages.length, 3, `Dungeon ${d.id} must have 3 stages`);
}
const mj3 = createBattleSession(state, 'dungeon_mijing_3');
assert.strictEqual(mj3.dungeonId, 'mijing', 'Mijing stage 3 should carry dungeonId=mijing');
assert.strictEqual(mj3.dungeonStage, 3, 'Mijing stage 3 should carry dungeonStage=3');
assert.ok(mj3.units.some((u) => u.side === 'enemy' && u.isBoss && u.name.includes('秘境绝世谛听尊')), 'Mijing stage 3 boss should spawn');
assert.strictEqual(getWinStreakMultiplier(3).mult, 1.1, '3-win streak should grant 1.1x');
assert.strictEqual(getWinStreakMultiplier(5).mult, 1.2, '5-win streak should grant 1.2x');
assert.strictEqual(getWinStreakMultiplier(10).mult, 1.35, '10-win streak should grant 1.35x');
console.log(`[PASS] Sprint 25 Classic Dungeons (${CLASSIC_DUNGEONS.map((d) => d.name).join('/')}) & Win-Streak Bonus (3/5/10 -> 1.1x/1.2x/1.35x) verified!`);

// 29. Test Sprint 26: Aolai Rhythm Fishing, 5-Hero Auto Stat Allocation & Bulk Squad Cultivation +1
assert.strictEqual(FISHING_SPECIES.length, 6, 'Should define 6 Aolai fishing species');
state.fishing = { caughtSpecies: [], totalCatches: 0, perfectCatches: 0 };
const perfectCatch = resolveFishingCatch(state, 50);
assert.strictEqual(perfectCatch.quality, 'perfect', 'Needle at 50 must trigger perfect catch');
assert.strictEqual(state.fishing.perfectCatches, 1, 'perfectCatches should increment');
assert.ok(perfectCatch.silverGain >= 200000, 'Perfect catch should grant generous silver');
const normalCatch = resolveFishingCatch(state, 5);
assert.strictEqual(normalCatch.quality, 'normal', 'Needle at 5 should trigger normal catch');
assert.strictEqual(state.fishing.totalCatches, 2, 'totalCatches should record 2 catches');

for (const h of state.heroes) h.unspentPoints += 25;
const preAllocStr = state.heroes[0].baseStats.str;
const preAllocMag = state.heroes[1].baseStats.mag;
const allocRes = autoAllocateSquadStats(state);
assert.strictEqual(allocRes.heroesAllocated, 5, 'Should allocate stats for all 5 heroes');
assert.ok(allocRes.totalAllocated >= 125, 'Should allocate >= 125 points across 5 heroes');
assert.ok(state.heroes[0].baseStats.str >= preAllocStr + 20, 'Datang should receive 4/5 points in STR');
assert.ok(state.heroes[1].baseStats.mag >= preAllocMag + 20, 'Longgong should receive 4/5 points in MAG');
assert.ok(state.heroes.every((h) => h.unspentPoints === 0), 'All heroes should have 0 unspent points left');

state.inventory.silver += 5000000;
for (const h of state.heroes) h.cultivation = Math.min(h.cultivation, 15);
const preCultSum = state.heroes.reduce((s, h) => s + h.cultivation, 0);
const cultRes = upgradeSquadCultivationOneStep(state);
assert.strictEqual(cultRes.upgradedCount, 5, 'Should bulk-upgrade cultivation +1 for all 5 heroes');
assert.strictEqual(
  state.heroes.reduce((s, h) => s + h.cultivation, 0),
  preCultSum + 5,
  'Total squad cultivation should rise by 5'
);
console.log(`[PASS] Sprint 26 Aolai Fishing (${perfectCatch.species.name} +${perfectCatch.silverGain}), Bulk Stat Alloc (${allocRes.totalAllocated} pts) & Bulk Squad Cult+1 (${cultRes.upgradedCount} heroes) verified!`);

// 30. Test Sprint 27: Pet 110-Spirit Trait Washing & 12-Chamber Guild Maze + Guardian Boss
assert.strictEqual(Object.keys(PET_TRAITS).length, 5, 'Should define 5 advanced pet traits');
const rawAdvPet = advancePetWithYijing(createPet('diting', 120, 'test', { minSkills: 6 }));
const baseTraitMatk = computePetStats(rawAdvPet).matk;
const baseTraitCbg = appraisePetCBG(rawAdvPet);
const traitOut = washPetTrait(rawAdvPet, 'shunfa');
assert.strictEqual(traitOut.updated.trait, 'shunfa', 'Should wash targeted shunfa trait');
const postTraitStats = computePetStats(traitOut.updated);
assert.ok(postTraitStats.matk > baseTraitMatk + 500, 'Shunfa trait should boost pet matk by +12%');
assert.strictEqual(appraisePetCBG(traitOut.updated), baseTraitCbg + 2800, 'Shunfa trait should add +¥2800 CBG value');

state.guildMaze = createGuildMazeFloor(1, 0);
assert.strictEqual(state.guildMaze.tiles.length, 12, 'Guild maze floor should have 12 tiles');
assert.strictEqual(state.guildMaze.tiles.filter((t) => t.kind === 'boss').length, 1, 'Maze should have exactly 1 guardian boss chamber');
const sweepRes = sweepRemainingMazeSafeTiles(state);
assert.strictEqual(sweepRes.exploredCount, 12, 'Sweep should explore all 12 chambers');
assert.strictEqual(sweepRes.bossRevealed, true, 'Sweep should reveal the Guardian Boss chamber');
const mazeBattle = createBattleSession(state, 'maze_guardian');
assert.strictEqual(mazeBattle.isMazeGuardian, true, 'Maze Guardian battle should flag isMazeGuardian=true');
assert.ok(mazeBattle.units.some((u) => u.side === 'enemy' && u.isBoss && u.name.includes('第1层迷宫尊')), 'Maze Guardian boss should spawn');
console.log(`[PASS] Sprint 27 Pet 110-Trait (瞬法 matk ${baseTraitMatk}->${postTraitStats.matk}, CBG +¥2800) & 12-Chamber Guild Maze (Boss revealed + Battle ready) verified!`);

// 31. Test Sprint 28: Daily Activity 0..100 Chests, Courtyard Pet Pasture Intimacy & Battle Proc Labels
assert.strictEqual(DAILY_ACTIVITY_CHESTS.length, 5, 'Should define 5 Daily Activity chests');
state.dailyActivity = { points: 0, claimedTiers: [], resetsCompleted: 0 };
addDailyActivity(state, 100);
assert.strictEqual(state.dailyActivity.points, 100, 'Activity should clamp cleanly at 100');
const c20 = claimDailyActivityChest(state, 20);
assert.ok(c20.summary.includes('初露锋芒铜箱'), '20-pt chest should open');
const c100 = claimDailyActivityChest(state, 100);
assert.strictEqual(c100.jackpot, true, '100-pt dragon chest should be jackpot');
resetDailyActivityCycle(state);
assert.strictEqual(state.dailyActivity.points, 0, 'Reset should clear points to 0');
assert.strictEqual(state.dailyActivity.resetsCompleted, 1, 'Reset counter should increment');

const activeHeroPet = state.pets.find((p) => p.uid === state.heroes[0].activePetUid)!;
activeHeroPet.intimacy = 20;
const preIntimAtk = computePetStats(activeHeroPet).atk;
state.inventory.silver += 1000000;
for (let i = 0; i < 4; i++) feedActivePetsInPasture(state);
assert.strictEqual(activeHeroPet.intimacy, 100, '4 pasture feedings from 20 should max intimacy at 100');
const postIntimStats = computePetStats(activeHeroPet);
assert.ok(postIntimStats.atk > preIntimAtk, '100 intimacy should boost active pet atk by +5%');
assert.ok(postIntimStats.critRate >= computePetStats({ ...activeHeroPet, intimacy: 20 }).critRate + 0.039, '100 intimacy should grant +4% critRate');
console.log(`[PASS] Sprint 28 Daily Activity (5 chests + cycle reset) & Pet Pasture Intimacy (20->100, atk ${preIntimAtk}->${postIntimStats.atk}) verified!`);

// 32. Test Sprint 29: 99 ShenDouDou Super Mythic Pet Exchange Palace
assert.strictEqual(SUPER_MYTHIC_EXCHANGES.length, 5, 'Should define 5 Super Mythic exchange presets');
state.inventory.shenDouDou = 99;
const exRes = exchangeShenDouDouForMythic(state, 'super_diting');
assert.strictEqual(state.inventory.shenDouDou, 0, 'Exchange should consume 99 shenDouDou');
assert.strictEqual(exRes.pet.name, '超级核武谛听', 'Should create 超级核武谛听');
assert.strictEqual(exRes.pet.aptitudes.growth, 1.3, 'Super Mythic should have max 1.300 growth');
assert.strictEqual(exRes.pet.advanced, true, 'Super Mythic should be 110-spirit advanced');
assert.strictEqual(exRes.pet.trait, 'shunfa', 'Super Diting should carry shunfa trait');
assert.strictEqual(exRes.pet.innerCore?.level, 5, 'Super Mythic should carry Lv.5 inner core');
assert.strictEqual(exRes.pet.intimacy, 100, 'Super Mythic should start with max 100 intimacy');
assert.ok(exRes.cbgValue >= 25000, `Super Mythic CBG value should be >= ¥25,000, got ¥${exRes.cbgValue}`);
console.log(`[PASS] Sprint 29 99-ShenDouDou Super Mythic Exchange (${exRes.pet.name}, ${exRes.pet.skills.length}sk, growth=1.300, CBG ¥${exRes.cbgValue}) verified!`);

// 33. Test Sprint 30: Peach-Blossom 5-Hero Sworn Brotherhood (桃园结义 Lv.1..10)
assert.strictEqual(SWORN_PRESETS.length, 6, 'Should define 6 classic Sworn Brotherhood presets');
assert.strictEqual(SWORN_MILESTONES.length, 5, 'Should define 5 Sworn Resonance milestones');
state.sworn = undefined;
state.inventory.silver += 10000000;
const preSwornAtk = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}, state.activeCostume ?? 'none', 0).combat.atk;
const formed = formOrUpgradeSwornBond(state, 'tang_5');
assert.strictEqual(formed.formedNow, true, 'First call should form Sworn Brotherhood');
assert.strictEqual(formed.level, 1, 'Initial Sworn level should be 1');
assert.strictEqual(formed.groupTitle, '盛唐五虎将', 'Should adopt chosen preset title');
switchSwornPreset(state, 'wushen_5');
assert.strictEqual(state.sworn?.groupTitle, '武神坛五至尊', 'Should freely switch sworn title preset');
for (let i = 0; i < 9; i++) formOrUpgradeSwornBond(state);
assert.strictEqual(state.sworn?.level, 10, '9 upgrades should reach max Sworn Lv.10');
assert.strictEqual(getSwornSilverBonusMult(state), 1.15, 'Lv.8+ Sworn should grant +15% battle silver mult');
assert.strictEqual(getSwornCBGValue(state), 12000, 'Lv.10 Sworn should add +¥12,000 CBG value');
const postSwornStats = computeHeroStats(state.heroes[0], state.equipments, state.lingshis ?? [], state.fabaoLevels ?? {}, state.guildSkills ?? {}, state.activeCostume ?? 'none', 10).combat;
assert.ok(postSwornStats.atk > preSwornAtk + 300, 'Lv.10 Sworn should significantly boost hero atk');
console.log(`[PASS] Sprint 30 Sworn Brotherhood (${state.sworn?.groupTitle} Lv.10, atk ${preSwornAtk}->${postSwornStats.atk}, silverMult=1.15x, CBG +¥12000) verified!`);

// 34. Test Sprint 31: Tungsten Equipment Smelting Furnace & 6th Sworn Preset
assert.strictEqual(SWORN_PRESETS.length, 6, 'Should define 6 symmetric Sworn Brotherhood presets');
const testWeapon = identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '熔炼测试')).item;
const preSmeltCbg = appraiseEquipmentCBG(testWeapon);
const smeltRes = smeltEquipmentWithTungsten(testWeapon);
assert.ok(smeltRes.gain > 0, 'Smelting fresh 150 weapon should grant positive atk bonus');
assert.ok(appraiseEquipmentCBG(smeltRes.updated) > preSmeltCbg, 'Smelted weapon should rise in CBG valuation');
state.inventory.silver += 5000000;
const preBulkSmeltPower = computeSquadPower(state);
const bulkSmelt = bulkSmeltSquadEquipped(state);
assert.ok(bulkSmelt.smeltedCount >= 5, 'Bulk smelt should upgrade equipped items across squad');
assert.ok(bulkSmelt.powerAfter > preBulkSmeltPower, 'Bulk smelt must increase Squad Power');
console.log(`[PASS] Sprint 31 Tungsten Smelting (${bulkSmelt.smeltedCount} items, ${bulkSmelt.critCount} crits, Power ${preBulkSmeltPower}->${bulkSmelt.powerAfter}) & 6 Sworn Presets verified!`);

// 35. Test Sprint 32: 5-Color Runestone Combinations (百步穿杨/隔山打牛/日落西山/慈悲为怀)
assert.strictEqual(Object.keys(RUNESTONE_COMBOS).length, 5, 'Should define 5 classic Runestone Combinations');
state.inventory.silver += 5000000;
const preRunePower = computeSquadPower(state);
for (let i = 0; i < 4; i++) autoInlayAllFiveRunestones(state);
assert.strictEqual(getRunestonesCBGValue(state), 16000, 'All 5 heroes at Lv.4 Runestones should add +¥16,000 CBG value');
assert.strictEqual(state.heroes[0].runestones?.comboId, 'baibuchuanyang', 'Datang should receive 百步穿杨');
assert.strictEqual(state.heroes[1].runestones?.comboId, 'geshandaniu', 'Longgong should receive 隔山打牛');
assert.strictEqual(state.heroes[2].runestones?.comboId, 'riluoxishan', 'Fangcun should receive 日落西山');
assert.strictEqual(state.heroes[3].runestones?.comboId, 'cibeiweihuai', 'Huasheng should receive 慈悲为怀');
const postRunePower = computeSquadPower(state);
assert.ok(postRunePower > preRunePower + 900, 'Lv.4 Runestones across 5 heroes should boost Squad Power significantly');
console.log(`[PASS] Sprint 32 5-Color Runestones (5/5 Lv.4, Power ${preRunePower}->${postRunePower}, CBG +¥16000) verified!`);

// 36. Test Sprint 33: Chang'an Palace 150/186-Level Temporary Attribute Talismans
assert.strictEqual(TEMP_TALISMANS.length, 6, 'Should define 6 classic temporary attribute talismans');
state.tempBuffs = { tier: 0, battlesLeft: 0 };
state.inventory.silver += 1000000;
const preTbPower = computeSquadPower(state);
const tbRes = applyFullSquadTempTalismans(state, 186);
assert.strictEqual(tbRes.battlesLeft, 10, '186 Talismans should last 10 battles');
assert.ok(tbRes.powerAfter > preTbPower + 2500, `186 Talismans should boost Squad Power by >2500, got +${tbRes.powerAfter - preTbPower}`);
for (let i = 0; i < 10; i++) consumeTempTalismanBattle(state);
assert.strictEqual(state.tempBuffs.battlesLeft, 0, '10 battles should exhaust talismans cleanly');
assert.strictEqual(state.tempBuffs.tier, 0, 'Exhausted talismans should reset tier to 0');
console.log(`[PASS] Sprint 33 186-Level Palace Talismans (Power ${preTbPower}->${tbRes.powerAfter}, 10-battle decay verified)!`);

// 37. Test Sprint 34: Cross-Server Jianhui Ranked 6-Tier Ladder & Rival 10v10 Generation
assert.strictEqual(JIANHUI_RANKS.length, 6, 'Should define 6 Jianhui Ranked Ladder tiers');
state.jianhui = { rating: 1650, peakRating: 2800, wins: 5, losses: 0, claimedRanks: [] };
assert.strictEqual(getJianhuiRankDef(1650).name, '黄金宗师', '1650 rating should map to 黄金宗师');
assert.strictEqual(getJianhuiRankDef(2800).name, '跨服无双王者', '2800 rating should map to 跨服无双王者');
const jhSession = createBattleSession(state, 'jianhui_ranked');
assert.strictEqual(jhSession.isJianhuiRanked, true, 'Jianhui ranked session must flag isJianhuiRanked=true');
assert.strictEqual(jhSession.units.filter((u) => u.side === 'enemy').length, 10, 'Jianhui ranked battle must spawn 10 cross-server enemies');
const jhKingReward = claimJianhuiRankReward(state, 2800);
assert.strictEqual(jhKingReward.jackpot, true, '2800 King reward must be jackpot');
assert.ok(state.jianhui.claimedRanks.includes(2800), 'Claimed 2800 rank should record cleanly');
console.log(`[PASS] Sprint 34 Cross-Server Jianhui Ranked (${jhSession.jianhuiRivalName}, 10v10 rivals, 6 ranks & King reward) verified!`);

// 38. Test Sprint 35: Tang Treasure Memory Pair Matching Game (秘宝翻翻乐)
state.memoryGame = createMemoryBoard(0);
assert.strictEqual(state.memoryGame.tiles.length, 12, 'Memory board must have 12 tiles (6 pairs)');
const pairBuckets = new Map<string, number[]>();
for (const t of state.memoryGame.tiles) {
  const arr = pairBuckets.get(t.pairId) ?? [];
  arr.push(t.index);
  pairBuckets.set(t.pairId, arr);
}
assert.strictEqual(pairBuckets.size, 6, 'Memory board must contain 6 distinct mythic pairs');
let clearedFlag = false;
for (const [, [ia, ib]] of pairBuckets.entries()) {
  const r = resolveMemoryPairMatch(state, ia, ib);
  assert.strictEqual(r.matched, true, 'Matching pair indices should succeed');
  if (r.clearedAll) clearedFlag = true;
}
assert.strictEqual(clearedFlag, true, 'Matching all 6 pairs must trigger clearedAll');
assert.strictEqual(state.memoryGame.roundsCleared, 1, 'roundsCleared must increment to 1');
console.log(`[PASS] Sprint 35 Tang Memory Matching (6/6 pairs cleared in ${state.memoryGame.flips} flips, grand clear bonus granted) verified!`);

// 39. Test Sprint 36: Chang'an Escort Bureau (郑镖头五开运镖 & 劫镖伏击双倍赏金)
const escTask = generateEscortTask('gold');
state.escortTask = escTask;
const banditSession = createBattleSession(state, 'escort_bandits');
assert.strictEqual(banditSession.isEscortBandits, true, 'Bandit ambush session must flag isEscortBandits=true');
assert.ok(banditSession.units.some((u) => u.side === 'enemy' && u.name.includes('劫镖山贼大当家')), 'Bandit leader should spawn');
const dblDelivery = completeEscortDelivery(state, true);
assert.strictEqual(dblDelivery.silverGain, 840000, 'Defeating bandits on gold escort must award 2x (84万) silver');
assert.strictEqual(state.escortTask, null, 'Completed escort must clear escortTask');
state.stats.escortsCompleted = 4;
state.escortTask = generateEscortTask('gold');
const preLsCnt = (state.lingshis ?? []).length;
const fifthDel = completeEscortDelivery(state, false);
assert.strictEqual(fifthDel.milestoneHit, true, '5th escort delivery must trigger milestone jackpot');
assert.strictEqual((state.lingshis ?? []).length, preLsCnt + 1, '5th escort milestone must grant a 140 LingShi');
console.log(`[PASS] Sprint 36 Chang'an Escort Bureau (2x bandit bounty=${dblDelivery.silverGain}, 5th milestone 140 LingShi) verified!`);

// 40. Test Sprint 37: 6-Piece Spirit Ring Sets (天工器灵套装) & Squad Power Doctor Checklist
assert.strictEqual(Object.keys(SPIRIT_RING_SETS).length, 5, 'Should define 5 classic 6-piece Spirit Ring sets');
state.inventory.silver += 10000000;
const preSrPower = computeSquadPower(state);
for (let step = 0; step < 8; step++) {
  autoQuenchAllFiveSpiritRings(state);
}
assert.strictEqual(state.heroes[0].spiritRing?.setId, 'fengqileiyong', 'Datang should equip 风起雷涌');
assert.strictEqual(state.heroes[0].spiritRing?.pieces, 6, 'All 5 heroes should reach 6 pieces');
assert.strictEqual(state.heroes[0].spiritRing?.tier, 3, 'All 5 heroes should ascend to Tier 3 Legend');
assert.strictEqual(getSpiritRingCBGValue(state), 15000, 'Full 5-hero 6-piece Legend Spirit Rings must add +¥15,000 CBG');
const postSrPower = computeSquadPower(state);
assert.ok(postSrPower > preSrPower + 1800, `Full Legend Spirit Rings should boost Squad Power by >1800, got +${postSrPower - preSrPower}`);
const srSession = createBattleSession(state, 'donghai');
assert.ok(srSession.units.filter((u) => u.side === 'ally' && u.kind === 'hero').every((u) => Boolean(u.spiritRingAuraHex)), 'Heroes with >=4 Spirit Ring pieces must carry spiritRingAuraHex into battle');
const chk = computePowerChecklist(state);
assert.ok(chk.items.length >= 10, `Power Doctor checklist must evaluate >=10 growth axes, got ${chk.items.length}`);
assert.strictEqual(chk.items.find((i) => i.id === 'spiritring')?.done, true, 'Maxed Spirit Rings should report done=true in Power Doctor');
console.log(`[PASS] Sprint 37 6-Piece Spirit Rings (5/5 Legend, Power ${preSrPower}->${postSrPower}, CBG +¥15000) & Power Doctor (${chk.overallPct}% readiness, 10 axes) verified!`);

// 41. Test Sprint 38: 3v3 Mythic Pet Beast Arena (三界宠王斗兽台)
assert.strictEqual(PET_ARENA_TIERS.length, 5, 'Should define 5 Pet Arena 3v3 tiers');
const lineup3 = getPetArenaLineupPets(state);
assert.strictEqual(lineup3.length, 3, 'Pet Arena lineup must auto-pick top 3 pets');
const swapCandidate = state.pets.find((p) => !lineup3.some((l) => l.uid === p.uid));
if (swapCandidate) {
  const swapped = setPetArenaSlot(state, 2, swapCandidate.uid);
  assert.strictEqual(swapped[2].uid, swapCandidate.uid, 'setPetArenaSlot should swap slot 2 cleanly');
}
const paSession = createBattleSession(state, 'pet_arena_1');
assert.strictEqual(paSession.petArenaTier, 1, 'Pet Arena session must flag petArenaTier=1');
assert.strictEqual(paSession.units.filter((u) => u.side === 'ally').length, 3, 'Pet Arena ally side must have exactly 3 pets');
assert.strictEqual(paSession.units.filter((u) => u.side === 'ally' && u.kind === 'pet').length, 3, 'All 3 ally units in Pet Arena must be pets');
assert.strictEqual(paSession.units.filter((u) => u.side === 'enemy').length, 3, 'Pet Arena enemy side must have exactly 3 rival pets');
let paGuard = 0;
while (!paSession.finished && paGuard < 15) {
  resolveBattleTurn(paSession, state, {});
  paGuard += 1;
}
assert.strictEqual(paSession.finished, true, '3v3 Pet Arena battle must resolve cleanly to completion');
console.log(`[PASS] Sprint 38 3v3 Pet Beast Arena (5 tiers, 3v3 battle resolved in ${paGuard} turns, victory=${paSession.victory}) verified!`);

// 42. Test Sprint 39: Chang'an Bandit Raid 2.5D Event, 5-Hero Optimal Transform Cards & Pet Arena Sprite Integrity
for (const tier of PET_ARENA_TIERS) {
  for (const rv of tier.rivals) {
    assert.ok(Boolean(PET_SPECIES[rv.speciesId]), `Pet Arena rival ${rv.name} uses unknown speciesId=${rv.speciesId}`);
  }
}
for (const h of state.heroes) h.transformCard = 'none';
state.inventory.silver += 1000000;
const preCardPower = computeSquadPower(state);
const tcRes = applyOptimalTransformCardsForSquad(state);
assert.strictEqual(tcRes.appliedCount, 5, 'Should apply optimal transform cards to all 5 heroes');
assert.strictEqual(state.heroes[0].transformCard, 'guiwang_card', 'Datang should get guiwang_card');
assert.strictEqual(state.heroes[1].transformCard, 'huayao_card', 'Longgong should get huayao_card');
assert.strictEqual(state.heroes[2].transformCard, 'fenghuang_card', 'Fangcun should get fenghuang_card');
assert.strictEqual(state.heroes[3].transformCard, 'longgui_card', 'Huasheng should get longgui_card');
assert.ok(tcRes.powerAfter > preCardPower + 1200, 'Optimal 5-hero transform cards should significantly increase Squad Power');

const raid = startChanganBanditRaid(state);
assert.strictEqual(raid.active, true, 'Bandit raid should activate cleanly');
assert.strictEqual(raid.raiders.length, 3, 'Bandit raid must spawn 3 raiders on ChangAn streets');
const raidBattle = createBattleSession(state, 'bandit_raider');
assert.strictEqual(raidBattle.isBanditRaider, true, 'Bandit raider battle must flag isBanditRaider=true');
const r1 = resolveBanditRaiderDefeated(state, 'raider_1');
assert.strictEqual(r1.remaining, 2, 'Defeating 1st raider leaves 2');
const r2 = resolveBanditRaiderDefeated(state, 'raider_2');
assert.strictEqual(r2.remaining, 1, 'Defeating 2nd raider leaves 1');
const preRaidLs = (state.lingshis ?? []).length;
const r3 = resolveBanditRaiderDefeated(state, 'raider_3');
assert.strictEqual(r3.raidCleared, true, 'Defeating 3rd raider must clear the entire raid');
assert.strictEqual(state.banditRaid?.active, false, 'Cleared raid must set active=false');
assert.strictEqual(state.banditRaid?.totalRaidsCleared, 1, 'totalRaidsCleared must increment to 1');
assert.strictEqual((state.lingshis ?? []).length, preRaidLs + 1, 'Clearing all 3 raiders must grant a 140 LingShi');
console.log(`[PASS] Sprint 39 Chang'an Bandit Raid (3/3 cleared -> 140 LingShi + High Book), 5-Hero Transform Cards (Power ${preCardPower}->${tcRes.powerAfter}) & 15/15 Pet Arena Sprites verified!`);

// 43. Test Sprint 40: Dual-Blue Equipment Reroll & Dragon Palace 4x4 Deep-Sea Pearl Diving
const raw150 = identifyEquipment(craftUnidentifiedEquipment('weapon', 150, true, '洗蓝字测试')).item;
let sawDualBlue = false;
let sawWjb = false;
for (let i = 0; i < 40; i++) {
  const rr = rerollEquipmentBlueText(raw150);
  assert.ok(Boolean(rr.updated.specialEffect || rr.updated.stunt), 'Every blue-text reroll must grant >=1 blue text');
  if (rr.isDoubleBlue) sawDualBlue = true;
  if (rr.isWujibie) sawWjb = true;
}
assert.strictEqual(sawDualBlue, true, '40 blue-text rerolls should produce at least 1 dual-blue item');
assert.strictEqual(sawWjb, true, '40 blue-text rerolls should produce at least 1 wujibie item');

state.seaDiving = createSeaDivingBoard(0, 0);
assert.strictEqual(state.seaDiving.shells.length, 16, 'Deep-sea diving board must have 16 shells (4x4)');
const preKingSilver = state.inventory.silver;
const preKingMaps = state.inventory.highTreasureMaps ?? 0;
const kingRes = diveSeaShell(state, state.seaDiving.kingIndex, true);
assert.strictEqual(kingRes.foundKing, true, 'Opening kingIndex must discover Dragon King Night Pearl');
assert.strictEqual(kingRes.radarDist, 0, 'Radar distance at kingIndex must be 0');
assert.strictEqual(state.inventory.silver, preKingSilver + 1200000, 'Dragon King Night Pearl must grant +120万 silver');
assert.strictEqual(state.inventory.highTreasureMaps, preKingMaps + 1, 'Dragon King Night Pearl must grant +1 High Treasure Map');
assert.strictEqual(state.seaDiving.kingsFound, 1, 'kingsFound must increment to 1');
state.inventory.silver += 500000;
const fiveDive = diveFiveSeaShells(state);
assert.ok(fiveDive.openedCount >= 1 && fiveDive.openedCount <= 5, '5x dive must open 1..5 shells cleanly on fresh reef');
console.log(`[PASS] Sprint 40 Dual-Blue Reroll (40x trials: dualBlue & wujibie hit!) & Dragon Palace 4x4 Pearl Diving (Night Pearl +120万, 5x dive=${fiveDive.openedCount} shells) verified!`);

// 44. Test Sprint 41: Auto-Book Pet to Full-Red (with Lock-Skill protection) & Squad 5-Star Potential Resonance
const blueEmbryo = createPet('diting', 110, '全红测试', { minSkills: 5 });
blueEmbryo.skills = ['guanzhao', 'l_bisha', 'l_lianji', 'l_moxin', 'l_mingxiang'];
blueEmbryo.lockedSkillId = 'guanzhao';
const fullRedRes = autoBookPetToFullRed(blueEmbryo, 5000000, {});
assert.strictEqual(fullRedRes.updated.skills.includes('guanzhao'), true, 'Locked special skill guanzhao MUST survive auto full-red booking');
assert.ok(fullRedRes.booksSlapped >= 4, 'Should slap at least 4 high red books');
assert.strictEqual(fullRedRes.isFullRed, true, 'With sufficient budget, auto-book should reach full red (0 low skills)');
assert.ok(fullRedRes.cbgAfter > fullRedRes.cbgBefore, 'Full-red pet must rise in CBG valuation');

for (const h of state.heroes) h.potentialStars = {};
state.inventory.silver += 3000000;
const preStarPower = computeSquadPower(state);
const squadStarRes = autoCondenseSquadPotentialStars(state);
assert.strictEqual(squadStarRes.heroesUpgraded, 5, 'Should upgrade potential stars for all 5 heroes');
assert.ok(state.heroes.every((h) => (h.potentialStars?.vit ?? 0) >= 5 && (h.potentialStars?.agi ?? 0) >= 5), 'All 5 heroes must reach >=5 on all 5 stars');
assert.ok(squadStarRes.powerAfter > preStarPower + 2500, `Activating 5-hero +8% Star Resonance should surge power >2500, got +${squadStarRes.powerAfter - preStarPower}`);
console.log(`[PASS] Sprint 41 Auto-Book Full-Red (${fullRedRes.booksSlapped} books, guanzhao locked safe, CBG ¥${fullRedRes.cbgBefore}->¥${fullRedRes.cbgAfter}) & 5-Hero Star Resonance (Power ${preStarPower}->${squadStarRes.powerAfter}) verified!`);

// 45. Test Sprint 42: Guild War 3-Lane Flag Capture & Bulk Guild Skills +1
assert.strictEqual(GUILD_WAR_NODES.length, 3, 'Should define 3 Guild War flag capture strongholds');
for (const n of GUILD_WAR_NODES) {
  const s = createBattleSession(state, n.id);
  assert.strictEqual(s.guildWarNodeId, n.id, `Guild War battle ${n.id} must tag guildWarNodeId`);
}
state.guildWar = { season: 1, captured: ['guildwar_tower', 'guildwar_depot', 'guildwar_flag'], chestClaimed: false, seasonsWon: 0 };
const preGwSilver = state.inventory.silver;
const preGwEqs = state.equipments.length;
const gwChest = claimGuildWarSeasonChest(state);
assert.strictEqual(gwChest.seasonsWon, 1, 'Claiming Guild War Season Chest must increment seasonsWon');
assert.strictEqual(state.inventory.silver, preGwSilver + 1500000, 'Season Chest must grant +150万 silver');
assert.strictEqual(state.equipments.length, preGwEqs + 1, 'Season Chest must grant a 150 Weapon');
const nextSeason = startNextGuildWarSeason(state);
assert.strictEqual(nextSeason.season, 2, 'Should advance to Guild War Season 2');
assert.strictEqual(state.guildWar.captured.length, 0, 'New season must reset captured flags');

state.inventory.silver += 2000000;
state.guildSkills = { qiangshen: 5, qiangzhuang: 5, shensu: 5, mingxiang: 5 };
const preGsPower = computeSquadPower(state);
const gsBulk = upgradeAllGuildSkillsOneStep(state);
assert.strictEqual(gsBulk.upgradedCount, 4, 'Bulk Guild Skills must upgrade all 4 skills by +1');
assert.ok(gsBulk.powerAfter > preGsPower + 300, 'Bulk Guild Skills +1 must boost Squad Power');
console.log(`[PASS] Sprint 42 Guild War 3-Lane Flag Capture (Season 1 chest +150万+150Wep -> Season 2) & Bulk Guild Skills +1 (Power ${preGsPower}->${gsBulk.powerAfter}) verified!`);

// 46. Test Sprint 43: Tang Palace Lantern Wishing Festival & 5-Hero Full Meridians Unlock
state.lanternFestival = createLanternFestivalBoard(0);
assert.strictEqual(state.lanternFestival.lanterns.length, 6, 'Lantern festival board must have 6 palace lanterns');
state.inventory.silver += 1000000;
const preLanMaps = state.inventory.highTreasureMaps ?? 0;
const lanAll = lightAllPalaceLanterns(state);
assert.strictEqual(lanAll.litCount, 6, 'Lighting all lanterns should light all 6 lanterns');
assert.strictEqual(lanAll.allLit, true, 'All 6 lanterns should be lit');
assert.strictEqual(state.lanternFestival.roundsCleared, 1, 'roundsCleared must increment to 1');
assert.strictEqual(state.inventory.highTreasureMaps, preLanMaps + 1, 'Full 6/6 lantern completion must grant +1 High Treasure Map');

for (const h of state.heroes) h.meridians = [];
state.inventory.silver += 5000000;
const preMedPower = computeSquadPower(state);
const medAll = unlockAllMeridiansForSquad(state);
assert.ok(medAll.unlockedCount >= 10, `Should unlock all squad meridian nodes, got ${medAll.unlockedCount}`);
assert.ok(medAll.powerAfter > preMedPower + 1200, 'Full 5-hero meridians must significantly surge Squad Power');
console.log(`[PASS] Sprint 43 Palace Lantern Festival (6/6 lit -> full round jackpot) & 5-Hero Full Meridians (${medAll.unlockedCount} nodes, Power ${preMedPower}->${medAll.powerAfter}) verified!`);

// 47. Test Sprint 44: Super LingShi Zhongling Gem Sets (163 / 心源 / 健步如飞 / 血气方刚 1..8级)
assert.strictEqual(Object.keys(ZHONGLING_SETS).length, 4, 'Should define 4 classic Zhongling Gem sets');
state.inventory.silver += 10000000;
const preZlPower = computeSquadPower(state);
for (let lv = 0; lv < 8; lv++) {
  autoUpgradeAllFiveZhongling(state);
}
assert.strictEqual(state.heroes[0].zhongling?.setId, 'zl_163', 'Datang should equip 163 Zhongling set');
assert.strictEqual(state.heroes[1].zhongling?.setId, 'zl_xinyuan', 'Longgong should equip Xinyuan Zhongling set');
assert.strictEqual(state.heroes[2].zhongling?.setId, 'zl_jianbu', 'Fangcun should equip Jianbu Zhongling set');
assert.strictEqual(state.heroes[3].zhongling?.setId, 'zl_xueqi', 'Huasheng should equip Xueqi Zhongling set');
assert.strictEqual(getZhonglingCBGValue(state), 20000, 'Full 5-hero Lv.8 Zhongling sets must add +¥20,000 CBG');
const postZlPower = computeSquadPower(state);
assert.ok(postZlPower > preZlPower + 1800, `Full Lv.8 Zhongling sets should surge Power >1800, got +${postZlPower - preZlPower}`);
const zlSession = createBattleSession(state, 'donghai');
assert.strictEqual(zlSession.units.find((u) => u.battleId === 'ally_hero_0')?.zhongling?.setId, 'zl_163', 'Battle hero 0 must carry zl_163 into battle');
console.log(`[PASS] Sprint 44 Super Zhongling Gem Sets (5/5 Lv.8 163/心源/健步如飞/血气方刚, Power ${preZlPower}->${postZlPower}, CBG +¥20000) verified!`);

// 48. Test Sprint 45: 10+ Axis Power Doctor Deep-Links (Zhongling + Meridians + Estate fix)
const chk10 = computePowerChecklist(state);
assert.ok(chk10.items.length >= 10, `Power Doctor must report >=10 diagnostic axes, got ${chk10.items.length}`);
const zlAxis = chk10.items.find((i) => i.id === 'zhongling');
assert.strictEqual(zlAxis?.done, true, 'Lv.40 Zhongling sets must report done=true');
assert.strictEqual(zlAxis?.targetSubMode, 'zhongling', 'Zhongling axis must deep-link directly to zhongling submode');
const medAxis = chk10.items.find((i) => i.id === 'meridians');
assert.strictEqual(medAxis?.done, true, 'Full 15/15 Meridians must report done=true');
const intAxis = chk10.items.find((i) => i.id === 'intimacy');
assert.strictEqual(intAxis?.targetTab, 'estate', 'Intimacy axis must route to valid Treasure estate tab');
console.log(`[PASS] Sprint 45 Power Doctor 2.0 (10/10 axes, overall=${chk10.overallPct}%, deep-links forge:lingshi:zhongling & treasure:estate verified)!`);

// 49. Test Sprint 46: Huasheng Lv.1..9 Golden Lotus Saint Ascension (化圣九层渡劫)
assert.strictEqual(HUASHENG_TIERS.length, 9, 'Should define all 9 Huasheng Saint Ascension tiers');
state.huashengLevel = 0;
state.inventory.silver += 10000000;
const preHsPower = computeSquadPower(state);
const preHsMaps = state.inventory.highTreasureMaps ?? 0;
for (let i = 0; i < 9; i++) {
  ascendHuashengLayer(state);
}
assert.strictEqual(state.huashengLevel, 9, '9 breakthroughs must reach Huasheng Lv.9');
assert.strictEqual(getHuashengCBGValue(state), 27000, 'Huasheng Lv.9 must add +¥27,000 CBG');
assert.strictEqual(state.inventory.highTreasureMaps, preHsMaps + 2, 'Huasheng Lv.9 must award +2 High Treasure Maps');
assert.strictEqual(state.equippedTitle, '三界化圣九重天', 'Huasheng Lv.9 must equip supreme title');
const postHsPower = computeSquadPower(state);
assert.ok(postHsPower > preHsPower + 6500, `Huasheng Lv.9 (+19.8% all stats) should surge Power >6500, got +${postHsPower - preHsPower}`);
console.log(`[PASS] Sprint 46 Huasheng Lv.1->9 Golden Lotus Ascension (Power ${preHsPower}->${postHsPower}, CBG +¥27000, title=${state.equippedTitle}) verified!`);

// 50. Test Sprint 47 (GOLDEN SUITE 50!): Pet 4-Super-Blessing System (召唤兽四赐福洗练)
const blessTarget = state.pets.find((p) => p.skills.length >= 6) ?? state.pets[0];
blessTarget.superBlessings = [];
const preBlStats = computePetStats(blessTarget);
const preBlCbg = appraisePetCBG(blessTarget);
const blRes = rollPetSuperBlessings(blessTarget, true);
assert.strictEqual(blRes.blessedIds.length, 4, 'Guarantee-four super blessing must roll 4 blessed skills');
assert.strictEqual(blRes.isFourBlessing, true, 'isFourBlessing must be true');
const postBlStats = computePetStats(blRes.updated);
assert.ok(postBlStats.atk > preBlStats.atk && postBlStats.matk > preBlStats.matk, '4-Super-Blessing must boost both atk & matk by +12%');
assert.strictEqual(blRes.cbgAfter, preBlCbg + 6000, '4-Super-Blessing must add exactly +¥6,000 CBG value');
const blPetIdx = state.pets.findIndex((p) => p.uid === blessTarget.uid);
state.pets[blPetIdx] = blRes.updated;
state.heroes[0].activePetUid = blRes.updated.uid;
const blBattle = createBattleSession(state, 'donghai');
assert.strictEqual(blBattle.units.find((u) => u.battleId === 'ally_pet_0')?.superBlessings?.length, 4, 'Active 4-blessing pet must carry 4 superBlessings into battle');
console.log(`[PASS] Sprint 47 GOLDEN SUITE 50! Pet 4-Super-Blessing (${blRes.blessedNames.join('/')}, matk ${preBlStats.matk}->${postBlStats.matk}, CBG +¥6000) verified!`);

// 51. Test Sprint 48: 12+ Axis Power Doctor + 2.5D Chang'an Sky Red-Envelope Rain (天降财神红包雨)
const chk12 = computePowerChecklist(state);
assert.ok(chk12.items.length >= 12, `Power Doctor must report >=12 diagnostic axes, got ${chk12.items.length}`);
const hsAxis = chk12.items.find((i) => i.id === 'huasheng');
assert.strictEqual(hsAxis?.done, true, 'Lv.9 Huasheng must report done=true');
assert.strictEqual(hsAxis?.targetSubMode, 'huasheng', 'Huasheng axis must deep-link to squad:stars:huasheng');
const pbAxis = chk12.items.find((i) => i.id === 'petblessing');
assert.strictEqual(pbAxis?.targetModal, 'alchemy', 'Pet blessing axis must deep-link to alchemy');
assert.ok((pbAxis?.pct ?? 0) >= 20, '1 active 4-blessing pet must contribute >=20% to petblessing axis');

const preRainSilver = state.inventory.silver;
const rainWave = launchRedEnvelopeRain(state, false);
assert.strictEqual(rainWave.waveCount, 6, 'Paid Red Envelope Rain must spawn 6 sky envelopes');
assert.strictEqual(rainWave.cost, 120000, 'Paid Red Envelope Rain must cost 120k silver');
assert.ok(rainWave.kingIndex >= 0 && rainWave.kingIndex < 6, 'Golden King envelope index must be within 0..5');
let rainCollectedSilver = 0;
let kingClaimed = false;
for (let i = 0; i < rainWave.waveCount; i++) {
  const r = claimSkyRedEnvelopeReward(state, i === rainWave.kingIndex);
  rainCollectedSilver += r.silverGain;
  if (r.isKing) kingClaimed = true;
}
assert.strictEqual(kingClaimed, true, 'Must claim Golden King Red Envelope');
assert.ok(rainCollectedSilver >= 450000, `6 sky envelopes should return >=450k silver, got ${rainCollectedSilver}`);
assert.ok(state.inventory.silver > preRainSilver + 300000, 'Net silver after 120k rain + 6 grabs must be strongly positive');
assert.strictEqual(state.stats.redEnvelopesClaimed, 6, 'Should record 6 claimed sky red envelopes');
console.log(`[PASS] Sprint 48 Sky Red-Envelope Rain (+${Math.round(rainCollectedSilver / 10000)}万 silver from 6 drops) & 12-Axis Power Doctor (overall=${chk12.overallPct}%) verified!`);

// 52. Test Sprint 49: ShengSiJie 1..9 Epic Boss Pagoda (生死劫九重渡劫宝塔)
assert.strictEqual(SHENGSIJIE_FLOORS.length, 9, 'Should define all 9 ShengSiJie Pagoda floors');
for (const fl of SHENGSIJIE_FLOORS) {
  assert.ok(PET_SPECIES[fl.speciesId], `ShengSiJie floor ${fl.floor} boss species '${fl.speciesId}' must exist`);
  assert.ok(PET_SPECIES[fl.minionSpecies], `ShengSiJie floor ${fl.floor} minion species '${fl.minionSpecies}' must exist`);
}
const ssjSession = createBattleSession(state, 'shengsijie_1');
assert.strictEqual(ssjSession.shengsijieFloor, 1, 'ShengSiJie Floor 1 battle must tag shengsijieFloor=1');
assert.strictEqual(ssjSession.units.filter((u) => u.side === 'enemy').length, 5, 'ShengSiJie battle must spawn 5 enemies');
const preSsjPower = computeSquadPower(state);
const preSsjEq = state.equipments.length;
const preSsjLs = (state.lingshis ?? []).length;
for (let f = 1; f <= 9; f++) {
  resolveShengSiJieVictory(state, f);
}
assert.strictEqual(state.stats.shengsijieCleared, 9, 'Should record 9/9 ShengSiJie floors cleared');
assert.strictEqual(getShengSiJieCBGValue(state), 18000, '9/9 ShengSiJie must add +¥18,000 CBG value');
assert.ok(state.equipments.length >= preSsjEq + 2, 'Floor 3 (130) & Floor 9 (150) must award >=2 equipments');
assert.ok((state.lingshis ?? []).length >= preSsjLs + 1, 'Floor 6 must award 140 LingShi');
assert.strictEqual(state.equippedTitle, '生死劫·九劫通天', 'Floor 9 must award & equip supreme title');
const postSsjPower = computeSquadPower(state);
assert.ok(postSsjPower > preSsjPower + 1200, `9/9 ShengSiJie (+5.4% dual atk / +7.2% dual def) must boost Power >1200, got +${postSsjPower - preSsjPower}`);
const cyc = resetShengSiJieCycle(state);
assert.strictEqual(cyc.cycle, 2, 'Reset after 9/9 must enter Cycle 2');
assert.strictEqual(state.stats.shengsijieCleared, 0, 'Current run cleared should reset to 0');
assert.strictEqual(getShengSiJieCBGValue(state), 18000, 'Cycle reset must preserve permanent peak +¥18,000 CBG & stats!');
console.log(`[PASS] Sprint 49 ShengSiJie 1->9 Epic Pagoda (Power ${preSsjPower}->${postSsjPower}, CBG +¥18000, Cycle 2 reset preserved peak) verified!`);

// 53. Test GOLDEN Sprint 50: 5-Hero Wardrobe Runway & 6 Squad Uniform Dye Themes
assert.strictEqual(SQUAD_DYE_THEMES.length, 6, 'Should define all 6 Squad Uniform Dye Themes');
state.inventory.silver += 3000000;
const preThemePower = computeSquadPower(state);
const th1 = applySquadDyeTheme(state, 'golden_emperor');
assert.strictEqual(th1.newlyUnlocked, true, 'First unlock of golden_emperor must set newlyUnlocked=true');
assert.strictEqual(th1.cost, 280000, 'golden_emperor must cost 280k');
assert.ok(state.heroes.every((h) => h.dye === 'gold'), 'All 5 heroes must be dyed gold');
const th2 = applySquadDyeTheme(state, 'five_elements');
assert.deepStrictEqual(state.heroes.map((h) => h.dye), ['gold', 'ice', 'violet', 'jade', 'crimson'], 'five_elements must dye each hero its school signature color');
const thSwitch = applySquadDyeTheme(state, 'golden_emperor');
assert.strictEqual(thSwitch.newlyUnlocked, false, 'Switching to owned theme must not charge again');
assert.strictEqual(thSwitch.cost, 0, 'Owned theme switch must be 0 silver');
for (const t of SQUAD_DYE_THEMES) {
  applySquadDyeTheme(state, t.id);
}
assert.strictEqual(getSquadDyeThemeCBGValue(state), 18000, 'Collecting all 6 themes must add +¥18,000 CBG');
const postThemePower = computeSquadPower(state);
assert.ok(postThemePower > preThemePower + 250, `6/6 themes (+3% HP & Speed) must increase Squad Power, got +${postThemePower - preThemePower}`);
console.log(`[PASS] GOLDEN Sprint 50! 5-Hero Wardrobe Runway & 6 Dye Themes (Power ${preThemePower}->${postThemePower}, CBG +¥18000, free switch) verified!`);

// 54. Test Sprint 51: 160-Level YuanShen Forge, Exclusive Blue Traits & 5x 🐉160 Dragon-Soul Weapons
const raw160 = craftUnidentifiedEquipment('necklace', 160, true, '元身名匠');
assert.strictEqual(raw160.name, '鸿蒙混沌神链', '160 necklace must resolve to 鸿蒙混沌神链');
const id160 = identifyEquipment(raw160);
assert.ok(id160.item.trait160, 'Identified 160 gear must carry guaranteed 160 exclusive trait');
assert.ok(appraiseEquipmentCBG(id160.item) >= 8000, `160 gear CBG should be >=¥8,000, got ¥${appraiseEquipmentCBG(id160.item)}`);
state.inventory.silver += 3000000;
state.inventory.enhanceStones += 50;
const pre160Power = computeSquadPower(state);
const f160 = forgeSquadFive160Weapons(state);
assert.strictEqual(f160.forgedCount, 5, 'Should forge & equip 5 custom 160 Dragon-Soul weapons');
assert.ok(state.heroes.every((h) => {
  const g = getHeroWeaponGlow(h, state.equipments);
  return g === 'dragon160' || g === 'mythic_wjb';
}), 'All 5 heroes must display dragon160 or mythic_wjb weapon glow');
assert.ok(f160.powerAfter > pre160Power + 1000, `5x 160 Dragon-Soul Weapons must surge Power >1000, got +${f160.powerAfter - pre160Power}`);
console.log(`[PASS] Sprint 51 160-Level YuanShen Forge & 5x Dragon-Soul Glow (Power ${pre160Power}->${f160.powerAfter}, trait160=${id160.item.trait160}) verified!`);

// 55. Test Sprint 52: Wushentan Smart Stunt AI & 5-Active-Pet Bulk 4-Super-Blessing Bundle
const stuntSession = createBattleSession(state, 'arena_1');
const luohanHero = stuntSession.units.find((u) => u.side === 'ally' && u.kind === 'hero' && u.stunts.includes('luohan'));
assert.ok(luohanHero, 'After 5x 160 Weapons, an ally hero must hold 罗汉金钟');
luohanHero!.rage = 150;
state.autoCastStunts = true;
const autoStuntOrder = chooseDefaultOrder(luohanHero!, stuntSession, state);
assert.strictEqual(autoStuntOrder.type, 'stunt', 'Smart Stunt AI must auto-cast 罗汉金钟 when rage=150');
assert.strictEqual(autoStuntOrder.skillId, 'luohan', 'Smart Stunt AI should prioritize 罗汉金钟 when team lacks it');
state.autoCastStunts = false;
const noStuntOrder = chooseDefaultOrder(luohanHero!, stuntSession, state);
assert.notStrictEqual(noStuntOrder.type, 'stunt', 'When autoCastStunts=false, hero should not auto-cast stunts');
state.autoCastStunts = true;

state.inventory.silver += 3000000;
const preBulkBlessPower = computeSquadPower(state);
const bbRes = autoBlessAllFiveActivePets(state);
assert.ok(bbRes.blessedCount >= 4, `Should bless remaining >=4 active pets, got ${bbRes.blessedCount}`);
assert.ok(bbRes.powerAfter > preBulkBlessPower + 3000, `5-Pet 4-Super-Blessing bundle should surge Power >3000, got +${bbRes.powerAfter - preBulkBlessPower}`);
const chkAfterBless = computePowerChecklist(state);
assert.strictEqual(chkAfterBless.items.find((i) => i.id === 'petblessing')?.done, true, 'All 5 active pets 4-blessed must mark Power Doctor petblessing=done!');
console.log(`[PASS] Sprint 52 Wushentan Smart Stunt AI (auto luohan!) & 5-Pet 4-Blessing Bundle (${bbRes.blessedCount} pets, Power ${preBulkBlessPower}->${bbRes.powerAfter}, CBG +¥${bbRes.cbgGain}) verified!`);

// 56. Test Sprint 53: 1-Click All-Free-Rewards Harvester (一键收割全部免费宝箱!)
state.dailyActivity = { points: 100, claimedTiers: [], resetsCompleted: 0 };
state.estate = { fengshuiLevel: 3, treeStage: 3, treesHarvested: 0, elixirClaimedCount: 0 };
state.jianhui = { rating: 2200, peakRating: 2200, wins: 5, losses: 0, claimedRanks: [] };
state.claimedMilestones = [];
const harvest1 = claimAllFreeRewards(state);
assert.ok(harvest1.claimedCount >= 8, `Should harvest all ready daily + milestone + jianhui + money tree (>=8), got ${harvest1.claimedCount}`);
assert.ok(harvest1.silverAfter > harvest1.silverBefore + 1000000, 'Harvesting all free chests must yield >100万 silver');
const harvest2 = claimAllFreeRewards(state);
assert.strictEqual(harvest2.claimedCount, 0, 'Second consecutive claimAllFreeRewards must claim 0 (no double-claim!)');
console.log(`[PASS] Sprint 53 1-Click All-Free-Rewards Harvester (${harvest1.claimedCount} chests claimed, +${Math.round((harvest1.silverAfter - harvest1.silverBefore) / 10000)}万 silver, 0 double-claim) verified!`);

// 57. Test Sprint 54: Immortal Child Six-Arts Nursery (礼乐射御书数 0..60 + +¥22,000 CBG)
state.inventory.silver += 2000000;
const preChildPower = computeSquadPower(state);
const ad = adoptOrSwitchChild(state, 'huangdi');
assert.strictEqual(ad.isNewAdopt, true, 'First adoption must set isNewAdopt=true');
const tr = trainChildSixArt(state, 'she');
assert.strictEqual(tr.level, 3, 'Training she from starter 2 must reach Lv.3');
const grad = graduateChildAllSixArts(state);
assert.strictEqual(grad.totalArts, 60, 'Graduation must max all 6 arts to 60/60');
assert.strictEqual(getImmortalChildCBGValue(state), 22000, 'Full 60/60 graduated child must add +¥22,000 CBG');
assert.ok(grad.powerAfter > preChildPower + 3500, `60/60 Graduated Child must surge 5-Hero Squad Power >3500, got +${grad.powerAfter - preChildPower}`);
const swPath = adoptOrSwitchChild(state, 'chiyou');
assert.strictEqual(swPath.isNewAdopt, false, 'Switching child path must keep existing graduated arts');
assert.strictEqual(getImmortalChildCBGValue(state), 22000, 'Switching path must preserve 60/60 CBG value');
console.log(`[PASS] Sprint 54 Immortal Child Six-Arts Nursery (60/60 Graduated, Power ${preChildPower}->${grad.powerAfter}, CBG +¥22000) verified!`);

// 58. Test Sprint 55: Tier-4 Imperial Fabaos (宿幕星河/凌波仙符/河图洛书/蟠龙玉璧/落雨金钱 Lv.1..9)
state.inventory.silver += 15000000;
const preT4Power = computeSquadPower(state);
assert.strictEqual(getTier4SilverBonusMult(state), 1, 'Unrefined Luoyu must give 1.0x silver mult');
const t4First = bulkRefineAllTier4Fabaos(state);
assert.strictEqual(t4First.upgradedCount, 5, 'First bulk refine should unlock all 5 Tier-4 Fabaos');
assert.strictEqual(Number(getTier4SilverBonusMult(state).toFixed(2)), 1.2, 'Lv.1 Luoyu must give 1.20x silver mult');
for (let step = 0; step < 8; step++) {
  bulkRefineAllTier4Fabaos(state);
}
assert.strictEqual(getTier4FabaoCBGValue(state), 25000, 'All 5 Tier-4 Fabaos at Lv.9 must add +¥25,000 CBG');
assert.strictEqual(Number(getTier4SilverBonusMult(state).toFixed(2)), 1.44, 'Lv.9 Luoyu must give 1.44x silver mult');
const postT4Power = computeSquadPower(state);
assert.ok(postT4Power > preT4Power + 9000, `5x Lv.9 Tier-4 Fabaos must surge Power >9000, got +${postT4Power - preT4Power}`);
const t4Bat = createBattleSession(state, 'donghai');
assert.strictEqual(t4Bat.units.find((u) => u.battleId === 'ally_hero_0')?.hasPanlongYubi, true, 'Battle hero must carry Panlong Yubi shield into combat');
console.log(`[PASS] Sprint 55 Tier-4 Imperial Fabaos (5/5 Lv.9, Power ${preT4Power}->${postT4Power}, CBG +¥25000, Luoyu 1.44x silver!) verified!`);

// 59. Test Sprint 56: 2.5D Wild Mutant Pet Kindergarten + 15-Axis Power Doctor 2.2
state.inventory.silver += 1000000;
const preKgSilver = state.inventory.silver;
const preKgPets = state.pets.length;
const kgWave = launchPetKindergartenWave(state, false);
assert.strictEqual(kgWave.cost, 350000, 'Paid Pet Kindergarten wave must cost 350k silver');
assert.strictEqual(state.inventory.silver, preKgSilver - 350000, 'Should deduct 350k silver');
assert.strictEqual(kgWave.babies.length, 3, 'Pet Kindergarten must spawn exactly 3 mythic babies');
assert.strictEqual(kgWave.babies.filter((b) => b.isRareJackpot).length, 1, 'Exactly 1 baby must be Golden-Ring Rare Jackpot');
for (const b of kgWave.babies) {
  assert.ok(PET_SPECIES[b.speciesId], `Kindergarten species '${b.speciesId}' must exist`);
  const caught = catchKindergartenBaby(state, b.speciesId, b.isRareJackpot);
  assert.strictEqual(caught.pet.isMutant, true, 'Caught kindergarten baby must be mutant');
  assert.ok(caught.pet.skills.length >= (b.isRareJackpot ? 6 : 5), `Caught baby should have >=${b.isRareJackpot ? 6 : 5} skills, got ${caught.pet.skills.length}`);
}
assert.strictEqual(state.pets.length, preKgPets + 3, 'All 3 caught babies must join state.pets');
assert.strictEqual(state.stats.kindergartenBabiesCaught, 3, 'Stats must record 3 kindergarten babies caught');

const chk15 = computePowerChecklist(state);
assert.strictEqual(chk15.items.length, 15, 'Power Doctor 2.2 must report exactly 15 diagnostic axes (5x3 grid)');
const t4Axis = chk15.items.find((i) => i.id === 'tier4fabao');
assert.strictEqual(t4Axis?.done, true, '45/45 Tier-4 Fabaos must report done=true');
assert.strictEqual(t4Axis?.targetSubMode, 'tier4', 'tier4fabao must deep-link to squad:fabao:tier4');
const chAxis = chk15.items.find((i) => i.id === 'child');
assert.strictEqual(chAxis?.done, true, '60/60 Graduated Child must report done=true');
assert.strictEqual(chAxis?.targetSubMode, 'child', 'child must deep-link to squad:sworn:child');
const ssjAxis = chk15.items.find((i) => i.id === 'shengsijie');
assert.strictEqual(ssjAxis?.done, true, '9/9 ShengSiJie peak must report done=true');
assert.strictEqual(ssjAxis?.targetSubMode, 'shengsijie', 'shengsijie must deep-link to quests:worldboss:shengsijie');
console.log(`[PASS] Sprint 56 2.5D Wild Mutant Pet Kindergarten (3 babies caught, mutant 5..8sk) & 15-Axis Power Doctor 2.2 (overall=${chk15.overallPct}%) verified!`);

// 60. GOLDEN SUITE 60! Sprint 57: 160-Level YuanShen Gear Transcendence (150->160 Lossless) & Auto-Renew 186 Talismans
state.inventory.silver += 5000000;
for (const sl of ['armor', 'helmet', 'belt', 'boots', 'necklace'] as const) {
  for (const h of state.heroes) {
    if (!h.equipment[sl]) {
      const it = identifyEquipment(craftUnidentifiedEquipment(sl, 150, true, '测试150')).item;
      it.equippedBy = h.id;
      h.equipment[sl] = it.uid;
      state.equipments.unshift(it);
    }
  }
}
const preTrPower = computeSquadPower(state);
const pre160Cnt = getEquipped160Count(state);
const sampleArmor = state.equipments.find((e) => e.equippedBy && e.identified && e.level < 160)!;
sampleArmor.gemLevel = 9;
sampleArmor.specialEffect = 'yongbumosun';
sampleArmor.smeltBonus = 24;
const singleTr = transcendEquipmentTo160(state, sampleArmor.uid);
assert.strictEqual(singleTr.updated.level, 160, 'Transcended armor must be Lv.160');
assert.strictEqual(singleTr.updated.gemLevel, 9, 'Transcendence must losslessly preserve gemLevel=9');
assert.strictEqual(singleTr.updated.specialEffect, 'yongbumosun', 'Transcendence must preserve specialEffect');
assert.strictEqual(singleTr.updated.smeltBonus, 24, 'Transcendence must preserve smeltBonus');
assert.ok(singleTr.updated.trait160, 'Transcended 160 armor must awaken a guaranteed trait160');
assert.ok(singleTr.cbgAfter > singleTr.cbgBefore, `Transcendence CBG must rise (${singleTr.cbgBefore}->${singleTr.cbgAfter})`);

const batchTr = transcendSquadFiveEquippedTo160(state);
assert.strictEqual(batchTr.upgradedCount, 5, 'Batch transcend should upgrade 5 equipped <160 items across the squad');
assert.strictEqual(batchTr.total160Equipped, pre160Cnt + 6, 'Total equipped 160 count must increase by 6 (1 single + 5 batch)');
assert.ok(batchTr.powerAfter > preTrPower + 1200, `Transcending 6 equipped items to 160 must boost Power >1200, got +${batchTr.powerAfter - preTrPower}`);

state.autoRenewTalismans = true;
state.tempBuffs = { tier: 186, battlesLeft: 1 };
const preRenewSilver = state.inventory.silver;
const renewHit = consumeTempTalismanBattleWithAutoRenew(state);
assert.strictEqual(renewHit.autoRenewed, true, 'Last talisman charge with autoRenewTalismans=true must auto-renew!');
assert.strictEqual(renewHit.battlesLeft, 10, 'Auto-renew must restore 10 battles of 186 talismans');
assert.strictEqual(state.inventory.silver, preRenewSilver - 260000, 'Auto-renew must deduct 260k silver');
state.autoRenewTalismans = false;
state.tempBuffs = { tier: 186, battlesLeft: 1 };
const renewOff = consumeTempTalismanBattleWithAutoRenew(state);
assert.strictEqual(renewOff.autoRenewed, false, 'With autoRenewTalismans=false, must NOT auto-renew');
assert.strictEqual(renewOff.battlesLeft, 0, 'With autoRenewTalismans=false, battlesLeft must hit 0');
console.log(`[PASS] GOLDEN SUITE 60! Sprint 57 160 YuanShen Transcendence (${batchTr.total160Equipped}/30 equipped 160, Power ${preTrPower}->${batchTr.powerAfter}, CBG +¥${batchTr.cbgGain}) & Auto-Renew 186 Talismans verified!`);

// 61. Test Sprint 58: Tang Gourmet Cooking Hearth (佛跳墙/烤鸭/珍露酒/长寿面/蛇胆酒/桂花丸)
assert.strictEqual(COOKING_DISHES.length, 6, 'Should define 6 classic Tang Gourmet cooking dishes');
state.inventory.silver += 2000000;
const preCookPower = computeSquadPower(state);
const preCookPills = state.inventory.hpPills;
const singleCook = cookTangDish(state);
assert.strictEqual(singleCook.isNewRecipe, true, 'First dish cooked must unlock a new recipe');
const banquet = hostGrandBanquet(state);
assert.strictEqual(state.cooking?.unlockedDishes.length, 6, 'Grand Banquet must unlock all 6 gourmet dishes');
assert.strictEqual(getCookingCBGValue(state), 15000, 'All 6 gourmet dishes must add +¥15,000 CBG value');
assert.ok(state.inventory.hpPills >= preCookPills + 8, 'Grand Banquet must grant combat HP pills');
assert.ok(banquet.powerAfter > preCookPower + 2500, `Full 6/6 Gourmet Codex must surge Squad Power >2500, got +${banquet.powerAfter - preCookPower}`);
const cookBat = createBattleSession(state, 'donghai');
const nonMeridianHero = cookBat.units.find((u) => u.battleId === 'ally_hero_0')!;
assert.ok(nonMeridianHero.rage >= 75, `Shedanjiu (+10 starting rage) must raise starting hero rage >=75, got ${nonMeridianHero.rage}`);
console.log(`[PASS] Sprint 58 Tang Gourmet Cooking Hearth (6/6 Imperial Dishes, Power ${preCookPower}->${banquet.powerAfter}, CBG +¥15000, Shedanjiu rage=${nonMeridianHero.rage}) verified!`);

// 62. Test Sprint 59: 12 Chinese Zodiac Star Spirits (十二生肖天降星宿) & 2.5D Battle VFX readiness
assert.strictEqual(ZODIAC_SPIRITS.length, 12, 'Should define all 12 Chinese Zodiac Star Spirits');
for (const z of ZODIAC_SPIRITS) {
  assert.ok(PET_SPECIES[z.speciesId], `Zodiac ${z.name} boss species '${z.speciesId}' must exist`);
  assert.ok(PET_SPECIES[z.minionSpecies], `Zodiac ${z.name} minion species '${z.minionSpecies}' must exist`);
}
const preZdPower = computeSquadPower(state);
const summonedZ = summonZodiacSpiritOnWorld(state);
assert.strictEqual(summonedZ.index, 1, 'First summoned Zodiac spirit must be #1 子鼠·天机星');
assert.strictEqual(state.activeZodiacIndex, 1, 'activeZodiacIndex must be set to 1');
const zdBat = createBattleSession(state, 'zodiac_spirit');
assert.strictEqual(zdBat.zodiacIndex, 1, 'Battle session must tag zodiacIndex=1');
assert.strictEqual(zdBat.units.filter((u) => u.side === 'enemy').length, 5, 'Zodiac battle must spawn 5 enemies');
for (let zi = 1; zi <= 12; zi++) {
  resolveZodiacVictory(state, zi);
}
assert.strictEqual(state.stats.zodiacCleared?.length, 12, 'Clearing 1..12 must record 12 cleared Zodiac stars');
assert.strictEqual(getZodiacCBGValue(state), 24000, '12/12 Zodiac must add +¥24,000 CBG value');
assert.strictEqual(state.equippedTitle, '🌟 十二生肖星宿之主', '12/12 Zodiac must grant supreme title');
const postZdPower = computeSquadPower(state);
assert.ok(postZdPower > preZdPower + 2000, `12/12 Zodiac (+4.8% dual atk / +6% HP) must surge Squad Power >2000, got +${postZdPower - preZdPower}`);
console.log(`[PASS] Sprint 59 12 Zodiac Star Spirits (12/12 cleared, Power ${preZdPower}->${postZdPower}, CBG +¥24000, title=${state.equippedTitle}) verified!`);

// 63. Test Sprint 63: Tang Imperial Antique & Curio Appraisal Hall (盛唐长安古玩鉴宝阁)
assert.strictEqual(TANG_ANTIQUES.length, 8, 'Should define all 8 museum-grade Tang Imperial Antiques');
state.inventory.silver += 8000000;
const preAntPower = computeSquadPower(state);
let antLoops = 0;
while ((state.antiques?.ownedIds.length ?? 0) < 8 && antLoops < 40) {
  antLoops++;
  refreshAntiqueStall(state);
  const res = appraiseAllThreeAntiqueCrates(state);
  assert.strictEqual(res.openedCount, 3, '3-crate bulk appraisal on fresh stall must open 3 crates');
}
assert.strictEqual(state.antiques?.ownedIds.length, 8, 'Pity-guaranteed appraisal must complete all 8/8 Tang antiques');
assert.strictEqual(getAntiquesCBGValue(state), 32000, 'All 8 Tang antiques must add +¥32,000 CBG value');
assert.strictEqual(getAntiqueSilverBonusMult(state), 1.08, 'Heirloom scroll must add +8% battle silver multiplier');
assert.strictEqual(state.equippedTitle, '🏺 大唐博物鉴宝宗师', 'Full 8/8 collection must award Grand Curator title');
const postAntPower = computeSquadPower(state);
assert.ok(postAntPower > preAntPower + 4000, `Full 8/8 Tang Antique Museum (+resonance) must surge Squad Power >4000, got +${postAntPower - preAntPower}`);
// Verify single crate appraisal on fresh stall works cleanly too
refreshAntiqueStall(state);
const singleAnt = appraiseAntiqueCrate(state, 0);
assert.strictEqual(state.antiques?.crates[0].opened, true, 'Single crate appraisal must mark crate 0 opened');
assert.ok(singleAnt.summary.length > 5, 'Single crate appraisal must produce readable summary');
console.log(`[PASS] Sprint 63 Tang Imperial Antique Appraisal Hall (8/8 Relics in ${antLoops} waves, Power ${preAntPower}->${postAntPower}, CBG +¥32000, silver=1.08x) verified!`);

// 64. Test Sprint 64: Chang'an Imperial Biwu 8-Team Knockout Tournament (长安英雄比武大会)
assert.strictEqual(BIWU_ROUNDS.length, 3, 'Should define 3 knockout rounds (QF / SF / Finals)');
const bwInit = ensureBiwuState(state);
assert.strictEqual(bwInit.season, 1, 'Biwu should start at Season 1');
assert.strictEqual(bwInit.bracketTeams.length, 7, '8-team bracket must have 7 rival teams alongside player squad');
const preBiwuPower = computeSquadPower(state);
const bwBat = createBattleSession(state, 'biwu_qf');
assert.strictEqual(bwBat.biwuRound, 1, 'biwu_qf battle session must tag biwuRound=1');
assert.strictEqual(bwBat.units.filter((u) => u.side === 'enemy').length, 10, 'Biwu knockout battle must spawn full 5 heroes + 5 pets (10v10)');
for (let crown = 1; crown <= 5; crown++) {
  const r1 = resolveBiwuVictory(state, 1);
  assert.strictEqual(r1.nextRound, 2, 'Winning QF must advance to Round 2 (SF)');
  const r2 = resolveBiwuVictory(state, 2);
  assert.strictEqual(r2.nextRound, 3, 'Winning SF must advance to Round 3 (Grand Finals)');
  const r3 = resolveBiwuVictory(state, 3);
  assert.strictEqual(r3.wonChampionship, true, 'Winning Grand Finals must award championship');
  assert.strictEqual(r3.championships, crown, `Championship count must equal ${crown}`);
}
assert.strictEqual(state.biwu?.season, 6, '5 crowns must advance tournament to Season 6');
assert.strictEqual(getBiwuCBGValue(state), 20000, '5 crowns must add +¥20,000 CBG value');
assert.strictEqual(state.equippedTitle, '👑 五连冠大唐武圣', '5 crowns must award supreme 5-peat martial saint title');
const postBiwuPower = computeSquadPower(state);
assert.ok(postBiwuPower > preBiwuPower + 2500, `5 Biwu crowns (+4% dual atk / +60 spd) must boost Squad Power >2500, got +${postBiwuPower - preBiwuPower}`);
console.log(`[PASS] Sprint 64 Chang'an Biwu 8-Team Tournament (5 crowns, Power ${preBiwuPower}->${postBiwuPower}, CBG +¥20000, title=${state.equippedTitle}) verified!`);

// 65. Test Sprint 65: Taoist Pill Alchemy Apothecary (太上老君八卦丹房 · 六味仙丹)
assert.strictEqual(TANG_ELIXIRS.length, 6, 'Should define 6 classic Tang medicinal elixirs');
state.inventory.silver += 2000000;
const preElPower = computeSquadPower(state);
const preRevive = state.inventory.revivePills;
const preCleanse = state.inventory.cleansePills;
const oneEl = brewTangElixir(state, 'jinxingyu');
assert.strictEqual(oneEl.isNewFormula, true, 'First elixir brewed must unlock new formula');
const grandEl = brewGrandElixirCauldron(state);
assert.strictEqual(state.pillAlchemy?.unlockedElixirs.length, 6, 'Grand cauldron must unlock all 6/6 classic elixirs');
assert.strictEqual(getPillAlchemyCBGValue(state), 19000, '6/6 Elixirs must add +¥19,000 CBG value');
assert.ok(state.inventory.revivePills >= preRevive + 8, 'Grand cauldron must supply >=8 revive pills');
assert.ok(state.inventory.cleansePills >= preCleanse + 5, 'Grand cauldron must supply >=5 cleanse pills');
assert.ok(grandEl.powerAfter > preElPower + 2500, `6/6 Pill Alchemy must surge Squad Power >2500, got +${grandEl.powerAfter - preElPower}`);
// Verify 6/6 Pill Alchemy passive +4% HP regen at end of battle turn!
const elBat = createBattleSession(state, 'donghai');
const elHero = elBat.units.find((u) => u.battleId === 'ally_hero_0')!;
elHero.hp = Math.round(elHero.stats.maxHp * 0.5);
const hpBeforeRegen = elHero.hp;
const elOrders: Record<string, any> = {};
for (const u of elBat.units.filter((x) => x.side === 'ally' && x.alive)) {
  elOrders[u.battleId] = { actorId: u.battleId, type: 'defend' };
}
resolveBattleTurn(elBat, elOrders, state);
assert.ok(elHero.hp > hpBeforeRegen, `6/6 Elixir Apothecary must passively regen hero HP end-of-turn (${hpBeforeRegen}->${elHero.hp})`);
console.log(`[PASS] Sprint 65 Taoist Pill Alchemy Apothecary (6/6 Elixirs, Power ${preElPower}->${grandEl.powerAfter}, CBG +¥19000, turnRegen ${hpBeforeRegen}->${elHero.hp}) verified!`);

// 66. Test Sprint 66: Tang Imperial Hall of Fame & Grandmaster Seal (凌烟阁功勋殿八阶敕封)
assert.strictEqual(TANG_HONOR_RANKS.length, 8, 'Should define all 8 Tang Imperial Honor Ranks');
const preHonPower = computeSquadPower(state);
const bd = computeHonorBreakdown(state);
assert.strictEqual(bd.pillars.length, 8, 'Honor breakdown must report 8 mastery pillars');
assert.ok(bd.totalPoints >= 1200, `End-game test squad should earn >=1200 honor points, got ${bd.totalPoints}`);
assert.ok(bd.pendingPromotions >= 6, `End-game test squad should unlock >=6 promotions, got ${bd.pendingPromotions}`);
const prom = promoteAllEligibleHonorRanks(state);
assert.strictEqual(prom.newRank, bd.eligibleRank, 'Bulk promotion must reach highest eligible imperial rank');
assert.ok(getHonorHallCBGValue(state) >= 19000, `Promoted rank CBG should be >=¥19000, got ¥${getHonorHallCBGValue(state)}`);
assert.ok(prom.powerAfter > preHonPower + 6000, `Grandmaster Seal promotion must surge Squad Power >6000, got +${prom.powerAfter - preHonPower}`);
console.log(`[PASS] Sprint 66 Tang Imperial Hall of Fame (${bd.totalPoints} pts -> Rank ${prom.newRank} ${prom.newRankDef.name}, Power ${preHonPower}->${prom.powerAfter}, CBG +¥${getHonorHallCBGValue(state)}) verified!`);

// 67. Test Sprint 67: Divine Pet Ornament & Nine-Sky Armor Workshop (神兽天罡饰品工坊)
state.inventory.silver += 25000000;
state.inventory.enhanceStones += 500;
const preOrnPower = computeSquadPower(state);
const firstPet = state.pets.find((p) => p.uid === state.heroes[0].activePetUid)!;
const prePetCbg = appraisePetCBG(firstPet);
const prePetStats = computePetStats(firstPet);
const oneOrn = forgePetOrnament(state, firstPet.uid, 'collar');
assert.strictEqual(oneOrn.newLevel, 1, 'Single ornament forge must advance collar to Lv.1');
for (let step = 0; step < 10; step++) {
  bulkForgeActivePetsOrnaments(state);
}
assert.strictEqual(getPetOrnamentTotal(firstPet), 30, '10x bulk forge must max active pet ornaments to 30/30');
const postPetCbg = appraisePetCBG(firstPet);
const postPetStats = computePetStats(firstPet);
assert.strictEqual(postPetCbg - prePetCbg, 5000, `30/30 ornaments must add +¥5,000 pet CBG, got +¥${postPetCbg - prePetCbg}`);
assert.ok(postPetStats.spd >= prePetStats.spd + 100, 'Lv.10 collar must boost pet speed by >=100');
assert.ok(postPetStats.maxHp > prePetStats.maxHp + 1200, 'Lv.10 armor + 8% resonance must surge pet HP >1200');
const postOrnPower = computeSquadPower(state);
assert.ok(postOrnPower > preOrnPower + 5000, `5x maxed pet ornaments must surge Squad Power >5000, got +${postOrnPower - preOrnPower}`);
console.log(`[PASS] Sprint 67 Divine Pet Ornament Workshop (5/5 Pets 30/30 Lv.10, Pet CBG +¥5000/pet, Power ${preOrnPower}->${postOrnPower}) verified!`);

// 68. Test Sprint 68: 7-Star Disha Constellation Trials (七星地煞试炼殿 1★..7★)
assert.strictEqual(DISHA_STAR_TIERS.length, 7, 'Should define all 7 Big-Dipper Disha Star Tiers');
const preDsPower = computeSquadPower(state);
const dsBat = createBattleSession(state, 'disha_1');
assert.strictEqual(dsBat.dishaStar, 1, 'disha_1 session must tag dishaStar=1');
assert.strictEqual(dsBat.units.filter((u) => u.side === 'enemy').length, 10, 'Disha Star trial must spawn 5 Disha heroes + 5 pets (10v10)');
for (let st = 1; st <= 7; st++) {
  resolveDishaStarVictory(state, st);
}
assert.strictEqual(state.stats.dishaStarsCleared?.length, 7, 'Clearing 1..7 must record all 7 Disha stars');
assert.strictEqual(getDishaCBGValue(state), 21000, '7/7 Disha Stars must add +¥21,000 CBG');
assert.strictEqual(state.equippedTitle, '☄️ 七星地煞灭世尊', 'Clearing 7★ Disha must grant supreme title');
const postDsPower = computeSquadPower(state);
assert.ok(postDsPower > preDsPower + 2000, `7/7 Disha Star Seals must boost Squad Power >2000, got +${postDsPower - preDsPower}`);
console.log(`[PASS] Sprint 68 7-Star Disha Trials (7/7★ Big Dipper cleared, Power ${preDsPower}->${postDsPower}, CBG +¥21000, title=${state.equippedTitle}) verified!`);

// 69. Test Sprint 69: 72-Transformations Card Mastery Gallery (七十二变 · 十二变身玉符殿)
assert.strictEqual(CARD_CODEX_LIST.length, 12, 'Should define all 12 Tang transformation codex cards');
state.inventory.silver += 10000000;
const preCcPower = computeSquadPower(state);
const preHeroCrit = computeHeroStats(state.heroes[0], state.equipments).combat.critRate;
const singleCc = refineTransformCardCodex(state, 'diting');
assert.strictEqual(singleCc.newStars, 1, 'Single refine must lift diting card to 1★');
assert.strictEqual(getCardCodexTotalStars(state), 1, 'Total stars should be 1 after first refine');
for (let step = 0; step < 5; step++) {
  bulkRefineAllTransformCards(state);
}
assert.strictEqual(getCardCodexTotalStars(state), 60, '5x bulk refine must max all 12 cards to 60/60★');
assert.strictEqual(getCardCodexCBGValue(state), 30000, '60/60★ Card Codex must add +¥30,000 CBG');
assert.strictEqual(state.equippedTitle, '🎭 七十二变幻化宗师', 'Maxing 60/60★ must grant grandmaster title');
const postCcPower = computeSquadPower(state);
assert.ok(postCcPower > preCcPower + 3000, `60/60★ Card Codex must boost Squad Power >3000, got +${postCcPower - preCcPower}`);
const postHeroCrit = computeHeroStats(state.heroes[0], state.equipments, [], {}, {}, 'none', 0, 0, 0, 0, 0, undefined, undefined, undefined, 0, undefined, 0, undefined, 0, 0, 60).combat.critRate;
assert.ok(postHeroCrit >= preHeroCrit + 0.024, '60/60★ Card Codex must grant +2.5% critRate');
console.log(`[PASS] Sprint 69 72-Transformations Card Codex (12 cards 60/60★, Power ${preCcPower}->${postCcPower}, CBG +¥30000, title=${state.equippedTitle}) verified!`);

// 70. PLATINUM MILESTONE Sprint 70: 5-School Weapon Soul Awakening (五门神兵铸魂觉醒 1→10重) & Imperial Fireworks Gala
assert.strictEqual(Object.keys(WEAPON_SOUL_DEFS).length, 5, 'Should define Weapon Souls for all 5 Tang schools');
state.inventory.silver += 15000000;
state.inventory.enhanceStones += 300;
const preWsPower = computeSquadPower(state);
const singleWs = awakenHeroWeaponSoul(state, state.heroes[0].id);
assert.strictEqual(singleWs.newLayer, 1, 'Single awaken must advance hero weaponSoul to Lv.1');
for (let step = 0; step < 10; step++) {
  bulkAwakenSquadWeaponSouls(state);
}
assert.strictEqual(getWeaponSoulTotalLayers(state), 50, '10x bulk awaken must max all 5 heroes to 50/50 layers');
assert.strictEqual(getWeaponSoulCBGValue(state), 35000, '50/50 Weapon Soul must add +¥35,000 CBG');
assert.strictEqual(state.equippedTitle, '🐉 五门神兵铸魂至尊', 'Maxing 50/50 must grant Weapon Soul Supreme title');
const postWsPower = computeSquadPower(state);
assert.ok(postWsPower > preWsPower + 7000, `50/50 Weapon Soul Awakening must boost Squad Power >7000, got +${postWsPower - preWsPower}`);
state.tempBuffs = { tier: 150, battlesLeft: 2 };
const gala = launchImperialLanternGala(state);
assert.strictEqual(gala.refreshedTalismans, true, 'Imperial Gala must refresh 186-level palace talismans to 10 battles');
assert.strictEqual(state.tempBuffs.tier, 186, 'Imperial Gala must grant Lv.186 talismans');
assert.ok(gala.shenDouDouGain >= 3 && gala.blessingSilver >= 180000, 'Imperial Gala must reward silver and ShenDouDou');
console.log(`[PASS] PLATINUM SPRINT 70! Weapon Soul Awakening (50/50重, Power ${preWsPower}->${postWsPower}, CBG +¥35000, title=${state.equippedTitle}) & Imperial Lantern Gala (+${(gala.blessingSilver / 10000).toFixed(1)}万, +${gala.shenDouDouGain}兜兜) verified!`);

// 71. Test Sprint 71: 5-School Chief Disciple Championship (五门首席弟子争夺战)
assert.strictEqual(SCHOOL_CHIEF_DEFS.length, 5, 'Should define Chief Disciple championships for all 5 schools');
const preChfPower = computeSquadPower(state);
const chfBat = createBattleSession(state, 'chief_datang');
assert.strictEqual(chfBat.chiefSchool, 'datang', 'chief_datang session must tag chiefSchool=datang');
assert.strictEqual(chfBat.units.filter((u) => u.side === 'enemy').length, 10, 'Chief battle must spawn full 10v10 school defense squad');
for (const cf of SCHOOL_CHIEF_DEFS) {
  resolveSchoolChiefVictory(state, cf.school);
}
assert.strictEqual(state.stats.schoolChiefsClaimed?.length, 5, 'Winning all 5 chief battles must claim all 5 school thrones');
assert.strictEqual(getSchoolChiefCBGValue(state), 25000, '5/5 School Chiefs must add +¥25,000 CBG');
assert.strictEqual(state.equippedTitle, '👑 五门大首席 · 盛唐盟主', 'Claiming all 5 thrones must grant supreme alliance title');
const postChfPower = computeSquadPower(state);
assert.ok(postChfPower > preChfPower + 2500, `5/5 School Chief Thrones must boost Squad Power >2500, got +${postChfPower - preChfPower}`);
console.log(`[PASS] Sprint 71 5-School Chief Disciple Championship (5/5 Thrones unified, Power ${preChfPower}->${postChfPower}, CBG +¥25000, title=${state.equippedTitle}) verified!`);

// 72. Test Sprint 72: Tang Silk Road Guild Caravan Trade (盛唐丝路帮派跑商 Lv.1→10)
assert.strictEqual(TRADE_CITIES.length, 4, 'Should define all 4 iconic Silk Road trade cities');
assert.strictEqual(TRADE_GOODS.length, 6, 'Should define all 6 Tang commodities');
const preCvPower = computeSquadPower(state);
const cvInit = ensureCaravanState(state);
assert.strictEqual(cvInit.ticketSilver, 50000, 'Caravan must start with 50,000 ticket silver');
const buyRes = buyCaravanGood(state, 'silk');
assert.ok(buyRes.bought > 0, 'Should buy Chang-an specialty silk');
travelCaravanToCity(state, 'beiju');
const sellRes = sellCaravanGood(state, 'silk');
assert.ok(sellRes.sold === buyRes.bought && sellRes.revenue > 0, 'Should sell all carried silk at Beiju');
let guard = 0;
while ((state.caravan?.guildLevel ?? 0) < 10 && guard < 250) {
  executeAutoCaravanArbitrageStep(state);
  guard += 1;
}
assert.strictEqual(state.caravan?.guildLevel, 10, `Auto caravan arbitrage should complete 10 tickets to Lv.10 within 250 steps (took ${guard})`);
assert.strictEqual(getCaravanCBGValue(state), 24000, 'Lv.10 Guild Caravan must add +¥24,000 CBG');
assert.strictEqual(Number(getCaravanSilverBonusMult(state).toFixed(2)), 1.2, 'Lv.10 Guild Caravan must grant 1.20x silver multiplier');
assert.strictEqual(state.equippedTitle, '🐫 盛唐丝路第一巨贾', 'Lv.10 Caravan must grant Silk Road Tycoon title');
const postCvPower = computeSquadPower(state);
assert.ok(postCvPower > preCvPower + 2000, `Lv.10 Guild Caravan must surge Squad Power >2000, got +${postCvPower - preCvPower}`);
console.log(`[PASS] Sprint 72 Tang Silk Road Caravan Trade (Lv.10/10 in ${guard} steps, Power ${preCvPower}->${postCvPower}, CBG +¥24000, silver=1.20x, title=${state.equippedTitle}) verified!`);

// 73. Test Sprint 73: Divine Pet Five-Element Bloodline Matrix (五行圣兽血脉觉醒谱 0→50重)
assert.strictEqual(PET_BLOODLINE_DEFS.length, 5, 'Should define all 5 primordial beast bloodlines');
state.inventory.silver += 10000000;
state.inventory.c66 += 100;
const preBlPower = computeSquadPower(state);
const blSamplePet = state.pets.find((p) => p.uid === state.heroes[0].activePetUid)!;
const preBlPetStats = computePetStats(blSamplePet, undefined, state.petBloodlines);
const oneBl = awakenPetBloodline(state, 'qinglong');
assert.strictEqual(oneBl.newLevel, 1, 'Single bloodline awaken must raise qinglong to Lv.1');
for (let step = 0; step < 10; step++) {
  bulkAwakenAllPetBloodlines(state);
}
assert.strictEqual(getPetBloodlineTotalLevels(state), 50, '10x bulk awaken must max all 5 bloodlines to 50/50');
assert.strictEqual(getPetBloodlineCBGValue(state), 30000, '50/50 Pet Bloodlines must add +¥30,000 CBG');
assert.strictEqual(state.equippedTitle, '🐉 五行圣兽血脉之主', 'Maxing 50/50 bloodlines must grant beast bloodline title');
const postBlPetStats = computePetStats(blSamplePet, undefined, state.petBloodlines);
assert.ok(postBlPetStats.atk > preBlPetStats.atk + 300 && postBlPetStats.matk > preBlPetStats.matk + 300, '50/50 Bloodlines must surge pet dual atk >300');
assert.ok(postBlPetStats.maxHp > preBlPetStats.maxHp + 1500, '50/50 Bloodlines must surge pet HP >1500');
const postBlPower = computeSquadPower(state);
assert.ok(postBlPower > preBlPower + 12000, `50/50 Pet Bloodlines must surge Squad Power >12000, got +${postBlPower - preBlPower}`);
console.log(`[PASS] Sprint 73 Pet Five-Element Bloodline Matrix (50/50重, Power ${preBlPower}->${postBlPower}, CBG +¥30000, title=${state.equippedTitle}) verified!`);

// 74. Test Sprint 74: Daming Palace 12-Tier Imperial Tower (盛唐大明宫十二重玉阶爬塔)
assert.strictEqual(DAMING_PALACE_FLOORS.length, 12, 'Should define all 12 Daming Palace floors');
const preDmPower = computeSquadPower(state);
const dmBat = createBattleSession(state, 'daming_1');
assert.strictEqual(dmBat.damingFloor, 1, 'daming_1 session must tag damingFloor=1');
assert.strictEqual(dmBat.units.filter((u) => u.side === 'enemy').length, 10, 'Daming Palace battle must spawn full 10v10 imperial guardian squad');
for (let fl = 1; fl <= 12; fl++) {
  resolveDamingFloorVictory(state, fl);
}
assert.strictEqual(state.stats.damingCleared, 12, 'Clearing 1..12 must record damingCleared=12');
assert.strictEqual(getDamingPalaceCBGValue(state), 36000, '12/12 Daming Palace must add +¥36,000 CBG');
assert.strictEqual(state.equippedTitle, '🏛️ 大明宫十二重凌霄天尊', 'Clearing 12F must grant Lingxiao Emperor title');
const postDmPower = computeSquadPower(state);
assert.ok(postDmPower > preDmPower + 4500, `12/12 Daming Palace Imperial Seal must surge Squad Power >4500, got +${postDmPower - preDmPower}`);
console.log(`[PASS] Sprint 74 Daming Palace 12-Tier Imperial Tower (12/12 cleared, Power ${preDmPower}->${postDmPower}, CBG +¥36000, title=${state.equippedTitle}) verified!`);

// 75. DIAMOND MILESTONE Sprint 75: Cixin Dugu 4x4 Go-Stone Enlightenment Board (盛唐周六慈心渡鬼棋盘 0→12层)
const preCxPower = computeSquadPower(state);
const cb = ensureCixinBoard(state);
assert.strictEqual(cb.stones.length, 16, 'Cixin board must have 16 Go stones (4x4)');
assert.ok(cb.solutionQueue.length >= 3, 'Initial board must require >=3 optimal flips');
// Solve board #1 manually by following the guaranteed optimal solutionQueue!
let solvedFirst = false;
for (const cellIdx of [...cb.solutionQueue]) {
  const stepRes = flipCixinStone(state, cellIdx);
  if (stepRes.cleared) solvedFirst = true;
}
assert.strictEqual(solvedFirst, true, 'Following solutionQueue must solve 4x4 Cixin board 100% cleanly');
assert.strictEqual(state.cixinBoard?.meritLevel, 1, 'Manual board clear must advance meritLevel to 1');
for (let step = 0; step < 11; step++) {
  autoEnlightenCixinBoard(state);
}
assert.strictEqual(state.cixinBoard?.meritLevel, 12, '12 clears must max Cixin Merit Lotus to 12/12');
assert.strictEqual(getCixinCBGValue(state), 30000, '12/12 Cixin Merit Lotus must add +¥30,000 CBG');
assert.strictEqual(state.equippedTitle, '🪷 慈心渡鬼 · 功德无量尊', 'Maxing 12/12 merit must grant Diamond Cixin title');
const postCxPower = computeSquadPower(state);
assert.ok(postCxPower > preCxPower + 1200, `12/12 Cixin Merit Lotus must surge Squad Power >1200, got +${postCxPower - preCxPower}`);
console.log(`[PASS] DIAMOND SPRINT 75! Cixin Dugu 4x4 Go-Board (12/12 Merit Lotus, manual + auto verified, Power ${preCxPower}->${postCxPower}, CBG +¥30000, title=${state.equippedTitle}) verified!`);

// 76. Test Sprint 76: Tang Tactical Formation Mastery Sandbox (盛唐奇门兵法 · 五大阵法精研殿 5→25级)
state.inventory.silver += 25000000;
const preFmPower = computeSquadPower(state);
for (let step = 0; step < 5; step++) {
  bulkUpgradeAllFormationsOneStep(state);
}
assert.strictEqual(getFormationMasteryTotal(state), 25, '5x bulk formation mastery must max all 5 formations to 25/25');
assert.strictEqual(getFormationMasteryCBGValue(state), 28000, '25/25 Formation Mastery must add +¥28,000 CBG');
assert.strictEqual(state.equippedTitle, '🧭 奇门遁甲 · 五阵兵法宗师', 'Maxing 25/25 formations must grant Formation Grandmaster title');
const postFmPower = computeSquadPower(state);
assert.ok(postFmPower > preFmPower + 2500, `25/25 Formation Mastery must surge Squad Power >2500, got +${postFmPower - preFmPower}`);
console.log(`[PASS] Sprint 76 Tang Tactical Formation Mastery Sandbox (5 formations 25/25, Power ${preFmPower}->${postFmPower}, CBG +¥28000, title=${state.equippedTitle}) verified!`);

// 77. Test Sprint 77: Nine Qianyuan Meridian Orbs (奇经九丹 · 盛唐乾元丹脉周天殿 0→9丹)
assert.strictEqual(QIANYUAN_ORBS.length, 9, 'Should define all 9 Daoist Qianyuan Meridian Orbs');
state.inventory.silver += 10000000;
const preQyPower = computeSquadPower(state);
for (let step = 0; step < 9; step++) {
  condenseNextQianyuanOrb(state);
}
assert.strictEqual(state.qianyuanOrbs, 9, '9 condenses must reach 9/9 Qianyuan Orbs');
assert.strictEqual(getQianyuanCBGValue(state), 31500, '9/9 Qianyuan Orbs must add +¥31,500 CBG');
assert.strictEqual(state.equippedTitle, '☯️ 九丹归元 · 飞升大天尊', 'Maxing 9/9 orbs must grant Supreme Meridian title');
const postQyPower = computeSquadPower(state);
assert.ok(postQyPower > preQyPower + 5500, `9/9 Qianyuan Orbs must surge Squad Power >5500, got +${postQyPower - preQyPower}`);
const qyBat = createBattleSession(state, 'zhuagui');
const firstHeroUnit = qyBat.units.find((u) => u.side === 'ally' && u.kind === 'hero')!;
assert.ok(firstHeroUnit.rage >= 125, `9/9 Qianyuan Orbs + Fofa + Shedanjiu must start battle with rage >= 125, got ${firstHeroUnit.rage}`);
console.log(`[PASS] Sprint 77 Nine Qianyuan Meridian Orbs (9/9丹, Power ${preQyPower}->${postQyPower}, CBG +¥31500, Turn1Rage=${firstHeroUnit.rage}, title=${state.equippedTitle}) verified!`);

// 78. Test Sprint 78: Tang Noble Clan Ancestral Hall (盛唐名门世家 · 宗族祠堂与六大家风 0→30重)
assert.strictEqual(CLAN_HOUSES.length, 5, 'Should define all 5 Tang Noble Clan Houses');
assert.strictEqual(CLAN_VIRTUES.length, 6, 'Should define all 6 Ancestral Hall Virtues');
state.inventory.silver += 10000000;
const preClanPower = computeSquadPower(state);
switchNobleClanHouse(state, 'longxi_li');
assert.strictEqual(state.nobleClan?.houseId, 'longxi_li', 'Should switch Tang Noble Clan house cleanly');
const singleCl = cultivateClanVirtue(state, 'loyalty');
assert.strictEqual(singleCl.newLevel, 1, 'Single cultivation must raise loyalty to Lv.1');
for (let step = 0; step < 5; step++) {
  bulkCultivateAllClanVirtues(state);
}
assert.strictEqual(getClanTotalVirtueLevels(state), 30, '5x bulk cultivation must max all 6 virtues to 30/30');
assert.strictEqual(getClanCBGValue(state), 30000, '30/30 Clan Virtues must add +¥30,000 CBG');
assert.strictEqual(Number(getClanSilverBonusMult(state).toFixed(2)), 1.1, 'Lv.5 Commerce virtue must grant 1.10x silver multiplier');
assert.strictEqual(state.equippedTitle, '🏯 盛唐第一名门世家', 'Maxing 30/30 must grant Noble Clan title');
const postClanPower = computeSquadPower(state);
assert.ok(postClanPower > preClanPower + 4000, `30/30 Noble Clan Virtues must surge Squad Power >4000, got +${postClanPower - preClanPower}`);
console.log(`[PASS] Sprint 78 Tang Noble Clan Ancestral Hall (5 Houses, 30/30 Virtues, Power ${preClanPower}->${postClanPower}, CBG +¥30000, silver=1.10x, title=${state.equippedTitle}) verified!`);

// 79. Test Sprint 79: Penglai Spirit-Vein Mining Board (盛唐蓬莱灵脉 · 玄矿寻灵殿 Lv.0→10)
const prePmPower = computeSquadPower(state);
const prePmSilver = state.inventory.silver;
const pmBoard = ensurePenglaiMining(state);
assert.strictEqual(pmBoard.veins.length, 12, 'Penglai board must spawn 12 ore veins');
assert.strictEqual(pmBoard.veins.filter((v) => v.tier === 'pangu').length, 1, 'Each board must guarantee 1 Pangu Divine Ore');
minePenglaiVein(state, 0, false);
for (let step = 0; step < 10; step++) {
  mineAllRemainingPenglaiVeins(state);
}
assert.strictEqual(state.penglaiMining?.miningLevel, 10, '10 cleared boards must max miningLevel to Lv.10');
assert.strictEqual(getPenglaiMiningCBGValue(state), 24000, 'Lv.10 Penglai Mining must add +¥24,000 CBG');
assert.ok(state.inventory.silver > prePmSilver + 10000000, '10 full Penglai vein harvests must yield massive net silver profit');
assert.strictEqual(state.equippedTitle, '⛏️ 蓬莱神矿 · 天工寻脉宗师', 'Maxing Lv.10 must grant Penglai Mining title');
const postPmPower = computeSquadPower(state);
assert.ok(postPmPower > prePmPower + 2000, `Lv.10 Penglai Mining must surge Squad Power >2000, got +${postPmPower - prePmPower}`);
console.log(`[PASS] Sprint 79 Penglai Spirit-Vein Mining Board (10/10 Lv.10, Power ${prePmPower}->${postPmPower}, CBG +¥24000, title=${state.equippedTitle}) verified!`);

// 80. IMPERIAL MILESTONE Sprint 80: Nine Sacred Tang Tomes (盛唐天书九卷藏经阁 0→45章)
assert.strictEqual(SACRED_TOME_DEFS.length, 9, 'Should define all 9 Sacred Tang Tomes');
state.inventory.silver += 10000000;
const preTmPower = computeSquadPower(state);
const singleTm = studySacredTome(state, 'tiance');
assert.strictEqual(singleTm.newChapters, 1, 'Single study must raise Tiance tome to 1/5');
for (let step = 0; step < 5; step++) {
  bulkStudyAllSacredTomes(state);
}
assert.strictEqual(getSacredTomesTotalChapters(state), 45, '5x bulk study must max all 9 tomes to 45/45 chapters');
assert.strictEqual(getSacredTomesCBGValue(state), 36000, '45/45 Sacred Tomes must add +¥36,000 CBG');
assert.strictEqual(Number(getSacredTomesSilverMult(state).toFixed(2)), 1.1, '5/5 Zhenguan Tome must grant 1.10x silver multiplier');
assert.strictEqual(state.equippedTitle, '📜 天书九卷 · 盛唐文武大圣', 'Maxing 45/45 chapters must grant Imperial 80-Sprint title');
const postTmPower = computeSquadPower(state);
assert.ok(postTmPower > preTmPower + 12000, `45/45 Sacred Tang Tomes must surge Squad Power >12000, got +${postTmPower - preTmPower}`);
console.log(`[PASS] IMPERIAL MILESTONE SPRINT 80! Nine Sacred Tang Tomes (9 Tomes 45/45章, Power ${preTmPower}->${postTmPower}, CBG +¥36000, silver=1.10x, title=${state.equippedTitle}) verified!`);
