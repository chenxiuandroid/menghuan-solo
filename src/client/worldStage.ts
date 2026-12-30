import { Application, Assets, BlurFilter, Container, Graphics, Sprite, Text, TextStyle, Texture } from 'pixi.js';
import { BattleEncounterId, GameState, TimeOfDay, WeaponGlowTier, WorldMapId, ZhuaguiTask } from '@shared/types';
import { LIMITED_COSTUMES, MYTHIC_MOUNTS, PET_DYES, PET_SPECIES, ZODIAC_SPIRITS } from '@shared/gameData';
import { getHeroWeaponGlow } from '@shared/engine';
import { sfx } from './sfx';

export type { WorldMapId };

export type WorldInteraction =
  | { type: 'open_modal'; modal: 'alchemy' | 'forge' | 'squad' | 'quests' | 'treasure' | 'worldmap' | 'ghostmarket' }
  | { type: 'start_battle'; encounterId: BattleEncounterId; zhuaguiTask?: ZhuaguiTask; raiderId?: string }
  | { type: 'switch_map'; mapId: WorldMapId }
  | { type: 'dig_treasure'; x: number; y: number }
  | { type: 'dig_high_treasure'; x: number; y: number }
  | { type: 'open_chest'; chestId: string; x: number; y: number }
  | { type: 'deliver_escort' }
  | { type: 'taibai_blessing' }
  | { type: 'longwang_gift' }
  | { type: 'fortune_boy' }
  | { type: 'claim_red_envelope'; envelopeId: string; isKing: boolean; x: number; y: number }
  | { type: 'catch_kindergarten_baby'; babyId: string; speciesId: string; isRareJackpot: boolean; x: number; y: number }
  | { type: 'wild_ambush' };

export interface RadarSnapshot {
  mapId: WorldMapId;
  player: { nx: number; ny: number };
  npcs: Array<{ nx: number; ny: number; name: string }>;
  portals: Array<{ nx: number; ny: number; label: string }>;
  chests: Array<{ nx: number; ny: number }>;
  questTarget: { nx: number; ny: number; name: string } | null;
}

const STAGE_W = 1280;
const STAGE_H = 720;

interface NpcNode {
  id: string;
  name: string;
  titleTag: string;
  tagColor: string;
  spriteKey: string;
  x: number;
  y: number;
  scale: number;
  facing: 1 | -1;
  quotes: string[];
  action: WorldInteraction;
  root?: Container;
  sprite?: Sprite;
  shadow?: Graphics;
  halo?: Graphics;
  bobPhase: number;
}

interface RoamingMob {
  id: string;
  encounterId: BattleEncounterId;
  zhuaguiTask?: ZhuaguiTask;
  raiderId?: string;
  name: string;
  levelTag: string;
  spriteKey: string;
  isBoss?: boolean;
  isQuestTarget?: boolean;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  waitTimer: number;
  facing: 1 | -1;
  root?: Container;
  sprite?: Sprite;
  shadow?: Graphics;
  questRing?: Graphics;
  questChevron?: Graphics;
  bobPhase: number;
}

interface PortalNode {
  id: string;
  label: string;
  x: number;
  y: number;
  targetMap: WorldMapId;
  root?: Container;
  ring?: Graphics;
}

interface GoldenChestNode {
  id: string;
  x: number;
  y: number;
  root: Container;
  aura: Graphics;
  bobPhase: number;
}

interface SkyRedEnvelopeNode {
  id: string;
  isKing: boolean;
  root: Container;
  aura: Graphics;
  baseX: number;
  targetY: number;
  y: number;
  phase: number;
  speedY: number;
}

interface KindergartenBabyNode {
  id: string;
  speciesId: string;
  isRareJackpot: boolean;
  root: Container;
  sprite: Sprite;
  shadow: Graphics;
  rainbowRing: Graphics;
  homeX: number;
  homeY: number;
  phase: number;
}

interface FollowMember {
  sourceId: string;
  name: string;
  spriteKey: string;
  isPet?: boolean;
  dyeTint: number;
  ribbonColor: number;
  root: Container;
  sprite: Sprite;
  shadow: Graphics;
  backRibbonFx?: Graphics;
  cloudGraphic?: Graphics;
  weaponGlowFx?: Container;
  escortFlagWrap?: Container;
  baseScale: number;
  x: number;
  y: number;
  facing: 1 | -1;
}

interface LivingGlowNode {
  g: Graphics;
  baseAlpha: number;
  speed: number;
  phase: number;
  nightBoost: number;
}

interface WaterGlintNode {
  g: Graphics;
  baseX: number;
  baseY: number;
  phase: number;
  speed: number;
}

interface SkyCraneNode {
  g: Graphics;
  x: number;
  y: number;
  vx: number;
  baseY: number;
  flapPhase: number;
  flapSpeed: number;
  scale: number;
  dir: 1 | -1;
}

interface CanalKoiNode {
  g: Graphics;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  angle: number;
  speed: number;
  tailPhase: number;
  bodyColor: number;
  spotColor: number;
  scale: number;
}

interface RealmPropNode {
  g: Graphics;
  kind: 'cloud' | 'mist' | 'incense' | 'lantern' | 'surf' | 'petal' | 'ripple' | 'sway';
  baseX: number;
  baseY: number;
  vx: number;
  phase: number;
  speed: number;
  range: number;
}

interface AmbientParticle {
  g: Graphics;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  rotSpeed?: number;
}

const WORLD_TEXTURES: Array<[string, string]> = [
  ['map_changan', '/assets/bg/map_changan.png'],
  ['map_donghai', '/assets/bg/map_donghai.png'],
  ['map_dayanta', '/assets/bg/map_dayanta.png'],
  ['map_difu', '/assets/bg/map_difu.png'],
  ['map_tiangong', '/assets/bg/map_tiangong.png'],
  ['map_longgong', '/assets/bg/map_longgong.png'],
  ['map_huaguoshan', '/assets/bg/map_huaguoshan.png'],
  ['hero_jianxia', '/assets/sprites/hero_jianxia.png'],
  ['hero_longtai', '/assets/sprites/hero_longtai.png'],
  ['hero_fangcun', '/assets/sprites/hero_fangcun.png'],
  ['hero_huasheng', '/assets/sprites/hero_huasheng.png'],
  ['hero_mowang', '/assets/sprites/hero_mowang.png'],
  ['pet_dahai', '/assets/sprites/pet_dahai.png'],
  ['pet_vampy', '/assets/sprites/pet_vampy.png'],
  ['pet_huayao', '/assets/sprites/pet_huayao.png'],
  ['pet_tongzi', '/assets/sprites/pet_tongzi.png'],
  ['pet_paopao', '/assets/sprites/pet_paopao.png'],
  ['pet_boss_guiwang', '/assets/sprites/pet_boss_guiwang.png'],
  ['pet_fenghuang', '/assets/sprites/pet_fenghuang.png'],
  ['pet_longgui', '/assets/sprites/pet_longgui.png'],
  ['pet_qilin', '/assets/sprites/pet_qilin.png'],
  ['pet_leiniaoren', '/assets/sprites/pet_leiniaoren.png'],
  ['pet_jiguanniao', '/assets/sprites/pet_jiguanniao.png'],
  ['pet_sunwukong', '/assets/sprites/pet_sunwukong.png'],
  ['pet_jiuweihu', '/assets/sprites/pet_jiuweihu.png'],
  ['pet_diting', '/assets/sprites/pet_diting.png'],
  ['pet_super_diting', '/assets/sprites/pet_super_diting.png'],
  ['pet_chiguo', '/assets/sprites/pet_chiguo.png'],
  ['pet_baize', '/assets/sprites/pet_baize.png'],
  ['npc_zhongkui', '/assets/sprites/npc_zhongkui.png'],
  ['npc_blacksmith', '/assets/sprites/npc_blacksmith.png'],
  ['npc_fairy', '/assets/sprites/npc_fairy.png'],
  ['npc_taibai', '/assets/sprites/npc_taibai.png'],
  ['npc_longwang', '/assets/sprites/npc_longwang.png'],
  ['npc_ghostmerchant', '/assets/sprites/npc_ghostmerchant.png'],
  ['npc_innkeeper', '/assets/sprites/npc_innkeeper.png'],
  ['npc_fortunegod', '/assets/sprites/npc_fortunegod.png'],
];

export class WorldStage {
  private app: Application;
  private containerEl: HTMLElement;
  private onInteract: (action: WorldInteraction) => void;
  private onCoordUpdate?: (mapId: WorldMapId, x: number, y: number) => void;

  private bleedLayer = new Container();
  private stageRoot = new Container();
  private bgLayer = new Container();
  private decalLayer = new Container();
  private entityLayer = new Container();
  private fxLayer = new Container();
  private atmosphereLayer = new Container();
  private realmBannerLayer = new Container();
  private realmBannerToken = 0;
  private bleedBgSprite: Sprite | null = null;
  private bleedShade: Graphics | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private livingGlows: LivingGlowNode[] = [];
  private waterGlints: WaterGlintNode[] = [];
  private skyCranes: SkyCraneNode[] = [];
  private canalKoi: CanalKoiNode[] = [];
  private realmProps: RealmPropNode[] = [];
  private nightStars: Array<{ g: Graphics; baseAlpha: number; phase: number; speed: number }> = [];
  private sunShaftsGraphic: Graphics | null = null;
  private leaderSettleT = 0;
  private wasLeaderMoving = false;

  private textures = new Map<string, Texture>();
  private currentMap: WorldMapId = 'changan';
  private incenseEnabled = true;
  private flyingMount = false;
  private mountAuraHex = 0xf6dc96;
  private costumeAuraHex: number | null = null;
  private equippedTitle = '';
  private huashengLevel = 0;
  private escortActive = false;
  private escortGold = true;
  private timeOfDay: TimeOfDay = 'day';
  private ready = false;
  private animTime = 0;
  private speechTimer = 3.5;
  private ambushStepAccum = 0;

  // Player 5-account follow train
  private members: FollowMember[] = [];
  private pathTrail: Array<{ x: number; y: number }> = [];
  private moveTarget: { x: number; y: number } | null = null;
  private pendingArrivalAction: WorldInteraction | null = null;
  private keysDown = new Set<string>();
  private stepSoundCooldown = 0;

  // Map actors
  private npcs: NpcNode[] = [];
  private mobs: RoamingMob[] = [];
  private portals: PortalNode[] = [];
  private chests: GoldenChestNode[] = [];
  private skyEnvelopes: SkyRedEnvelopeNode[] = [];
  private kindergartenBabies: KindergartenBabyNode[] = [];
  private particles: AmbientParticle[] = [];
  private baguaSpinGraphic: Graphics | null = null;
  private goalMarker: Graphics | null = null;
  private walkTrailGraphic: Graphics | null = null;
  private treasureBeacon: { x: number; y: number; root: Container; ring: Graphics } | null = null;
  private activeSpeechBubble: Container | null = null;

  constructor(
    containerEl: HTMLElement,
    onInteract: (action: WorldInteraction) => void,
    onCoordUpdate?: (mapId: WorldMapId, x: number, y: number) => void
  ) {
    this.containerEl = containerEl;
    this.onInteract = onInteract;
    this.onCoordUpdate = onCoordUpdate;
    this.app = new Application();
  }

  async init(state: GameState, mapId: WorldMapId = 'changan'): Promise<void> {
    if (this.ready) return;
    const vw = Math.max(320, this.containerEl.clientWidth || window.innerWidth || STAGE_W);
    const vh = Math.max(240, this.containerEl.clientHeight || window.innerHeight || STAGE_H);
    await this.app.init({
      width: vw,
      height: vh,
      backgroundColor: 0x130e10,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
    });

    this.app.canvas.style.width = '100%';
    this.app.canvas.style.height = '100%';
    this.app.canvas.style.display = 'block';
    this.containerEl.innerHTML = '';
    this.containerEl.appendChild(this.app.canvas);

    this.entityLayer.sortableChildren = true;
    this.realmBannerLayer.eventMode = 'none';
    this.stageRoot.addChild(this.bgLayer, this.decalLayer, this.entityLayer, this.fxLayer, this.atmosphereLayer, this.realmBannerLayer);
    this.app.stage.addChild(this.bleedLayer, this.stageRoot);
    this.app.stage.eventMode = 'static';
    this.app.stage.hitArea = this.app.screen;

    this.app.stage.on('pointerdown', (ev) => {
      const localPos = this.stageRoot.toLocal(ev.global);
      this.commandWalkTo(localPos.x, localPos.y, null);
    });

    await this.loadTextures();

    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);

    this.ready = true;
    this.loadMap(mapId, state);
    this.layoutViewport();

    this.resizeObserver = new ResizeObserver(() => this.layoutViewport());
    this.resizeObserver.observe(this.containerEl);

    this.app.ticker.add((ticker) => {
      const dt = Math.min(0.05, ticker.deltaMS / 1000);
      this.update(dt);
    });
  }

  private layoutViewport(): void {
    const vw = Math.max(320, this.containerEl.clientWidth || window.innerWidth || STAGE_W);
    const vh = Math.max(240, this.containerEl.clientHeight || window.innerHeight || STAGE_H);
    this.app.renderer.resize(vw, vh);
    this.app.stage.hitArea = this.app.screen;

    const fitScale = Math.min(vw / STAGE_W, vh / STAGE_H);
    const coverScale = Math.max(vw / STAGE_W, vh / STAGE_H);
    const stageScale = Math.min(coverScale, fitScale * 1.1);
    this.stageRoot.scale.set(stageScale);
    this.stageRoot.x = Math.round((vw - STAGE_W * stageScale) / 2);
    this.stageRoot.y = Math.round((vh - STAGE_H * stageScale) / 2);

    if (this.bleedBgSprite) {
      const bScale = coverScale * 1.06;
      this.bleedBgSprite.width = STAGE_W * bScale;
      this.bleedBgSprite.height = STAGE_H * bScale;
      this.bleedBgSprite.x = (vw - this.bleedBgSprite.width) / 2;
      this.bleedBgSprite.y = (vh - this.bleedBgSprite.height) / 2;
    }
    if (this.bleedShade) {
      this.bleedShade.clear();
      this.bleedShade.rect(0, 0, vw, vh).fill({ color: 0x161012, alpha: 0.42 });
    }
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    const tag = (document.activeElement as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      this.keysDown.add(k);
    }
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    this.keysDown.delete(e.key.toLowerCase());
  };

  private async loadTextures(): Promise<void> {
    await Promise.all(
      WORLD_TEXTURES.map(async ([key, url]) => {
        try {
          const tex = await Assets.load<Texture>(url);
          this.textures.set(key, tex);
        } catch {
          // Graceful fallback if optional asset not yet generated
        }
      })
    );
  }

  setIncenseEnabled(val: boolean): void {
    this.incenseEnabled = val;
    this.ambushStepAccum = 0;
  }

  setFlyingMount(val: boolean): void {
    this.flyingMount = val;
    for (const m of this.members) {
      if (m.cloudGraphic) m.cloudGraphic.visible = val;
    }
  }

  setTimeOfDay(tod: TimeOfDay): void {
    this.timeOfDay = tod;
    this.rebuildAtmosphereOverlay();
  }

  private rebuildAtmosphereOverlay(): void {
    this.atmosphereLayer.removeChildren();
    this.nightStars = [];
    if (this.sunShaftsGraphic) {
      this.sunShaftsGraphic.tint = this.timeOfDay === 'sunset' ? 0xffb36b : this.timeOfDay === 'night' ? 0x9ec5f0 : 0xffffff;
      this.sunShaftsGraphic.alpha = this.timeOfDay === 'night' ? 0.55 : this.timeOfDay === 'sunset' ? 1.25 : 1;
    }
    if (this.timeOfDay === 'day') return;

    const wash = new Graphics();
    if (this.timeOfDay === 'sunset') {
      // Multi-band Tang vermilion-gold dusk horizon glow + warm evening courtyard wash
      wash.rect(0, 0, STAGE_W, STAGE_H).fill({ color: 0xc8521c, alpha: 0.12 });
      for (let bi = 0; bi < 6; bi++) {
        const a = ((6 - bi) / 6) * 0.14;
        wash.rect(0, bi * 34, STAGE_W, 34).fill({ color: bi < 2 ? 0xa82e24 : 0xe58a38, alpha: a });
      }
      if (this.currentMap === 'changan' || this.currentMap === 'tiangong' || this.currentMap === 'huaguoshan' || this.currentMap === 'donghai') {
        // Sinking golden-vermilion dusk sun behind delicate dusk cloud wisps
        wash.circle(1062, 74, 52).fill({ color: 0xf59e3c, alpha: 0.12 });
        wash.circle(1062, 74, 28).fill({ color: 0xf6dc96, alpha: 0.24 });
        wash.ellipse(1042, 86, 48, 9).fill({ color: 0xc8521c, alpha: 0.22 });
        wash.ellipse(1088, 68, 36, 7).fill({ color: 0xf3b868, alpha: 0.18 });
      }
      this.atmosphereLayer.addChild(wash);
      // Warm dusk lantern pools gently awakening beneath Chang'an NPCs
      for (const npc of this.npcs) {
        const halo = new Graphics();
        for (let ring = 3; ring >= 1; ring--) {
          halo.ellipse(npc.x, npc.y + 4, ring * 13, ring * 4.8).fill({ color: 0xf5b858, alpha: 0.036 });
        }
        this.atmosphereLayer.addChild(halo);
      }
    } else if (this.timeOfDay === 'night') {
      wash.rect(0, 0, STAGE_W, STAGE_H).fill({ color: 0x0d142c, alpha: 0.34 });
      if (this.currentMap === 'changan' || this.currentMap === 'tiangong' || this.currentMap === 'huaguoshan' || this.currentMap === 'donghai') {
        // Luminous golden Tang Crescent Moon with misty silver-gold moon-halo
        wash.circle(1084, 66, 54).fill({ color: 0xf6dc96, alpha: 0.08 });
        wash.circle(1084, 66, 32).fill({ color: 0xf8e6b4, alpha: 0.14 });
        wash.circle(1084, 66, 17).fill({ color: 0xf8e2a2, alpha: 0.88 });
        wash.circle(1091, 61, 14).fill({ color: 0x161d34, alpha: 0.96 });
      }
      this.atmosphereLayer.addChild(wash);
      // Dynamically twinkling warm pearl-and-gold nocturnal sky stars over open-air Tang realms!
      if (this.currentMap === 'changan' || this.currentMap === 'tiangong' || this.currentMap === 'huaguoshan' || this.currentMap === 'donghai') {
        const starCoords: Array<[number, number, number]> = [
          [148, 34, 1.8], [262, 58, 1.4], [386, 26, 2.0], [512, 64, 1.5], [648, 30, 2.2],
          [790, 54, 1.6], [916, 28, 1.9], [1042, 62, 1.4], [1168, 36, 2.0], [454, 92, 1.3],
          [852, 88, 1.5], [1096, 98, 1.4],
        ];
        for (const [sx, sy, sr] of starCoords) {
          const st = new Graphics();
          st.circle(0, 0, sr * 2.4).fill({ color: 0xf6dc96, alpha: 0.22 });
          st.circle(0, 0, sr).fill({ color: 0xfff8e6, alpha: 0.92 });
          st.x = sx;
          st.y = sy;
          this.atmosphereLayer.addChild(st);
          this.nightStars.push({ g: st, baseAlpha: 0.72 + Math.random() * 0.22, phase: Math.random() * Math.PI * 2, speed: 1.8 + Math.random() * 1.9 });
        }
      }
      // Perspective-squashed soft warm Tang temple lantern ground pools (NO flat circular dinner-plates!)
      for (const npc of this.npcs) {
        const halo = new Graphics();
        for (let ring = 4; ring >= 1; ring--) {
          const rx = ring * 14;
          const ry = ring * 5.2;
          halo.ellipse(npc.x, npc.y + 4, rx, ry).fill({ color: 0xf5c864, alpha: 0.055 });
        }
        this.atmosphereLayer.addChild(halo);
      }
      for (const p of this.portals) {
        const halo = new Graphics();
        halo.ellipse(p.x, p.y, 58, 22).fill({ color: 0x56b2e0, alpha: 0.14 });
        this.atmosphereLayer.addChild(halo);
      }
    }
  }

  getMapId(): WorldMapId {
    return this.currentMap;
  }

  private showRealmTitleCard(mapId: WorldMapId): void {
    const meta: Record<WorldMapId, { seal: string; name: string; sub: string }> = {
      changan: { seal: '唐', name: '长 安 城', sub: '贞 观 盛 世 · 帝 都 皇 城' },
      donghai: { seal: '海', name: '东 海 湾', sub: '碧 海 潮 生 · 仙 洲 浅 滩' },
      dayanta: { seal: '塔', name: '大 雁 塔', sub: '慈 恩 浮 屠 · 镇 妖 宝 刹' },
      difu: { seal: '冥', name: '阴 曹 地 府', sub: '幽 冥 森 罗 · 轮 回 鬼 域' },
      tiangong: { seal: '天', name: '凌 霄 天 宫', sub: '祥 云 瑶 池 · 九 天 仙 阙' },
      longgong: { seal: '龙', name: '东 海 龙 宫', sub: '琉 璃 水 晶 · 四 海 龙 府' },
      huaguoshan: { seal: '仙', name: '花 果 山', sub: '水 帘 洞 天 · 齐 天 福 地' },
    };
    const info = meta[mapId] ?? meta.changan;
    const token = ++this.realmBannerToken;
    this.realmBannerLayer.removeChildren();

    const card = new Container();
    card.x = STAGE_W / 2;
    card.y = 114;
    card.alpha = 0;

    const bg = new Graphics();
    bg.roundRect(-162, -26, 324, 52, 9)
      .fill({ color: 0x160f11, alpha: 0.84 })
      .stroke({ color: 0xe8c370, width: 1.5, alpha: 0.82 });
    bg.roundRect(-157, -21, 314, 42, 6).stroke({ color: 0xf6dc96, width: 0.7, alpha: 0.28 });
    // Left crimson square imperial stamp seal
    bg.roundRect(-146, -14, 28, 28, 4).fill(0x9e251d).stroke({ color: 0xf6dc96, width: 1.3 });
    // Decorative gold hairline flanking rules + antique-gold scroll corner brackets + right diamond ornament
    bg.moveTo(-108, -14).lineTo(132, -14).stroke({ color: 0xe8c370, width: 0.7, alpha: 0.35 });
    bg.moveTo(-108, 16).lineTo(132, 16).stroke({ color: 0xe8c370, width: 0.7, alpha: 0.35 });
    bg.poly([138, 0, 144, -6, 150, 0, 144, 6]).fill({ color: 0xf6dc96, alpha: 0.72 });
    for (const [cx, cy, dx, dy] of [[-157, -21, 9, 9], [157, -21, -9, 9], [-157, 21, 9, -9], [157, 21, -9, -9]] as Array<[number, number, number, number]>) {
      bg.moveTo(cx, cy + dy).lineTo(cx, cy).lineTo(cx + dx, cy).stroke({ color: 0xf6dc96, width: 1.5, alpha: 0.8 });
    }

    const sealTxt = new Text({
      text: info.seal,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 16,
        fontWeight: '900',
        fill: '#fdf3d7',
      }),
    });
    sealTxt.anchor.set(0.5);
    sealTxt.x = -132;
    sealTxt.y = 0;

    const titleTxt = new Text({
      text: info.name,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Songti SC", serif',
        fontSize: 20,
        fontWeight: '900',
        fill: '#f6dc96',
        letterSpacing: 3,
      }),
    });
    titleTxt.anchor.set(0.5);
    titleTxt.x = 18;
    titleTxt.y = -4;

    const subTxt = new Text({
      text: info.sub,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 10,
        fontWeight: '700',
        fill: '#dfd0b6',
        letterSpacing: 1.5,
      }),
    });
    subTxt.anchor.set(0.5);
    subTxt.x = 18;
    subTxt.y = 14;

    card.addChild(bg, sealTxt, titleTxt, subTxt);
    this.realmBannerLayer.addChild(card);

    const start = performance.now();
    const totalMs = 1950;
    const anim = () => {
      if (token !== this.realmBannerToken || !this.ready) {
        if (card.parent) card.destroy({ children: true });
        return;
      }
      const elapsed = performance.now() - start;
      if (elapsed >= totalMs) {
        card.destroy({ children: true });
        return;
      }
      if (elapsed < 280) {
        const k = elapsed / 280;
        const ease = 1 - Math.pow(1 - k, 3);
        card.alpha = ease;
        card.y = 122 - ease * 8;
      } else if (elapsed > 1420) {
        const k = (elapsed - 1420) / (totalMs - 1420);
        card.alpha = Math.max(0, 1 - k);
        card.y = 114 - k * 6;
      } else {
        card.alpha = 1;
        card.y = 114;
      }
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  loadMap(mapId: WorldMapId, state: GameState): void {
    if (!this.ready) return;
    this.currentMap = mapId;
    this.incenseEnabled = state.incenseEnabled !== false;
    this.flyingMount = Boolean(state.flyingMount);
    this.mountAuraHex = MYTHIC_MOUNTS[state.activeMount ?? 'xiangyun']?.auraHex ?? 0xf6dc96;
    this.costumeAuraHex =
      state.activeCostume && state.activeCostume !== 'none'
        ? LIMITED_COSTUMES[state.activeCostume]?.auraHex ?? null
        : null;
    this.equippedTitle = state.equippedTitle ?? '';
    this.huashengLevel = state.huashengLevel ?? 0;
    this.escortActive = Boolean(state.escortTask);
    this.escortGold = state.escortTask?.tier !== 'normal';
    this.timeOfDay = state.timeOfDay ?? 'day';
    this.ambushStepAccum = 0;

    this.bgLayer.removeChildren();
    this.bleedLayer.removeChildren();
    this.decalLayer.removeChildren();
    this.entityLayer.removeChildren();
    this.fxLayer.removeChildren();
    this.npcs = [];
    this.mobs = [];
    this.portals = [];
    this.chests = [];
    this.skyEnvelopes = [];
    this.kindergartenBabies = [];
    this.particles = [];
    this.livingGlows = [];
    this.waterGlints = [];
    this.skyCranes = [];
    this.canalKoi = [];
    this.realmProps = [];
    this.sunShaftsGraphic = null;
    this.leaderSettleT = 0;
    this.wasLeaderMoving = false;
    this.baguaSpinGraphic = null;
    this.goalMarker = null;
    this.walkTrailGraphic = null;
    this.treasureBeacon = null;
    this.activeSpeechBubble = null;
    this.moveTarget = null;
    this.pendingArrivalAction = null;

    const bgKey =
      mapId === 'changan'
        ? 'map_changan'
        : mapId === 'donghai'
        ? 'map_donghai'
        : mapId === 'dayanta'
        ? 'map_dayanta'
        : mapId === 'tiangong'
        ? 'map_tiangong'
        : mapId === 'longgong'
        ? 'map_longgong'
        : mapId === 'huaguoshan'
        ? 'map_huaguoshan'
        : 'map_difu';
    const bgTex = this.textures.get(bgKey) ?? this.textures.get('battle_bg_changan') ?? this.textures.get('map_changan');
    if (bgTex) {
      this.bleedBgSprite = new Sprite(bgTex);
      this.bleedBgSprite.tint = 0xc5b29e;
      this.bleedBgSprite.filters = [new BlurFilter({ strength: 12, quality: 3 })];
      this.bleedShade = new Graphics();
      this.bleedLayer.addChild(this.bleedBgSprite, this.bleedShade);

      const bg = new Sprite(bgTex);
      bg.width = STAGE_W;
      bg.height = STAGE_H;
      this.bgLayer.addChild(bg);

      const seamBlend = new Graphics();
      for (let i = 0; i < 9; i++) {
        const bandH = 4;
        const a = Math.pow((9 - i) / 9, 1.7) * 0.42;
        seamBlend.rect(0, i * bandH, STAGE_W, bandH).fill({ color: 0x171011, alpha: a });
        seamBlend.rect(0, STAGE_H - (i + 1) * bandH, STAGE_W, bandH).fill({ color: 0x171011, alpha: a });
      }
      // Subtle translucent dark-lacquer corner depth framing (keeps central courtyard sunlit while anchoring HUD!)
      seamBlend.circle(0, 0, 190).fill({ color: 0x120b0d, alpha: 0.22 });
      seamBlend.circle(STAGE_W, 0, 190).fill({ color: 0x120b0d, alpha: 0.22 });
      seamBlend.circle(0, STAGE_H, 180).fill({ color: 0x120b0d, alpha: 0.2 });
      seamBlend.circle(STAGE_W, STAGE_H, 180).fill({ color: 0x120b0d, alpha: 0.2 });
      this.bgLayer.addChild(seamBlend);
      this.layoutViewport();
    }

    if (mapId === 'changan') {
      this.setupChanganMap();
      this.spawnSquadTrain(state, 708, 438);
    } else if (mapId === 'donghai') {
      this.setupDonghaiMap();
      this.spawnSquadTrain(state, 930, 325);
    } else if (mapId === 'dayanta') {
      this.setupDayantaMap();
      this.spawnSquadTrain(state, 360, 480);
    } else if (mapId === 'tiangong') {
      this.setupTiangongMap();
      this.spawnSquadTrain(state, 565, 565);
    } else if (mapId === 'longgong') {
      this.setupLonggongMap();
      this.spawnSquadTrain(state, 585, 565);
    } else if (mapId === 'huaguoshan') {
      this.setupHuaguoshanMap();
      this.spawnSquadTrain(state, 585, 565);
    } else {
      this.setupDifuMap();
      this.spawnSquadTrain(state, 365, 515);
    }

    // Spawn Active 10-Ring Zhuagui Target Ghost if it belongs to this map!
    if (mapId === 'changan' || mapId === 'tiangong' || mapId === 'huaguoshan' || mapId === 'donghai') {
      const craneCount = mapId === 'tiangong' ? 3 : 2;
      for (let ci = 0; ci < craneCount; ci++) {
        const dir: 1 | -1 = ci % 2 === 0 ? 1 : -1;
        const cg = new Graphics();
        const startX = dir > 0 ? 180 + ci * 360 : 1080 - ci * 320;
        const baseY = 78 + ci * 44;
        const node: SkyCraneNode = {
          g: cg,
          x: startX,
          y: baseY,
          vx: dir * (22 + ci * 6),
          baseY,
          flapPhase: ci * 2.1,
          flapSpeed: 4.8 + ci * 0.5,
          scale: 0.72 + (ci % 2) * 0.16,
          dir,
        };
        this.drawSkyCrane(node);
        this.fxLayer.addChild(cg);
        this.skyCranes.push(node);
      }
    }
    if (mapId === 'changan' || mapId === 'longgong' || mapId === 'donghai') {
      // Gracefully undulating crimson-gold & calico Tang Koi / Sea-Dragon Fish swimming in realm waters!
      const koiSpecs: Array<[number, number, number, number, number, number, number, number]> =
        mapId === 'changan'
          ? [
              [855, 650, 44, 16, 0.34, 0xd94836, 0xfff5e0, 1.05],
              [905, 636, 36, 13, -0.28, 0xf2b84b, 0xc93828, 0.92],
              [820, 666, 32, 11, 0.25, 0xfff3de, 0xd94836, 0.85],
            ]
          : mapId === 'longgong'
          ? [
              [310, 290, 56, 22, 0.32, 0xf6dc96, 0x5cc4e8, 1.15],
              [960, 505, 48, 18, -0.26, 0x6ee7b7, 0xfef08a, 1.02],
              [520, 625, 52, 18, 0.24, 0xf4a261, 0xfff3de, 0.96],
            ]
          : [
              [175, 455, 48, 22, 0.3, 0xf2b84b, 0xfff5e0, 1.0],
              [265, 575, 44, 18, -0.24, 0x6cb8dc, 0xf6dc96, 0.92],
            ];
      koiSpecs.forEach(([cx, cy, rx, ry, spd, bodyColor, spotColor, sc], idx) => {
        const kg = new Graphics();
        const kNode: CanalKoiNode = {
          g: kg,
          cx,
          cy,
          rx,
          ry,
          angle: idx * 2.1,
          speed: spd,
          tailPhase: idx * 1.7,
          bodyColor,
          spotColor,
          scale: sc,
        };
        this.drawCanalKoi(kNode);
        this.decalLayer.addChild(kg);
        this.canalKoi.push(kNode);
      });
    }
    if (state.zhuaguiTask && state.zhuaguiTask.mapId === mapId) {
      this.spawnZhuaguiQuestGhost(state.zhuaguiTask);
    }

    // Spawn Active Chang'an Escort Bureau Delivery Beacon if it belongs to this map!
    if (state.escortTask && state.escortTask.targetMap === mapId) {
      this.spawnEscortDeliveryStation(state.escortTask.x, state.escortTask.y, state.escortTask.receiverName, state.escortTask.tier === 'gold');
    }

    // Spawn Active Chang'an Bandit Raiders cleanly in open plaza lanes (preventing overlap with NPCs even on older saves!)
    if (mapId === 'changan' && state.banditRaid?.active && state.banditRaid.raiders.length > 0) {
      const safeSlots: Array<[number, number]> = [
        [452, 326],
        [838, 502],
        [635, 344],
      ];
      state.banditRaid.raiders.forEach((r, idx) => {
        const sp = PET_SPECIES[r.speciesId] ?? PET_SPECIES.guiwang;
        const [rx, ry] = safeSlots[idx % safeSlots.length];
        const mob: RoamingMob = {
          id: `raid_${r.id}`,
          encounterId: 'bandit_raider',
          raiderId: r.id,
          name: r.name,
          levelTag: '红警强盗 · 点击清剿',
          spriteKey: sp.spriteKey,
          isBoss: Boolean(r.isBoss),
          isQuestTarget: true,
          homeX: rx,
          homeY: ry,
          x: rx,
          y: ry,
          targetX: rx,
          targetY: ry,
          waitTimer: 99,
          facing: rx > 640 ? 1 : -1,
          bobPhase: Math.random() * 6,
        };
        this.mobs.push(mob);
        this.createMobEntity(mob);
      });
    }

    // Spawn Active 12 Chinese Zodiac Star Spirit descending on the 2.5D map!
    if (state.activeZodiacIndex) {
      const zd = ZODIAC_SPIRITS.find((z) => z.index === state.activeZodiacIndex);
      if (zd) {
        const sp = PET_SPECIES[zd.speciesId] ?? PET_SPECIES.qilin;
        const mob: RoamingMob = {
          id: `zodiac_${zd.index}`,
          encounterId: 'zodiac_spirit',
          name: `天降生肖 · ${zd.name}`,
          levelTag: `${zd.title} · 点击斩星`,
          spriteKey: sp.spriteKey,
          isBoss: true,
          isQuestTarget: true,
          homeX: 830,
          homeY: 325,
          x: 830,
          y: 325,
          targetX: 830,
          targetY: 325,
          waitTimer: 99,
          facing: -1,
          bobPhase: 1.2,
        };
        this.mobs.push(mob);
        this.createMobEntity(mob);
      }
    }

    // Spawn 2 clickable sparkling Golden Treasure Chests on wild maps!
    if (mapId !== 'changan') {
      this.spawnWildGoldenChests(mapId);
    }

    this.rebuildAtmosphereOverlay();
    this.showRealmTitleCard(mapId);

    const arrivalLeader = this.members[0];
    if (arrivalLeader) {
      this.spawnClickRipple(arrivalLeader.x, arrivalLeader.y + 4, 0x63cfa7);
    }

    this.onCoordUpdate?.(
      this.currentMap,
      Math.round((this.members[0]?.x ?? 640) / 4),
      Math.round((STAGE_H - (this.members[0]?.y ?? 420)) / 4)
    );
  }

  private spawnZhuaguiQuestGhost(task: ZhuaguiTask): void {
    const sp = PET_SPECIES[task.speciesId] ?? PET_SPECIES.guiwang;
    const mob: RoamingMob = {
      id: 'zhuagui_quest_target',
      encounterId: 'zhuagui',
      zhuaguiTask: task,
      name: `【抓鬼${task.ring}/10】${task.ghostName}`,
      levelTag: task.ghostTraitLabel.slice(0, 18),
      spriteKey: sp.spriteKey,
      isBoss: true,
      isQuestTarget: true,
      homeX: task.x,
      homeY: task.y,
      x: task.x,
      y: task.y,
      targetX: task.x,
      targetY: task.y,
      waitTimer: 99,
      facing: 1,
      bobPhase: 0.1,
    };
    this.mobs.push(mob);
    this.createMobEntity(mob);
  }

  autoNavigateToZhuaguiGhost(): boolean {
    const qMob = this.mobs.find((m) => m.isQuestTarget && m.zhuaguiTask);
    if (!qMob || !qMob.zhuaguiTask) return false;
    this.commandWalkTo(qMob.x, qMob.y + 18, {
      type: 'start_battle',
      encounterId: 'zhuagui',
      zhuaguiTask: qMob.zhuaguiTask,
    });
    return true;
  }

  autoNavigateToBanditRaider(): boolean {
    const rMob = this.mobs.find((m) => Boolean(m.raiderId));
    if (!rMob || !rMob.raiderId) return false;
    this.commandWalkTo(rMob.x, rMob.y + 18, {
      type: 'start_battle',
      encounterId: 'bandit_raider',
      raiderId: rMob.raiderId,
    });
    return true;
  }

  private setupChanganMap(): void {
    const bagua = new Graphics();
    bagua.x = 1112;
    bagua.y = 268;
    bagua.circle(0, 0, 52).stroke({ color: 0xe8c370, width: 1.8, alpha: 0.45 });
    bagua.circle(0, 0, 38).stroke({ color: 0xd495e0, width: 1.3, alpha: 0.36 });
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      bagua.moveTo(Math.cos(a) * 38, Math.sin(a) * 38).lineTo(Math.cos(a) * 52, Math.sin(a) * 52).stroke({ color: 0xe8c370, width: 1.6, alpha: 0.52 });
    }
    bagua.scale.set(1, 0.56);
    this.decalLayer.addChild(bagua);
    this.baguaSpinGraphic = bagua;

    // Subtle stationary carved '丹' seal inlaid inside Chang'an's Alchemy Bagua
    const baguaSeal = new Text({
      text: '丹',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 22,
        fontWeight: '900',
        fill: '#e8c370',
      }),
    });
    baguaSeal.anchor.set(0.5);
    baguaSeal.x = 1112;
    baguaSeal.y = 268;
    baguaSeal.scale.set(1.1, 0.56);
    baguaSeal.alpha = 0.34;
    this.decalLayer.addChild(baguaSeal);

    // Subtle Blacksmith furnace mouth rising embers (长安铁炉炉火)
    for (const [fx, fy] of [[236, 250], [248, 244]] as Array<[number, number]>) {
      const fg = new Graphics();
      fg.poly([0, -3.5, 2.4, 0, 0, 3.5, -2.4, 0]).fill({ color: 0xf6dc96, alpha: 0.72 });
      fg.circle(0, 0, 5.5).fill({ color: 0xe67b35, alpha: 0.22 });
      fg.x = fx;
      fg.y = fy;
      this.fxLayer.addChild(fg);
      this.realmProps.push({ g: fg, kind: 'incense', baseX: fx, baseY: fy, vx: 0, phase: Math.random() * 6, speed: 2.1 + Math.random() * 0.6, range: 7 });
    }

    // Living 2.5D Chang'an Architectural Lighting & Water Shimmer anchored to real map landmarks!
    const lanternSpots: Array<[number, number, number, number]> = [
      [240, 248, 42, 0xe67b35], // Blacksmith glowing furnace mouth
      [228, 502, 24, 0xe8a848], // Teahouse eaves lantern 1
      [284, 524, 24, 0xe8a848], // Teahouse eaves lantern 2
      [362, 542, 24, 0xc93b2f], // Teahouse gate red lantern
      [682, 218, 22, 0xe8a848], // Palace steps stone lantern
      [1112, 246, 30, 0xf6dc96], // Alchemy cauldron warm shimmer
    ];
    for (const [lx, ly, rad, col] of lanternSpots) {
      const glow = new Graphics();
      glow.x = lx;
      glow.y = ly;
      glow.circle(0, 0, rad).fill({ color: col, alpha: 0.22 });
      glow.circle(0, 0, rad * 0.48).fill({ color: 0xfff3c4, alpha: 0.26 });
      this.decalLayer.addChild(glow);
      this.livingGlows.push({
        g: glow,
        baseAlpha: 0.58,
        speed: 2.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        nightBoost: 0.42,
      });
    }

    // Subtle sunlit diagonal sunbeams across Chang'an marble courtyard (dynamically tinted by day/sunset/night!)
    const sunShafts = new Graphics();
    sunShafts.poly([420, 0, 560, 0, 320, 440, 170, 440]).fill({ color: 0xfff3c4, alpha: 0.045 });
    sunShafts.poly([760, 0, 880, 0, 620, 470, 490, 470]).fill({ color: 0xfff3c4, alpha: 0.04 });
    this.decalLayer.addChild(sunShafts);
    this.sunShaftsGraphic = sunShafts;

    // Floating peach-ivory & antique-gold lotus petals drifting over Chang'an emerald canal!
    const canalPetals: Array<[number, number, number]> = [
      [810, 646, 0xf8d4cc], [872, 654, 0xf6dc96], [938, 620, 0xfbe5de], [1054, 588, 0xf8d4cc], [1135, 558, 0xf6dc96], [1188, 526, 0xfbe5de],
    ];
    for (const [px, py, pCol] of canalPetals) {
      const pg = new Graphics();
      pg.ellipse(0, 0, 4.6, 2.3).fill({ color: pCol, alpha: 0.78 });
      pg.ellipse(2, -0.8, 2.8, 1.5).fill({ color: 0xfff9f0, alpha: 0.65 });
      pg.x = px;
      pg.y = py;
      this.decalLayer.addChild(pg);
      this.realmProps.push({ g: pg, kind: 'petal', baseX: px, baseY: py, vx: -7 - Math.random() * 5, phase: Math.random() * 6, speed: 1.2 + Math.random() * 0.5, range: 22 });
    }

    // Living Chang'an NPC landmark accents (alchemy Bagua wisps & Fortune Boy golden glints!)
    for (const [lx, ly, col] of [[966, 336, 0xd489c5], [992, 344, 0xf6dc96], [608, 578, 0xf6dc96], [632, 208, 0xe8c370]] as Array<[number, number, number]>) {
      const ng = new Graphics();
      ng.circle(0, 0, 7).fill({ color: col, alpha: 0.16 });
      ng.circle(0, 0, 2.8).fill({ color: 0xfff8dc, alpha: 0.85 });
      ng.x = lx;
      ng.y = ly;
      this.fxLayer.addChild(ng);
      this.realmProps.push({ g: ng, kind: 'lantern', baseX: lx, baseY: ly, vx: 0, phase: Math.random() * 6, speed: 2.1 + Math.random() * 0.6, range: 8 });
    }
    // Delicate swaying crimson-gold Tang lantern silk tassels beneath Chang'an eaves (朱金灯穗)
    for (const [tx, ty] of [[228, 514], [284, 536], [362, 554], [682, 230]] as Array<[number, number]>) {
      const tg = new Graphics();
      tg.moveTo(0, 0).lineTo(0, 14).stroke({ color: 0xc93b2f, width: 2.4, alpha: 0.72, cap: 'round' });
      tg.moveTo(0, 10).lineTo(0, 16).stroke({ color: 0xf6dc96, width: 1.4, alpha: 0.82, cap: 'round' });
      tg.x = tx;
      tg.y = ty;
      this.fxLayer.addChild(tg);
      this.realmProps.push({ g: tg, kind: 'sway', baseX: tx, baseY: ty, vx: 0, phase: Math.random() * 6, speed: 2.1 + Math.random() * 0.5, range: 0.18 });
    }

    // Gentle rising Chang'an Blacksmith Forge warm chimney wisps (铁匠铺炊烟暖意)
    for (const [fx, fy] of [[242, 214], [254, 208]] as Array<[number, number]>) {
      const fg = new Graphics();
      fg.moveTo(0, 0).bezierCurveTo(-8, -14, 10, -28, -5, -44).stroke({ color: 0xf4e4c8, width: 3.0, alpha: 0.2, cap: 'round' });
      fg.moveTo(2, -4).bezierCurveTo(8, -18, -6, -32, 5, -48).stroke({ color: 0xf6dc96, width: 1.5, alpha: 0.16, cap: 'round' });
      fg.x = fx;
      fg.y = fy;
      this.fxLayer.addChild(fg);
      this.realmProps.push({ g: fg, kind: 'incense', baseX: fx, baseY: fy, vx: 0, phase: Math.random() * 6, speed: 1.4 + Math.random() * 0.4, range: 8 });
    }

    // Animated Jade Canal Water Glints & Concentric Lotus Ripples (bottom-right canal of map_changan.png)
    const canalGlints: Array<[number, number]> = [
      [790, 635], [848, 658], [912, 626], [1075, 578], [1142, 552], [1195, 522], [1222, 488],
    ];
    for (const [wx, wy] of canalGlints) {
      const wg = new Graphics();
      wg.ellipse(0, 0, 14, 3).fill({ color: 0xe6f9f5, alpha: 0.42 });
      wg.x = wx;
      wg.y = wy;
      this.decalLayer.addChild(wg);
      this.waterGlints.push({
        g: wg,
        baseX: wx,
        baseY: wy,
        phase: Math.random() * Math.PI * 2,
        speed: 1.5 + Math.random() * 0.9,
      });
    }
    for (const [rx, ry, ph] of [[868, 646, 0.2], [1118, 566, 0.72]] as Array<[number, number, number]>) {
      const rg = new Graphics();
      rg.ellipse(0, 0, 22, 8).stroke({ color: 0xe6f9f5, width: 1.3, alpha: 0.46 });
      rg.ellipse(0, 0, 11, 4).stroke({ color: 0xf6dc96, width: 1.0, alpha: 0.34 });
      rg.x = rx;
      rg.y = ry;
      this.decalLayer.addChild(rg);
      this.realmProps.push({ g: rg, kind: 'ripple', baseX: rx, baseY: ry, vx: 0, phase: ph, speed: 0.42, range: 1 });
    }

    this.npcs = [
      {
        id: 'zhongkui',
        name: '钟馗天师',
        titleTag: '十环抓鬼 · 副本',
        tagColor: '#f5dc96',
        spriteKey: 'npc_zhongkui',
        x: 632,
        y: 258,
        scale: 0.42,
        facing: 1,
        quotes: ['十环抓鬼重赏，第十环必掉高兽决或150军火！', '少侠五开神勇，快去清剿野外妖鬼！'],
        action: { type: 'open_modal', modal: 'quests' },
        bobPhase: 0.2,
      },
      {
        id: 'blacksmith',
        name: '长安打铁匠',
        titleTag: '军火打造 · 鉴定',
        tagColor: '#f3c284',
        spriteKey: 'npc_blacksmith',
        x: 318,
        y: 328,
        scale: 0.42,
        facing: 1,
        quotes: ['今日炉火正旺，十连强化打造必出无级别！', '给五开全员换上双蓝字罗汉晶清吧！'],
        action: { type: 'open_modal', modal: 'forge' },
        bobPhase: 1.4,
      },
      {
        id: 'alchemy_fairy',
        name: '炼妖仙子',
        titleTag: '八卦炼妖 · 打书',
        tagColor: '#e8b6f2',
        spriteKey: 'npc_fairy',
        x: 966,
        y: 368,
        scale: 0.42,
        facing: 1,
        quotes: ['先用便宜蓝书垫掉必带，翻页神宠就在眼前！', '新到了烈焰凤凰与法防龙龟胚子，快来合宠~'],
        action: { type: 'open_modal', modal: 'alchemy' },
        bobPhase: 2.6,
      },
      {
        id: 'treasure_broker',
        name: '店小二',
        titleTag: '藏宝图 · 豪宅',
        tagColor: '#86d9ad',
        spriteKey: this.textures.has('npc_innkeeper') ? 'npc_innkeeper' : 'npc_taibai',
        x: 254,
        y: 566,
        scale: 0.41,
        facing: 1,
        quotes: ['客官，点我直接触发藏宝图，小心挖塌宝宝幼儿园哦！', '高级藏宝图能挖出高级必杀与150强化装备！'],
        action: { type: 'open_modal', modal: 'treasure' },
        bobPhase: 3.8,
      },
      {
        id: 'ghost_merchant',
        name: '鬼市阿织',
        titleTag: '长安鬼市 · 捡漏',
        tagColor: '#e8b6f2',
        spriteKey: 'npc_ghostmerchant',
        x: 808,
        y: 266,
        scale: 0.41,
        facing: 1,
        quotes: ['五折高级兽决与变异谛听盲盒刚到货，手慢无哦~', '长安鬼市每轮必出一件稀世军火或特赦令牌！'],
        action: { type: 'open_modal', modal: 'ghostmarket' },
        bobPhase: 4.4,
      },
      {
        id: 'fortune_boy',
        name: '财神童子',
        titleTag: '财神撒宝 · 领元宝',
        tagColor: '#f5dc96',
        spriteKey: this.textures.has('npc_fortunegod') ? 'npc_fortunegod' : 'pet_paopao',
        x: 608,
        y: 616,
        scale: 0.37,
        facing: 1,
        quotes: ['恭喜发财！点我立降漫天烟花与金元宝银两！', '招财进宝，五开大吉！'],
        action: { type: 'fortune_boy' },
        bobPhase: 5.1,
      },
    ];

    for (const npc of this.npcs) this.createNpcEntity(npc);

    this.portals = [
      {
        id: 'to_donghai',
        label: '传送阵 · 前往东海湾',
        x: 992,
        y: 582,
        targetMap: 'donghai',
      },
    ];
    for (const p of this.portals) this.createPortalEntity(p);
  }

  private setupDonghaiMap(): void {
    // Living coastal ocean sun-glints & sandy shore warmth
    for (const [wx, wy] of [[240, 260], [360, 220], [520, 190], [180, 390], [280, 480], [430, 560], [740, 610]] as Array<[number, number]>) {
      const wg = new Graphics();
      wg.ellipse(0, 0, 18, 3.2).fill({ color: 0xe6f8ff, alpha: 0.44 });
      wg.x = wx;
      wg.y = wy;
      this.decalLayer.addChild(wg);
      this.waterGlints.push({ g: wg, baseX: wx, baseY: wy, phase: Math.random() * Math.PI * 2, speed: 1.7 + Math.random() * 0.8 });
    }
    // Gentle rhythmic white shoreline surf foam arcs along East Sea Bay
    for (const [sx, sy, rw] of [[260, 345, 42], [350, 455, 48], [465, 550, 44], [610, 608, 40]] as Array<[number, number, number]>) {
      const sg = new Graphics();
      sg.moveTo(-rw, 0).quadraticCurveTo(0, -8, rw, 0).stroke({ color: 0xf4fbff, width: 3.2, alpha: 0.42, cap: 'round' });
      sg.moveTo(-rw * 0.72, 5).quadraticCurveTo(0, -2, rw * 0.72, 5).stroke({ color: 0xbce6ff, width: 1.8, alpha: 0.3, cap: 'round' });
      sg.x = sx;
      sg.y = sy;
      this.decalLayer.addChild(sg);
      this.realmProps.push({ g: sg, kind: 'surf', baseX: sx, baseY: sy, vx: 0, phase: Math.random() * 6, speed: 1.5 + Math.random() * 0.4, range: 7 });
    }
    // Concentric coastal water surface ripples
    for (const [rx, ry, ph] of [[212, 415, 0.15], [312, 518, 0.62]] as Array<[number, number, number]>) {
      const rg = new Graphics();
      rg.ellipse(0, 0, 26, 9).stroke({ color: 0xe6f9ff, width: 1.4, alpha: 0.46 });
      rg.ellipse(0, 0, 14, 5).stroke({ color: 0xf6dc96, width: 1.0, alpha: 0.3 });
      rg.x = rx;
      rg.y = ry;
      this.decalLayer.addChild(rg);
      this.realmProps.push({ g: rg, kind: 'ripple', baseX: rx, baseY: ry, vx: 0, phase: ph, speed: 0.4, range: 1 });
    }
    // Sunlit eastern shore pearl-shell glints along Donghai sandy bay
    for (const [gx, gy, col] of [[685, 425, 0xf6dc96], [835, 385, 0xfff3cf], [925, 488, 0x8ecae6], [760, 540, 0xf6dc96]] as Array<[number, number, number]>) {
      const gg = new Graphics();
      gg.circle(0, 0, 6.5).fill({ color: col, alpha: 0.14 });
      gg.poly([0, -3.5, 1.8, 0, 0, 3.5, -1.8, 0]).fill({ color: 0xfff8e6, alpha: 0.85 });
      gg.x = gx;
      gg.y = gy;
      this.fxLayer.addChild(gg);
      this.realmProps.push({ g: gg, kind: 'lantern', baseX: gx, baseY: gy, vx: 0, phase: Math.random() * 6, speed: 2.0 + Math.random() * 0.5, range: 4 });
    }
    // Gently swaying coastal celadon reeds & shore sea-grass fronds (东海碧芦)
    for (const [rx, ry, h] of [[148, 632, 46], [178, 654, 38], [1072, 628, 48], [1106, 646, 40]] as Array<[number, number, number]>) {
      const rg = new Graphics();
      rg.moveTo(0, 0).bezierCurveTo(-7, -h * 0.4, 8, -h * 0.72, -2, -h).stroke({ color: 0x46b28a, width: 3.2, alpha: 0.42, cap: 'round' });
      rg.moveTo(5, 0).bezierCurveTo(10, -h * 0.35, -3, -h * 0.65, 6, -h * 0.82).stroke({ color: 0x79ccb0, width: 2.2, alpha: 0.36, cap: 'round' });
      rg.circle(-2, -h, 2.2).fill({ color: 0xf6dc96, alpha: 0.55 });
      rg.x = rx;
      rg.y = ry;
      this.fxLayer.addChild(rg);
      this.realmProps.push({ g: rg, kind: 'sway', baseX: rx, baseY: ry, vx: 0, phase: Math.random() * 6, speed: 1.65 + Math.random() * 0.4, range: 0.17 });
    }
    this.portals = [
      { id: 'to_changan', label: '返回长安城', x: 992, y: 268, targetMap: 'changan' },
      { id: 'to_dayanta', label: '前往大雁塔', x: 985, y: 580, targetMap: 'dayanta' },
      { id: 'to_longgong', label: '潜入海底 · 东海龙宫', x: 255, y: 545, targetMap: 'longgong' },
    ];
    for (const p of this.portals) this.createPortalEntity(p);

    this.mobs = [
      {
        id: 'mob_donghai',
        encounterId: 'donghai',
        name: '海湾龟长老',
        levelTag: '★ 东海湾 · 可抓大海龟/泡泡',
        spriteKey: 'pet_dahai',
        homeX: 425,
        homeY: 328,
        x: 425,
        y: 328,
        targetX: 425,
        targetY: 328,
        waitTimer: 1.5,
        facing: 1,
        bobPhase: 0.4,
      },
      {
        id: 'mob_paopao_wild',
        encounterId: 'donghai',
        name: '野生祥瑞泡泡',
        levelTag: '★ 稀有泡泡 · 捕捉圣地',
        spriteKey: 'pet_paopao',
        homeX: 520,
        homeY: 515,
        x: 520,
        y: 515,
        targetX: 520,
        targetY: 515,
        waitTimer: 2.0,
        facing: 1,
        bobPhase: 1.2,
      },
      {
        id: 'mob_pet_hunt',
        encounterId: 'pet_hunt',
        name: '海滨妖灵胚子群',
        levelTag: '★★ 抓胚子 · 吸血鬼/画魂',
        spriteKey: 'pet_huayao',
        homeX: 680,
        homeY: 345,
        x: 680,
        y: 345,
        targetX: 680,
        targetY: 345,
        waitTimer: 2.2,
        facing: -1,
        bobPhase: 1.8,
      },
    ];
    for (const m of this.mobs) this.createMobEntity(m);
  }

  private setupDayantaMap(): void {
    // Warm flickering pagoda eaves lanterns & golden temple sun-shafts
    const shafts = new Graphics();
    shafts.poly([300, 0, 460, 0, 220, 460, 80, 460]).fill({ color: 0xffe9b0, alpha: 0.05 });
    shafts.poly([820, 0, 960, 0, 740, 470, 610, 470]).fill({ color: 0xffe9b0, alpha: 0.045 });
    this.decalLayer.addChild(shafts);
    this.sunShaftsGraphic = shafts;
    for (const [lx, ly, rad] of [[310, 240, 32], [640, 195, 38], [970, 250, 32], [440, 480, 28], [840, 490, 28]] as Array<[number, number, number]>) {
      const g = new Graphics();
      g.x = lx;
      g.y = ly;
      g.circle(0, 0, rad).fill({ color: 0xe8a848, alpha: 0.22 });
      g.circle(0, 0, rad * 0.45).fill({ color: 0xfff3c4, alpha: 0.28 });
      this.decalLayer.addChild(g);
      this.livingGlows.push({ g, baseAlpha: 0.62, speed: 2.5 + Math.random(), phase: Math.random() * 6, nightBoost: 0.35 });
    }
    // Gentle rising pagoda temple incense wisps (古刹青烟)
    for (const [ix, iy] of [[342, 412], [640, 285], [938, 418], [520, 472]] as Array<[number, number]>) {
      const ig = new Graphics();
      ig.moveTo(0, 0).bezierCurveTo(-10, -18, 12, -36, -6, -58).stroke({ color: 0xf5ead2, width: 3.4, alpha: 0.22, cap: 'round' });
      ig.moveTo(2, -6).bezierCurveTo(10, -24, -8, -42, 6, -64).stroke({ color: 0xf6dc96, width: 1.8, alpha: 0.16, cap: 'round' });
      ig.x = ix;
      ig.y = iy;
      this.fxLayer.addChild(ig);
      this.realmProps.push({ g: ig, kind: 'incense', baseX: ix, baseY: iy, vx: 0, phase: Math.random() * 6, speed: 1.3 + Math.random() * 0.5, range: 9 });
    }
    // Floating gilded pagoda lotus-lantern halos flanking temple stairs (宝刹佛灯)
    for (const [bx, by] of [[296, 368], [640, 236], [984, 372]] as Array<[number, number]>) {
      const bg = new Graphics();
      bg.circle(0, 0, 12).fill({ color: 0xe8c370, alpha: 0.18 });
      bg.poly([0, -6, 4, 0, 0, 6, -4, 0]).fill({ color: 0xf6dc96, alpha: 0.78 });
      bg.circle(0, 0, 2.2).fill({ color: 0xfff8e6, alpha: 0.92 });
      bg.x = bx;
      bg.y = by;
      this.fxLayer.addChild(bg);
      this.realmProps.push({ g: bg, kind: 'lantern', baseX: bx, baseY: by, vx: 0, phase: Math.random() * 6, speed: 1.5 + Math.random() * 0.4, range: 6 });
    }
    this.portals = [
      { id: 'to_changan', label: '返回长安城', x: 255, y: 555, targetMap: 'changan' },
      { id: 'to_difu', label: '前往幽冥地府', x: 1010, y: 555, targetMap: 'difu' },
      { id: 'to_tiangong', label: '登南天门 · 天宫仙境', x: 640, y: 215, targetMap: 'tiangong' },
    ];
    for (const p of this.portals) this.createPortalEntity(p);

    this.mobs = [
      {
        id: 'mob_tower_phoenix',
        encounterId: 'pet_hunt',
        name: '镇塔烈焰凤凰',
        levelTag: '★★ 可抓凤凰/画魂/童子',
        spriteKey: 'pet_fenghuang',
        homeX: 455,
        homeY: 325,
        x: 455,
        y: 325,
        targetX: 455,
        targetY: 325,
        waitTimer: 1.8,
        facing: 1,
        bobPhase: 0.7,
      },
      {
        id: 'mob_tower_boss',
        encounterId: 'dayanta',
        name: '大雁塔镇塔妖王',
        levelTag: '★★★★ 大雁塔 · 高兽决/130军火',
        spriteKey: 'pet_boss_guiwang',
        isBoss: true,
        homeX: 680,
        homeY: 345,
        x: 680,
        y: 345,
        targetX: 680,
        targetY: 345,
        waitTimer: 2.1,
        facing: -1,
        bobPhase: 2.0,
      },
      {
        id: 'mob_tower_guard',
        encounterId: 'dayanta',
        name: '红莲护法巡哨',
        levelTag: '★★★★ 高额银两/强化石',
        spriteKey: 'pet_tongzi',
        homeX: 830,
        homeY: 450,
        x: 830,
        y: 450,
        targetX: 830,
        targetY: 450,
        waitTimer: 1.5,
        facing: -1,
        bobPhase: 3.1,
      },
      {
        id: 'mob_tiangong_monkey',
        encounterId: 'tiangong',
        name: '齐天灵猴 · 试炼使',
        levelTag: '★★★★★ 大闹天宫 · 抓九尾灵狐',
        spriteKey: 'pet_sunwukong',
        isBoss: true,
        homeX: 865,
        homeY: 285,
        x: 865,
        y: 285,
        targetX: 865,
        targetY: 285,
        waitTimer: 2.4,
        facing: -1,
        bobPhase: 1.5,
      },
    ];
    for (const m of this.mobs) this.createMobEntity(m);
  }

  private setupDifuMap(): void {
    // Eerie celadon-jade & xuan-plum underworld ghost-lantern glow pools
    for (const [lx, ly, col] of [[300, 260, 0x46b28a], [640, 220, 0xb876c4], [960, 280, 0x46b28a], [450, 510, 0x6cb4d8], [830, 510, 0xd489c5]] as Array<[number, number, number]>) {
      const g = new Graphics();
      g.x = lx;
      g.y = ly;
      g.ellipse(0, 0, 42, 18).fill({ color: col, alpha: 0.22 });
      g.ellipse(0, 0, 18, 8).fill({ color: 0xf0fdfa, alpha: 0.26 });
      this.decalLayer.addChild(g);
      this.livingGlows.push({ g, baseAlpha: 0.64, speed: 2.1 + Math.random(), phase: Math.random() * 6, nightBoost: 0.28 });
    }
    // Swaying celadon-jade underworld soul lanterns along stone bridge & embankments (幽冥鬼火)
    for (const [sx, sy, col] of [[285, 390, 0x63cfa7], [465, 290, 0xd489c5], [790, 315, 0x63cfa7], [995, 425, 0x8ecae6], [615, 515, 0x63cfa7]] as Array<[number, number, number]>) {
      const sg = new Graphics();
      sg.circle(0, 0, 13).fill({ color: col, alpha: 0.16 });
      sg.circle(0, 0, 6).fill({ color: col, alpha: 0.42 });
      sg.circle(0, 0, 2.6).fill({ color: 0xf0fdfa, alpha: 0.92 });
      sg.x = sx;
      sg.y = sy;
      this.fxLayer.addChild(sg);
      this.realmProps.push({ g: sg, kind: 'lantern', baseX: sx, baseY: sy, vx: 0, phase: Math.random() * 6, speed: 1.8 + Math.random() * 0.7, range: 11 });
    }
    // Slow-drifting pale celadon-indigo underworld mist wisps over Naihe Bridge (黄泉幽雾)
    for (const [mx, my, rw, rh, vx] of [[210, 560, 88, 18, 11], [660, 610, 96, 20, -10], [980, 490, 82, 16, 9], [390, 235, 76, 15, -8]] as Array<[number, number, number, number, number]>) {
      const mg = new Graphics();
      mg.ellipse(0, 0, rw, rh).fill({ color: 0x63cfa7, alpha: 0.075 });
      mg.ellipse(rw * 0.3, -3, rw * 0.56, rh * 0.65).fill({ color: 0xcfe9f5, alpha: 0.06 });
      mg.x = mx;
      mg.y = my;
      this.fxLayer.addChild(mg);
      this.realmProps.push({ g: mg, kind: 'cloud', baseX: mx, baseY: my, vx, phase: Math.random() * 6, speed: 0.65, range: 5 });
    }
    // Shimmering underworld ghost-lantern reflections rippling on Naihe river water (奈何碧波倒影)
    for (const [rx, ry, col] of [[265, 622, 0x63cfa7], [430, 608, 0xd489c5], [645, 632, 0x63cfa7], [835, 612, 0x8ecae6]] as Array<[number, number, number]>) {
      const rg = new Graphics();
      rg.ellipse(0, 0, 20, 3.6).fill({ color: col, alpha: 0.34 });
      rg.ellipse(0, 0, 9, 1.8).fill({ color: 0xf0fdfa, alpha: 0.36 });
      rg.x = rx;
      rg.y = ry;
      this.decalLayer.addChild(rg);
      this.waterGlints.push({ g: rg, baseX: rx, baseY: ry, phase: Math.random() * 6, speed: 1.35 + Math.random() * 0.55 });
    }
    this.portals = [
      { id: 'to_changan', label: '返回长安城', x: 245, y: 545, targetMap: 'changan' },
      { id: 'to_dayanta', label: '返回大雁塔', x: 1005, y: 555, targetMap: 'dayanta' },
    ];
    for (const p of this.portals) this.createPortalEntity(p);

    this.mobs = [
      {
        id: 'mob_difu_vampy',
        encounterId: 'pet_hunt',
        name: '幽冥吸血鬼群',
        levelTag: '★★ 炼妖圣地 · 抓多技胚子',
        spriteKey: 'pet_vampy',
        homeX: 495,
        homeY: 335,
        x: 495,
        y: 335,
        targetX: 495,
        targetY: 335,
        waitTimer: 1.6,
        facing: 1,
        bobPhase: 0.9,
      },
      {
        id: 'mob_difu_turtle',
        encounterId: 'zhuagui',
        name: '奈何玄武龙龟',
        levelTag: '★★★ 法防胚子 · 抓鬼重赏',
        spriteKey: 'pet_longgui',
        homeX: 655,
        homeY: 278,
        x: 655,
        y: 278,
        targetX: 655,
        targetY: 278,
        waitTimer: 2.3,
        facing: -1,
        bobPhase: 2.2,
      },
      {
        id: 'mob_difu_disha',
        encounterId: 'disha',
        name: '天罡地煞 · 地魁星',
        levelTag: '★★★★★ 地煞星 · 150军火',
        spriteKey: 'pet_boss_guiwang',
        isBoss: true,
        homeX: 865,
        homeY: 455,
        x: 865,
        y: 455,
        targetX: 865,
        targetY: 455,
        waitTimer: 2.6,
        facing: -1,
        bobPhase: 4.0,
      },
    ];
    for (const m of this.mobs) this.createMobEntity(m);
  }

  private setupTiangongMap(): void {
    // Golden celestial sun-shafts & luminous cloud-palace beacon glows
    const shafts = new Graphics();
    shafts.poly([460, 0, 620, 0, 420, 520, 260, 520]).fill({ color: 0xfff5cc, alpha: 0.065 });
    shafts.poly([720, 0, 880, 0, 960, 520, 800, 520]).fill({ color: 0xfff5cc, alpha: 0.055 });
    this.decalLayer.addChild(shafts);
    this.sunShaftsGraphic = shafts;
    for (const [lx, ly] of [[640, 215], [320, 310], [960, 310], [640, 585]] as Array<[number, number]>) {
      const g = new Graphics();
      g.x = lx;
      g.y = ly;
      g.ellipse(0, 0, 48, 20).fill({ color: 0xfde68a, alpha: 0.2 });
      g.ellipse(0, 0, 22, 9).fill({ color: 0xfffbeb, alpha: 0.26 });
      this.decalLayer.addChild(g);
      this.livingGlows.push({ g, baseAlpha: 0.62, speed: 1.9 + Math.random(), phase: Math.random() * 6, nightBoost: 0.3 });
    }
    // Drifting sunlit celestial cloud billows across floating palace edges (祥云流岚)
    for (const [cx, cy, rw, rh, vx] of [[210, 132, 74, 18, 12], [780, 108, 86, 20, 15], [1080, 628, 82, 18, -11], [190, 636, 70, 16, 10]] as Array<[number, number, number, number, number]>) {
      const cg = new Graphics();
      cg.ellipse(0, 0, rw, rh).fill({ color: 0xfff7e6, alpha: 0.14 });
      cg.ellipse(rw * 0.34, -rh * 0.25, rw * 0.56, rh * 0.72).fill({ color: 0xf8e2a2, alpha: 0.1 });
      cg.ellipse(-rw * 0.3, rh * 0.15, rw * 0.48, rh * 0.65).fill({ color: 0xfffaf0, alpha: 0.12 });
      cg.x = cx;
      cg.y = cy;
      this.fxLayer.addChild(cg);
      this.realmProps.push({ g: cg, kind: 'cloud', baseX: cx, baseY: cy, vx, phase: Math.random() * 6, speed: 0.8, range: 6 });
    }
    // Luminous jade-gold celestial palace lanterns hovering near cloud stairs (天宫瑶灯)
    for (const [tx, ty] of [[372, 272], [908, 272], [468, 468], [812, 468]] as Array<[number, number]>) {
      const tg = new Graphics();
      tg.circle(0, 0, 15).fill({ color: 0xf6dc96, alpha: 0.16 });
      tg.circle(0, 0, 7).fill({ color: 0x63cfa7, alpha: 0.24 });
      tg.poly([0, -5.5, 4, 0, 0, 5.5, -4, 0]).fill({ color: 0xfff6d6, alpha: 0.86 });
      tg.x = tx;
      tg.y = ty;
      this.fxLayer.addChild(tg);
      this.realmProps.push({ g: tg, kind: 'lantern', baseX: tx, baseY: ty, vx: 0, phase: Math.random() * 6, speed: 1.35 + Math.random() * 0.4, range: 5.5 });
    }
    this.portals = [
      { id: 'tg_to_changan', label: '仙鹤返长安', x: 280, y: 525, targetMap: 'changan' },
      { id: 'tg_to_dayanta', label: '降云梯 · 大雁塔', x: 950, y: 525, targetMap: 'dayanta' },
      { id: 'tg_to_hgs', label: '下界 · 花果山水帘洞', x: 640, y: 595, targetMap: 'huaguoshan' },
    ];
    for (const p of this.portals) this.createPortalEntity(p);

    this.npcs = [
      {
        id: 'taibai_sage',
        name: '太白金星',
        titleTag: '蟠桃赐福 · 仙界补给',
        tagColor: '#f5dc96',
        spriteKey: 'npc_taibai',
        x: 640,
        y: 265,
        scale: 0.44,
        facing: 1,
        quotes: [
          '少侠五开威震三界，快领取老夫的蟠桃仙露赐福吧！',
          '炼妖前记得先点【一键垫必带】，翻页神宠事半功倍~',
        ],
        action: { type: 'taibai_blessing' },
        bobPhase: 0.5,
      },
    ];
    for (const npc of this.npcs) this.createNpcEntity(npc);

    this.mobs = [
      {
        id: 'mob_tg_fox',
        encounterId: 'tiangong',
        name: '涂山九尾灵狐',
        levelTag: '★★★★★ 可抓出其不意涂山灵狐',
        spriteKey: 'pet_jiuweihu',
        homeX: 430,
        homeY: 365,
        x: 430,
        y: 365,
        targetX: 430,
        targetY: 365,
        waitTimer: 1.8,
        facing: 1,
        bobPhase: 0.8,
      },
      {
        id: 'mob_tg_monkey',
        encounterId: 'tiangong',
        name: '齐天灵猴 · 凌霄主宰',
        levelTag: '★★★★★ 大闹天宫 · 140灵饰/高兽决',
        spriteKey: 'pet_sunwukong',
        isBoss: true,
        homeX: 835,
        homeY: 345,
        x: 835,
        y: 345,
        targetX: 835,
        targetY: 345,
        waitTimer: 2.2,
        facing: -1,
        bobPhase: 2.1,
      },
      {
        id: 'mob_tg_qilin',
        encounterId: 'pet_hunt',
        name: '仙境祥瑞麒麟',
        levelTag: '★★ 抓胚子 · 须弥/多技神胚',
        spriteKey: 'pet_qilin',
        homeX: 660,
        homeY: 475,
        x: 660,
        y: 475,
        targetX: 660,
        targetY: 475,
        waitTimer: 1.9,
        facing: -1,
        bobPhase: 3.3,
      },
    ];
    for (const m of this.mobs) this.createMobEntity(m);
  }

  private setupLonggongMap(): void {
    // Shimmering underwater caustic light beams & pearl crystal pools
    const caustics = new Graphics();
    caustics.poly([220, 0, 360, 0, 180, 560, 60, 560]).fill({ color: 0x8ecae6, alpha: 0.065 });
    caustics.poly([620, 0, 770, 0, 580, 580, 440, 580]).fill({ color: 0xcfe9f5, alpha: 0.06 });
    caustics.poly([960, 0, 1100, 0, 920, 560, 790, 560]).fill({ color: 0x8ecae6, alpha: 0.055 });
    this.decalLayer.addChild(caustics);
    this.sunShaftsGraphic = caustics;
    for (const [wx, wy] of [[310, 280], [540, 320], [740, 270], [950, 340], [470, 520], [820, 540]] as Array<[number, number]>) {
      const wg = new Graphics();
      wg.ellipse(0, 0, 22, 4).fill({ color: 0xcfe9f5, alpha: 0.36 });
      wg.x = wx;
      wg.y = wy;
      this.decalLayer.addChild(wg);
      this.waterGlints.push({ g: wg, baseX: wx, baseY: wy, phase: Math.random() * 6, speed: 1.4 + Math.random() * 0.8 });
    }
    // Expanding underwater pearl ripples across Crystal Palace floor
    for (const [rx, ry, ph] of [[520, 395, 0.2], [860, 510, 0.68]] as Array<[number, number, number]>) {
      const rg = new Graphics();
      rg.ellipse(0, 0, 28, 10).stroke({ color: 0xcfe9f5, width: 1.4, alpha: 0.44 });
      rg.ellipse(0, 0, 15, 5.5).stroke({ color: 0xf6dc96, width: 1.0, alpha: 0.34 });
      rg.x = rx;
      rg.y = ry;
      this.decalLayer.addChild(rg);
      this.realmProps.push({ g: rg, kind: 'ripple', baseX: rx, baseY: ry, vx: 0, phase: ph, speed: 0.36, range: 1 });
    }
    // Luminous underwater night-pearl coral lanterns flanking Crystal Palace pillars
    for (const [px, py, col] of [[245, 290, 0x8ecae6], [420, 245, 0xf6dc96], [735, 235, 0xf6dc96], [1025, 315, 0x63cfa7], [945, 465, 0x8ecae6]] as Array<[number, number, number]>) {
      const pg = new Graphics();
      pg.circle(0, 0, 12).fill({ color: col, alpha: 0.16 });
      pg.circle(0, 0, 4.8).fill({ color: col, alpha: 0.45 });
      pg.circle(0, 0, 2.2).fill({ color: 0xfff8e6, alpha: 0.92 });
      pg.x = px;
      pg.y = py;
      this.fxLayer.addChild(pg);
      this.realmProps.push({ g: pg, kind: 'lantern', baseX: px, baseY: py, vx: 0, phase: Math.random() * 6, speed: 1.7 + Math.random() * 0.6, range: 9 });
    }
    // Gently undulating translucent celadon-jade coral kelp fronds along Crystal Palace rim (海底碧藻)
    for (const [kx, ky, h, col] of [[155, 650, 56, 0x46b28a], [192, 668, 44, 0x6cb4d8], [1085, 655, 58, 0x46b28a], [1128, 672, 46, 0x63cfa7]] as Array<[number, number, number, number]>) {
      const kg = new Graphics();
      kg.moveTo(0, 0).bezierCurveTo(-9, -h * 0.35, 9, -h * 0.7, -3, -h).stroke({ color: col, width: 4.2, alpha: 0.34, cap: 'round' });
      kg.moveTo(5, 0).bezierCurveTo(12, -h * 0.3, -4, -h * 0.62, 6, -h * 0.82).stroke({ color: 0x8ecae6, width: 2.6, alpha: 0.28, cap: 'round' });
      kg.x = kx;
      kg.y = ky;
      this.fxLayer.addChild(kg);
      this.realmProps.push({ g: kg, kind: 'sway', baseX: kx, baseY: ky, vx: 0, phase: Math.random() * 6, speed: 1.45 + Math.random() * 0.4, range: 0.16 });
    }
    this.portals = [
      { id: 'lg_to_donghai', label: '浮出水面 · 东海湾', x: 265, y: 530, targetMap: 'donghai' },
      { id: 'lg_to_changan', label: '水遁返长安', x: 970, y: 530, targetMap: 'changan' },
    ];
    for (const p of this.portals) this.createPortalEntity(p);

    this.npcs = [
      {
        id: 'longwang_npc',
        name: '东海龙王',
        titleTag: '龙宫海藏 · 赐五宝高图',
        tagColor: '#8ad4ee',
        spriteKey: 'npc_longwang',
        x: 735,
        y: 315,
        scale: 0.45,
        facing: 1,
        quotes: [
          '水晶宫珍藏无数避水珠与特赦令牌，少侠快来领取龙宫海藏！',
          '凑齐五宝便可合成高级藏宝图，一铲挖出神兽幼儿园！',
        ],
        action: { type: 'longwang_gift' },
        bobPhase: 0.6,
      },
    ];
    for (const npc of this.npcs) this.createNpcEntity(npc);

    this.mobs = [
      {
        id: 'mob_lg_chiguo',
        encounterId: 'tiangong',
        name: '水晶殿 · 持国巡守',
        levelTag: '★★★★★ 须弥鼻祖 · 高兽决/140灵饰',
        spriteKey: 'pet_chiguo',
        homeX: 430,
        homeY: 365,
        x: 430,
        y: 365,
        targetX: 430,
        targetY: 365,
        waitTimer: 2.0,
        facing: 1,
        bobPhase: 0.9,
      },
      {
        id: 'mob_lg_diting',
        encounterId: 'disha',
        name: '核武谛听 · 水晶尊者',
        levelTag: '★★★★★ 观照万象试炼 · 150军火',
        spriteKey: 'pet_diting',
        isBoss: true,
        homeX: 895,
        homeY: 420,
        x: 895,
        y: 420,
        targetX: 895,
        targetY: 420,
        waitTimer: 2.2,
        facing: -1,
        bobPhase: 2.3,
      },
      {
        id: 'mob_lg_turtle',
        encounterId: 'pet_hunt',
        name: '镇海玄武龙龟',
        levelTag: '★★ 抓多技胚子 · 龙龟/画魂',
        spriteKey: 'pet_longgui',
        homeX: 650,
        homeY: 465,
        x: 650,
        y: 465,
        targetX: 650,
        targetY: 465,
        waitTimer: 1.8,
        facing: -1,
        bobPhase: 3.5,
      },
    ];
    for (const m of this.mobs) this.createMobEntity(m);
  }

  private setupHuaguoshanMap(): void {
    // Water-curtain cave waterfall foam shimmer & sunlit mountain rays
    const rays = new Graphics();
    rays.poly([520, 0, 760, 0, 660, 480, 460, 480]).fill({ color: 0xe0f2fe, alpha: 0.06 });
    // Delicate sunlit mist prism arc arching above Water-Curtain Cave falls (水帘飞虹)
    rays.arc(625, 315, 118, Math.PI * 1.12, Math.PI * 1.88).stroke({ color: 0xf6dc96, width: 6, alpha: 0.085 });
    rays.arc(625, 315, 112, Math.PI * 1.14, Math.PI * 1.86).stroke({ color: 0x63cfa7, width: 5, alpha: 0.075 });
    rays.arc(625, 315, 106, Math.PI * 1.16, Math.PI * 1.84).stroke({ color: 0x8ecae6, width: 4.5, alpha: 0.07 });
    this.decalLayer.addChild(rays);
    this.sunShaftsGraphic = rays;
    for (const [wx, wy] of [[560, 240], [640, 275], [705, 255], [480, 540], [630, 565], [780, 545]] as Array<[number, number]>) {
      const wg = new Graphics();
      wg.ellipse(0, 0, 18, 3.6).fill({ color: 0xe0f9ff, alpha: 0.45 });
      wg.x = wx;
      wg.y = wy;
      this.decalLayer.addChild(wg);
      this.waterGlints.push({ g: wg, baseX: wx, baseY: wy, phase: Math.random() * 6, speed: 2.2 + Math.random() });
    }
    // Cascading Water-Curtain Cave foam mist billows (水帘飞瀑水雾)
    for (const [mx, my, rad] of [[545, 215, 26], [608, 248, 32], [672, 232, 28], [585, 305, 36], [655, 316, 32]] as Array<[number, number, number]>) {
      const mg = new Graphics();
      mg.ellipse(0, 0, rad, rad * 0.46).fill({ color: 0xe6f7ff, alpha: 0.16 });
      mg.ellipse(0, -3, rad * 0.62, rad * 0.28).fill({ color: 0xffffff, alpha: 0.2 });
      mg.x = mx;
      mg.y = my;
      this.fxLayer.addChild(mg);
      this.realmProps.push({ g: mg, kind: 'mist', baseX: mx, baseY: my, vx: 0, phase: Math.random() * 6, speed: 2.2 + Math.random() * 0.6, range: 14 });
    }
    // Drifting mountain peach-blossom petals & jade-bamboo leaves across Water-Curtain Cave cliffs
    for (const [lx, ly, col] of [[240, 260, 0xf7cbc4], [380, 325, 0x63cfa7], [495, 295, 0xf6dc96], [760, 285, 0xf7cbc4], [890, 345, 0x63cfa7], [1025, 315, 0xf7cbc4], [645, 445, 0xf6dc96]] as Array<[number, number, number]>) {
      const lg = new Graphics();
      lg.ellipse(0, 0, 5.2, 2.2).fill({ color: col, alpha: 0.78 });
      lg.ellipse(2, -0.6, 2.6, 1.3).fill({ color: 0xfff9f0, alpha: 0.56 });
      lg.x = lx;
      lg.y = ly;
      this.fxLayer.addChild(lg);
      this.realmProps.push({ g: lg, kind: 'petal', baseX: lx, baseY: ly, vx: -6, phase: Math.random() * 6, speed: 1.15 + Math.random() * 0.45, range: 26 });
    }
    this.portals = [
      { id: 'hgs_to_changan', label: '筋斗云返长安', x: 255, y: 580, targetMap: 'changan' },
      { id: 'hgs_to_tiangong', label: '登南天门 · 天宫', x: 965, y: 555, targetMap: 'tiangong' },
    ];
    for (const p of this.portals) this.createPortalEntity(p);

    this.mobs = [
      {
        id: 'mob_hgs_dragon',
        encounterId: 'tiangong',
        name: '水帘洞主 · 齐天灵猴',
        levelTag: '★★★★★ 大闹天宫 · 140灵饰/高兽决',
        spriteKey: 'pet_sunwukong',
        isBoss: true,
        homeX: 590,
        homeY: 310,
        x: 590,
        y: 310,
        targetX: 590,
        targetY: 310,
        waitTimer: 2.2,
        facing: 1,
        bobPhase: 0.7,
      },
      {
        id: 'mob_hgs_qilin',
        encounterId: 'tiangong',
        name: '九天瑞兽 · 祥瑞麒麟',
        levelTag: '★★★★★ 水帘仙兽 · 齐天试炼',
        spriteKey: 'pet_qilin',
        homeX: 395,
        homeY: 430,
        x: 395,
        y: 430,
        targetX: 395,
        targetY: 430,
        waitTimer: 2.0,
        facing: 1,
        bobPhase: 1.9,
      },
      {
        id: 'mob_hgs_baize',
        encounterId: 'pet_hunt',
        name: '仙桃灵兽 · 祥瑞白泽',
        levelTag: '★★ 抓胚子 · 白泽/神兽秘地',
        spriteKey: 'pet_baize',
        homeX: 905,
        homeY: 460,
        x: 905,
        y: 460,
        targetX: 905,
        targetY: 460,
        waitTimer: 1.9,
        facing: -1,
        bobPhase: 3.1,
      },
    ];
    for (const m of this.mobs) this.createMobEntity(m);
  }

  private createNpcEntity(npc: NpcNode): void {
    const root = new Container();
    root.x = npc.x;
    root.y = npc.y;
    root.zIndex = Math.round(npc.y);
    root.eventMode = 'static';
    root.cursor = 'pointer';

    // Grounded dual-layer isometric contact shadow
    const shadow = new Graphics();
    shadow.ellipse(0, 4, 34, 12).fill({ color: 0x0c080a, alpha: 0.22 });
    shadow.ellipse(0, 4, 26, 9).fill({ color: 0x0c080a, alpha: 0.46 });
    root.addChild(shadow);

    // True isometric perspective Tang temple-gold ground seal + interactive hover highlight ring
    const halo = new Graphics();
    halo.ellipse(0, 4, 34, 12).fill({ color: 0xe8c370, alpha: 0.08 }).stroke({ color: 0xdcb464, width: 1.5, alpha: 0.56 });
    root.addChild(halo);

    const hoverRing = new Graphics();
    hoverRing.ellipse(0, 4, 42, 15).stroke({ color: 0xf6dc96, width: 2.2, alpha: 0.92 });
    hoverRing.ellipse(0, 4, 36, 12.5).fill({ color: 0xf6dc96, alpha: 0.14 });
    hoverRing.visible = false;
    root.addChild(hoverRing);

    const tex = this.textures.get(npc.spriteKey) ?? this.textures.get('hero_huasheng') ?? Texture.WHITE;
    const sp = new Sprite(tex);
    sp.anchor.set(0.5, 0.92);
    // Resolution-independent NPC visual height (balanced cleanly relative to 5-hero squad!)
    const targetH = Math.round(npc.scale * 252);
    const sc = targetH / Math.max(1, tex.height);
    sp.scale.set(sc * npc.facing, sc);
    root.addChild(sp);

    const badgeTxt = new Text({
      text: npc.titleTag,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 10.5,
        fontWeight: '800',
        fill: npc.tagColor,
      }),
    });
    badgeTxt.anchor.set(0.5);
    const badgeY = -(targetH + 14);
    badgeTxt.y = badgeY;
    const bw = Math.max(92, Math.ceil(badgeTxt.width + 18));
    const badgeBg = new Graphics();
    badgeBg
      .roundRect(-bw / 2, badgeY - 10, bw, 20, 5)
      .fill({ color: 0x1e1415, alpha: 0.88 })
      .stroke({ color: 0xdab468, width: 1.2, alpha: 0.8 });
    badgeBg
      .moveTo(-bw / 2 + 12, badgeY - 9)
      .lineTo(bw / 2 - 12, badgeY - 9)
      .stroke({ color: 0xf6dc96, width: 1, alpha: 0.52 });
    root.addChild(badgeBg, badgeTxt);

    const nameTxt = new Text({
      text: npc.name,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 12.5,
        fontWeight: '800',
        fill: '#f6dc96',
        stroke: { color: '#140b0c', width: 3.4 },
      }),
    });
    nameTxt.anchor.set(0.5, 0);
    nameTxt.y = 10;
    root.addChild(nameTxt);

    root.on('pointerdown', (e) => {
      e.stopPropagation();
      sfx.click();
      this.commandWalkTo(npc.x, npc.y + 42, npc.action);
    });
    root.on('pointerover', () => {
      sp.tint = 0xfff6dc;
      halo.scale.set(1.1);
      hoverRing.visible = true;
      badgeBg.tint = 0xfff4d6;
      root.scale.set(1.03);
    });
    root.on('pointerout', () => {
      sp.tint = 0xffffff;
      halo.scale.set(1);
      hoverRing.visible = false;
      badgeBg.tint = 0xffffff;
      root.scale.set(1);
    });

    npc.root = root;
    npc.sprite = sp;
    npc.shadow = shadow;
    npc.halo = halo;
    this.entityLayer.addChild(root);
  }

  private createMobEntity(mob: RoamingMob): void {
    const root = new Container();
    root.x = mob.x;
    root.y = mob.y;
    root.zIndex = Math.round(mob.y);
    root.eventMode = 'static';
    root.cursor = 'pointer';

    const shadow = new Graphics();
    const sw = mob.isBoss ? 34 : 26;
    shadow.ellipse(0, 4, sw * 1.15, 11).fill({ color: 0x0b080a, alpha: 0.22 });
    shadow.ellipse(0, 4, sw, 9).fill({ color: 0x0b080a, alpha: 0.46 });
    root.addChild(shadow);

    const ring = new Graphics();
    ring.ellipse(0, 4, mob.isQuestTarget ? 42 : mob.isBoss ? 36 : 28, mob.isQuestTarget ? 15 : 11).stroke({
      color: mob.isQuestTarget ? 0xe8be66 : mob.isBoss ? 0xd98a4a : 0xc9483e,
      width: mob.isQuestTarget ? 2.4 : 1.6,
      alpha: 0.82,
    });
    if (mob.isQuestTarget) {
      ring.ellipse(0, 4, 30, 11).fill({ color: 0xe8be66, alpha: 0.14 });
      mob.questRing = ring;
    }
    const mobHoverRing = new Graphics();
    mobHoverRing.ellipse(0, 4, mob.isQuestTarget ? 48 : 38, mob.isQuestTarget ? 17 : 13.5).stroke({
      color: mob.isQuestTarget ? 0xf6dc96 : 0xe66a5e,
      width: 2.2,
      alpha: 0.9,
    });
    mobHoverRing.visible = false;
    root.addChild(ring, mobHoverRing);

    const tex = this.textures.get(mob.spriteKey) ?? this.textures.get('pet_dahai') ?? Texture.WHITE;
    const sp = new Sprite(tex);
    sp.anchor.set(0.5, 0.92);
    const targetH = mob.isQuestTarget ? 116 : mob.isBoss ? 108 : 92;
    const sc = targetH / Math.max(1, tex.height);
    sp.scale.set(sc * mob.facing, sc);
    root.addChild(sp);

    const pillTxt = new Text({
      text: mob.levelTag,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 10,
        fontWeight: '800',
        fill: mob.isQuestTarget ? '#f6dc96' : mob.isBoss ? '#f3d58d' : '#f7cbc4',
      }),
    });
    pillTxt.anchor.set(0.5);
    const pillY = -(targetH + 14);
    pillTxt.y = pillY;
    const pillW = Math.max(108, Math.ceil(pillTxt.width + 18));
    const pill = new Graphics();
    pill.roundRect(-pillW / 2, pillY - 10, pillW, 20, 5).fill({ color: mob.isQuestTarget ? 0x3d1912 : 0x221315, alpha: 0.9 }).stroke({
      color: mob.isQuestTarget ? 0xe8be66 : mob.isBoss ? 0xd8a452 : 0xc95a4f,
      width: 1.3,
    });
    pill
      .moveTo(-pillW / 2 + 10, pillY - 9)
      .lineTo(pillW / 2 - 10, pillY - 9)
      .stroke({ color: mob.isQuestTarget ? 0xf6dc96 : 0xe8c370, width: 1, alpha: 0.45 });
    root.addChild(pill, pillTxt);

    if (mob.isQuestTarget) {
      const chev = new Graphics();
      chev
        .poly([0, 9, -7, 0, 0, -6, 7, 0])
        .fill({ color: 0xf6dc96, alpha: 0.95 })
        .stroke({ color: 0x9b2218, width: 1.6 });
      chev.circle(0, 1, 2.2).fill(0xb83228);
      chev.y = pillY - 22;
      root.addChild(chev);
      mob.questChevron = chev;
    }

    const nameTxt = new Text({
      text: mob.name,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: mob.isQuestTarget ? 12.5 : 12,
        fontWeight: '900',
        fill: mob.isQuestTarget ? '#f6dc96' : '#f5b4ab',
        stroke: { color: '#140b0c', width: 3.6 },
      }),
    });
    nameTxt.anchor.set(0.5, 0);
    nameTxt.y = 10;
    root.addChild(nameTxt);

    root.on('pointerdown', (e) => {
      e.stopPropagation();
      sfx.click();
      this.commandWalkTo(mob.x, mob.y + 18, {
        type: 'start_battle',
        encounterId: mob.encounterId,
        zhuaguiTask: mob.zhuaguiTask,
        raiderId: mob.raiderId,
      });
    });
    root.on('pointerover', () => {
      sp.tint = 0xffe4c4;
      ring.scale.set(1.12);
      mobHoverRing.visible = true;
      pill.tint = 0xfff2d6;
      root.scale.set(1.03);
    });
    root.on('pointerout', () => {
      sp.tint = 0xffffff;
      ring.scale.set(1);
      mobHoverRing.visible = false;
      pill.tint = 0xffffff;
      root.scale.set(1);
    });

    mob.root = root;
    mob.sprite = sp;
    mob.shadow = shadow;
    this.entityLayer.addChild(root);
  }

  private createPortalEntity(portal: PortalNode): void {
    const root = new Container();
    root.x = portal.x;
    root.y = portal.y;
    root.zIndex = Math.round(portal.y) - 20;
    root.eventMode = 'static';
    root.cursor = 'pointer';

    const ring = new Graphics();
    ring.circle(0, 0, 42).fill({ color: 0x46b28a, alpha: 0.16 }).stroke({ color: 0xe8c370, width: 2.4, alpha: 0.88 });
    ring.circle(0, 0, 28).stroke({ color: 0x63cfa7, width: 1.8, alpha: 0.85 });
    ring.circle(0, 0, 10).fill({ color: 0x63cfa7, alpha: 0.34 }).stroke({ color: 0xf6dc96, width: 1.2, alpha: 0.78 });
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      ring.moveTo(Math.cos(a) * 28, Math.sin(a) * 28).lineTo(Math.cos(a) * 42, Math.sin(a) * 42).stroke({ color: 0xf6dc96, width: 1.6, alpha: 0.72 });
    }
    ring.scale.set(1, 0.52);
    root.addChild(ring);

    const portalHoverRing = new Graphics();
    portalHoverRing.ellipse(0, 0, 50, 26).stroke({ color: 0xf6dc96, width: 2.2, alpha: 0.92 });
    portalHoverRing.ellipse(0, 0, 44, 22.5).fill({ color: 0xf6dc96, alpha: 0.12 });
    portalHoverRing.visible = false;
    root.addChild(portalHoverRing);

    const cleanLabel = portal.label.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').trim();
    const labelTxt = new Text({
      text: cleanLabel,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: 12.5,
        fontWeight: '900',
        fill: '#f6dc96',
      }),
    });
    labelTxt.anchor.set(0.5);
    labelTxt.y = -34;
    const lw = Math.max(126, Math.ceil(labelTxt.width + 32));
    const labelBg = new Graphics();
    labelBg
      .roundRect(-lw / 2, -45, lw, 22, 6)
      .fill({ color: 0x1b1416, alpha: 0.92 })
      .stroke({ color: 0xdab468, width: 1.4, alpha: 0.88 });
    labelBg
      .moveTo(-lw / 2 + 12, -43.8)
      .lineTo(lw / 2 - 12, -43.8)
      .stroke({ color: 0xfff0c4, width: 1, alpha: 0.52 });
    labelBg.poly([-lw / 2 + 8, -36.5, -lw / 2 + 10.5, -34, -lw / 2 + 8, -31.5, -lw / 2 + 5.5, -34]).fill(0x63cfa7);
    labelBg.poly([lw / 2 - 8, -36.5, lw / 2 - 5.5, -34, lw / 2 - 8, -31.5, lw / 2 - 10.5, -34]).fill(0x63cfa7);
    root.addChild(labelBg, labelTxt);

    root.on('pointerdown', (e) => {
      e.stopPropagation();
      sfx.click();
      this.commandWalkTo(portal.x, portal.y, { type: 'switch_map', mapId: portal.targetMap });
    });
    root.on('pointerover', () => {
      labelBg.tint = 0xfff3d6;
      ring.scale.set(1.08, 0.56);
      portalHoverRing.visible = true;
    });
    root.on('pointerout', () => {
      labelBg.tint = 0xffffff;
      ring.scale.set(1, 0.52);
      portalHoverRing.visible = false;
    });

    portal.root = root;
    portal.ring = ring;
    this.entityLayer.addChild(root);
  }

  private spawnWildGoldenChests(mapId: WorldMapId): void {
    const spotsByMap: Record<Exclude<WorldMapId, 'changan'>, Array<[number, number]>> = {
      donghai: [[330, 468], [785, 455]],
      dayanta: [[335, 360], [610, 520]],
      difu: [[415, 465], [760, 355]],
      tiangong: [[355, 445], [885, 465]],
      longgong: [[355, 445], [750, 525]],
      huaguoshan: [[235, 475], [765, 520]],
    };
    const spots = spotsByMap[mapId as Exclude<WorldMapId, 'changan'>] ?? [];
    spots.forEach(([cx, cy], idx) => {
      const id = `chest_${mapId}_${idx}_${Date.now()}`;
      const root = new Container();
      root.x = cx;
      root.y = cy;
      root.zIndex = Math.round(cy);
      root.eventMode = 'static';
      root.cursor = 'pointer';

      const chestShadow = new Graphics();
      chestShadow.ellipse(0, 6, 28, 10).fill({ color: 0x0b080a, alpha: 0.45 });
      const aura = new Graphics();
      aura.ellipse(0, 4, 34, 15).fill({ color: 0xe8c370, alpha: 0.22 }).stroke({ color: 0xf6dc96, width: 2.2 });
      const chestHoverRing = new Graphics();
      chestHoverRing.ellipse(0, 4, 42, 17).stroke({ color: 0xf8e2a2, width: 2.2, alpha: 0.9 });
      chestHoverRing.visible = false;
      root.addChild(chestShadow, aura, chestHoverRing);

      const box = new Graphics();
      // Ornate Guofeng Tang-lacquer cinnabar & antique-gold treasure chest with corner brass brackets
      box.roundRect(-22, -26, 44, 28, 6).fill(0x8e1e18).stroke({ color: 0xe8c370, width: 2.5 });
      box.roundRect(-24, -34, 48, 13, 5).fill(0xb83228).stroke({ color: 0xf6dc96, width: 2.2 });
      box.moveTo(-18, -32.6).lineTo(18, -32.6).stroke({ color: 0xfff5d6, width: 1.2, alpha: 0.68 });
      box.rect(-22, -21, 44, 4).fill(0xe8c370);
      for (const [bx, by] of [[-19, -29], [19, -29], [-18, -3], [18, -3]] as Array<[number, number]>) {
        box.circle(bx, by, 1.8).fill(0xf8e2a2);
      }
      box.roundRect(-5, -24, 10, 12, 2).fill(0xf6dc96).stroke({ color: 0x5c3610, width: 1.4 });
      box.circle(0, -18, 2.2).fill(0x5c3610);
      root.addChild(box);

      const pill = new Graphics();
      pill.roundRect(-50, -60, 100, 20, 6).fill({ color: 0x1e1416, alpha: 0.92 }).stroke({ color: 0xe8be66, width: 1.4 });
      pill.moveTo(-36, -58.8).lineTo(36, -58.8).stroke({ color: 0xfff3cf, width: 1, alpha: 0.52 });
      pill.poly([-43, -52.5, -40.5, -50, -43, -47.5, -45.5, -50]).fill(0xf6dc96);
      pill.poly([43, -52.5, 45.5, -50, 43, -47.5, 40.5, -50]).fill(0xf6dc96);
      const label = new Text({
        text: '秘宝金箱',
        style: new TextStyle({
          fontFamily: '"Microsoft YaHei", sans-serif',
          fontSize: 11,
          fontWeight: '900',
          fill: '#f6dc96',
        }),
      });
      label.anchor.set(0.5);
      label.y = -50;
      root.addChild(pill, label);

      root.on('pointerdown', (e) => {
        e.stopPropagation();
        sfx.click();
        this.commandWalkTo(cx, cy + 16, { type: 'open_chest', chestId: id, x: cx, y: cy });
      });
      root.on('pointerover', () => {
        chestHoverRing.visible = true;
        root.scale.set(1.08);
      });
      root.on('pointerout', () => {
        chestHoverRing.visible = false;
        root.scale.set(1);
      });

      this.entityLayer.addChild(root);
      this.chests.push({ id, x: cx, y: cy, root, aura, bobPhase: idx * 1.8 });
    });
  }

  removeChest(chestId: string): void {
    const idx = this.chests.findIndex((c) => c.id === chestId);
    if (idx >= 0) {
      this.chests[idx].root.destroy({ children: true });
      this.chests.splice(idx, 1);
    }
  }

  playSquadCelebration(caption = '五开全队晋升光柱！'): void {
    this.launchFireworksShow(4);
    for (const m of this.members) {
      const pillar = new Graphics();
      pillar.rect(-24, -220, 48, 226).fill({ color: 0xe8c370, alpha: 0.34 });
      pillar.rect(-10, -240, 20, 246).fill({ color: 0xfff8e6, alpha: 0.62 });
      pillar.ellipse(0, 4, 34, 14).stroke({ color: 0xf6dc96, width: 3.0 });
      pillar.x = m.x;
      pillar.y = m.y;
      this.fxLayer.addChild(pillar);

      for (let i = 0; i < 6; i++) {
        const dot = new Graphics();
        dot.circle(0, 0, 3.6).fill(i % 2 === 0 ? 0xf6dc96 : 0x63cfa7);
        dot.x = m.x + (Math.random() - 0.5) * 40;
        dot.y = m.y - 10;
        this.fxLayer.addChild(dot);
        this.particles.push({ g: dot, vx: (Math.random() - 0.5) * 35, vy: -95 - Math.random() * 65, life: 0, maxLife: 1.0 });
      }

      const start = performance.now();
      const anim = () => {
        const t = (performance.now() - start) / 1150;
        if (t >= 1) {
          pillar.destroy();
          return;
        }
        pillar.alpha = 1 - t;
        pillar.scale.x = 1 + t * 0.5;
        requestAnimationFrame(anim);
      };
      requestAnimationFrame(anim);
    }

    const leader = this.members[0];
    if (leader) {
      this.celebrateOnMap(leader.x, leader.y - 30, caption, '#f6dc96');
    }
  }

  private drawHeroSilkRibbon(g: Graphics, color: number, phase: number, facing: 1 | -1): void {
    g.clear();
    const swayA = Math.sin(phase) * 8;
    const swayB = Math.cos(phase * 1.15 + 0.8) * 7;
    const dir = facing;
    g.moveTo(-9 * dir, -62)
      .bezierCurveTo((-30 + swayA * 0.5) * dir, -78, (-38 + swayA) * dir, -40, (-24 + swayB) * dir, -15)
      .stroke({ color, width: 4.8, alpha: 0.52, cap: 'round' });
    g.moveTo(-9 * dir, -62)
      .bezierCurveTo((-30 + swayA * 0.5) * dir, -78, (-38 + swayA) * dir, -40, (-24 + swayB) * dir, -15)
      .stroke({ color: 0xf7e3aa, width: 1.2, alpha: 0.54, cap: 'round' });
    g.moveTo(9 * dir, -60)
      .bezierCurveTo((28 - swayB * 0.5) * dir, -74, (36 - swayB) * dir, -36, (22 - swayA) * dir, -13)
      .stroke({ color, width: 4.0, alpha: 0.42, cap: 'round' });
  }

  private spawnSquadTrain(state: GameState, startX: number, startY: number): void {
    this.members = [];
    this.pathTrail = [];

    // Graceful diagonal idle trail across central Chang'an courtyard with ZERO overlap against NPCs or nameplates!
    for (let i = 0; i < 160; i++) {
      this.pathTrail.push({ x: startX - i * 2.55, y: startY + i * 0.42 });
    }

    const dyeRibbonMap: Record<string, number> = {
      gold: 0xe8be5a,
      crimson: 0xc83e32,
      ice: 0x5ba8d8,
      violet: 0xa673cc,
      jade: 0x48ab82,
    };

    state.heroes.forEach((h, idx) => {
      const pt = this.pathTrail[Math.min(this.pathTrail.length - 1, idx * 24)];
      const ribbonColor = (h.dye && dyeRibbonMap[h.dye]) || this.costumeAuraHex || 0xdcb464;
      const wGlow = getHeroWeaponGlow(h, state.equipments);
      const m = this.buildFollowMember(
        h.id,
        h.name,
        h.spriteKey,
        pt.x,
        pt.y,
        idx === 0 ? 118 : 110,
        false,
        0xffffff,
        ribbonColor,
        false,
        wGlow
      );
      this.members.push(m);
    });

    const leaderPet = state.pets.find((p) => p.uid === state.heroes[0]?.activePetUid);
    if (leaderPet) {
      const sp = PET_SPECIES[leaderPet.speciesId] ?? PET_SPECIES.paopao;
      const dyeTint = PET_DYES[leaderPet.dye ?? 'none']?.tintHex ?? 0xffffff;
      const pt = this.pathTrail[Math.min(this.pathTrail.length - 1, 126)];
      const hasAura =
        Boolean(leaderPet.advanced) ||
        leaderPet.skills.length >= 8 ||
        ['paopao', 'qilin', 'sunwukong', 'jiuweihu', 'diting', 'chiguo', 'baize'].includes(leaderPet.speciesId);
      const isSuperDiting = leaderPet.speciesId === 'diting' && leaderPet.name.includes('超级') && this.textures.has('pet_super_diting');
      const petTargetH = leaderPet.speciesId === 'paopao' ? 68 : isSuperDiting ? 94 : 82;
      const m = this.buildFollowMember(
        leaderPet.uid,
        leaderPet.name,
        isSuperDiting ? 'pet_super_diting' : sp.spriteKey,
        pt.x,
        pt.y,
        petTargetH,
        true,
        isSuperDiting ? 0xffffff : dyeTint,
        0xe8be66,
        hasAura,
        'none'
      );
      if (leaderPet.name.includes('超级')) {
        const pCrown = new Graphics();
        pCrown
          .poly([-6, -(petTargetH + 4), -3.5, -(petTargetH + 10), 0, -(petTargetH + 6.5), 3.5, -(petTargetH + 10), 6, -(petTargetH + 4)])
          .fill(0xf6dc96)
          .stroke({ color: 0x7a480d, width: 1.1 });
        m.root.addChild(pCrown);
      }
      this.members.push(m);
    }
  }

  private buildFollowMember(
    sourceId: string,
    name: string,
    spriteKey: string,
    x: number,
    y: number,
    targetHeight: number,
    isPet: boolean,
    dyeTint: number,
    ribbonColor: number,
    mythicAura = false,
    weaponGlow: WeaponGlowTier = 'none'
  ): FollowMember {
    const root = new Container();
    root.x = x;
    root.y = y;
    root.zIndex = Math.round(y);

    // Realistic soft dual-layer isometric contact shadow
    const shadow = new Graphics();
    const sw = isPet ? 24 : 30;
    shadow.ellipse(0, 4, sw * 1.18, 11).fill({ color: 0x0b080a, alpha: 0.22 });
    shadow.ellipse(0, 4, sw, 8.5).fill({ color: 0x0b080a, alpha: 0.48 });
    root.addChild(shadow);

    if (mythicAura) {
      const aura = new Graphics();
      aura.ellipse(0, 4, 30, 11).fill({ color: 0xe8be66, alpha: 0.14 }).stroke({ color: 0xf4d892, width: 1.6, alpha: 0.72 });
      root.addChild(aura);
    }

    if (!isPet && this.costumeAuraHex !== null) {
      const cosHalo = new Graphics();
      cosHalo.ellipse(0, 4, 34, 12.5).fill({ color: this.costumeAuraHex, alpha: 0.1 }).stroke({ color: this.costumeAuraHex, width: 1.5, alpha: 0.62 });
      root.addChild(cosHalo);
    }

    let cloudGraphic: Graphics | undefined;
    if (!isPet) {
      cloudGraphic = new Graphics();
      // Silky translucent Tang auspicious cloud mist scroll (祥云踏雾 — replaces flat opaque white circles!)
      cloudGraphic.ellipse(0, 6, 40, 14).fill({ color: this.mountAuraHex, alpha: 0.16 });
      cloudGraphic.ellipse(0, 4, 33, 11).fill({ color: 0xfff5dc, alpha: 0.36 }).stroke({ color: 0xf4d482, width: 1.4, alpha: 0.72 });
      cloudGraphic.ellipse(-18, 3, 14, 5.5).fill({ color: 0xfff9ea, alpha: 0.44 });
      cloudGraphic.ellipse(18, 3, 14, 5.5).fill({ color: 0xfff9ea, alpha: 0.44 });
      cloudGraphic.ellipse(0, 1, 18, 6.5).fill({ color: 0xfffbf2, alpha: 0.52 });
      // Delicate golden Tang ruyi cloud scroll arcs
      cloudGraphic
        .moveTo(-26, 6)
        .quadraticCurveTo(-14, -2, 0, 3)
        .quadraticCurveTo(14, 8, 26, 2)
        .stroke({ color: 0xf6dc96, width: 1.5, alpha: 0.78, cap: 'round' });
      cloudGraphic.visible = this.flyingMount;
      root.addChild(cloudGraphic);
    }

    // Back-layer flowing celestial silk ribbon (shows hero dye/costume gracefully without tinting skin!)
    let backRibbonFx: Graphics | undefined;
    if (!isPet) {
      backRibbonFx = new Graphics();
      this.drawHeroSilkRibbon(backRibbonFx, ribbonColor, Math.random() * Math.PI * 2, 1);
      root.addChild(backRibbonFx);
    }

    // Subtle back-layer weapon aura behind hero waist (zero face obstruction!)
    let weaponGlowFx: Container | undefined;
    if (!isPet && weaponGlow !== 'none') {
      weaponGlowFx = new Container();
      weaponGlowFx.y = -32;
      const c1 = weaponGlow === 'mythic_wjb' ? 0xe5a852 : weaponGlow === 'dragon160' ? 0xd098e6 : weaponGlow === 'gold150' ? 0xe8c368 : 0x7ac2e8;
      if (weaponGlow === 'mythic_wjb' || weaponGlow === 'dragon160') {
        const orbitArc = new Graphics();
        orbitArc.ellipse(0, 0, 30, 10).stroke({ color: c1, width: 1.2, alpha: 0.44 });
        weaponGlowFx.addChild(orbitArc);
      }
      const count = weaponGlow === 'mythic_wjb' ? 3 : 2;
      for (let oi = 0; oi < count; oi++) {
        const a = (Math.PI * 2 * oi) / count;
        const orb = new Graphics();
        orb.circle(Math.cos(a) * 30, Math.sin(a) * 10, 2.8).fill({ color: c1, alpha: 0.85 });
        orb.circle(Math.cos(a) * 30, Math.sin(a) * 10, 5.5).fill({ color: c1, alpha: 0.22 });
        weaponGlowFx.addChild(orb);
      }
      root.addChild(weaponGlowFx);
    }

    const tex = this.textures.get(spriteKey) ?? this.textures.get('hero_jianxia') ?? Texture.WHITE;
    const sprite = new Sprite(tex);
    sprite.anchor.set(0.5, 0.92);
    const baseScale = targetHeight / Math.max(1, tex.height);
    sprite.scale.set(baseScale, baseScale);
    // Heroes always render in crisp natural 0xffffff palette (never face-tinted green/blue!)
    sprite.tint = isPet ? dyeTint : 0xffffff;
    root.addChild(sprite);

    const nameText = new Text({
      text: name,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: isPet ? 10.5 : 11.5,
        fontWeight: '900',
        fill: sourceId === 'hero_0' ? '#f6dc96' : isPet ? '#ecd2f8' : '#f4ead6',
        stroke: { color: '#140b0c', width: 3.2 },
      }),
    });
    nameText.anchor.set(0.5, 0);
    nameText.y = 8;
    root.addChild(nameText);

    let escortFlagWrap: Container | undefined;
    if (sourceId === 'hero_0') {
      // Crisp vector golden Tang leader crown beside the nameplate (zero raw OS emoji!)
      const crown = new Graphics();
      const cx = -(nameText.width / 2 + 10);
      crown
        .poly([cx - 6, 18, cx - 5, 11, cx - 2, 14.5, cx, 10, cx + 2, 14.5, cx + 5, 11, cx + 6, 18])
        .fill(0xf6dc96)
        .stroke({ color: 0x6e3a0c, width: 1.2 });
      root.addChild(crown);
      if (this.huashengLevel > 0) {
        const lotusAura = new Graphics();
        const petals = Math.min(9, this.huashengLevel + 3);
        lotusAura.ellipse(0, 4, 38, 13.5).stroke({ color: 0xe8c368, width: 1.8, alpha: 0.78 });
        for (let pi = 0; pi < petals; pi++) {
          const ang = (Math.PI * 2 * pi) / petals;
          lotusAura.circle(Math.cos(ang) * 38, 4 + Math.sin(ang) * 13.5, this.huashengLevel >= 9 ? 2.8 : 2.2).fill({ color: pi % 2 === 0 ? 0xf4d892 : 0xd9685d, alpha: 0.85 });
        }
        root.addChildAt(lotusAura, 0);
      }
      if (this.equippedTitle || this.huashengLevel > 0) {
        const cleanTitle = this.equippedTitle
          .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
          .replace(/\s{2,}/g, ' ')
          .trim();
        const prefix = this.huashengLevel > 0 ? `化圣${this.huashengLevel}·` : '';
        const titleLabel = cleanTitle ? `${prefix}${cleanTitle}` : `化圣${this.huashengLevel}层`;
        const titleTxt = new Text({
          text: titleLabel,
          style: new TextStyle({
            fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
            fontSize: 11.5,
            fontWeight: '900',
            fill: '#f7e09a',
          }),
        });
        titleTxt.anchor.set(0.5, 0.5);
        titleTxt.y = -(targetHeight + 14);
        const pw = Math.max(88, Math.ceil(titleTxt.width + 24));
        const py = -(targetHeight + 24);
        const plaque = new Graphics();
        plaque
          .roundRect(-pw / 2, py, pw, 20, 6)
          .fill({ color: 0x2a1416, alpha: 0.9 })
          .stroke({ color: 0xe8be66, width: 1.3, alpha: 0.92 });
        plaque
          .moveTo(-pw / 2 + 12, py + 1.2)
          .lineTo(pw / 2 - 12, py + 1.2)
          .stroke({ color: 0xfff0c4, width: 1, alpha: 0.58 });
        // Flanking engraved Tang gold diamond studs
        const studY = py + 10;
        plaque.poly([-pw / 2 + 6, studY - 2.5, -pw / 2 + 8.5, studY, -pw / 2 + 6, studY + 2.5, -pw / 2 + 3.5, studY]).fill(0xf6dc96);
        plaque.poly([pw / 2 - 6, studY - 2.5, pw / 2 - 3.5, studY, pw / 2 - 6, studY + 2.5, pw / 2 - 8.5, studY]).fill(0xf6dc96);
        root.addChild(plaque, titleTxt);
      }
      if (this.escortActive) {
        const flagWrap = new Container();
        flagWrap.x = 28;
        flagWrap.y = -48;
        const flagG = new Graphics();
        flagG.moveTo(0, 18).lineTo(0, -30).stroke({ color: 0xe8be66, width: 2.6 });
        flagG
          .poly([0, -30, 26, -23, 21, -14, 26, -5, 0, 0])
          .fill(this.escortGold ? 0xb83228 : 0x26658c)
          .stroke({ color: 0xf4d892, width: 1.5 });
        const flagTxt = new Text({
          text: '镖',
          style: new TextStyle({
            fontFamily: '"KaiTi", "Microsoft YaHei", serif',
            fontSize: 11.5,
            fontWeight: '900',
            fill: '#fdf3d7',
          }),
        });
        flagTxt.anchor.set(0.5);
        flagTxt.x = 11;
        flagTxt.y = -15;
        flagWrap.addChild(flagG, flagTxt);
        root.addChild(flagWrap);
        escortFlagWrap = flagWrap;
      }
    }

    this.entityLayer.addChild(root);
    return { sourceId, name, spriteKey, isPet, dyeTint, ribbonColor, root, sprite, shadow, backRibbonFx, cloudGraphic, weaponGlowFx, escortFlagWrap, baseScale, x, y, facing: 1 };
  }

  commandWalkTo(x: number, y: number, onArrival: WorldInteraction | null): void {
    const cx = Math.max(120, Math.min(STAGE_W - 95, x));
    const cy = Math.max(205, Math.min(STAGE_H - 52, y));
    this.moveTarget = { x: cx, y: cy };
    this.pendingArrivalAction = onArrival;
    this.spawnClickRipple(cx, cy, onArrival ? 0xf6dc96 : 0xe8c370);
    if (!this.goalMarker) {
      const gm = new Graphics();
      gm.ellipse(0, 0, 17, 7.5).stroke({ color: 0xf6dc96, width: 1.8, alpha: 0.88 });
      gm.ellipse(0, 0, 7.5, 3.4).fill({ color: 0xf8e2a2, alpha: 0.44 });
      gm.poly([0, -5, -4.5, -13, 0, -18, 4.5, -13])
        .fill({ color: 0xf6dc96, alpha: 0.92 })
        .stroke({ color: 0x6e3a0c, width: 1.2 });
      this.decalLayer.addChild(gm);
      this.goalMarker = gm;
    }
    this.goalMarker.x = cx;
    this.goalMarker.y = cy;
    this.goalMarker.visible = true;
  }

  private spawnEscortDeliveryStation(x: number, y: number, receiverName: string, isGold: boolean): void {
    const root = new Container();
    root.x = x;
    root.y = y;
    root.zIndex = Math.round(y) + 2;
    root.eventMode = 'static';
    root.cursor = 'pointer';

    const col = isGold ? 0xe8c370 : 0x6cb4d8;
    const beam = new Graphics();
    beam.poly([-28, -230, 28, -230, 16, 0, -16, 0]).fill({ color: col, alpha: 0.18 });
    beam.poly([-11, -250, 11, -250, 6, 0, -6, 0]).fill({ color: 0xfff5dc, alpha: 0.34 });
    root.addChild(beam);

    const ring = new Graphics();
    ring.ellipse(0, 0, 42, 16).fill({ color: col, alpha: 0.18 }).stroke({ color: col, width: 2.6 });
    ring.ellipse(0, 0, 28, 10.5).stroke({ color: 0xfff5dc, width: 1.4, alpha: 0.72 });
    root.addChild(ring);

    const txt = new Text({
      text: `交镖 · ${receiverName.split('·')[1] ?? receiverName}`,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: 12.5,
        fontWeight: '900',
        fill: '#f6dc96',
      }),
    });
    txt.anchor.set(0.5);
    txt.y = -53;
    const pw = Math.max(138, Math.ceil(txt.width + 30));
    const pill = new Graphics();
    pill.roundRect(-pw / 2, -66, pw, 26, 7).fill({ color: 0x261516, alpha: 0.94 }).stroke({ color: col, width: 1.6 });
    pill.moveTo(-pw / 2 + 14, -64.6).lineTo(pw / 2 - 14, -64.6).stroke({ color: 0xfff5d6, width: 1.1, alpha: 0.56 });
    pill.poly([-pw / 2 + 8, -55.5, -pw / 2 + 10.5, -53, -pw / 2 + 8, -50.5, -pw / 2 + 5.5, -53]).fill(0xf6dc96);
    pill.poly([pw / 2 - 8, -55.5, pw / 2 - 5.5, -53, pw / 2 - 8, -50.5, pw / 2 - 10.5, -53]).fill(0xf6dc96);
    root.addChild(pill, txt);

    root.on('pointerdown', (e) => {
      e.stopPropagation();
      this.commandWalkTo(x, y, { type: 'deliver_escort' });
    });
    root.on('pointerover', () => {
      root.scale.set(1.06);
      pill.tint = 0xfff4d6;
    });
    root.on('pointerout', () => {
      root.scale.set(1);
      pill.tint = 0xffffff;
    });
    this.entityLayer.addChild(root);
  }

  spawnTreasureBeaconAndRun(isHigh = false): void {
    if (this.treasureBeacon) {
      this.treasureBeacon.root.destroy({ children: true });
      this.treasureBeacon = null;
    }
    const spots: Array<[number, number]> =
      this.currentMap === 'changan'
        ? [[520, 480], [745, 445], [455, 385], [795, 535], [635, 365]]
        : [[445, 440], [580, 365], [730, 485], [510, 290], [790, 360]];
    const [tx, ty] = spots[Math.floor(Math.random() * spots.length)];

    const root = new Container();
    root.x = tx;
    root.y = ty;
    root.zIndex = Math.round(ty) - 5;

    const ring = new Graphics();
    const ringFill = isHigh ? 0xd489c5 : 0xe8c370;
    const ringRim = isHigh ? 0xf6dc96 : 0xf4d892;
    ring.circle(0, 0, isHigh ? 42 : 34).fill({ color: ringFill, alpha: 0.22 }).stroke({ color: ringRim, width: 2.8 });
    ring.circle(0, 0, isHigh ? 28 : 22).stroke({ color: isHigh ? 0xc9443b : 0xdcb464, width: 1.6, alpha: 0.85 });
    ring.moveTo(-13, -13).lineTo(13, 13).moveTo(13, -13).lineTo(-13, 13).stroke({ color: 0xf8e2a2, width: 3.2 });
    ring.scale.set(1, 0.56);
    root.addChild(ring);

    const beam = new Graphics();
    beam.rect(isHigh ? -20 : -14, isHigh ? -255 : -180, isHigh ? 40 : 28, isHigh ? 255 : 180).fill({ color: ringFill, alpha: isHigh ? 0.22 : 0.16 });
    if (isHigh) {
      beam.rect(-8, -275, 16, 275).fill({ color: 0xf8e2a2, alpha: 0.36 });
    }
    root.addChild(beam);

    const txt = new Text({
      text: isHigh ? '高级藏宝图坐标' : '藏宝图坐标',
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: isHigh ? 13 : 12.5,
        fontWeight: '900',
        fill: isHigh ? '#f6dc96' : '#f3d58d',
        stroke: { color: '#140b0c', width: 4 },
      }),
    });
    txt.anchor.set(0.5);
    txt.y = -48;
    root.addChild(txt);

    this.entityLayer.addChild(root);
    this.treasureBeacon = { x: tx, y: ty, root, ring };
    this.commandWalkTo(tx, ty, { type: isHigh ? 'dig_high_treasure' : 'dig_treasure', x: tx, y: ty });
  }

  getRadarSnapshot(): RadarSnapshot {
    const leader = this.members[0];
    const qMob = this.mobs.find((m) => m.isQuestTarget);
    return {
      mapId: this.currentMap,
      player: { nx: (leader?.x ?? 640) / STAGE_W, ny: (leader?.y ?? 420) / STAGE_H },
      npcs: this.npcs.map((n) => ({ nx: n.x / STAGE_W, ny: n.y / STAGE_H, name: n.name })),
      portals: this.portals.map((p) => ({ nx: p.x / STAGE_W, ny: p.y / STAGE_H, label: p.label })),
      chests: this.chests.map((c) => ({ nx: c.x / STAGE_W, ny: c.y / STAGE_H })),
      questTarget: qMob ? { nx: qMob.x / STAGE_W, ny: qMob.y / STAGE_H, name: qMob.name } : null,
    };
  }

  commandWalkNormalized(nx: number, ny: number): void {
    this.commandWalkTo(nx * STAGE_W, ny * STAGE_H, null);
  }

  celebrateOnMap(x: number, y: number, text: string, color = '#f6dc96'): void {
    if (this.treasureBeacon) {
      this.treasureBeacon.root.destroy({ children: true });
      this.treasureBeacon = null;
    }
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18;
      const spd = 70 + Math.random() * 110;
      const dot = new Graphics();
      dot.circle(0, 0, 4.2).fill(i % 2 === 0 ? 0xf6dc96 : 0xe58668);
      dot.x = x;
      dot.y = y - 20;
      this.fxLayer.addChild(dot);
      this.particles.push({ g: dot, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 65, life: 0, maxLife: 0.78 });
    }
    const label = new Text({
      text,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: 21,
        fontWeight: '900',
        fill: color,
        stroke: { color: '#140b0c', width: 5 },
      }),
    });
    label.anchor.set(0.5);
    label.x = x;
    label.y = y - 75;
    label.scale.set(0.75);
    this.fxLayer.addChild(label);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 1700;
      if (t >= 1) {
        label.destroy();
        return;
      }
      const pop = t < 0.14 ? 0.75 + (t / 0.14) * 0.35 : t < 0.28 ? 1.1 - ((t - 0.14) / 0.14) * 0.1 : 1;
      label.scale.set(pop);
      label.y = y - 75 - t * 48;
      label.alpha = t > 0.7 ? (1 - t) / 0.3 : 1;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnNpcSpeechBubble(): void {
    if (this.npcs.length === 0) return;
    if (this.activeSpeechBubble) {
      this.activeSpeechBubble.destroy({ children: true });
      this.activeSpeechBubble = null;
    }
    const npc = this.npcs[Math.floor(Math.random() * this.npcs.length)];
    if (!npc.quotes.length) return;
    const line = npc.quotes[Math.floor(Math.random() * npc.quotes.length)];

    const bubble = new Container();
    const baseY = npc.y - 152;
    bubble.x = npc.x;
    bubble.y = baseY + 8;
    bubble.alpha = 0;
    const txt = new Text({
      text: line,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 11.5,
        fontWeight: '800',
        fill: '#2a1712',
      }),
    });
    txt.anchor.set(0.5);
    const padX = 13;
    const w = Math.min(264, txt.width + padX * 2);
    const bg = new Graphics();
    bg.roundRect(-w / 2 + 2, -13, w, 29, 8).fill({ color: 0x0c0809, alpha: 0.28 });
    bg.roundRect(-w / 2, -15, w, 29, 8)
      .fill({ color: 0xf8eed6, alpha: 0.96 })
      .stroke({ color: 0xc89436, width: 1.8 });
    bg.moveTo(-w / 2 + 12, -13.6).lineTo(w / 2 - 12, -13.6).stroke({ color: 0xffffff, width: 1.1, alpha: 0.75 });
    bg.circle(-w / 2 + 6, -9, 1.8).fill({ color: 0xb83228, alpha: 0.78 });
    bg.roundRect(-w / 2 + 2.5, -12.5, w - 5, 24, 6).stroke({ color: 0xb8862d, width: 0.7, alpha: 0.4 });
    bg.poly([-6, 14, 6, 14, 0, 21]).fill(0xf8eed6).stroke({ color: 0xc89436, width: 1.4 });
    bubble.addChild(bg, txt);
    this.fxLayer.addChild(bubble);
    this.activeSpeechBubble = bubble;

    const start = performance.now();
    const dur = 4200;
    const anim = () => {
      if (this.activeSpeechBubble !== bubble || !this.ready) {
        if (bubble.parent) bubble.destroy({ children: true });
        return;
      }
      const elapsed = performance.now() - start;
      if (elapsed >= dur) {
        bubble.destroy({ children: true });
        this.activeSpeechBubble = null;
        return;
      }
      if (elapsed < 200) {
        const k = elapsed / 200;
        bubble.alpha = k;
        bubble.y = baseY + (1 - k) * 8;
      } else if (elapsed > dur - 320) {
        const k = (dur - elapsed) / 320;
        bubble.alpha = Math.max(0, k);
        bubble.y = baseY - (1 - k) * 6;
      } else {
        bubble.alpha = 1;
        bubble.y = baseY;
      }
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnClickRipple(x: number, y: number, color: number): void {
    const c = color;
    const g = new Graphics();
    g.x = x;
    g.y = y;
    g.ellipse(0, 0, 28, 13).stroke({ color: c, width: 2.2, alpha: 0.92 });
    g.ellipse(0, 0, 14, 6.5).stroke({ color: 0xfaf0d2, width: 1.4, alpha: 0.82 });
    g.moveTo(-22, 0).lineTo(-14, 0).moveTo(14, 0).lineTo(22, 0).moveTo(0, -10).lineTo(0, -6).moveTo(0, 6).lineTo(0, 10).stroke({ color: c, width: 1.6, alpha: 0.88 });
    this.decalLayer.addChild(g);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 460;
      if (t >= 1) {
        g.destroy();
        return;
      }
      g.scale.set(0.42 + t * 1.12);
      g.alpha = 1 - t;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private update(dt: number): void {
    this.animTime += dt;
    this.stepSoundCooldown = Math.max(0, this.stepSoundCooldown - dt);

    // Periodic lively NPC speech bubbles in Chang'an, Tiangong & Longgong!
    if (this.currentMap === 'changan' || this.currentMap === 'tiangong' || this.currentMap === 'longgong') {
      this.speechTimer -= dt;
      if (this.speechTimer <= 0) {
        this.spawnNpcSpeechBubble();
        this.speechTimer = 6.5;
      }
    }

    const leader = this.members[0];
    let isMoving = false;
    let stepDist = 0;

    if (leader) {
      let kx = 0;
      let ky = 0;
      if (this.keysDown.has('a') || this.keysDown.has('arrowleft')) kx -= 1;
      if (this.keysDown.has('d') || this.keysDown.has('arrowright')) kx += 1;
      if (this.keysDown.has('w') || this.keysDown.has('arrowup')) ky -= 1;
      if (this.keysDown.has('s') || this.keysDown.has('arrowdown')) ky += 1;

      const speed = this.flyingMount ? 410 : 265;
      if (kx !== 0 || ky !== 0) {
        const len = Math.hypot(kx, ky);
        const step = speed * dt;
        const nx = Math.max(115, Math.min(STAGE_W - 95, leader.x + (kx / len) * step));
        const ny = Math.max(200, Math.min(STAGE_H - 50, leader.y + (ky / len) * step));
        stepDist = Math.hypot(nx - leader.x, ny - leader.y);
        this.moveLeaderTo(leader, nx, ny);
        this.moveTarget = null;
        this.pendingArrivalAction = null;
        isMoving = true;
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - leader.x;
        const dy = this.moveTarget.y - leader.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 12) {
          const action = this.pendingArrivalAction;
          this.moveTarget = null;
          this.pendingArrivalAction = null;
          if (action) {
            this.spawnClickRipple(leader.x, leader.y + 2, 0xf6dc96);
            this.onInteract(action);
          }
        } else {
          const step = Math.min(dist, speed * dt);
          stepDist = step;
          this.moveLeaderTo(leader, leader.x + (dx / dist) * step, leader.y + (dy / dist) * step);
          isMoving = true;
        }
      }

      if (isMoving && this.stepSoundCooldown <= 0) {
        sfx.step();
        this.stepSoundCooldown = 0.24;
      }

      // Classic 暗雷遇敌 when 摄妖香 is OFF in wild maps!
      if (stepDist > 0 && this.currentMap !== 'changan' && !this.incenseEnabled && !this.pendingArrivalAction) {
        this.ambushStepAccum += stepDist;
        if (this.ambushStepAccum >= 460) {
          this.ambushStepAccum = 0;
          this.moveTarget = null;
          this.onInteract({ type: 'wild_ambush' });
        }
      }

      // Update follower train
      for (let i = 1; i < this.members.length; i++) {
        const m = this.members[i];
        const trailIdx = Math.min(this.pathTrail.length - 1, i * 22);
        const targetPt = this.pathTrail[trailIdx];
        if (targetPt) {
          const dx = targetPt.x - m.x;
          const dy = targetPt.y - m.y;
          const d = Math.hypot(dx, dy);
          if (d > 1.5) {
            m.x += dx * Math.min(1, dt * 14);
            m.y += dy * Math.min(1, dt * 14);
            if (Math.abs(dx) > 0.8) {
              const movingRight = dx > 0;
              m.facing = m.isPet ? (movingRight ? 1 : -1) : movingRight ? -1 : 1;
            }
          }
          m.root.x = m.x;
          m.root.y = m.y;
          m.root.zIndex = Math.round(m.y);
          m.sprite.scale.x = m.baseScale * m.facing;
          const flyOffset = !m.isPet && this.flyingMount ? -8 : 0;
          const idleWave = Math.sin(this.animTime * 2.8 + i);
          const strideBounce = d > 2.2 ? -Math.abs(Math.sin(this.animTime * 11.5 + i * 0.9)) * 6.5 : idleWave * 2;
          m.sprite.y = flyOffset + strideBounce;
          m.sprite.scale.y = d > 2.2 ? m.baseScale : m.baseScale * (1 + idleWave * 0.014);
          m.sprite.skew.x = d > 2.2 ? (dx > 0 ? 0.045 : -0.045) : Math.cos(this.animTime * 1.9 + i) * 0.012;
          m.shadow.scale.set(1 - Math.abs(strideBounce) * 0.014, 1 - Math.abs(strideBounce) * 0.014);
          if (m.backRibbonFx) {
            this.drawHeroSilkRibbon(m.backRibbonFx, m.ribbonColor, this.animTime * (d > 2.2 ? 4.8 : 2.3) + i * 1.3, m.facing);
          }
          if (m.weaponGlowFx) {
            m.weaponGlowFx.rotation = Math.sin(this.animTime * 2.3 + i) * 0.24;
            m.weaponGlowFx.alpha = 0.65 + Math.sin(this.animTime * 4.5 + i) * 0.28;
          }
          if (m.cloudGraphic && m.cloudGraphic.visible) {
            const cWave = Math.sin(this.animTime * 3.6 + i * 0.9);
            m.cloudGraphic.y = cWave * 2.2;
            m.cloudGraphic.scale.set(1 + cWave * 0.04, 1 - cWave * 0.025);
          }
          if (d > 2.6 && this.particles.length < 38 && Math.random() < (this.flyingMount ? 0.08 : 0.055)) {
            const fp = new Graphics();
            if (this.flyingMount && !m.isPet) {
              fp.ellipse(0, 0, 7, 3.1).fill({ color: 0xfff5dc, alpha: 0.3 });
            } else {
              fp.ellipse(0, 0, 3.6, 1.8).fill({ color: 0xe6d6bc, alpha: 0.35 });
            }
            fp.x = m.x + (Math.random() - 0.5) * 14;
            fp.y = m.y + 3;
            this.fxLayer.addChild(fp);
            this.particles.push({ g: fp, vx: (Math.random() - 0.5) * 10, vy: -6 - Math.random() * 6, life: 0, maxLife: 0.38 });
          }
        }
      }

      if (this.wasLeaderMoving && !isMoving) {
        this.leaderSettleT = 0.2;
      }
      this.wasLeaderMoving = isMoving;
      let settleScaleX = 1;
      let settleScaleY = 1;
      if (this.leaderSettleT > 0) {
        this.leaderSettleT = Math.max(0, this.leaderSettleT - dt);
        const sq = Math.sin((this.leaderSettleT / 0.2) * Math.PI);
        settleScaleX = 1 + sq * 0.045;
        settleScaleY = 1 - sq * 0.045;
      }
      const flyLift = this.flyingMount ? -9 : 0;
      const leaderBounce = isMoving ? -Math.abs(Math.sin(this.animTime * 11.5)) * 7.5 : Math.sin(this.animTime * 2.8) * 2;
      leader.sprite.y = flyLift + leaderBounce;
      leader.sprite.scale.set(leader.baseScale * leader.facing * settleScaleX, leader.baseScale * settleScaleY);
      leader.sprite.skew.x = isMoving ? (leader.facing < 0 ? 0.05 : -0.05) : Math.cos(this.animTime * 1.9) * 0.012;
      leader.shadow.scale.set(1 - Math.abs(leaderBounce) * 0.014, 1 - Math.abs(leaderBounce) * 0.014);
      if (leader.backRibbonFx) {
        this.drawHeroSilkRibbon(leader.backRibbonFx, leader.ribbonColor, this.animTime * (isMoving ? 5.2 : 2.3), leader.facing);
      }
      if (leader.weaponGlowFx) {
        leader.weaponGlowFx.rotation = Math.sin(this.animTime * 2.3) * 0.24;
        leader.weaponGlowFx.alpha = 0.65 + Math.sin(this.animTime * 4.5) * 0.28;
      }
      if (leader.escortFlagWrap) {
        leader.escortFlagWrap.rotation = Math.sin(this.animTime * (isMoving ? 9.5 : 3.2)) * (isMoving ? 0.14 : 0.055);
      }
      if (leader.cloudGraphic && leader.cloudGraphic.visible) {
        const cWave = Math.sin(this.animTime * 3.6);
        leader.cloudGraphic.y = cWave * 2.2;
        leader.cloudGraphic.scale.set(1 + cWave * 0.04, 1 - cWave * 0.025);
      }
      // Subtle walking dust puffs, aquatic jade water ripples on water terrain, or silky Tang auspicious cloud puffs!
      if (isMoving && Math.random() < (this.flyingMount ? 0.3 : 0.24)) {
        const onWater =
          !this.flyingMount &&
          (this.currentMap === 'longgong' ||
            (this.currentMap === 'donghai' && leader.x < 540) ||
            (this.currentMap === 'changan' && leader.x > 775 && leader.y > 515));
        const spark = new Graphics();
        if (this.flyingMount) {
          if (Math.random() < 0.34) {
            spark.poly([0, -4.5, 1.8, -1.5, 4.5, 0, 1.8, 1.5, 0, 4.5, -1.8, 1.5, -4.5, 0, -1.8, -1.5]).fill({ color: 0xf8e2a2, alpha: 0.88 });
            spark.circle(0, 0, 5.5).fill({ color: this.mountAuraHex, alpha: 0.24 });
          } else {
            spark.ellipse(0, 0, 9.5, 4.2).fill({ color: 0xfff5dc, alpha: 0.38 });
            spark.ellipse(5, -1.5, 5.5, 2.8).fill({ color: this.mountAuraHex, alpha: 0.32 });
          }
          this.particles.push({ g: spark, vx: (Math.random() - 0.5) * 16, vy: -8 - Math.random() * 6, life: 0, maxLife: 0.58 });
        } else if (onWater) {
          spark.ellipse(0, 0, 10, 4).stroke({ color: 0xdcf7ff, width: 1.5, alpha: 0.62 });
          spark.ellipse(0, 0, 5, 2).fill({ color: 0x63cfa7, alpha: 0.24 });
          this.particles.push({ g: spark, vx: (Math.random() - 0.5) * 6, vy: -2, life: 0, maxLife: 0.52 });
        } else if ((this.costumeAuraHex !== null || this.huashengLevel > 0) && Math.random() < 0.45) {
          const trailCol = this.costumeAuraHex ?? 0xf6dc96;
          spark.ellipse(0, 0, 4.4, 2.2).fill({ color: trailCol, alpha: 0.72 });
          spark.circle(0, 0, 1.5).fill({ color: 0xfff8e6, alpha: 0.85 });
          this.particles.push({ g: spark, vx: (Math.random() - 0.5) * 18, vy: -14 - Math.random() * 10, life: 0, maxLife: 0.56, rotSpeed: 2.2 });
        } else {
          spark.ellipse(0, 0, 4.5, 2.2).fill({ color: 0xe8dcc4, alpha: 0.45 });
          this.particles.push({ g: spark, vx: (Math.random() - 0.5) * 16, vy: -8 - Math.random() * 8, life: 0, maxLife: 0.4 });
        }
        spark.x = leader.x + (Math.random() - 0.5) * (onWater ? 12 : 20);
        spark.y = leader.y + 3;
        this.fxLayer.addChild(spark);
      }
    }

    if (this.goalMarker) {
      if (this.moveTarget) {
        this.goalMarker.visible = true;
        const p = 0.92 + Math.sin(this.animTime * 6.5) * 0.14;
        this.goalMarker.scale.set(p);
        this.goalMarker.alpha = 0.65 + Math.sin(this.animTime * 6.5) * 0.28;
      } else {
        this.goalMarker.visible = false;
      }
    }
    // Delicate antique-gold stepping breadcrumb dots between squad leader and distant click waypoint!
    if (this.moveTarget && leader) {
      const distToGoal = Math.hypot(this.moveTarget.x - leader.x, this.moveTarget.y - leader.y);
      if (distToGoal > 56) {
        if (!this.walkTrailGraphic) {
          this.walkTrailGraphic = new Graphics();
          this.decalLayer.addChild(this.walkTrailGraphic);
        }
        this.walkTrailGraphic.clear();
        const dots = Math.min(7, Math.max(3, Math.floor(distToGoal / 52)));
        const flow = (this.animTime * 1.4) % 1;
        for (let di = 0; di < dots; di++) {
          const frac = (di + flow) / dots;
          if (frac < 0.08 || frac > 0.94) continue;
          const bx = leader.x + (this.moveTarget.x - leader.x) * frac;
          const by = leader.y + (this.moveTarget.y - leader.y) * frac;
          const fade = Math.sin(frac * Math.PI);
          this.walkTrailGraphic.ellipse(bx, by, 4.2, 2.0).fill({ color: 0xf6dc96, alpha: 0.22 + fade * 0.42 });
        }
        this.walkTrailGraphic.visible = true;
      } else if (this.walkTrailGraphic) {
        this.walkTrailGraphic.visible = false;
      }
    } else if (this.walkTrailGraphic) {
      this.walkTrailGraphic.visible = false;
    }

    // Animate Chang'an lantern glow flicker & canal water shimmer!
    if (this.sunShaftsGraphic) {
      const baseA = this.timeOfDay === 'night' ? 0.52 : this.timeOfDay === 'sunset' ? 1.15 : 0.92;
      this.sunShaftsGraphic.alpha = baseA * (0.86 + Math.sin(this.animTime * 0.75) * 0.14);
    }
    const nightExtra = this.timeOfDay === 'night' ? 1 : this.timeOfDay === 'sunset' ? 0.45 : 0;
    for (const lg of this.livingGlows) {
      const flicker = Math.sin(this.animTime * lg.speed + lg.phase) * 0.14;
      lg.g.alpha = Math.min(1, lg.baseAlpha + nightExtra * lg.nightBoost + flicker);
      const sc = 1 + flicker * 0.35;
      lg.g.scale.set(sc);
    }
    const glintTint = this.timeOfDay === 'sunset' ? 0xffd9a0 : this.timeOfDay === 'night' ? 0xdcf4ff : 0xffffff;
    const glintNightBoost = this.timeOfDay === 'night' ? 0.14 : 0;
    for (const wg of this.waterGlints) {
      const wave = Math.sin(this.animTime * wg.speed + wg.phase);
      wg.g.x = wg.baseX + wave * 6;
      wg.g.tint = glintTint;
      wg.g.alpha = 0.16 + glintNightBoost + (wave + 1) * 0.22;
      wg.g.scale.x = 0.7 + (wave + 1) * 0.28;
    }
    for (const cr of this.skyCranes) {
      cr.x += cr.vx * dt;
      cr.y = cr.baseY + Math.sin(this.animTime * 1.1 + cr.flapPhase) * 9;
      if (cr.dir > 0 && cr.x > STAGE_W + 70) cr.x = -70;
      else if (cr.dir < 0 && cr.x < -70) cr.x = STAGE_W + 70;
      this.drawSkyCrane(cr);
    }
    for (const koi of this.canalKoi) {
      koi.angle += koi.speed * dt;
      this.drawCanalKoi(koi);
    }
    for (const rp of this.realmProps) {
      if (rp.kind === 'cloud') {
        rp.g.x += rp.vx * dt;
        rp.g.y = rp.baseY + Math.sin(this.animTime * rp.speed + rp.phase) * rp.range;
        if (rp.vx > 0 && rp.g.x > STAGE_W + 120) rp.g.x = -120;
        else if (rp.vx < 0 && rp.g.x < -120) rp.g.x = STAGE_W + 120;
      } else if (rp.kind === 'mist') {
        const cyc = (this.animTime * rp.speed + rp.phase) % 1;
        rp.g.y = rp.baseY + cyc * rp.range;
        rp.g.x = rp.baseX + Math.sin(this.animTime * 1.4 + rp.phase) * 6;
        rp.g.alpha = Math.sin(cyc * Math.PI) * 0.85;
        rp.g.scale.set(0.85 + cyc * 0.35);
      } else if (rp.kind === 'incense') {
        const wave = Math.sin(this.animTime * rp.speed + rp.phase);
        rp.g.y = rp.baseY - ((this.animTime * 9 + rp.phase * 5) % 16);
        rp.g.x = rp.baseX + wave * 4.5;
        rp.g.alpha = 0.35 + (wave + 1) * 0.22;
      } else if (rp.kind === 'lantern') {
        rp.g.x = rp.baseX + Math.sin(this.animTime * rp.speed * 0.7 + rp.phase) * rp.range;
        rp.g.y = rp.baseY + Math.cos(this.animTime * rp.speed + rp.phase) * (rp.range * 0.65);
        rp.g.alpha = 0.6 + Math.sin(this.animTime * 2.6 + rp.phase) * 0.28;
      } else if (rp.kind === 'surf') {
        const wave = Math.sin(this.animTime * rp.speed + rp.phase);
        rp.g.x = rp.baseX + wave * rp.range;
        rp.g.y = rp.baseY - wave * (rp.range * 0.45);
        rp.g.alpha = 0.16 + (wave + 1) * 0.24;
      } else if (rp.kind === 'petal') {
        const drift = Math.sin(this.animTime * rp.speed + rp.phase);
        rp.g.x = rp.baseX + drift * rp.range;
        rp.g.y = rp.baseY + Math.cos(this.animTime * rp.speed * 0.8 + rp.phase) * 5;
        rp.g.rotation = drift * 0.45;
        rp.g.alpha = 0.56 + (drift + 1) * 0.18;
      } else if (rp.kind === 'ripple') {
        const cyc = (this.animTime * rp.speed + rp.phase) % 1;
        rp.g.scale.set(0.45 + cyc * 1.15);
        rp.g.alpha = Math.sin(cyc * Math.PI) * 0.52;
      } else if (rp.kind === 'sway') {
        rp.g.skew.x = Math.sin(this.animTime * rp.speed + rp.phase) * rp.range;
      }
    }

    for (const npc of this.npcs) {
      if (npc.sprite) {
        const wave = Math.sin(this.animTime * 2.4 + npc.bobPhase);
        const sway = Math.cos(this.animTime * 1.6 + npc.bobPhase);
        const bob = wave * 2.0;
        const baseSc = Math.abs(npc.sprite.scale.x);
        npc.sprite.y = bob;
        npc.sprite.scale.y = baseSc * (1 + wave * 0.015);
        npc.sprite.skew.x = sway * 0.012;
        if (npc.shadow) {
          const sc = 1 - bob * 0.014;
          npc.shadow.scale.set(sc, sc);
        }
        if (npc.halo) {
          const nearLeader = leader ? Math.hypot(leader.x - npc.x, leader.y - npc.y) < 125 : false;
          const baseHaloAlpha = nearLeader ? 0.88 : 0.72;
          npc.halo.alpha = Math.min(1, baseHaloAlpha + Math.sin(this.animTime * (nearLeader ? 4.2 : 2.2) + npc.bobPhase) * 0.2);
          const haloPulse = nearLeader ? 1.07 + Math.sin(this.animTime * 4.2 + npc.bobPhase) * 0.05 : 1;
          npc.halo.scale.set(haloPulse);
        }
      }
    }

    for (const m of this.mobs) {
      if ((m.isBoss || m.isQuestTarget) && this.particles.length < 36 && Math.random() < dt * 2.2) {
        const em = new Graphics();
        const emberCol = m.isQuestTarget ? 0xf6dc96 : 0xd9483b;
        em.poly([0, -3.2, 2.2, 0, 0, 3.2, -2.2, 0]).fill({ color: emberCol, alpha: 0.78 });
        em.x = m.x + (Math.random() - 0.5) * 44;
        em.y = m.y + 2;
        this.fxLayer.addChild(em);
        this.particles.push({ g: em, vx: (Math.random() - 0.5) * 10, vy: -26 - Math.random() * 18, life: 0, maxLife: 0.95 });
      }
      if (m.questRing) {
        const pulse = 1 + Math.sin(this.animTime * 5) * 0.1;
        m.questRing.scale.set(pulse);
      }
      if (m.questChevron) {
        const baseY = -(116 + 14 + 22);
        m.questChevron.y = baseY + Math.sin(this.animTime * 5.2 + m.bobPhase) * 4.5;
        m.questChevron.scale.set(1 + Math.sin(this.animTime * 5.2 + m.bobPhase) * 0.08);
      }
      if (m.isQuestTarget) {
        if (m.sprite) {
          const qw = Math.sin(this.animTime * 3.5);
          const qb = qw * 3;
          const qSc = Math.abs(m.sprite.scale.x);
          m.sprite.y = qb;
          m.sprite.scale.y = qSc * (1 + qw * 0.016);
          m.sprite.skew.x = Math.cos(this.animTime * 2.1) * 0.015;
          if (m.shadow) m.shadow.scale.set(1 - qb * 0.014, 1 - qb * 0.014);
        }
        continue;
      }
      m.waitTimer -= dt;
      const dx = m.targetX - m.x;
      const dy = m.targetY - m.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 4) {
        const step = Math.min(dist, 42 * dt);
        m.x += (dx / dist) * step;
        m.y += (dy / dist) * step;
        if (Math.abs(dx) > 0.5) m.facing = dx > 0 ? 1 : -1;
        if (m.sprite) {
          const hop = -Math.abs(Math.sin(this.animTime * 8 + m.bobPhase)) * 5;
          const baseSc = Math.abs(m.sprite.scale.x);
          m.sprite.y = hop;
          m.sprite.scale.set(baseSc * m.facing, baseSc);
          m.sprite.skew.x = m.facing * 0.032;
          if (m.shadow) m.shadow.scale.set(1 + hop * 0.018, 1 + hop * 0.018);
        }
      } else {
        if (m.sprite) {
          const iw = Math.sin(this.animTime * 3 + m.bobPhase);
          const ib = iw * 2;
          const baseSc = Math.abs(m.sprite.scale.x);
          m.sprite.y = ib;
          m.sprite.scale.y = baseSc * (1 + iw * 0.015);
          m.sprite.skew.x = Math.cos(this.animTime * 1.8 + m.bobPhase) * 0.014;
          if (m.shadow) m.shadow.scale.set(1 - ib * 0.014, 1 - ib * 0.014);
        }
        if (m.waitTimer <= 0) {
          m.targetX = m.homeX + (Math.random() - 0.5) * 110;
          m.targetY = m.homeY + (Math.random() - 0.5) * 60;
          m.waitTimer = 2.5 + Math.random() * 2.5;
        }
      }
      if (m.root) {
        m.root.x = m.x;
        m.root.y = m.y;
        m.root.zIndex = Math.round(m.y);
      }
    }

    for (const p of this.portals) {
      if (p.ring) {
        p.ring.rotation += dt * 1.4;
        p.ring.alpha = 0.78 + Math.sin(this.animTime * 3.2) * 0.18;
      }
      if (this.particles.length < 36 && Math.random() < dt * 2.8) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 18 + Math.random() * 20;
        const pm = new Graphics();
        pm.circle(0, 0, 2.2 + Math.random() * 1.2).fill({ color: Math.random() < 0.55 ? 0x63cfa7 : 0xf6dc96, alpha: 0.75 });
        pm.x = p.x + Math.cos(ang) * rad;
        pm.y = p.y + Math.sin(ang) * rad * 0.5;
        this.fxLayer.addChild(pm);
        this.particles.push({ g: pm, vx: -Math.sin(ang) * 14, vy: -24 - Math.random() * 16, life: 0, maxLife: 0.95 });
      }
    }
    for (const st of this.nightStars) {
      const tw = Math.sin(this.animTime * st.speed + st.phase);
      st.g.alpha = Math.max(0.22, Math.min(1, st.baseAlpha + tw * 0.28));
      st.g.scale.set(0.88 + (tw + 1) * 0.14);
    }
    for (const c of this.chests) {
      const pulse = 1 + Math.sin(this.animTime * 4.5 + c.bobPhase) * 0.1;
      c.aura.scale.set(pulse);
      c.root.y = c.y + Math.sin(this.animTime * 3.2 + c.bobPhase) * 2.5;
      if (this.particles.length < 36 && Math.random() < dt * 2.4) {
        const glint = new Graphics();
        glint.circle(0, 0, 2.2).fill({ color: 0xf8e2a2, alpha: 0.9 });
        glint.circle(0, 0, 4.8).fill({ color: 0xe8c370, alpha: 0.25 });
        glint.x = c.x + (Math.random() - 0.5) * 32;
        glint.y = c.y - 16;
        this.fxLayer.addChild(glint);
        this.particles.push({ g: glint, vx: (Math.random() - 0.5) * 10, vy: -24 - Math.random() * 14, life: 0, maxLife: 0.85 });
      }
    }
    for (const env of this.skyEnvelopes) {
      if (env.y < env.targetY) {
        env.y = Math.min(env.targetY, env.y + env.speedY * dt);
      }
      env.root.x = env.baseX + Math.sin(this.animTime * 2.6 + env.phase) * 14;
      env.root.y = env.y + Math.sin(this.animTime * 4.2 + env.phase) * 4.5;
      env.root.rotation = Math.sin(this.animTime * 3.1 + env.phase) * 0.1;
      const pulse = 1 + Math.sin(this.animTime * 5.2 + env.phase) * 0.14;
      env.aura.scale.set(pulse);
    }
    for (const kb of this.kindergartenBabies) {
      const wanderX = Math.sin(this.animTime * 1.45 + kb.phase) * 28;
      const wanderY = Math.cos(this.animTime * 1.15 + kb.phase) * 11;
      kb.root.x = kb.homeX + wanderX;
      kb.root.y = kb.homeY + wanderY;
      kb.root.zIndex = Math.round(kb.root.y);
      const hop = Math.abs(Math.sin(this.animTime * 6.4 + kb.phase));
      kb.sprite.y = -hop * 12;
      kb.shadow.scale.set(1 - hop * 0.22, 1 - hop * 0.22);
      kb.rainbowRing.rotation += dt * (kb.isRareJackpot ? 2.4 : 1.6);
      const rPulse = 1 + Math.sin(this.animTime * 4.8 + kb.phase) * 0.12;
      kb.rainbowRing.scale.set(rPulse, rPulse * 0.56);
    }
    if (this.baguaSpinGraphic) {
      this.baguaSpinGraphic.rotation += dt * 0.45;
      this.baguaSpinGraphic.alpha = 0.72 + Math.sin(this.animTime * 2.2) * 0.22;
    }
    if (this.treasureBeacon) this.treasureBeacon.ring.rotation += dt * 2.2;

    if (this.particles.length < 28 && Math.random() < dt * 7) {
      this.spawnAmbientParticle();
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.g.destroy();
        this.particles.splice(i, 1);
      } else {
        p.g.x += p.vx * dt;
        p.g.y += p.vy * dt;
        if (p.rotSpeed) p.g.rotation += p.rotSpeed * dt;
        p.g.alpha = 1 - p.life / p.maxLife;
      }
    }
  }

  private drawSkyCrane(cr: SkyCraneNode): void {
    const g = cr.g;
    g.clear();
    g.x = cr.x;
    g.y = cr.y;
    g.scale.set(cr.scale * cr.dir, cr.scale);
    const flap = Math.sin(this.animTime * cr.flapSpeed + cr.flapPhase);
    const wingTipY = -12 + flap * 14;
    const farWingY = -10 + Math.sin(this.animTime * cr.flapSpeed + cr.flapPhase + 0.35) * 11;
    const bodyCol = this.timeOfDay === 'sunset' ? 0xffe4c8 : this.timeOfDay === 'night' ? 0xd8e8fa : 0xfffaf0;
    const wingCol = this.timeOfDay === 'sunset' ? 0xffd7b0 : this.timeOfDay === 'night' ? 0xc8dcf2 : 0xfff8eb;
    // Far translucent wing
    g.moveTo(2, -1).quadraticCurveTo(-4, farWingY - 4, -14, farWingY).stroke({ color: wingCol, width: 2.2, alpha: 0.62, cap: 'round' });
    // Slender white body & outstretched neck + tail plume
    g.moveTo(-14, 2).lineTo(14, -2).stroke({ color: bodyCol, width: 3, alpha: 0.88, cap: 'round' });
    g.circle(15, -2.5, 2.2).fill({ color: bodyCol, alpha: 0.92 });
    // Red-crowned crane accent dot + slender beak
    g.circle(15.2, -3.5, 1.1).fill({ color: 0xc93b32, alpha: 0.9 });
    g.moveTo(16.8, -2.2).lineTo(22, -1.6).stroke({ color: 0xe8be66, width: 1.2, alpha: 0.85 });
    // Near flapping wing with ink-black feather tips
    g.moveTo(4, -1).quadraticCurveTo(-2, wingTipY - 5, -13, wingTipY).stroke({ color: bodyCol, width: 3.1, alpha: 0.92, cap: 'round' });
    g.moveTo(-9, wingTipY + 1).lineTo(-14, wingTipY).stroke({ color: 0x2a2024, width: 2.4, alpha: 0.78, cap: 'round' });
    g.alpha = this.timeOfDay === 'night' ? 0.52 : 0.84;
  }

  private drawCanalKoi(koi: CanalKoiNode): void {
    const g = koi.g;
    g.clear();
    const x = koi.cx + Math.cos(koi.angle) * koi.rx;
    const y = koi.cy + Math.sin(koi.angle) * koi.ry;
    const vx = -Math.sin(koi.angle) * koi.rx * koi.speed;
    const vy = Math.cos(koi.angle) * koi.ry * koi.speed;
    g.x = x;
    g.y = y;
    g.rotation = Math.atan2(vy, vx);
    g.scale.set(koi.scale);
    const wag = Math.sin(this.animTime * 6.5 + koi.tailPhase) * 3.2;
    // Soft underwater shadow
    g.ellipse(-1, 3.2, 8.5, 3.4).fill({ color: 0x091a16, alpha: 0.28 });
    // Tapered koi body & flowing pectoral fins
    g.ellipse(0, 0, 8.2, 3.2).fill({ color: koi.bodyColor, alpha: 0.78 });
    g.ellipse(2, -0.4, 3.2, 1.8).fill({ color: koi.spotColor, alpha: 0.72 });
    g.ellipse(1.5, -3.4, 3.4, 1.3).fill({ color: koi.bodyColor, alpha: 0.52 });
    g.ellipse(1.5, 3.4, 3.4, 1.3).fill({ color: koi.bodyColor, alpha: 0.52 });
    // Undulating ribbon tail fin
    g.moveTo(-7.2, 0)
      .quadraticCurveTo(-11.5, wag * 0.6, -15, wag - 2.6)
      .lineTo(-13.2, wag * 0.8)
      .lineTo(-15, wag + 2.6)
      .quadraticCurveTo(-11.5, wag * 0.6, -7.2, 0)
      .fill({ color: koi.bodyColor, alpha: 0.68 });
  }

  private moveLeaderTo(leader: FollowMember, nx: number, ny: number): void {
    const dx = nx - leader.x;
    if (Math.abs(dx) > 0.4) leader.facing = dx > 0 ? -1 : 1;
    leader.x = nx;
    leader.y = ny;
    leader.root.x = nx;
    leader.root.y = ny;
    leader.root.zIndex = Math.round(ny);

    const last = this.pathTrail[0];
    if (!last || Math.hypot(nx - last.x, ny - last.y) >= 3.2) {
      this.pathTrail.unshift({ x: nx, y: ny });
      if (this.pathTrail.length > 160) this.pathTrail.pop();
    }
    this.onCoordUpdate?.(this.currentMap, Math.round(nx / 4), Math.round((STAGE_H - ny) / 4));
  }

  private spawnAmbientParticle(): void {
    const g = new Graphics();
    if (this.timeOfDay === 'night' && Math.random() < 0.55) {
      // Glowing nocturnal golden fireflies dancing across the moonlit Tang world!
      g.circle(0, 0, 3.0).fill(0xf6dc96);
      g.circle(0, 0, 6.5).fill({ color: 0xe8c370, alpha: 0.28 });
      g.x = 120 + Math.random() * 1040;
      g.y = 160 + Math.random() * 440;
      this.fxLayer.addChild(g);
      this.particles.push({ g, vx: (Math.random() - 0.5) * 28, vy: -14 + (Math.random() - 0.5) * 20, life: 0, maxLife: 3.0 });
      return;
    }
    if (this.currentMap === 'changan') {
      const r = Math.random();
      if (r < 0.36) {
        g.circle(0, 0, 2.3).fill(0xf6dc96);
        g.circle(0, 0, 5.2).fill({ color: 0xe67e3e, alpha: 0.28 });
        g.x = 242 + (Math.random() - 0.5) * 28;
        g.y = 246 + (Math.random() - 0.5) * 14;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: (Math.random() - 0.5) * 18, vy: -32 - Math.random() * 24, life: 0, maxLife: 1.4 });
      } else if (r < 0.58) {
        // Rising Bagua alchemy cauldron spirit wisps on Chang'an's east terrace
        g.circle(0, 0, 2.2).fill(0xf6dc96);
        g.circle(0, 0, 5.4).fill({ color: 0xd489c5, alpha: 0.26 });
        g.x = 1112 + (Math.random() - 0.5) * 34;
        g.y = 252 + (Math.random() - 0.5) * 16;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: (Math.random() - 0.5) * 14, vy: -28 - Math.random() * 18, life: 0, maxLife: 1.6 });
      } else {
        g.ellipse(0, 0, 4.2, 2.2).fill({ color: 0xf8c6bc, alpha: 0.84 });
        g.ellipse(1.5, -0.6, 2.2, 1.2).fill({ color: 0xfff4ec, alpha: 0.72 });
        g.rotation = Math.random() * Math.PI;
        g.x = 850 + Math.random() * 380;
        g.y = 90 + Math.random() * 220;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: -18 - Math.random() * 16, vy: 18 + Math.random() * 14, life: 0, maxLife: 3.5, rotSpeed: 1.1 + Math.random() * 0.9 });
      }
    } else if (this.currentMap === 'dayanta') {
      // Warm Buddhist lantern gold-leaf incense sparks
      g.circle(0, 0, 2.4).fill(0xf6dc96);
      g.circle(0, 0, 5.4).fill({ color: 0xe8c370, alpha: 0.24 });
      g.x = 180 + Math.random() * 920;
      g.y = 220 + Math.random() * 420;
      this.fxLayer.addChild(g);
      this.particles.push({ g, vx: (Math.random() - 0.5) * 14, vy: -24 - Math.random() * 20, life: 0, maxLife: 2.2 });
    } else if (this.currentMap === 'tiangong') {
      // Luminous golden celestial motes & immortal peach petals
      if (Math.random() < 0.5) {
        g.circle(0, 0, 2.6).fill(0xfff4cc);
        g.circle(0, 0, 5.6).fill({ color: 0xe8c370, alpha: 0.26 });
        g.x = 140 + Math.random() * 1000;
        g.y = 140 + Math.random() * 480;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: (Math.random() - 0.5) * 16, vy: -22 - Math.random() * 18, life: 0, maxLife: 2.6 });
      } else {
        g.ellipse(0, 0, 4.4, 2.4).fill({ color: 0xf8d0d8, alpha: 0.85 });
        g.rotation = Math.random() * Math.PI;
        g.x = 180 + Math.random() * 980;
        g.y = 80 + Math.random() * 260;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: -16 - Math.random() * 14, vy: 16 + Math.random() * 14, life: 0, maxLife: 3.4, rotSpeed: 1.0 + Math.random() * 0.9 });
      }
    } else if (this.currentMap === 'huaguoshan') {
      // Shimmering waterfall mist sparkles & sakura peach petals!
      if (Math.random() < 0.5) {
        g.circle(0, 0, 2.8).fill(0xcfe9f5);
        g.x = 340 + Math.random() * 600;
        g.y = 140 + Math.random() * 240;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: (Math.random() - 0.5) * 18, vy: 28 + Math.random() * 22, life: 0, maxLife: 2.0 });
      } else {
        g.ellipse(0, 0, 4.4, 2.4).fill({ color: 0xf8c6bc, alpha: 0.85 });
        g.ellipse(1.4, -0.6, 2.2, 1.2).fill({ color: 0xfff4ec, alpha: 0.72 });
        g.rotation = Math.random() * Math.PI;
        g.x = 160 + Math.random() * 960;
        g.y = 90 + Math.random() * 260;
        this.fxLayer.addChild(g);
        this.particles.push({ g, vx: -18 - Math.random() * 14, vy: 16 + Math.random() * 12, life: 0, maxLife: 3.3, rotSpeed: 1.0 + Math.random() * 0.9 });
      }
    } else if (this.currentMap === 'longgong') {
      // Shimmering translucent underwater crystal bubbles rising gently!
      g.circle(0, 0, 2.5 + Math.random() * 2.5).stroke({ color: 0xcfe9f5, width: 1.5, alpha: 0.85 }).fill({ color: 0x6cb4d8, alpha: 0.22 });
      g.x = 120 + Math.random() * 1040;
      g.y = 320 + Math.random() * 340;
      this.fxLayer.addChild(g);
      this.particles.push({ g, vx: (Math.random() - 0.5) * 14, vy: -28 - Math.random() * 24, life: 0, maxLife: 3.1 });
    } else if (this.currentMap === 'difu') {
      // Eerie celadon-jade & xuan-plum underworld spirit wisps
      g.circle(0, 0, 3.2).fill(Math.random() < 0.6 ? 0x63cfa7 : 0xc792d6);
      g.x = 140 + Math.random() * 1000;
      g.y = 180 + Math.random() * 460;
      this.fxLayer.addChild(g);
      this.particles.push({ g, vx: (Math.random() - 0.5) * 20, vy: -18 - Math.random() * 16, life: 0, maxLife: 2.8 });
    } else {
      g.circle(0, 0, 2.8).fill(Math.random() < 0.5 ? 0xcfe9f5 : 0x79ccb0);
      g.x = 120 + Math.random() * 1040;
      g.y = 140 + Math.random() * 480;
      this.fxLayer.addChild(g);
      this.particles.push({ g, vx: (Math.random() - 0.5) * 24, vy: -12 + Math.random() * 24, life: 0, maxLife: 2.4 });
    }
  }

  spawnEmoteBubble(code: string, face: string, caption: string, allFive = false): void {
    const targets = allFive ? this.members : this.members.slice(0, 1);
    targets.forEach((m: FollowMember, idx: number) => {
      setTimeout(() => {
        const wrap = new Container();
        wrap.x = m.x;
        wrap.y = m.y - 122;
        const txt = new Text({
          text: `${face} ${code} ${allFive && idx > 0 ? '' : caption}`.trim(),
          style: new TextStyle({
            fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
            fontSize: 12,
            fontWeight: '900',
            fill: '#2a1712',
          }),
        });
        txt.anchor.set(0.5);
        const w = Math.max(76, Math.ceil(txt.width + 26));
        const bubble = new Graphics();
        bubble.roundRect(-w / 2 + 2, -15, w, 30, 9).fill({ color: 0x0c0809, alpha: 0.28 });
        bubble
          .roundRect(-w / 2, -17, w, 30, 9)
          .fill({ color: 0xf8eed6, alpha: 0.96 })
          .stroke({ color: 0xc89436, width: 2 });
        bubble.moveTo(-w / 2 + 10, -15.6).lineTo(w / 2 - 10, -15.6).stroke({ color: 0xffffff, width: 1.1, alpha: 0.72 });
        bubble.circle(-w / 2 + 6, -11, 1.8).fill({ color: 0xb83228, alpha: 0.76 });
        bubble.poly([-6, 13, 6, 13, 0, 21]).fill(0xf8eed6).stroke({ color: 0xc89436, width: 1.4 });
        txt.y = -2;
        wrap.addChild(bubble, txt);
        this.fxLayer.addChild(wrap);

        const start = performance.now();
        const dur = 2300;
        const anim = () => {
          const t = (performance.now() - start) / dur;
          if (t >= 1) {
            wrap.destroy({ children: true });
            return;
          }
          const pop = t < 0.12 ? 0.5 + (t / 0.12) * 0.65 : t < 0.24 ? 1.15 - ((t - 0.12) / 0.12) * 0.15 : 1;
          wrap.scale.set(pop);
          wrap.x = m.x;
          wrap.y = m.y - 122 - t * 22;
          wrap.alpha = t > 0.75 ? (1 - t) / 0.25 : 1;
          requestAnimationFrame(anim);
        };
        requestAnimationFrame(anim);
      }, idx * 85);
    });
  }

  getActiveEnvelopeCount(): number {
    return this.skyEnvelopes.length;
  }

  spawnSkyRedEnvelopes(count = 6, kingIndex = 0): void {
    if (!this.ready) return;
    // Clear stale overflow if user spams
    if (this.skyEnvelopes.length >= 12) {
      for (const old of this.skyEnvelopes) old.root.destroy({ children: true });
      this.skyEnvelopes = [];
    }
    const spreadX = [240, 395, 555, 725, 890, 1035];
    for (let i = 0; i < count; i++) {
      const isKing = i === kingIndex;
      const id = `env_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`;
      const baseX = spreadX[i % spreadX.length] + (Math.random() - 0.5) * 42;
      const targetY = 235 + (i % 2) * 95 + Math.random() * 55;
      const startY = 85 + (i % 3) * 24;

      const root = new Container();
      root.x = baseX;
      root.y = startY;
      root.eventMode = 'static';
      root.cursor = 'pointer';

      const aura = new Graphics();
      aura.circle(0, 0, isKing ? 38 : 29).fill({ color: isKing ? 0xf6dc96 : 0xe67363, alpha: isKing ? 0.32 : 0.22 });
      aura.circle(0, 0, isKing ? 28 : 22).stroke({ color: 0xfff3cf, width: isKing ? 2.4 : 1.6, alpha: 0.85 });

      const body = new Graphics();
      const w = isKing ? 44 : 36;
      const h = isKing ? 54 : 44;
      body
        .roundRect(-w / 2, -h / 2, w, h, 7)
        .fill(isKing ? 0x9e221b : 0xb83228)
        .stroke({ color: isKing ? 0xf6dc96 : 0xe8c370, width: isKing ? 3 : 2.2 });
      body.moveTo(-w / 2 + 8, -h / 2 + 1.4).lineTo(w / 2 - 8, -h / 2 + 1.4).stroke({ color: 0xfff8dc, width: 1.2, alpha: 0.68 });
      // Golden top flap arc & hanging imperial silk tassel
      body
        .moveTo(-w / 2 + 2, -h / 2 + 6)
        .quadraticCurveTo(0, -h / 2 + 22, w / 2 - 2, -h / 2 + 6)
        .stroke({ color: 0xfff3cf, width: 2 });
      body.moveTo(0, h / 2).lineTo(0, h / 2 + 7).stroke({ color: 0xf6dc96, width: 2.2, cap: 'round' });
      // Center gold coin seal
      body
        .circle(0, 2, isKing ? 11 : 9)
        .fill(0xf6dc96)
        .stroke({ color: 0x7c3e0d, width: 1.8 });
      if (isKing) {
        body.poly([w / 2 - 5, -h / 2 - 4, w / 2 - 3.5, -h / 2 - 0.5, w / 2, h / 2 - h + 1, w / 2 - 3.5, -h / 2 + 2.5, w / 2 - 5, -h / 2 + 6, w / 2 - 6.5, -h / 2 + 2.5, w / 2 - 10, -h / 2 + 1, w / 2 - 6.5, -h / 2 - 0.5]).fill(0xfff6d6);
      }

      const glyph = new Text({
        text: isKing ? '福' : '财',
        style: new TextStyle({
          fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
          fontSize: isKing ? 14 : 12.5,
          fontWeight: '900',
          fill: '#7f1d1d',
        }),
      });
      glyph.anchor.set(0.5);
      glyph.y = 2;

      const tag = new Text({
        text: isKing ? '金顶大红包' : '点我抢红包',
        style: new TextStyle({
          fontFamily: '"Microsoft YaHei", sans-serif',
          fontSize: 10.5,
          fontWeight: '900',
          fill: isKing ? '#f8e2a2' : '#f3d58d',
          stroke: { color: '#450a0a', width: 3.5 },
        }),
      });
      tag.anchor.set(0.5);
      tag.y = h / 2 + 12;

      root.addChild(aura, body, glyph, tag);
      this.fxLayer.addChild(root);

      const node: SkyRedEnvelopeNode = {
        id,
        isKing,
        root,
        aura,
        baseX,
        targetY,
        y: startY,
        phase: Math.random() * Math.PI * 2,
        speedY: 95 + Math.random() * 45,
      };
      this.skyEnvelopes.push(node);

      root.on('pointerdown', (e) => {
        e.stopPropagation();
        this.collectSkyEnvelopeById(node.id);
      });
      root.on('pointerover', () => {
        root.scale.set(1.12);
        aura.alpha = 1;
      });
      root.on('pointerout', () => {
        root.scale.set(1);
        aura.alpha = 0.85;
      });
    }
    this.launchFireworksShow(3);
  }

  collectSkyEnvelopeById(envelopeId: string): boolean {
    const idx = this.skyEnvelopes.findIndex((e) => e.id === envelopeId);
    if (idx === -1) return false;
    const node = this.skyEnvelopes[idx];
    const ex = node.root.x;
    const ey = node.root.y;
    const isKing = node.isKing;
    node.root.destroy({ children: true });
    this.skyEnvelopes.splice(idx, 1);
    this.spawnClickRipple(ex, ey, isKing ? 0xf6dc96 : 0xe8a862);
    this.onInteract({ type: 'claim_red_envelope', envelopeId, isKing, x: ex, y: ey });
    return true;
  }

  collectAllSkyEnvelopes(): number {
    const copy = [...this.skyEnvelopes];
    copy.forEach((n, i) => {
      setTimeout(() => this.collectSkyEnvelopeById(n.id), i * 110);
    });
    return copy.length;
  }

  // Sprint 56: 🌈 2.5D Live Wild Mutant Pet Kindergarten (野外宝宝幼儿园实景奇遇)
  getActiveKindergartenCount(): number {
    return this.kindergartenBabies.length;
  }

  spawnKindergartenBabies(
    babies: Array<{ speciesId: string; name: string; spriteKey: string; isRareJackpot: boolean }>
  ): void {
    if (!this.ready) return;
    if (this.kindergartenBabies.length > 0) {
      for (const b of this.kindergartenBabies) b.root.destroy({ children: true });
      this.kindergartenBabies = [];
    }
    const spots = [
      { x: 355, y: 405 },
      { x: 645, y: 365 },
      { x: 920, y: 415 },
    ];
    babies.forEach((b, idx) => {
      const spot = spots[idx % spots.length];
      const id = `kg_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`;
      const root = new Container();
      root.x = spot.x;
      root.y = spot.y;
      root.zIndex = Math.round(spot.y);
      root.eventMode = 'static';
      root.cursor = 'pointer';

      // Spinning Imperial Gold / Xuan-Plum ground halo
      const rainbowRing = new Graphics();
      rainbowRing
        .circle(0, 0, b.isRareJackpot ? 46 : 38)
        .fill({ color: b.isRareJackpot ? 0xe8c370 : 0xd489c5, alpha: b.isRareJackpot ? 0.24 : 0.18 });
      rainbowRing
        .circle(0, 0, b.isRareJackpot ? 40 : 33)
        .stroke({ color: b.isRareJackpot ? 0xf6dc96 : 0xe8c370, width: 2.6, alpha: 0.9 });
      rainbowRing
        .circle(0, 0, b.isRareJackpot ? 28 : 23)
        .stroke({ color: b.isRareJackpot ? 0xc9443b : 0xd489c5, width: 1.8, alpha: 0.8 });
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const r = b.isRareJackpot ? 40 : 33;
        const colors = [0xf6dc96, 0xd489c5, 0x6cb4d8, 0x46b28a, 0xe8c370, 0xd9685d];
        rainbowRing.circle(Math.cos(ang) * r, Math.sin(ang) * r, 3.2).fill(colors[k % colors.length]);
      }
      rainbowRing.y = 4;
      rainbowRing.scale.set(1, 0.54);

      const tex = this.textures.get(b.spriteKey) ?? this.textures.get('pet_paopao') ?? Texture.WHITE;
      const sprite = new Sprite(tex);
      sprite.anchor.set(0.5, 0.9);
      const targetH = b.isRareJackpot ? 98 : 86;
      const scale = targetH / Math.max(1, tex.height);
      sprite.scale.set(scale);
      sprite.tint = b.isRareJackpot ? 0xfff8dc : 0xffffff;

      const label = new Text({
        text: b.isRareJackpot ? `金环变异·${b.name} (点捉)` : `变异·${b.name} (点捉)`,
        style: new TextStyle({
          fontFamily: b.isRareJackpot ? '"KaiTi", "STKaiti", "Microsoft YaHei", serif' : '"Microsoft YaHei", sans-serif',
          fontSize: b.isRareJackpot ? 12 : 11,
          fontWeight: '900',
          fill: b.isRareJackpot ? '#f6dc96' : '#f2d8f8',
          stroke: { color: '#140b0c', width: 3.2 },
        }),
      });
      label.anchor.set(0.5);
      label.y = -(targetH + 14);
      const pw = Math.max(132, Math.ceil(label.width + 24));
      const py = -(targetH + 25);
      const pill = new Graphics();
      pill
        .roundRect(-pw / 2, py, pw, 22, 6)
        .fill({ color: b.isRareJackpot ? 0x3b1714 : 0x241529, alpha: 0.92 })
        .stroke({ color: b.isRareJackpot ? 0xe8be66 : 0xd489c5, width: 1.5 });
      pill
        .moveTo(-pw / 2 + 12, py + 1.2)
        .lineTo(pw / 2 - 12, py + 1.2)
        .stroke({ color: b.isRareJackpot ? 0xfff0c4 : 0xf2d8f8, width: 1, alpha: 0.52 });
      if (b.isRareJackpot) {
        pill.poly([0, py - 5, -5.5, py - 11, 0, py - 16, 5.5, py - 11]).fill(0xf6dc96).stroke({ color: 0x9b2218, width: 1.2 });
      }

      const kgShadow = new Graphics();
      kgShadow.ellipse(0, 4, b.isRareJackpot ? 30 : 25, 10).fill({ color: 0x0b080a, alpha: 0.44 });
      const kgHoverRing = new Graphics();
      kgHoverRing.ellipse(0, 4, b.isRareJackpot ? 52 : 44, b.isRareJackpot ? 19 : 16).stroke({ color: 0xf6dc96, width: 2.2, alpha: 0.92 });
      kgHoverRing.visible = false;
      root.addChild(kgShadow, rainbowRing, kgHoverRing, sprite, pill, label);
      this.entityLayer.addChild(root);

      const node: KindergartenBabyNode = {
        id,
        speciesId: b.speciesId,
        isRareJackpot: b.isRareJackpot,
        root,
        sprite,
        shadow: kgShadow,
        rainbowRing,
        homeX: spot.x,
        homeY: spot.y,
        phase: idx * 2.1 + Math.random(),
      };
      this.kindergartenBabies.push(node);

      root.on('pointerdown', (e) => {
        e.stopPropagation();
        this.catchKindergartenBabyById(node.id);
      });
      root.on('pointerover', () => {
        kgHoverRing.visible = true;
        sprite.tint = 0xfff8e6;
        root.scale.set(1.06);
      });
      root.on('pointerout', () => {
        kgHoverRing.visible = false;
        sprite.tint = b.isRareJackpot ? 0xfff8dc : 0xffffff;
        root.scale.set(1);
      });
    });
    this.launchFireworksShow(4);
  }

  catchKindergartenBabyById(babyId: string): boolean {
    const idx = this.kindergartenBabies.findIndex((b) => b.id === babyId);
    if (idx === -1) return false;
    const node = this.kindergartenBabies[idx];
    const bx = node.root.x;
    const by = node.root.y;
    const speciesId = node.speciesId;
    const isRareJackpot = node.isRareJackpot;
    node.root.destroy({ children: true });
    this.kindergartenBabies.splice(idx, 1);
    this.spawnClickRipple(bx, by, isRareJackpot ? 0xf6dc96 : 0x63cfa7);
    this.onInteract({ type: 'catch_kindergarten_baby', babyId, speciesId, isRareJackpot, x: bx, y: by });
    return true;
  }

  catchAllKindergartenBabies(): number {
    const copy = [...this.kindergartenBabies];
    copy.forEach((n, i) => {
      setTimeout(() => this.catchKindergartenBabyById(n.id), i * 160);
    });
    return copy.length;
  }

  launchFireworksShow(bursts = 5): void {
    const palette = [0xf6dc96, 0xe87b68, 0x6cb4d8, 0x63cfa7, 0xe5964a, 0xd489c5];
    for (let b = 0; b < bursts; b++) {
      setTimeout(() => {
        if (!this.ready) return;
        const cx = 210 + Math.random() * 860;
        const cy = 115 + Math.random() * 195;
        const primary = palette[b % palette.length];
        const secondary = palette[(b + 2) % palette.length];
        const burstContainer = new Container();
        burstContainer.x = cx;
        burstContainer.y = cy;
        this.fxLayer.addChild(burstContainer);

        const flash = new Graphics();
        flash.circle(0, 0, 26).fill({ color: 0xffffff, alpha: 0.72 });
        flash.circle(0, 0, 52).fill({ color: primary, alpha: 0.25 });
        burstContainer.addChild(flash);

        const sparks: Array<{ g: Graphics; vx: number; vy: number }> = [];
        const count = 26;
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
          const spd = 85 + Math.random() * 95;
          const dot = new Graphics();
          const col = i % 2 === 0 ? primary : secondary;
          dot.circle(0, 0, i % 3 === 0 ? 4.2 : 3.0).fill(col);
          dot.circle(0, 0, 6.5).fill({ color: col, alpha: 0.28 });
          burstContainer.addChild(dot);
          sparks.push({ g: dot, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd });
        }

        const start = performance.now();
        const dur = 1180;
        const anim = () => {
          const elapsed = performance.now() - start;
          const t = elapsed / dur;
          if (t >= 1 || !this.ready) {
            burstContainer.destroy({ children: true });
            return;
          }
          flash.alpha = Math.max(0, 1 - t * 3.8);
          flash.scale.set(1 + t * 1.4);
          const sec = elapsed / 1000;
          for (const sp of sparks) {
            sp.g.x = sp.vx * sec * (1 - t * 0.28);
            sp.g.y = sp.vy * sec * (1 - t * 0.28) + 75 * sec * sec;
            sp.g.alpha = t > 0.55 ? (1 - t) / 0.45 : 1;
          }
          requestAnimationFrame(anim);
        };
        requestAnimationFrame(anim);
      }, b * 240);
    }
  }

  destroy(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    if (this.ready) {
      this.app.destroy(true);
      this.ready = false;
    }
  }
}
