import { Application, Assets, BlurFilter, Container, Graphics, Sprite, Text, TextStyle, Texture } from 'pixi.js';
import { BattleUnit, BattleVfxEvent } from '@shared/types';
import { PET_DYES } from '@shared/gameData';
import { BattleSession } from '@shared/battleEngine';
import { sfx } from './sfx';

const STAGE_W = 1280;
const STAGE_H = 720;

// Precision-calibrated interior octagonal arena tile coordinates (zero rail/pillar or pet-vs-hero label overlap!)
const ALLY_HERO_POS: Array<[number, number]> = [
  [1044, 382],
  [970, 428],
  [896, 474],
  [822, 520],
  [748, 562],
];

const ALLY_PET_POS: Array<[number, number]> = [
  [860, 294],
  [786, 340],
  [712, 386],
  [638, 432],
  [564, 476],
];

const ENEMY_BACK_POS: Array<[number, number]> = [
  [358, 286],
  [442, 240],
  [278, 334],
  [522, 198],
  [208, 380],
];

const ENEMY_FRONT_POS: Array<[number, number]> = [
  [496, 348],
  [574, 302],
  [418, 394],
  [648, 258],
  [342, 438],
];

interface UnitDisplay {
  battleId: string;
  root: Container;
  sprite: Sprite;
  shadow: Graphics;
  backRibbonFx?: Graphics;
  ribbonColor?: number;
  mythicAura?: Graphics;
  capRing?: Graphics;
  bossPlinth?: Graphics;
  weaponGlowFx?: Container;
  selectRing: Graphics;
  targetRing: Graphics;
  hoverRing: Graphics;
  lowHpRing?: Graphics;
  buffRing: Graphics;
  sealRing: Graphics;
  sealTalisman: Graphics;
  luohanDome: Graphics;
  hpBg: Graphics;
  hpLagFill: Graphics;
  hpFill: Graphics;
  mpFill: Graphics;
  rageFill: Graphics;
  barW: number;
  barY: number;
  hpRatio: number;
  hpLagRatio: number;
  nameText: Text;
  statusText: Text;
  homeX: number;
  homeY: number;
  baseScale: number;
  baseTint: number;
  targetHeight: number;
  facingDir: number;
  bobPhase: number;
  isHero: boolean;
  isFloating: boolean;
  lowHp: boolean;
  bossEnraged: boolean;
  buffKind: 'none' | 'atk' | 'matk';
  rageReady: boolean;
  resting: boolean;
  enterT: number;
  enterDelay: number;
}

const FLOATING_SPECIES = new Set([
  'fenghuang',
  'leiniaoren',
  'jiguanniao',
  'jiuweihu',
  'huayao',
  'paopao',
  'chiguo',
  'vampy',
]);

interface AmbientMote {
  g: Graphics;
  vx: number;
  vy: number;
  phase: number;
  rotSpeed?: number;
}

const SPRITE_KEYS = [
  'hero_jianxia',
  'hero_longtai',
  'hero_fangcun',
  'hero_huasheng',
  'hero_mowang',
  'pet_dahai',
  'pet_vampy',
  'pet_huayao',
  'pet_tongzi',
  'pet_paopao',
  'pet_boss_guiwang',
  'pet_fenghuang',
  'pet_longgui',
  'pet_qilin',
  'pet_leiniaoren',
  'pet_jiguanniao',
  'pet_sunwukong',
  'pet_jiuweihu',
  'pet_diting',
  'pet_super_diting',
  'pet_chiguo',
  'pet_baize',
] as const;

export class BattleStage {
  private app: Application;
  private containerEl: HTMLElement;
  private bleedLayer = new Container();
  private stageRoot = new Container();
  private worldLayer = new Container();
  private bgLayer = new Container();
  private formationLayer = new Container();
  private ambientLayer = new Container();
  private unitLayer = new Container();
  private vfxLayer = new Container();
  private uiOverlayLayer = new Container();
  private bleedBgSprite: Sprite | null = null;
  private bleedShade: Graphics | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private damageStaggerIdx = 0;
  private arenaGlows: Array<{ g: Graphics; baseAlpha: number; speed: number; phase: number }> = [];
  private cameraZoom = 1;
  private cameraZoomTarget = 1;
  private baseStageScale = 1;
  private baseStageX = 0;
  private baseStageY = 0;

  private textures = new Map<string, Texture>();
  private units = new Map<string, UnitDisplay>();
  private motes: AmbientMote[] = [];
  private selectedActorId: string | null = null;
  private selectedTargetId: string | null = null;
  private onUnitClick: (battleId: string) => void;
  private onUnitHover?: (battleId: string | null) => void;
  private animTime = 0;
  private shakeIntensity = 0;
  private ready = false;
  private bannerContainer = new Container();
  private timeOverlay = new Graphics();
  private timeOfDay: 'day' | 'sunset' | 'night' = 'day';
  private flashOverlay = new Graphics();
  private currentArenaKey = '';
  private comboContainer = new Container();
  private aimArcGraphic = new Graphics();
  private actingRing = new Graphics();
  private actingUnitId: string | null = null;
  private isPlayingTurn = false;
  private comboFadeTimer = 0;

  constructor(
    containerEl: HTMLElement,
    onUnitClick: (battleId: string) => void,
    onUnitHover?: (battleId: string | null) => void
  ) {
    this.containerEl = containerEl;
    this.onUnitClick = onUnitClick;
    this.onUnitHover = onUnitHover;
    this.app = new Application();
  }

  async init(): Promise<void> {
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

    this.unitLayer.sortableChildren = true;
    this.actingRing.visible = false;
    this.flashOverlay.alpha = 0;
    this.worldLayer.addChild(this.bgLayer, this.formationLayer, this.ambientLayer, this.actingRing, this.unitLayer, this.aimArcGraphic, this.vfxLayer, this.timeOverlay, this.uiOverlayLayer);
    this.uiOverlayLayer.addChild(this.flashOverlay, this.bannerContainer, this.comboContainer);
    this.comboContainer.x = STAGE_W - 210;
    this.comboContainer.y = 148;
    this.stageRoot.addChild(this.worldLayer);
    this.app.stage.addChild(this.bleedLayer, this.stageRoot);

    await this.loadTextures();
    this.setArenaBackground('battle_bg_changan');
    this.spawnAmbientMotes();
    this.layoutViewport();

    this.resizeObserver = new ResizeObserver(() => this.layoutViewport());
    this.resizeObserver.observe(this.containerEl);

    this.app.ticker.add((ticker) => {
      const dt = Math.min(0.05, ticker.deltaMS / 1000);
      this.animTime += dt;
      this.updateIdleAndShake(dt);
    });

    this.ready = true;
  }

  private layoutViewport(): void {
    const vw = Math.max(320, this.containerEl.clientWidth || window.innerWidth || STAGE_W);
    const vh = Math.max(240, this.containerEl.clientHeight || window.innerHeight || STAGE_H);
    this.app.renderer.resize(vw, vh);

    const fitScale = Math.min(vw / STAGE_W, vh / STAGE_H);
    const coverScale = Math.max(vw / STAGE_W, vh / STAGE_H);
    // Gentle overscan zoom on tall screens makes the 2.5D battle arena fill ~82% height while keeping all 20 units safely unclipped!
    const stageScale = Math.min(coverScale, fitScale * 1.11);
    this.baseStageScale = stageScale;
    this.baseStageX = Math.round((vw - STAGE_W * stageScale) / 2);
    this.baseStageY = Math.round((vh - STAGE_H * stageScale) / 2);
    this.applyCameraTransform();

    if (this.bleedBgSprite) {
      const bScale = coverScale * 1.06;
      this.bleedBgSprite.width = STAGE_W * bScale;
      this.bleedBgSprite.height = STAGE_H * bScale;
      this.bleedBgSprite.x = (vw - this.bleedBgSprite.width) / 2;
      this.bleedBgSprite.y = (vh - this.bleedBgSprite.height) / 2;
    }
    if (this.bleedShade) {
      this.bleedShade.clear();
      this.bleedShade.rect(0, 0, vw, vh).fill({ color: 0x161012, alpha: 0.44 });
    }
  }

  private applyCameraTransform(): void {
    const s = this.baseStageScale * this.cameraZoom;
    const dx = (STAGE_W * this.baseStageScale * (this.cameraZoom - 1)) / 2;
    const dy = (STAGE_H * this.baseStageScale * (this.cameraZoom - 1)) / 2;
    this.stageRoot.scale.set(s);
    this.stageRoot.x = this.baseStageX - dx;
    this.stageRoot.y = this.baseStageY - dy;
  }

  private pulseCameraZoom(peak = 1.032, holdMs = 260): void {
    this.cameraZoomTarget = peak;
    setTimeout(() => {
      this.cameraZoomTarget = 1;
    }, holdMs);
  }

  private async loadTextures(): Promise<void> {
    const entries: Array<[string, string]> = [
      ['battle_bg_changan', '/assets/bg/battle_bg_changan.png'],
      ['battle_bg_ghost', '/assets/bg/battle_bg_ghost.png'],
      ['battle_bg_biwu', '/assets/bg/battle_bg_biwu.png'],
      ['map_donghai', '/assets/bg/map_donghai.png'],
      ['map_dayanta', '/assets/bg/map_dayanta.png'],
      ['map_tiangong', '/assets/bg/map_tiangong.png'],
      ['map_longgong', '/assets/bg/map_longgong.png'],
      ['map_huaguoshan', '/assets/bg/map_huaguoshan.png'],
      ...SPRITE_KEYS.map((k): [string, string] => [k, `/assets/sprites/${k}.png`]),
    ];
    await Promise.all(
      entries.map(async ([key, url]) => {
        try {
          const tex = await Assets.load<Texture>(url);
          this.textures.set(key, tex);
        } catch {
          // ignore missing fallback
        }
      })
    );
  }

  public setTimeOfDay(tod: 'day' | 'sunset' | 'night'): void {
    const changed = this.timeOfDay !== tod;
    this.timeOfDay = tod;
    this.rebuildTimeOverlay();
    if (changed && this.currentArenaKey) {
      this.spawnAmbientMotes(this.currentArenaKey);
    }
  }

  private rebuildTimeOverlay(): void {
    this.timeOverlay.clear();
    const isOutdoor =
      this.currentArenaKey === 'battle_bg_biwu' ||
      this.currentArenaKey === 'battle_bg_changan' ||
      this.currentArenaKey === 'map_tiangong' ||
      this.currentArenaKey === 'map_huaguoshan' ||
      this.currentArenaKey === 'map_donghai';
    if (this.timeOfDay === 'sunset') {
      this.timeOverlay.rect(0, 0, STAGE_W, STAGE_H).fill({ color: 0xc8521c, alpha: 0.1 });
      for (let bi = 0; bi < 5; bi++) {
        const a = ((5 - bi) / 5) * 0.12;
        this.timeOverlay.rect(0, bi * 32, STAGE_W, 32).fill({ color: bi < 2 ? 0xa82e24 : 0xe58a38, alpha: a });
      }
      if (isOutdoor) {
        this.timeOverlay.circle(1062, 74, 48).fill({ color: 0xe89c48, alpha: 0.1 });
        this.timeOverlay.circle(1062, 74, 24).fill({ color: 0xf6dc96, alpha: 0.2 });
      }
    } else if (this.timeOfDay === 'night') {
      this.timeOverlay.rect(0, 0, STAGE_W, STAGE_H).fill({ color: 0x0d142c, alpha: 0.24 });
      if (isOutdoor) {
        this.timeOverlay.circle(1082, 68, 46).fill({ color: 0xf6dc96, alpha: 0.08 });
        this.timeOverlay.circle(1082, 68, 16).fill({ color: 0xf8e2a2, alpha: 0.82 });
        this.timeOverlay.circle(1089, 63, 13).fill({ color: 0x161d34, alpha: 0.94 });
      }
    }
  }

  private setArenaBackground(
    arenaKey:
      | 'battle_bg_changan'
      | 'battle_bg_ghost'
      | 'battle_bg_biwu'
      | 'map_donghai'
      | 'map_dayanta'
      | 'map_tiangong'
      | 'map_longgong'
      | 'map_huaguoshan'
  ): void {
    if (this.currentArenaKey === arenaKey) return;
    this.currentArenaKey = arenaKey;
    this.bgLayer.removeChildren();
    this.bleedLayer.removeChildren();
    const bgTex = this.textures.get(arenaKey) ?? this.textures.get('battle_bg_changan');
    if (bgTex) {
      // Softly blurred full-bleed atmospheric bokeh continuation behind stageRoot (zero hard seam or black bars!)
      this.bleedBgSprite = new Sprite(bgTex);
      this.bleedBgSprite.tint = 0xc5b29e;
      this.bleedBgSprite.filters = [new BlurFilter({ strength: 12, quality: 3 })];
      this.bleedShade = new Graphics();
      this.bleedLayer.addChild(this.bleedBgSprite, this.bleedShade);

      const bgSprite = new Sprite(bgTex);
      bgSprite.width = STAGE_W;
      bgSprite.height = STAGE_H;
      this.bgLayer.addChild(bgSprite);

      // Silky 36px warm atmospheric feather along top & bottom edges of stageRoot for seamless framing
      const edgeBlend = new Graphics();
      const washAlpha = arenaKey === 'battle_bg_biwu' ? 0.03 : arenaKey === 'map_tiangong' || arenaKey === 'map_longgong' ? 0.08 : 0.07;
      edgeBlend.rect(0, 0, STAGE_W, STAGE_H).fill({ color: 0x160f10, alpha: washAlpha });
      for (let i = 0; i < 9; i++) {
        const bandH = 4;
        const a = Math.pow((9 - i) / 9, 1.7) * 0.42;
        edgeBlend.rect(0, i * bandH, STAGE_W, bandH).fill({ color: 0x171011, alpha: a });
        edgeBlend.rect(0, STAGE_H - (i + 1) * bandH, STAGE_W, bandH).fill({ color: 0x171011, alpha: a });
      }
      // Subtle translucent dark-lacquer corner depth framing (anchors HUD edges & pops central 20-unit arena!)
      edgeBlend.circle(0, 0, 195).fill({ color: 0x120b0d, alpha: 0.24 });
      edgeBlend.circle(STAGE_W, 0, 195).fill({ color: 0x120b0d, alpha: 0.24 });
      edgeBlend.circle(0, STAGE_H, 185).fill({ color: 0x120b0d, alpha: 0.22 });
      edgeBlend.circle(STAGE_W, STAGE_H, 185).fill({ color: 0x120b0d, alpha: 0.22 });
      // Subtle volumetric atmospheric light shafts for sacred temples & underwater Crystal Palace arenas
      if (arenaKey === 'map_tiangong' || arenaKey === 'map_dayanta') {
        edgeBlend.poly([360, 0, 520, 0, 290, 480, 140, 480]).fill({ color: 0xfff3c4, alpha: 0.048 });
        edgeBlend.poly([780, 0, 930, 0, 720, 490, 580, 490]).fill({ color: 0xfff3c4, alpha: 0.04 });
      } else if (arenaKey === 'map_longgong') {
        edgeBlend.poly([260, 0, 410, 0, 200, 520, 70, 520]).fill({ color: 0x8ecae6, alpha: 0.055 });
        edgeBlend.poly([720, 0, 880, 0, 680, 520, 530, 520]).fill({ color: 0xcfe9f5, alpha: 0.05 });
      }
      this.bgLayer.addChild(edgeBlend);
      this.rebuildTimeOverlay();

      // Living anchored brazier/lantern/pearl/sunbeam light pools tailored to each of the 8 realms!
      this.arenaGlows = [];
      const brazierSpots: Array<[number, number, number, number]> =
        arenaKey === 'battle_bg_biwu'
          ? [
              [582, 166, 34, 0xe67b35],
              [162, 422, 34, 0xe67b35],
              [1116, 422, 34, 0xe67b35],
              [696, 594, 34, 0xe67b35],
            ]
          : arenaKey === 'battle_bg_ghost'
          ? [
              [230, 210, 38, 0x46b28a],
              [1040, 220, 38, 0xb876c4],
              [640, 150, 42, 0x6cb4d8],
            ]
          : arenaKey === 'map_longgong'
          ? [
              [755, 275, 42, 0xf6dc96],
              [970, 378, 42, 0xf6dc96],
              [340, 260, 46, 0x6cb4d8],
            ]
          : arenaKey === 'map_tiangong'
          ? [
              [290, 180, 48, 0xf6dc96],
              [975, 195, 48, 0xf6dc96],
              [640, 120, 56, 0xf2c6c2],
            ]
          : arenaKey === 'map_dayanta'
          ? [
              [410, 240, 34, 0xe8a848],
              [875, 240, 34, 0xe8a848],
              [640, 175, 38, 0xf6dc96],
            ]
          : arenaKey === 'map_huaguoshan'
          ? [
              [545, 225, 50, 0xcfe9f5],
              [190, 360, 40, 0xf2c6c2],
              [1090, 440, 40, 0xf6dc96],
            ]
          : [
              [310, 180, 42, 0xf6dc96],
              [960, 180, 42, 0xf6dc96],
            ];
      for (const [bx, by, rad, col] of brazierSpots) {
        const g = new Graphics();
        g.x = bx;
        g.y = by;
        g.circle(0, 0, rad).fill({ color: col, alpha: 0.24 });
        g.circle(0, 0, rad * 0.45).fill({ color: 0xfff5cc, alpha: 0.3 });
        this.bgLayer.addChild(g);
        this.arenaGlows.push({ g, baseAlpha: 0.65, speed: 3.4 + Math.random() * 1.6, phase: Math.random() * 6 });
      }
      this.spawnAmbientMotes(arenaKey);
      this.layoutViewport();
    }
  }

  private spawnAmbientMotes(arenaKey = 'battle_bg_biwu'): void {
    this.ambientLayer.removeChildren();
    this.motes = [];
    const isPetalRealm = arenaKey === 'map_tiangong' || arenaKey === 'map_huaguoshan';
    const isOceanRealm = arenaKey === 'map_longgong' || arenaKey === 'map_donghai';
    const isGhostRealm = arenaKey === 'battle_bg_ghost';
    for (let i = 0; i < 20; i++) {
      const g = new Graphics();
      const isCloudWisp = i < 4 && (arenaKey === 'battle_bg_biwu' || arenaKey === 'map_tiangong');
      if (isCloudWisp) {
        g.ellipse(0, 0, 56 + i * 14, 14 + (i % 2) * 5).fill({ color: 0xfff5e0, alpha: 0.08 });
        g.ellipse(24, -4, 34, 10).fill({ color: 0xf6dc96, alpha: 0.05 });
        g.x = Math.random() * STAGE_W;
        g.y = 64 + i * 38;
        g.alpha = 0.72;
        this.ambientLayer.addChild(g);
        this.motes.push({
          g,
          vx: 10 + i * 3.5,
          vy: 0,
          phase: Math.random() * Math.PI * 2,
        });
      } else if (isOceanRealm) {
        g.circle(0, 0, 2.5 + Math.random() * 2.8)
          .fill({ color: 0x8ecae6, alpha: 0.2 })
          .stroke({ color: 0xe6f6fc, width: 1.2, alpha: 0.78 });
        g.x = Math.random() * STAGE_W;
        g.y = Math.random() * STAGE_H;
        g.alpha = 0.55;
        this.ambientLayer.addChild(g);
        this.motes.push({
          g,
          vx: (Math.random() - 0.5) * 10,
          vy: -14 - Math.random() * 16,
          phase: Math.random() * Math.PI * 2,
        });
      } else if (isPetalRealm && i % 2 === 0) {
        g.ellipse(0, 0, 4.4, 2.3).fill({ color: 0xf8c6bc, alpha: 0.84 });
        g.ellipse(1.5, -0.6, 2.2, 1.2).fill({ color: 0xfff5ee, alpha: 0.72 });
        g.rotation = Math.random() * Math.PI;
        g.x = Math.random() * STAGE_W;
        g.y = Math.random() * STAGE_H;
        g.alpha = 0.68;
        this.ambientLayer.addChild(g);
        this.motes.push({
          g,
          vx: -14 - Math.random() * 12,
          vy: 10 + Math.random() * 12,
          phase: Math.random() * Math.PI * 2,
          rotSpeed: 0.9 + Math.random() * 1.1,
        });
      } else {
        const isBiwuEmber = arenaKey === 'battle_bg_biwu' && i >= 12;
        const col = isGhostRealm
          ? i % 2 === 0
            ? 0x5eead4
            : 0xc792d6
          : isBiwuEmber
          ? i % 2 === 0
            ? 0xf6dc96
            : 0xe67e3e
          : i % 2 === 0
          ? 0xf6dc96
          : 0xbce6ff;
        g.circle(0, 0, isBiwuEmber ? 2.4 : 1.8 + Math.random() * 2.0).fill(col);
        if (isBiwuEmber) {
          g.circle(0, 0, 5.2).fill({ color: col, alpha: 0.24 });
        }
        g.x = Math.random() * STAGE_W;
        g.y = Math.random() * STAGE_H;
        g.alpha = isBiwuEmber ? 0.52 + Math.random() * 0.34 : 0.24 + Math.random() * 0.42;
        this.ambientLayer.addChild(g);
        this.motes.push({
          g,
          vx: (Math.random() - 0.5) * 14,
          vy: isBiwuEmber ? -18 - Math.random() * 16 : -8 - Math.random() * 12,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
    if (this.timeOfDay === 'night') {
      for (let fi = 0; fi < 6; fi++) {
        const fg = new Graphics();
        fg.poly([0, -4, 1.8, -1.2, 4.5, 0, 1.8, 1.2, 0, 4, -1.8, 1.2, -4.5, 0, -1.8, -1.2]).fill({ color: 0xf6dc96, alpha: 0.92 });
        fg.circle(0, 0, 6.2).fill({ color: 0xe8c370, alpha: 0.22 });
        fg.x = 120 + Math.random() * (STAGE_W - 240);
        fg.y = 140 + Math.random() * (STAGE_H - 260);
        fg.alpha = 0.65;
        this.ambientLayer.addChild(fg);
        this.motes.push({
          g: fg,
          vx: (Math.random() - 0.5) * 18,
          vy: -6 + (Math.random() - 0.5) * 14,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  private renderBattleFormationSigil(formationId: string): void {
    this.formationLayer.removeChildren();
    const colorMap: Record<string, number> = {
      tianfu: 0xe8c370,
      fengyang: 0x5cc49a,
      niaoxiang: 0x6cb8dc,
      huyi: 0xd98a4a,
      leijue: 0xc295df,
    };
    const col = colorMap[formationId] ?? 0xe8c370;
    const g = new Graphics();
    // Subtle engraved stone-inlay isometric formation geometry (matches octagonal arena floor without neon glare!)
    for (let i = 0; i < 4; i++) {
      const [ax, ay] = ALLY_HERO_POS[i];
      const [bx, by] = ALLY_HERO_POS[i + 1];
      g.moveTo(ax, ay + 4).lineTo(bx, by + 4).stroke({ color: col, width: 1.5, alpha: 0.22 });
      const [px, py] = ALLY_PET_POS[i];
      const [qx, qy] = ALLY_PET_POS[i + 1];
      g.moveTo(px, py + 4).lineTo(qx, qy + 4).stroke({ color: col, width: 1.2, alpha: 0.16 });
    }
    for (let i = 0; i < 5; i++) {
      const [hx, hy] = ALLY_HERO_POS[i];
      const [px, py] = ALLY_PET_POS[i];
      g.moveTo(hx, hy + 4).lineTo(px, py + 4).stroke({ color: col, width: 1.1, alpha: 0.15 });
    }
    const cx = 812;
    const cy = 434;
    g.ellipse(cx, cy, 114, 43).stroke({ color: col, width: 1.6, alpha: 0.24 });
    g.ellipse(cx, cy, 76, 29).fill({ color: col, alpha: 0.045 }).stroke({ color: col, width: 1.2, alpha: 0.28 });
    // Engraved 8-direction Tang compass ticks inlaid delicately onto arena stone
    for (let ti = 0; ti < 8; ti++) {
      const a = (Math.PI * 2 * ti) / 8;
      g.moveTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 29)
        .lineTo(cx + Math.cos(a) * 114, cy + Math.sin(a) * 43)
        .stroke({ color: col, width: 1.1, alpha: 0.2 });
    }
    this.formationLayer.addChild(g);

    const glyphMap: Record<string, string> = {
      tianfu: '天',
      fengyang: '风',
      niaoxiang: '鸟',
      huyi: '虎',
      leijue: '雷',
    };
    const sigilChar = new Text({
      text: glyphMap[formationId] ?? '阵',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Songti SC", serif',
        fontSize: 44,
        fontWeight: '900',
        fill: col,
      }),
    });
    sigilChar.anchor.set(0.5);
    sigilChar.x = cx;
    sigilChar.y = cy;
    sigilChar.scale.set(1.18, 0.44);
    sigilChar.alpha = 0.34;
    this.formationLayer.addChild(sigilChar);
  }

  private getUnitHome(unit: BattleUnit): [number, number] {
    if (unit.side === 'ally') {
      return unit.row === 'back'
        ? ALLY_HERO_POS[unit.slotIndex] ?? ALLY_HERO_POS[0]
        : ALLY_PET_POS[unit.slotIndex] ?? ALLY_PET_POS[0];
    }
    return unit.row === 'back'
      ? ENEMY_BACK_POS[unit.slotIndex] ?? ENEMY_BACK_POS[0]
      : ENEMY_FRONT_POS[unit.slotIndex] ?? ENEMY_FRONT_POS[0];
  }

  syncSession(session: BattleSession): void {
    if (!this.ready) return;
    const eid = session.encounterId ?? '';
    const arenaKey =
      session.arenaTier ||
      session.biwuRound ||
      session.chiefSchool ||
      session.damingFloor ||
      session.chuangguanWave ||
      session.isJianhuiRanked ||
      session.petArenaTier ||
      session.guildWarNodeId
        ? 'battle_bg_biwu'
        : session.shengsijieFloor || eid === 'dayanta' || eid.startsWith('dungeon_wujiguo')
        ? 'map_dayanta'
        : eid.startsWith('tiangong') || eid.startsWith('tianxing') || eid.startsWith('disha')
        ? 'map_tiangong'
        : eid.startsWith('longgong') || eid.startsWith('dungeon_shuilu')
        ? 'map_longgong'
        : eid.startsWith('huaguoshan')
        ? 'map_huaguoshan'
        : eid === 'donghai' || eid === 'pet_hunt'
        ? 'map_donghai'
        : eid === 'bandit_raider'
        ? 'battle_bg_changan'
        : 'battle_bg_ghost';
    this.setArenaBackground(arenaKey);
    this.renderBattleFormationSigil(session.formation);

    this.unitLayer.removeChildren();
    this.units.clear();

    session.units.forEach((u, idx) => {
      const disp = this.createUnitDisplay(u);
      disp.enterDelay = (u.row === 'back' ? 0 : 0.06) + (idx % 5) * 0.025;
      disp.enterT = 0;
      if (u.alive) {
        disp.root.alpha = 0;
        disp.root.y = disp.homeY - 14;
      }
      this.units.set(u.battleId, disp);
      this.unitLayer.addChild(disp.root);
    });
    this.refreshHighlights();
    // Show classic Formation Clash banner on turn 1!
    if (session.turn === 1 && session.formationCounterText) {
      const color = session.formationCounterMod > 0 ? 0x63cfa7 : session.formationCounterMod < 0 ? 0xe66a5e : 0xe8c370;
      this.showCalloutBanner(session.formationCounterText, color, 1800);
    }
  }

  private drawFlowingRibbon(g: Graphics, color: number, phase: number, isEnemyRival: boolean): void {
    g.clear();
    const swayA = Math.sin(phase) * 9;
    const swayB = Math.cos(phase * 1.15 + 0.9) * 8;
    const dir = isEnemyRival ? -1 : 1;
    // Left-trailing silk ribbon (披帛) anchored cleanly behind hero shoulders
    g.moveTo(-10 * dir, -66)
      .bezierCurveTo((-34 + swayA * 0.5) * dir, -84, (-44 + swayA) * dir, -44, (-28 + swayB) * dir, -18)
      .stroke({ color, width: isEnemyRival ? 6.5 : 5.5, alpha: 0.55, cap: 'round' });
    g.moveTo(-10 * dir, -66)
      .bezierCurveTo((-34 + swayA * 0.5) * dir, -84, (-44 + swayA) * dir, -44, (-28 + swayB) * dir, -18)
      .stroke({ color: 0xf7e3aa, width: 1.5, alpha: 0.58, cap: 'round' });
    // Right-trailing silk ribbon
    g.moveTo(10 * dir, -64)
      .bezierCurveTo((32 - swayB * 0.5) * dir, -80, (42 - swayB) * dir, -40, (26 - swayA) * dir, -16)
      .stroke({ color, width: isEnemyRival ? 5.5 : 4.5, alpha: 0.45, cap: 'round' });
    g.moveTo(10 * dir, -64)
      .bezierCurveTo((32 - swayB * 0.5) * dir, -80, (42 - swayB) * dir, -40, (26 - swayA) * dir, -16)
      .stroke({ color: 0xf7e3aa, width: 1.2, alpha: 0.48, cap: 'round' });
  }

  private createUnitDisplay(u: BattleUnit): UnitDisplay {
    const [hx, hy] = this.getUnitHome(u);
    const root = new Container();
    root.x = hx;
    root.y = hy;
    root.zIndex = Math.round(hy);
    root.eventMode = 'static';
    root.cursor = 'pointer';

    const isSuperMythic = u.kind === 'pet' && (u.name.includes('超级') || u.subtitle.includes('神兽'));
    const isMythicAura =
      u.kind === 'pet' &&
      (isSuperMythic ||
        u.petSkills.length >= 8 ||
        ['paopao', 'qilin', 'sunwukong', 'jiuweihu', 'diting', 'chiguo', 'baize'].includes(u.speciesId ?? '') ||
        u.subtitle.includes('进阶'));

    // Multi-layered realistic isometric contact shadow (soft penumbra + dark grounded core!)
    const shadow = new Graphics();
    const sw = u.isBoss ? 48 : u.kind === 'hero' ? 38 : isSuperMythic ? 36 : 31;
    const sh = Math.round(sw * 0.34);
    shadow.ellipse(0, 4, sw * 1.18, sh * 1.18).fill({ color: 0x0b0809, alpha: 0.22 });
    shadow.ellipse(0, 4, sw, sh).fill({ color: 0x0c0809, alpha: 0.48 });
    root.addChild(shadow);

    // Subtle, cohesive antique-gold / mythic ground seal (replaces clashing neon foot rings!)
    let mythicAura: Graphics | undefined;
    if (isMythicAura) {
      mythicAura = new Graphics();
      const mr = isSuperMythic ? 40 : 34;
      mythicAura
        .ellipse(0, 4, mr, Math.round(mr * 0.36))
        .fill({ color: isSuperMythic ? 0xe8be66 : 0xd4a45a, alpha: isSuperMythic ? 0.14 : 0.08 })
        .stroke({ color: isSuperMythic ? 0xf5d68a : 0xd6b16a, width: isSuperMythic ? 1.8 : 1.2, alpha: isSuperMythic ? 0.68 : 0.42 });
      if (isSuperMythic) {
        mythicAura.ellipse(0, 4, mr * 0.72, Math.round(mr * 0.25)).stroke({ color: 0xfef0b8, width: 1, alpha: 0.48 });
      }
      root.addChild(mythicAura);
    }

    // Capturable Wild Baby Celadon-Gold Shimmer Plinth (instantly signals catchable mutant/wild pets!)
    let capRing: Graphics | undefined;
    if (u.capturable && u.side === 'enemy' && !u.isBoss) {
      capRing = new Graphics();
      capRing
        .ellipse(0, 4, 38, 13.5)
        .fill({ color: 0x46b28a, alpha: 0.12 })
        .stroke({ color: 0x63cfa7, width: 1.7, alpha: 0.78 });
      capRing.ellipse(0, 4, 27, 9.5).stroke({ color: 0xf6dc96, width: 1.1, alpha: 0.52 });
      root.addChild(capRing);
    }

    // Enemy Boss Imperial Cinnabar-Gold Threat Plinth (instant visual hierarchy on the 2.5D battlefield!)
    let bossPlinth: Graphics | undefined;
    if (u.isBoss && u.side === 'enemy') {
      bossPlinth = new Graphics();
      bossPlinth
        .ellipse(0, 4, 48, 17)
        .fill({ color: 0xb83228, alpha: 0.14 })
        .stroke({ color: 0xe66858, width: 1.9, alpha: 0.72 });
      bossPlinth.ellipse(0, 4, 34, 12).stroke({ color: 0xf6dc96, width: 1.2, alpha: 0.56 });
      for (let bi = 0; bi < 4; bi++) {
        const ang = (Math.PI * 2 * bi) / 4;
        bossPlinth.circle(Math.cos(ang) * 48, 4 + Math.sin(ang) * 17, 2.8).fill({ color: 0xf6dc96, alpha: 0.85 });
      }
      root.addChild(bossPlinth);
    }

    // Hero understated Tang ground plinth (combines costume/spirit-ring into ONE refined lotus base instead of stacked neon circles!)
    if (u.kind === 'hero') {
      const plinth = new Graphics();
      const accentCol =
        u.side === 'enemy'
          ? 0xb8382e
          : u.costumeAuraHex ?? u.spiritRingAuraHex ?? (u.dye && u.dye !== 'none' ? PET_DYES[u.dye]?.tintHex : undefined) ?? 0xd8b164;
      plinth
        .ellipse(0, 4, 38, 13.5)
        .fill({ color: accentCol, alpha: u.side === 'enemy' ? 0.1 : 0.09 })
        .stroke({ color: accentCol, width: 1.5, alpha: u.side === 'enemy' ? 0.52 : 0.48 });
      if (u.side === 'ally' && u.spiritRingAuraHex) {
        for (let bi = 0; bi < 6; bi++) {
          const ang = (Math.PI * 2 * bi) / 6;
          plinth.circle(Math.cos(ang) * 38, 4 + Math.sin(ang) * 13.5, 2.2).fill({ color: 0xf4d892, alpha: 0.72 });
        }
      }
      root.addChild(plinth);
    }

    const selectRing = new Graphics();
    selectRing.ellipse(0, 4, 43, 15.5).stroke({ color: 0xf4d47c, width: 2.6, alpha: 0.94 });
    selectRing.ellipse(0, 4, 34, 12).fill({ color: 0xe8be66, alpha: 0.16 });
    for (const [tx, ty] of [[-44, 4], [44, 4], [0, -12], [0, 20]] as Array<[number, number]>) {
      selectRing.poly([tx - 3.5, ty, tx, ty - 2.4, tx + 3.5, ty, tx, ty + 2.4]).fill({ color: 0xf8e2a2, alpha: 0.92 });
    }
    selectRing.visible = false;
    root.addChild(selectRing);

    const targetRing = new Graphics();
    targetRing.ellipse(0, 4, 45, 16.5).stroke({ color: 0xd9483b, width: 2.6, alpha: 0.94 });
    targetRing.ellipse(0, 4, 34, 12).fill({ color: 0xc2362a, alpha: 0.14 });
    targetRing.visible = false;
    root.addChild(targetRing);

    const hoverRing = new Graphics();
    hoverRing.ellipse(0, 4, 46, 17).stroke({ color: 0xf0d592, width: 1.8, alpha: 0.78 });
    hoverRing.visible = false;
    root.addChild(hoverRing);

    // Critical low-HP warning ground ring for ally heroes (< 30% HP) so healers spot danger instantly!
    let lowHpRing: Graphics | undefined;
    if (u.side === 'ally' && u.kind === 'hero') {
      lowHpRing = new Graphics();
      lowHpRing.ellipse(0, 4, 44, 16).stroke({ color: 0xd9483b, width: 2.2, alpha: 0.85 });
      lowHpRing.ellipse(0, 4, 34, 12).fill({ color: 0xb83228, alpha: 0.14 });
      lowHpRing.visible = false;
      root.addChild(lowHpRing);
    }

    // Subtle pulsing imperial buff aura ring (金刚护法 / 牛劲 / 魔劲激发)
    const buffRing = new Graphics();
    buffRing.ellipse(0, 4, 41, 14.5).stroke({ color: 0xe8a84a, width: 1.8, alpha: 0.76 });
    buffRing.ellipse(0, 4, 30, 10.5).fill({ color: 0xe8a84a, alpha: 0.1 });
    buffRing.visible = u.atkBuffTurns > 0 || u.matkBuffTurns > 0;
    root.addChild(buffRing);

    // Flowing Back-Layer Celestial Silk Ribbons (披帛) for Heroes!
    // Expresses hero dye / costume / rival guild color WITHOUT EVER tinting their face green or blue!!
    let backRibbonFx: Graphics | undefined;
    let ribbonColor: number | undefined;
    if (u.kind === 'hero') {
      const dyeMap: Record<string, number> = {
        gold: 0xe8be5a,
        crimson: 0xc83e32,
        ice: 0x5ba8d8,
        violet: 0xa673cc,
        jade: 0x48ab82,
      };
      ribbonColor =
        u.side === 'enemy'
          ? 0xa82a24
          : (u.dye && dyeMap[u.dye]) || u.costumeAuraHex || 0xdcb464;
      backRibbonFx = new Graphics();
      this.drawFlowingRibbon(backRibbonFx, ribbonColor, Math.random() * Math.PI * 2, u.side === 'enemy');
      root.addChild(backRibbonFx);
    }

    // Subtle back-layer weapon aura (positioned BEHIND character waist so it NEVER obscures faces or weapons!)
    let weaponGlowFx: Container | undefined;
    if (u.weaponGlow && u.weaponGlow !== 'none' && u.kind === 'hero') {
      weaponGlowFx = new Container();
      weaponGlowFx.y = -34;
      const primary = u.weaponGlow === 'mythic_wjb' ? 0xe5a852 : u.weaponGlow === 'dragon160' ? 0xd098e6 : u.weaponGlow === 'gold150' ? 0xe8c368 : 0x7ac2e8;
      if (u.weaponGlow === 'mythic_wjb' || u.weaponGlow === 'dragon160') {
        const orbitArc = new Graphics();
        orbitArc.ellipse(0, 0, 34, 11).stroke({ color: primary, width: 1.3, alpha: 0.44 });
        weaponGlowFx.addChild(orbitArc);
      }
      const orbCount = u.weaponGlow === 'mythic_wjb' ? 3 : 2;
      for (let oi = 0; oi < orbCount; oi++) {
        const ang = (Math.PI * 2 * oi) / orbCount;
        const orb = new Graphics();
        orb.circle(Math.cos(ang) * 34, Math.sin(ang) * 11, 3.2).fill({ color: primary, alpha: 0.85 });
        orb.circle(Math.cos(ang) * 34, Math.sin(ang) * 11, 6.2).fill({ color: primary, alpha: 0.2 });
        weaponGlowFx.addChild(orb);
      }
      root.addChild(weaponGlowFx);
    }

    const resolvedKey =
      isSuperMythic && u.speciesId === 'diting' && this.textures.has('pet_super_diting')
        ? 'pet_super_diting'
        : u.spriteKey;
    const tex =
      this.textures.get(resolvedKey) ??
      this.textures.get(u.side === 'ally' ? 'hero_jianxia' : 'pet_dahai') ??
      Texture.WHITE;
    const sprite = new Sprite(tex);
    sprite.anchor.set(0.5, 0.92);
    // Resolution-independent visual height so 512px HD heroes/mythics and round pets (超级泡泡) match harmoniously!
    const targetHeight = u.isBoss
      ? 134
      : u.kind === 'hero'
      ? 124
      : u.speciesId === 'paopao'
      ? 78
      : isSuperMythic
      ? 112
      : 94;
    const baseScale = targetHeight / Math.max(1, tex.height);
    const shouldFlip = (u.side === 'ally' && u.kind === 'pet') || (u.side === 'enemy' && u.kind === 'hero');
    const facingDir = shouldFlip ? -1 : 1;
    // CRITICAL VISUAL FIX: NEVER apply flat dye tint over hero faces/skin or exclusive HD Super Mythics!
    const baseTint =
      u.kind === 'hero'
        ? u.side === 'enemy'
          ? 0xf7e3e3
          : 0xffffff
        : resolvedKey === 'pet_super_diting'
        ? 0xffffff
        : u.dye && u.dye !== 'none'
        ? PET_DYES[u.dye]?.tintHex ?? 0xffffff
        : 0xffffff;
    sprite.scale.set(baseScale * facingDir, baseScale);
    sprite.tint = baseTint;
    root.addChild(sprite);

    const sealRing = new Graphics();
    sealRing.ellipse(0, 4, 38, 14).stroke({ color: 0xf4c44e, width: 2.2, alpha: 0.9 });
    sealRing.circle(0, -56, 26).stroke({ color: 0xf4c44e, width: 1.6, alpha: 0.62 });
    sealRing.visible = u.sealedTurns > 0;
    root.addChild(sealRing);

    // Classic Fangcun golden paper talisman slip floating & fluttering independently beside sealed target!
    const sealTalisman = new Graphics();
    sealTalisman
      .roundRect(-6, -12, 12, 24, 2)
      .fill({ color: 0xf6dc96, alpha: 0.94 })
      .stroke({ color: 0x9b2218, width: 1.4 });
    sealTalisman.moveTo(0, -8).lineTo(0, 7).stroke({ color: 0xb83228, width: 1.4 });
    sealTalisman.moveTo(-3, -3).lineTo(3, -3).stroke({ color: 0xb83228, width: 1.3 });
    sealTalisman.moveTo(-3, 2).lineTo(3, 2).stroke({ color: 0xb83228, width: 1.3 });
    sealTalisman.x = 24;
    sealTalisman.y = -70;
    sealTalisman.visible = u.sealedTurns > 0;
    root.addChild(sealTalisman);

    // Non-occluding translucent golden lotus rim for Luohan (NEVER washes out character faces!)
    const luohanDome = new Graphics();
    luohanDome.ellipse(0, 4, 42, 16).stroke({ color: 0xe8b948, width: 2.2, alpha: 0.8 });
    luohanDome.ellipse(0, -48, 40, 52).stroke({ color: 0xf3d27a, width: 1.6, alpha: 0.46 });
    luohanDome.ellipse(0, -48, 40, 52).fill({ color: 0xf3d27a, alpha: 0.04 });
    for (let li = 0; li < 4; li++) {
      const ang = (Math.PI * 2 * li) / 4;
      luohanDome.circle(Math.cos(ang) * 42, 4 + Math.sin(ang) * 16, 2.5).fill({ color: 0xfff3c4, alpha: 0.9 });
    }
    luohanDome.visible = u.luohanTurns > 0;
    root.addChild(luohanDome);

    const barW = u.isBoss ? 84 : u.kind === 'hero' ? 70 : 62;
    const barY = -(targetHeight + 6);

    const hpBg = new Graphics();
    const barH = u.kind === 'hero' ? 14 : u.side === 'ally' ? 11 : 7;
    hpBg
      .roundRect(-barW / 2 - 1.5, barY - 1.5, barW + 3, barH + 3, 3.5)
      .fill({ color: 0x130d0f, alpha: 0.9 })
      .stroke({ color: u.side === 'ally' ? 0xd6ae62 : 0xc45a4e, width: 1, alpha: 0.7 });
    if (u.side === 'ally' || u.isBoss) {
      hpBg
        .moveTo(-barW / 2 + 4, barY - 1.2)
        .lineTo(barW / 2 - 4, barY - 1.2)
        .stroke({ color: 0xf6dc96, width: 1, alpha: 0.45 });
    }
    root.addChild(hpBg);

    const hpLagFill = new Graphics();
    const hpFill = new Graphics();
    const mpFill = new Graphics();
    const rageFill = new Graphics();
    root.addChild(hpLagFill, hpFill, mpFill, rageFill);

    const baseNameFill = u.isBoss || isSuperMythic ? '#f6dc96' : u.side === 'ally' ? '#f7efdc' : '#ffd8d2';
    const nameText = new Text({
      text: u.name,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
        fontSize: u.isBoss ? 13.5 : isSuperMythic ? 12.5 : 11.5,
        fontWeight: '800',
        fill: baseNameFill,
        stroke: { color: '#12090a', width: 4.4 },
        dropShadow: { color: '#000000', alpha: 0.55, blur: 2, distance: 1 },
      }),
    });
    nameText.anchor.set(0.5, 0);
    nameText.y = 11;
    root.addChild(nameText);

    // Distinct royal golden miniature crest above Super Mythic Pets & imperial cinnabar-gold horned crest above Enemy Bosses!
    if (isSuperMythic) {
      const crest = new Graphics();
      crest
        .poly([-7, barY - 6, -4, barY - 13, 0, barY - 9, 4, barY - 13, 7, barY - 6])
        .fill(0xf6dc96)
        .stroke({ color: 0x7a480d, width: 1.2 });
      root.addChild(crest);
    } else if (u.isBoss && u.side === 'enemy') {
      const bossCrest = new Graphics();
      bossCrest
        .poly([-10, barY - 7, -6, barY - 15, -2, barY - 10, 0, barY - 16, 2, barY - 10, 6, barY - 15, 10, barY - 7])
        .fill(0xb83228)
        .stroke({ color: 0xf6dc96, width: 1.4 });
      bossCrest.circle(0, barY - 9, 2.2).fill(0xf6dc96);
      root.addChild(bossCrest);
    }

    const statusText = new Text({
      text: '',
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 10.5,
        fontWeight: '800',
        fill: '#f6dc96',
        stroke: { color: '#140b0c', width: 3 },
      }),
    });
    statusText.anchor.set(0.5, 1);
    statusText.y = barY - 4;
    root.addChild(statusText);

    root.on('pointertap', () => this.onUnitClick(u.battleId));
    root.on('pointerover', () => {
      hoverRing.visible = true;
      sprite.tint = 0xfff8e6;
      nameText.style.fill = '#fff8dc';
      root.scale.set(1.035);
      this.onUnitHover?.(u.battleId);
    });
    root.on('pointerout', () => {
      hoverRing.visible = false;
      sprite.tint = disp.resting ? 0xd4c6b2 : baseTint;
      nameText.style.fill = baseNameFill;
      root.scale.set(1);
      this.onUnitHover?.(null);
    });

    const disp: UnitDisplay = {
      battleId: u.battleId,
      root,
      sprite,
      shadow,
      backRibbonFx,
      ribbonColor,
      mythicAura,
      capRing,
      bossPlinth,
      weaponGlowFx,
      selectRing,
      targetRing,
      hoverRing,
      lowHpRing,
      buffRing,
      sealRing,
      sealTalisman,
      luohanDome,
      hpBg,
      hpLagFill,
      hpFill,
      mpFill,
      rageFill,
      barW,
      barY,
      hpRatio: Math.max(0, Math.min(1, u.hp / Math.max(1, u.stats.maxHp))),
      hpLagRatio: Math.max(0, Math.min(1, u.hp / Math.max(1, u.stats.maxHp))),
      nameText,
      statusText,
      homeX: hx,
      homeY: hy,
      baseScale,
      baseTint,
      targetHeight,
      facingDir,
      bobPhase: Math.random() * Math.PI * 2,
      isHero: u.kind === 'hero',
      isFloating: u.kind === 'pet' && (FLOATING_SPECIES.has(u.speciesId ?? '') || resolvedKey === 'pet_super_diting'),
      lowHp: false,
      bossEnraged: false,
      buffKind: u.atkBuffTurns > 0 ? 'atk' : u.matkBuffTurns > 0 ? 'matk' : 'none',
      rageReady: u.kind === 'hero' && u.alive && u.rage >= 120,
      resting: u.alive && u.restingTurns > 0,
      enterT: 1,
      enterDelay: 0,
    };

    this.updateUnitBars(disp, u);
    return disp;
  }

  updateUnitBars(disp: UnitDisplay, u: BattleUnit): void {
    const barW = u.isBoss ? 84 : u.kind === 'hero' ? 70 : 62;
    const barY = -(disp.targetHeight + 6);
    const hpRatio = Math.max(0, Math.min(1, u.hp / Math.max(1, u.stats.maxHp)));
    const mpRatio = Math.max(0, Math.min(1, u.mp / Math.max(1, u.stats.maxMp)));
    const rageRatio = Math.max(0, Math.min(1, u.rage / 150));

    disp.hpFill.clear();
    disp.hpRatio = hpRatio;
    if (hpRatio > disp.hpLagRatio) {
      disp.hpLagRatio = hpRatio;
    }
    disp.hpLagFill.clear();
    if (disp.hpLagRatio > hpRatio + 0.005) {
      disp.hpLagFill.roundRect(-barW / 2, barY, barW * disp.hpLagRatio, 5.5, 2).fill({ color: 0xf8e2a2, alpha: 0.78 });
    }
    disp.lowHp = u.alive && u.side === 'ally' && u.kind === 'hero' && hpRatio > 0 && hpRatio < 0.3;
    disp.bossEnraged = u.alive && Boolean(u.isBoss) && u.side === 'enemy' && hpRatio > 0 && hpRatio < 0.35;
    if (hpRatio > 0) {
      const hpColor =
        u.side === 'ally'
          ? hpRatio < 0.3
            ? 0xd9483b
            : hpRatio < 0.45
            ? 0xd97724
            : 0x3eb47e
          : u.isBoss && hpRatio < 0.35
          ? 0xe85a2c
          : 0xc9443b;
      const fillW = barW * hpRatio;
      disp.hpFill.roundRect(-barW / 2, barY, fillW, 5.5, 2).fill(hpColor);
      if (fillW > 3) {
        disp.hpFill.roundRect(-barW / 2 + 0.5, barY + 0.5, fillW - 1, 1.5, 1).fill({ color: 0xfff8e6, alpha: 0.34 });
      }
      if (u.isBoss) {
        for (const frac of [0.25, 0.5, 0.75]) {
          const tx = -barW / 2 + barW * frac;
          disp.hpFill.moveTo(tx, barY).lineTo(tx, barY + 5.5).stroke({ color: 0x130d0f, width: 1, alpha: 0.58 });
        }
      }
    }

    disp.mpFill.clear();
    if (u.side === 'ally' && mpRatio > 0) {
      disp.mpFill.roundRect(-barW / 2, barY + 6.5, barW * mpRatio, 3.2, 1).fill(0x52a8d8);
    }

    disp.rageFill.clear();
    disp.rageReady = u.kind === 'hero' && u.alive && u.rage >= 120;
    if (u.kind === 'hero' && rageRatio > 0) {
      const rw = barW * rageRatio;
      disp.rageFill.roundRect(-barW / 2, barY + 10.5, rw, 2.5, 1).fill(disp.rageReady ? 0xf8e2a2 : 0xe6ac3c);
      if (disp.rageReady) {
        disp.rageFill.circle(-barW / 2 + rw, barY + 11.7, 2.2).fill({ color: 0xfff8dc, alpha: 0.95 });
      }
    }

    disp.sealRing.visible = u.alive && u.sealedTurns > 0;
    disp.sealTalisman.visible = u.alive && u.sealedTurns > 0;
    disp.luohanDome.visible = u.alive && u.luohanTurns > 0;
    disp.resting = u.alive && u.restingTurns > 0;
    disp.buffRing.visible = u.alive && (u.atkBuffTurns > 0 || u.matkBuffTurns > 0);
    disp.buffKind = u.alive ? (u.atkBuffTurns > 0 ? 'atk' : u.matkBuffTurns > 0 ? 'matk' : 'none') : 'none';
    if (disp.buffRing.visible) {
      disp.buffRing.tint = u.atkBuffTurns > 0 ? 0xffb36b : 0x8ad4f5;
    }
    if (u.alive && !disp.hoverRing.visible) {
      disp.sprite.tint = disp.resting ? 0xd4c6b2 : disp.baseTint;
    }
    if (disp.mythicAura) disp.mythicAura.visible = u.alive;
    if (disp.capRing) disp.capRing.visible = u.alive;
    if (disp.bossPlinth) disp.bossPlinth.visible = u.alive;
    if (disp.weaponGlowFx) disp.weaponGlowFx.visible = u.alive;
    if (disp.backRibbonFx) disp.backRibbonFx.visible = u.alive;

    const tags: string[] = [];
    if (!u.alive) tags.push('倒地');
    else {
      if (u.sealedTurns > 0) tags.push(`封${u.sealedTurns}`);
      if (u.restingTurns > 0) tags.push('休');
      if (u.luohanTurns > 0) tags.push('罗汉');
      if (u.atkBuffTurns > 0) tags.push('攻+');
      if (u.matkBuffTurns > 0) tags.push('法+');
      if (u.capturable && u.side === 'enemy') tags.push('可抓');
    }
    disp.statusText.text = tags.join(' ');

    if (!u.alive) {
      const keepGhost = u.kind === 'hero';
      const targetAlpha = keepGhost ? 0.32 : 0.0;
      const targetRot = keepGhost ? -0.35 : 0;
      const wasAliveVisually = disp.sprite.alpha > 0.5;
      disp.shadow.alpha = keepGhost ? 0.2 : 0.0;
      disp.hpBg.alpha = keepGhost ? 0.45 : 0.0;
      disp.hpLagFill.visible = keepGhost;
      disp.hpFill.visible = keepGhost;
      disp.mpFill.visible = keepGhost;
      disp.rageFill.visible = keepGhost;
      disp.nameText.alpha = keepGhost ? 0.5 : 0.0;
      disp.statusText.visible = keepGhost;
      disp.selectRing.visible = false;
      disp.targetRing.visible = false;
      disp.hoverRing.visible = false;
      disp.root.eventMode = keepGhost ? 'static' : 'none';
      if (wasAliveVisually) {
        const startA = disp.sprite.alpha;
        const startR = disp.sprite.rotation;
        const startTime = performance.now();
        const fadeStep = () => {
          const t = Math.min(1, (performance.now() - startTime) / 240);
          if (!disp.sprite || disp.sprite.destroyed) return;
          disp.sprite.alpha = startA + (targetAlpha - startA) * t;
          disp.sprite.rotation = startR + (targetRot - startR) * t;
          if (t < 1) requestAnimationFrame(fadeStep);
        };
        requestAnimationFrame(fadeStep);
      } else {
        disp.sprite.alpha = targetAlpha;
        disp.sprite.rotation = targetRot;
      }
    } else {
      disp.sprite.alpha = 1;
      disp.shadow.alpha = 0.58;
      disp.hpBg.alpha = 0.88;
      disp.hpLagFill.visible = true;
      disp.hpFill.visible = true;
      disp.mpFill.visible = true;
      disp.rageFill.visible = true;
      disp.nameText.alpha = 1;
      disp.statusText.visible = true;
      disp.root.eventMode = 'static';
      disp.sprite.rotation = 0;
    }
  }

  refreshAllUnits(session: BattleSession): void {
    for (const u of session.units) {
      const d = this.units.get(u.battleId);
      if (d) this.updateUnitBars(d, u);
    }
    this.refreshHighlights();
  }

  setSelection(actorId: string | null, targetId: string | null): void {
    this.selectedActorId = actorId;
    this.selectedTargetId = targetId;
    this.refreshHighlights();
  }

  private refreshHighlights(): void {
    for (const [id, disp] of this.units.entries()) {
      const aliveVisual = disp.sprite.alpha > 0.5;
      disp.selectRing.visible = aliveVisual && id === this.selectedActorId;
      disp.targetRing.visible = aliveVisual && id === this.selectedTargetId;
    }
  }

  private updateIdleAndShake(dt: number): void {
    for (const disp of this.units.values()) {
      // Smooth staggered battle entrance settle (silky 260ms glide-in without blocking orders!)
      if (disp.enterT < 1) {
        if (disp.enterDelay > 0) {
          disp.enterDelay = Math.max(0, disp.enterDelay - dt);
        } else {
          disp.enterT = Math.min(1, disp.enterT + dt / 0.26);
          const ease = 1 - Math.pow(1 - disp.enterT, 3);
          disp.root.alpha = ease;
          if (!this.isPlayingTurn) {
            disp.root.y = disp.homeY - (1 - ease) * 14;
          }
        }
      }

      if (disp.sprite.alpha > 0.5) {
        if (disp.isFloating) {
          const fl = Math.sin(this.animTime * 2.5 + disp.bobPhase);
          const sway = Math.cos(this.animTime * 1.7 + disp.bobPhase);
          disp.sprite.y = -5.5 + fl * 4.8;
          disp.sprite.scale.y = disp.baseScale * (1 + fl * 0.012);
          disp.sprite.skew.x = sway * 0.022;
          disp.shadow.scale.set(0.92 - fl * 0.06, 0.92 - fl * 0.06);
        } else {
          const restScale = disp.resting ? 0.55 : 1;
          const s = Math.sin(this.animTime * 2.8 + disp.bobPhase) * restScale;
          const sway = Math.cos(this.animTime * 1.9 + disp.bobPhase) * restScale;
          disp.sprite.y = s * 2.1;
          disp.sprite.scale.y = disp.baseScale * (1 + s * 0.016);
          disp.sprite.skew.x = sway * (disp.isHero ? 0.014 : 0.018);
          disp.shadow.scale.set(1 - s * 0.03, 1 - s * 0.03);
        }
        if (disp.backRibbonFx && disp.ribbonColor !== undefined) {
          this.drawFlowingRibbon(disp.backRibbonFx, disp.ribbonColor, this.animTime * 2.4 + disp.bobPhase, disp.facingDir < 0);
        }
      }
      if (disp.selectRing.visible) {
        const pulse = 1 + Math.sin(this.animTime * 5.8) * 0.06;
        disp.selectRing.scale.set(pulse);
      }
      if (disp.targetRing.visible) {
        const pulse = 1 + Math.sin(this.animTime * 6.8) * 0.055;
        disp.targetRing.scale.set(pulse);
      }
      if (disp.hoverRing.visible) {
        const hp = 1 + Math.sin(this.animTime * 6.5) * 0.045;
        disp.hoverRing.scale.set(hp);
      }
      if (disp.mythicAura && disp.mythicAura.visible) {
        const mp = 1 + Math.sin(this.animTime * 2.8 + disp.bobPhase) * 0.045;
        disp.mythicAura.scale.set(mp);
        disp.mythicAura.alpha = 0.72 + Math.sin(this.animTime * 3.2 + disp.bobPhase) * 0.24;
      }
      if (disp.capRing && disp.capRing.visible) {
        const cp = 1 + Math.sin(this.animTime * 3.8 + disp.bobPhase) * 0.06;
        disp.capRing.scale.set(cp);
        disp.capRing.alpha = 0.72 + Math.sin(this.animTime * 4.2 + disp.bobPhase) * 0.24;
        if (Math.random() < dt * 1.4) {
          const cs = new Graphics();
          cs.poly([0, -3.2, 2.2, 0, 0, 3.2, -2.2, 0]).fill({ color: Math.random() < 0.6 ? 0x63cfa7 : 0xf6dc96, alpha: 0.9 });
          cs.x = disp.root.x + (Math.random() - 0.5) * 44;
          cs.y = disp.root.y + 1;
          this.vfxLayer.addChild(cs);
          const cStart = performance.now();
          const cAnim = () => {
            if (cs.destroyed) return;
            const ct = (performance.now() - cStart) / 620;
            if (ct >= 1) {
              cs.destroy();
              return;
            }
            cs.y -= 42 * 0.016;
            cs.alpha = ct < 0.2 ? ct / 0.2 : 1 - (ct - 0.2) / 0.8;
            requestAnimationFrame(cAnim);
          };
          requestAnimationFrame(cAnim);
        }
      }
      if (disp.bossPlinth && disp.bossPlinth.visible) {
        const bFreq = disp.bossEnraged ? 5.6 : 2.6;
        const bAmp = disp.bossEnraged ? 0.075 : 0.04;
        const bp = 1 + Math.sin(this.animTime * bFreq + disp.bobPhase) * bAmp;
        disp.bossPlinth.scale.set(bp);
        disp.bossPlinth.alpha = (disp.bossEnraged ? 0.8 : 0.74) + Math.sin(this.animTime * (bFreq + 0.4) + disp.bobPhase) * 0.22;
        if (Math.random() < dt * (disp.bossEnraged ? 4.5 : 2.2)) {
          const emb = new Graphics();
          emb.poly([0, -3.5, 2.2, 0, 0, 3.5, -2.2, 0]).fill({ color: Math.random() < (disp.bossEnraged ? 0.72 : 0.55) ? 0xe66858 : 0xf6dc96, alpha: 0.9 });
          emb.x = disp.root.x + (Math.random() - 0.5) * 62;
          emb.y = disp.root.y + 2;
          this.vfxLayer.addChild(emb);
          const eStart = performance.now();
          const vx = (Math.random() - 0.5) * (disp.bossEnraged ? 28 : 18);
          const vy = (disp.bossEnraged ? 58 : 42) + Math.random() * 24;
          const eAnim = () => {
            if (emb.destroyed) return;
            const et = (performance.now() - eStart) / 680;
            if (et >= 1) {
              emb.destroy();
              return;
            }
            emb.x += vx * 0.016;
            emb.y -= vy * 0.016;
            emb.alpha = et < 0.2 ? et / 0.2 : 1 - (et - 0.2) / 0.8;
            requestAnimationFrame(eAnim);
          };
          requestAnimationFrame(eAnim);
        }
      }
      if (disp.weaponGlowFx && disp.weaponGlowFx.visible) {
        disp.weaponGlowFx.rotation = Math.sin(this.animTime * 2.2 + disp.bobPhase) * 0.24;
        disp.weaponGlowFx.alpha = 0.65 + Math.sin(this.animTime * 4.5 + disp.bobPhase) * 0.28;
      }
      if (disp.sealRing.visible) {
        const sp = 1 + Math.sin(this.animTime * 4.6 + disp.bobPhase) * 0.055;
        disp.sealRing.scale.set(sp);
        disp.sealRing.alpha = 0.72 + Math.sin(this.animTime * 5.8 + disp.bobPhase) * 0.26;
      }
      if (disp.sealTalisman.visible) {
        disp.sealTalisman.y = -70 + Math.sin(this.animTime * 4.2 + disp.bobPhase) * 4.5;
        disp.sealTalisman.rotation = Math.sin(this.animTime * 3.4 + disp.bobPhase) * 0.14;
        disp.sealTalisman.alpha = 0.86 + Math.sin(this.animTime * 5.2 + disp.bobPhase) * 0.14;
      }
      if (disp.luohanDome.visible) {
        disp.luohanDome.alpha = 0.74 + Math.sin(this.animTime * 3.4 + disp.bobPhase) * 0.22;
        disp.luohanDome.scale.set(1 + Math.sin(this.animTime * 2.6 + disp.bobPhase) * 0.025);
        if (disp.sprite.alpha > 0.5 && Math.random() < dt * 1.15) {
          const lm = new Graphics();
          lm.circle(0, 0, 2.2).fill({ color: Math.random() < 0.65 ? 0xf6dc96 : 0x63cfa7, alpha: 0.85 });
          lm.x = disp.root.x + (Math.random() - 0.5) * 46;
          lm.y = disp.root.y - 6 - Math.random() * 14;
          this.vfxLayer.addChild(lm);
          const lStart = performance.now();
          const lAnim = () => {
            if (lm.destroyed) return;
            const lt = (performance.now() - lStart) / 680;
            if (lt >= 1) {
              lm.destroy();
              return;
            }
            lm.y -= 42 * 0.016;
            lm.alpha = lt < 0.2 ? lt / 0.2 : 1 - (lt - 0.2) / 0.8;
            requestAnimationFrame(lAnim);
          };
          requestAnimationFrame(lAnim);
        }
      }
      if (disp.resting && disp.sprite.alpha > 0.5 && Math.random() < dt * 1.05) {
        const rw = new Graphics();
        rw.circle(0, 0, 2.6).fill({ color: 0xe6d8c0, alpha: 0.52 });
        rw.x = disp.root.x + (disp.facingDir > 0 ? 12 : -12) + (Math.random() - 0.5) * 10;
        rw.y = disp.root.y - disp.targetHeight * 0.68;
        this.vfxLayer.addChild(rw);
        const wStart = performance.now();
        const wAnim = () => {
          if (rw.destroyed) return;
          const wt = (performance.now() - wStart) / 640;
          if (wt >= 1) {
            rw.destroy();
            return;
          }
          rw.y -= 28 * 0.016;
          rw.x += (disp.facingDir > 0 ? 6 : -6) * 0.016;
          rw.scale.set(1 + wt * 0.9);
          rw.alpha = (1 - wt) * 0.52;
          requestAnimationFrame(wAnim);
        };
        requestAnimationFrame(wAnim);
      }
      if (disp.buffRing.visible) {
        const bp = 1 + Math.sin(this.animTime * 4.2 + disp.bobPhase) * 0.06;
        disp.buffRing.scale.set(bp);
        disp.buffRing.alpha = 0.56 + Math.sin(this.animTime * 4.2 + disp.bobPhase) * 0.26;
        if (disp.buffKind !== 'none' && disp.sprite.alpha > 0.5 && Math.random() < dt * 1.35) {
          const bm = new Graphics();
          bm.poly([0, -3, 2, 0, 0, 3, -2, 0]).fill({ color: disp.buffKind === 'atk' ? 0xf6dc96 : 0x8ecae6, alpha: 0.88 });
          bm.x = disp.root.x + (Math.random() - 0.5) * 44;
          bm.y = disp.root.y + 1;
          this.vfxLayer.addChild(bm);
          const bStart = performance.now();
          const bAnim = () => {
            if (bm.destroyed) return;
            const bt = (performance.now() - bStart) / 560;
            if (bt >= 1) {
              bm.destroy();
              return;
            }
            bm.y -= 44 * 0.016;
            bm.alpha = bt < 0.2 ? bt / 0.2 : 1 - (bt - 0.2) / 0.8;
            requestAnimationFrame(bAnim);
          };
          requestAnimationFrame(bAnim);
        }
      }
      if (disp.lowHp && disp.hpBg.alpha > 0.5) {
        disp.hpBg.tint = Math.sin(this.animTime * 9) > 0 ? 0xff9b8a : 0xffffff;
        if (disp.lowHpRing) {
          disp.lowHpRing.visible = true;
          const lp = 1 + Math.sin(this.animTime * 7.2) * 0.07;
          disp.lowHpRing.scale.set(lp);
          disp.lowHpRing.alpha = 0.45 + Math.sin(this.animTime * 7.2) * 0.35;
        }
      } else {
        if (disp.hpBg.tint !== 0xffffff) disp.hpBg.tint = 0xffffff;
        if (disp.lowHpRing && disp.lowHpRing.visible) disp.lowHpRing.visible = false;
      }
      if (disp.rageReady && disp.rageFill.visible) {
        disp.rageFill.alpha = 0.72 + Math.sin(this.animTime * 7.5 + disp.bobPhase) * 0.28;
        if (disp.sprite.alpha > 0.5 && Math.random() < dt * 1.5) {
          const rsp = new Graphics();
          rsp.poly([0, -3.2, 2.2, 0, 0, 3.2, -2.2, 0]).fill({ color: 0xf6dc96, alpha: 0.9 });
          rsp.x = disp.root.x + (Math.random() - 0.5) * 48;
          rsp.y = disp.root.y + 2;
          this.vfxLayer.addChild(rsp);
          const rStart = performance.now();
          const rAnim = () => {
            if (rsp.destroyed) return;
            const rt = (performance.now() - rStart) / 640;
            if (rt >= 1) {
              rsp.destroy();
              return;
            }
            rsp.y -= 48 * 0.016;
            rsp.alpha = rt < 0.2 ? rt / 0.2 : 1 - (rt - 0.2) / 0.8;
            requestAnimationFrame(rAnim);
          };
          requestAnimationFrame(rAnim);
        }
      } else if (disp.rageFill.alpha !== 1) {
        disp.rageFill.alpha = 1;
      }
      // Smooth classic-RPG delayed white-gold HP damage drain bar!
      if (disp.hpLagRatio > disp.hpRatio + 0.002) {
        disp.hpLagRatio = Math.max(disp.hpRatio, disp.hpLagRatio - dt * 0.92);
        disp.hpLagFill.clear();
        if (disp.hpLagRatio > disp.hpRatio + 0.004) {
          disp.hpLagFill.roundRect(-disp.barW / 2, disp.barY, disp.barW * disp.hpLagRatio, 5.5, 2).fill({ color: 0xf8e2a2, alpha: 0.78 });
        }
      }
    }

    // Animated antique-gold active-turn caster spotlight + 4 orbiting cardinal diamond beads!
    this.actingRing.clear();
    if (this.isPlayingTurn && this.actingUnitId) {
      const au = this.units.get(this.actingUnitId);
      if (au && au.sprite.alpha > 0.35) {
        const pulse = 1 + Math.sin(this.animTime * 9) * 0.08;
        const rx = 46 * pulse;
        const ry = 17 * pulse;
        this.actingRing.x = au.root.x;
        this.actingRing.y = au.root.y + 4;
        this.actingRing.ellipse(0, 0, rx, ry).fill({ color: 0xf6dc96, alpha: 0.16 }).stroke({ color: 0xf8e2a2, width: 2.4, alpha: 0.88 });
        this.actingRing.ellipse(0, 0, rx * 0.68, ry * 0.68).stroke({ color: 0xe8be66, width: 1.4, alpha: 0.68 });
        const orbitBase = this.animTime * 2.8;
        for (let i = 0; i < 4; i++) {
          const ang = orbitBase + (Math.PI / 2) * i;
          const bx = Math.cos(ang) * (rx + 2);
          const by = Math.sin(ang) * (ry + 1);
          const sz = i % 2 === 0 ? 4.2 : 3.2;
          this.actingRing
            .poly([bx, by - sz, bx + sz, by, bx, by + sz, bx - sz, by])
            .fill({ color: i % 2 === 0 ? 0xfff6d6 : 0xe8c370, alpha: 0.94 });
        }
        this.actingRing.visible = true;
      } else {
        this.actingRing.visible = false;
      }
    } else {
      this.actingRing.visible = false;
    }

    // Elevated crisp marching antique-gold tactical aim arc from active hero to targeted enemy + active hero chevron!
    this.aimArcGraphic.clear();
    if (!this.isPlayingTurn && this.selectedActorId) {
      const a = this.units.get(this.selectedActorId);
      if (a && a.sprite.alpha > 0.5) {
        const aPulse = Math.sin(this.animTime * 5.2) * 2.4;
        const ay = a.homeY - a.targetHeight - 28 + aPulse;
        this.aimArcGraphic
          .poly([a.homeX, ay + 8, a.homeX - 6.5, ay, a.homeX, ay - 4, a.homeX + 6.5, ay])
          .fill({ color: 0xf6dc96, alpha: 0.92 })
          .stroke({ color: 0x5c3610, width: 1.4 });
      }
    }
    if (!this.isPlayingTurn && this.selectedActorId && this.selectedTargetId && this.selectedActorId !== this.selectedTargetId) {
      const a = this.units.get(this.selectedActorId);
      const b = this.units.get(this.selectedTargetId);
      if (a && b && a.sprite.alpha > 0.5 && b.sprite.alpha > 0.5) {
        const x0 = a.homeX;
        const y0 = a.homeY - 40;
        const x1 = b.homeX;
        const y1 = b.homeY - 40;
        const mx = (x0 + x1) / 2;
        const my = Math.min(y0, y1) - 68;
        this.aimArcGraphic.moveTo(x0, y0).quadraticCurveTo(mx, my, x1, y1).stroke({ color: 0x140b0c, width: 4.6, alpha: 0.34, cap: 'round' });
        this.aimArcGraphic.moveTo(x0, y0).quadraticCurveTo(mx, my, x1, y1).stroke({ color: 0xf3d58d, width: 1.8, alpha: 0.54, cap: 'round' });
        const beadCount = 9;
        const flow = (this.animTime * 0.9) % 1;
        for (let bi = 0; bi < beadCount; bi++) {
          const t = (bi / beadCount + flow) % 1;
          const inv = 1 - t;
          const px = inv * inv * x0 + 2 * inv * t * mx + t * t * x1;
          const py = inv * inv * y0 + 2 * inv * t * my + t * t * y1;
          const fade = Math.sin(t * Math.PI);
          const col = t > 0.72 ? 0xe55d4e : 0xf8e096;
          this.aimArcGraphic.circle(px, py, 3.8 + fade * 1.4).fill({ color: 0x140b0c, alpha: 0.42 * fade });
          this.aimArcGraphic.circle(px, py, 2.4 + fade * 1.3).fill({ color: col, alpha: 0.4 + fade * 0.58 });
        }
        const pulse = Math.sin(this.animTime * 6) * 2.5;
        const ty = b.homeY - b.targetHeight - 24 + pulse;
        this.aimArcGraphic
          .poly([x1, ty + 8, x1 - 6, ty, x1, ty - 5, x1 + 6, ty])
          .fill({ color: 0xd9483b, alpha: 0.9 })
          .stroke({ color: 0xf6dc96, width: 1.4 });
        // Four-corner pulsing antique-gold tactical lock-on ticks around targeted unit's ground plinth
        const rx = 51 + Math.sin(this.animTime * 6.8) * 3;
        const ry = 18.5 + Math.sin(this.animTime * 6.8) * 1.2;
        const gy = b.homeY + 4;
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as Array<[number, number]>) {
          const cx = x1 + sx * rx * 0.72;
          const cy = gy + sy * ry * 0.72;
          this.aimArcGraphic
            .moveTo(cx - sx * 7, cy)
            .lineTo(cx, cy)
            .lineTo(cx, cy - sy * 4.5)
            .stroke({ color: 0xf6dc96, width: 1.8, alpha: 0.85, cap: 'round' });
        }
        // Luminous target arrival gem at arc endpoint + ground diamond crosshair
        this.aimArcGraphic.circle(x1, y1, 5.2).fill({ color: 0xd9483b, alpha: 0.28 });
        this.aimArcGraphic.poly([x1, y1 - 4.2, x1 + 4.2, y1, x1, y1 + 4.2, x1 - 4.2, y1]).fill({ color: 0xf8e2a2, alpha: 0.92 }).stroke({ color: 0xb83228, width: 1.1 });
      }
    }

    for (const m of this.motes) {
      m.g.x += (m.vx + Math.sin(this.animTime + m.phase) * 8) * dt;
      m.g.y += m.vy * dt;
      if (m.rotSpeed) m.g.rotation += m.rotSpeed * dt;
      if (m.g.y < -12) {
        m.g.y = STAGE_H + 10;
        m.g.x = Math.random() * STAGE_W;
      } else if (m.g.y > STAGE_H + 12) {
        m.g.y = -10;
        m.g.x = Math.random() * STAGE_W;
      }
      if (m.g.x < -12) m.g.x = STAGE_W + 10;
      if (m.g.x > STAGE_W + 12) m.g.x = -10;
    }

    if (this.comboFadeTimer > 0) {
      this.comboFadeTimer -= dt;
      if (this.comboFadeTimer <= 0.45) {
        this.comboContainer.alpha = Math.max(0, this.comboFadeTimer / 0.45);
      }
      if (this.comboFadeTimer <= 0) {
        this.comboContainer.removeChildren();
      }
    }

    const nightBoost = this.timeOfDay === 'night' ? 0.25 : this.timeOfDay === 'sunset' ? 0.12 : 0;
    for (const ag of this.arenaGlows) {
      const flick = Math.sin(this.animTime * ag.speed + ag.phase) * 0.16;
      ag.g.alpha = Math.min(1, ag.baseAlpha + nightBoost + flick);
      ag.g.scale.set(1 + flick * 0.45);
    }
    this.formationLayer.alpha = 0.82 + Math.sin(this.animTime * 2.1) * 0.14;

    if (Math.abs(this.cameraZoom - this.cameraZoomTarget) > 0.0005) {
      this.cameraZoom += (this.cameraZoomTarget - this.cameraZoom) * Math.min(1, dt * 7.5);
      this.applyCameraTransform();
      const para = 1 + (this.cameraZoom - 1) * 1.45;
      this.ambientLayer.scale.set(para);
      this.ambientLayer.x = (STAGE_W * (1 - para)) / 2;
      this.ambientLayer.y = (STAGE_H * (1 - para)) / 2;
    }

    if (this.shakeIntensity > 0.25) {
      this.worldLayer.x = (Math.random() - 0.5) * this.shakeIntensity;
      this.worldLayer.y = (Math.random() - 0.5) * this.shakeIntensity;
      this.shakeIntensity *= 0.84;
    } else {
      this.worldLayer.x = 0;
      this.worldLayer.y = 0;
      this.shakeIntensity = 0;
    }
  }

  // ============================================================
  // Play Full Turn VFX Timeline with Rich Animations
  // ============================================================

  async playEvents(
    events: BattleVfxEvent[],
    session: BattleSession,
    speed: 1 | 2 | 3,
    onStepLog?: (text: string) => void
  ): Promise<void> {
    this.isPlayingTurn = true;
    this.aimArcGraphic.clear();
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(36, ms / speed)));
    let turnAllyDmgTotal = 0;
    let turnAllyHits = 0;

    try {
    for (const ev of events) {
      onStepLog?.(ev.logText);

      if (ev.type === 'turn_start') {
        turnAllyDmgTotal = 0;
        turnAllyHits = 0;
        this.comboContainer.removeChildren();
        this.comboFadeTimer = 0;
        this.showCalloutBanner(ev.logText.replace(/━/g, '').trim(), 0xe8c370, 680 / speed);
        this.pulseScreenFlash(0xf6dc96, 0.06, Math.round(240 / speed));
        await wait(290);
        continue;
      }

      if (ev.type === 'battle_end') {
        if (turnAllyDmgTotal >= 12000) {
          this.showTurnDamageComboBadge(turnAllyDmgTotal);
          turnAllyDmgTotal = 0;
        }
        this.refreshAllUnits(session);
        this.showCalloutBanner(ev.victory ? '战斗大捷 · 凯旋而归' : '惜败撤退 · 整装再战', ev.victory ? 0xe8c370 : 0xd65a47, 1400);
        if (ev.victory) {
          sfx.achievement();
          this.playVictoryCelebration();
        }
        await wait(620);
        continue;
      }

      const actorDisp = ev.actorId ? this.units.get(ev.actorId) : undefined;
      this.actingUnitId = ev.actorId ?? null;
      const targets = (ev.targetIds ?? []).map((id) => this.units.get(id)).filter((d): d is UnitDisplay => Boolean(d));

      if (ev.skillName && ev.type !== 'status_msg' && ev.type !== 'defend') {
        const isStunt = ev.vfxStyle === 'stunt' || ev.skillName.includes('特技');
        this.showCalloutBanner(
          ev.skillName,
          isStunt ? 0xe8b858 : ev.vfxStyle === 'heal' ? 0x57c99b : 0x7ec0de,
          (isStunt ? 880 : 540) / speed
        );
        const isUltimate =
          isStunt ||
          ev.skillName.includes('横扫千军') ||
          ev.skillName.includes('当头一棒') ||
          ev.skillName.includes('观照万象·泰山') ||
          ev.skillName.includes('龙魂啸天') ||
          ev.skillName.includes('善恶有报·恶报');
        if (isUltimate && actorDisp) {
          const unitObj = session.units.find((x) => x.battleId === ev.actorId);
          if (unitObj) {
            this.spawnCasterShockwave(actorDisp.homeX, actorDisp.homeY + 4, isStunt ? 0xf6dc96 : 0xe66858);
            this.showUltimateCutIn(unitObj.name, ev.skillName, unitObj.spriteKey, isStunt ? 0xe8c370 : 0xc93b2f, speed);
            const cry = ev.skillName.includes('横扫')
              ? '三刀定乾坤！'
              : ev.skillName.includes('当头')
              ? '吃俺老孙一棒！'
              : ev.skillName.includes('观照')
              ? '四轮灭世！'
              : ev.skillName.includes('龙魂')
              ? '真龙啸九天！'
              : ev.skillName.includes('罗汉')
              ? '金钟护体！'
              : ev.skillName.includes('晶清')
              ? '晶清净世！'
              : '看我绝招！';
            this.spawnEmoteBubble('', '【绝】', cry, false);
          }
        }
      }

      if (ev.type === 'melee_strike' && actorDisp && targets.length > 0) {
        const mainTarget = targets[0];
        const offsetX = actorDisp.homeX > mainTarget.homeX ? 74 : -74;
        const offsetY = actorDisp.homeY > mainTarget.homeY ? 26 : -26;
        // Dash with glowing ghost afterimage trails!
        await this.dashWithAfterimages(actorDisp, mainTarget.homeX + offsetX, mainTarget.homeY + offsetY, 155 / speed);

        const hits = ev.damages ?? [];
        for (let hitIdx = 0; hitIdx < hits.length; hitIdx++) {
          const h = hits[hitIdx];
          const td = this.units.get(h.targetId);
          if (!td) continue;
          // Lunge swing + alternating 3-combo slash angle for 横扫千军!
          const dirSign = actorDisp.homeX > td.homeX ? -1 : 1;
          actorDisp.sprite.rotation = dirSign * (hitIdx % 2 === 0 ? 0.24 : -0.18);
          sfx.slash(Boolean(h.crit));
          this.spawnSlashEffect(td.homeX, td.homeY - 48, h.crit ? 0xf6dc96 : 0xd95a4f, ev.vfxStyle === 'sweep' || Boolean(h.crit), hitIdx, ev.vfxStyle === 'sweep');
          if (h.crit || ev.vfxStyle === 'sweep') {
            this.spawnFloorImpactDecal(td.homeX, td.homeY + 4, h.crit ? 'crit' : 'slash');
            if (h.crit) {
              this.spawnCasterShockwave(td.homeX, td.homeY + 4, 0xf6dc96);
              this.spawnCritStarburst(td.homeX, td.homeY - 48);
            }
          }
          this.recoilUnit(td, actorDisp.homeX > td.homeX ? -16 : 16, h.crit ? 0xfff0b8 : 0xff6b6b);
          if (h.crit || ev.vfxStyle === 'sweep') {
            this.shakeIntensity = h.crit ? 15 : 8;
            if (h.crit) {
              this.pulseCameraZoom(1.032, 230);
              await new Promise<void>((r) => setTimeout(r, Math.max(24, Math.round(48 / speed))));
            }
          }
          this.spawnFloatingNumber(td.homeX, td.homeY - 94, `-${h.amount}`, h.crit ? 'crit' : 'damage');
          if (h.triggerLabel) {
            this.spawnFloatingNumber(td.homeX, td.homeY - 122, h.triggerLabel, 'godbless');
            if (h.triggerLabel.includes('金甲') || h.triggerLabel.includes('腾挪')) {
              this.spawnCastAura(td.homeX, td.homeY - 26, 'buff');
            }
          }
          if (ev.actorId?.startsWith('ally_') && h.amount > 0) {
            turnAllyDmgTotal += h.amount;
            turnAllyHits += 1;
            if (turnAllyHits >= 2) this.updateLiveComboHud(turnAllyHits, turnAllyDmgTotal);
          }
          if (h.lifesteal && h.lifesteal > 0) {
            this.flashUnit(actorDisp, 0xd4fff0);
            this.spawnHealDroplets(actorDisp.homeX, actorDisp.homeY - 36);
            this.spawnFloatingNumber(actorDisp.homeX, actorDisp.homeY - 90, `+${h.lifesteal}`, 'heal');
          }
          if (h.godBless) {
            sfx.magic('heal');
            this.spawnGodBlessHalo(td.homeX, td.homeY);
            this.spawnFloatingNumber(td.homeX, td.homeY - 128, '高级神佑复生!', 'godbless');
          }
          if (h.killed && !td.isHero) {
            this.spawnDefeatPuff(td.homeX, td.homeY - 42);
          }
          this.syncUnitSnapshot(h.targetId, session, h.hpAfter, h.mpAfter, !h.killed);
          await wait(h.crit ? 225 : 180);
          actorDisp.sprite.rotation = 0;
        }

        await this.tweenPos(actorDisp.root, actorDisp.homeX, actorDisp.homeY, 145 / speed);
        this.spawnLandingDust(actorDisp.homeX, actorDisp.homeY + 4);
      } else if (
        (ev.type === 'magic_cast' || ev.type === 'seal_cast' || ev.type === 'heal_cast' || ev.type === 'buff_cast' || ev.type === 'revive') &&
        targets.length > 0
      ) {
        const style = ev.vfxStyle ?? (ev.type === 'heal_cast' ? 'heal' : ev.type === 'seal_cast' ? 'seal' : 'water');
        if (actorDisp) {
          this.spawnCastAura(actorDisp.homeX, actorDisp.homeY - 22, style);
          this.flashUnit(actorDisp, 0xfef08a);
          // Silky animated caster levitation while channeling spell!
          this.floatCasterChannel(actorDisp, Math.max(150, Math.round(280 / speed)));
          // Launch flying Tang spell projectile (spinning paper talisman / elemental comet) before target burst!
          if (ev.type === 'seal_cast' || ev.type === 'magic_cast') {
            await this.spawnSpellProjectiles(actorDisp.homeX, actorDisp.homeY - 56, targets, style, speed);
          }
        }
        sfx.magic(style === 'slash' || style === 'sweep' ? 'fire' : style);

        if (style === 'stunt' && ev.skillName?.includes('罗汉')) {
          this.spawnLuohanBell();
        } else if (style === 'stunt' && (ev.skillName?.includes('晶清') || ev.skillName?.includes('四海') || ev.skillName?.includes('慈航'))) {
          this.spawnJingqingLotus();
        }
        if (ev.skillName?.startsWith('👶')) {
          this.spawnChildAssistVfx(ev.skillName, targets);
        }
        for (const td of targets) {
          this.spawnMagicBurst(td.homeX, td.homeY - 48, style);
          this.spawnFloorImpactDecal(td.homeX, td.homeY + 4, style);
        }
        if (style === 'rock' || style === 'fire' || style === 'thunder' || style === 'stunt') {
          this.shakeIntensity = style === 'stunt' ? 14 : 10;
        }
        await wait(250);

        for (const h of ev.damages ?? []) {
          const td = this.units.get(h.targetId);
          if (!td) continue;
          if (h.sealed) {
            this.spawnFloatingNumber(td.homeX, td.homeY - 98, '封印命中!', 'seal');
          } else if (h.miss) {
            this.spawnFloatingNumber(td.homeX, td.homeY - 98, '抵抗封印', 'miss');
          } else if (h.amount < 0) {
            this.flashUnit(td, 0xd4fff0);
            this.spawnHealDroplets(td.homeX, td.homeY - 36);
            if (h.revived) {
              this.spawnReviveHalo(td.homeX, td.homeY);
            }
            this.spawnFloatingNumber(td.homeX, td.homeY - 96, `${h.revived ? '复活 ' : ''}+${Math.abs(h.amount)}`, 'heal');
          } else if (h.amount > 0) {
            this.recoilUnit(td, td.homeX < STAGE_W / 2 ? -10 : 10, h.crit ? 0xfff0b8 : 0xff8866);
            if (h.crit) {
              this.spawnCritStarburst(td.homeX, td.homeY - 50);
              this.spawnCasterShockwave(td.homeX, td.homeY + 4, 0xf6dc96);
              this.shakeIntensity = Math.max(this.shakeIntensity, 9.5);
              this.pulseCameraZoom(1.024, 190);
            }
            this.spawnFloatingNumber(td.homeX, td.homeY - 96, `-${h.amount}`, h.crit ? 'crit' : 'damage');
            if (h.triggerLabel) {
              this.spawnFloatingNumber(td.homeX, td.homeY - 122, h.triggerLabel, 'godbless');
              if (h.triggerLabel.includes('蟠龙玉璧')) {
                this.spawnPanlongShieldVfx(td.homeX, td.homeY - 42);
              } else if (h.triggerLabel.includes('降魔') || h.triggerLabel.includes('腾挪') || h.triggerLabel.includes('法防')) {
                this.spawnCastAura(td.homeX, td.homeY - 26, 'buff');
              }
            }
            if (ev.actorId?.startsWith('ally_') && h.amount > 0) {
            turnAllyDmgTotal += h.amount;
            turnAllyHits += 1;
            if (turnAllyHits >= 2) this.updateLiveComboHud(turnAllyHits, turnAllyDmgTotal);
          }
            if (h.godBless) {
              sfx.magic('heal');
              this.spawnGodBlessHalo(td.homeX, td.homeY);
              this.spawnFloatingNumber(td.homeX, td.homeY - 128, '神佑复生!', 'godbless');
            }
          }
          if (h.killed && !td.isHero) {
            this.spawnDefeatPuff(td.homeX, td.homeY - 42);
          }
          this.syncUnitSnapshot(h.targetId, session, h.hpAfter, h.mpAfter, !h.killed);
        }
        await wait(260);
      } else if (ev.type === 'capture_attempt' && actorDisp && targets.length > 0) {
        const td = targets[0];
        sfx.magic('seal');
        this.spawnCaptureTether(actorDisp.homeX, actorDisp.homeY - 52, td.homeX, td.homeY - 48);
        this.spawnMagicBurst(td.homeX, td.homeY - 48, 'seal');
        await wait(360);
        this.spawnFloatingNumber(
          td.homeX,
          td.homeY - 108,
          ev.captureSuccess ? '捕捉成功!' : '捕捉失败',
          ev.captureSuccess ? 'godbless' : 'miss'
        );
        if (ev.captureSuccess) sfx.achievement();
        this.refreshAllUnits(session);
        await wait(320);
      } else if (ev.type === 'summon_pet' && ev.targetIds?.[0]) {
        // Dynamically spawn or replace the newly summoned pet on the stage!
        const petId = ev.targetIds[0];
        const petUnit = session.units.find((u) => u.battleId === petId);
        if (petUnit) {
          const old = this.units.get(petId);
          if (old) old.root.destroy({ children: true });
          const fresh = this.createUnitDisplay(petUnit);
          fresh.enterT = 0;
          fresh.enterDelay = 0;
          fresh.root.alpha = 0;
          fresh.root.y = fresh.homeY - 16;
          this.units.set(petId, fresh);
          this.unitLayer.addChild(fresh.root);
          sfx.magic('stunt');
          this.spawnSummonPortal(fresh.homeX, fresh.homeY, petUnit.name);
          this.spawnMagicBurst(fresh.homeX, fresh.homeY - 40, 'buff');
          this.spawnFloatingNumber(fresh.homeX, fresh.homeY - 112, `神兽降临 · ${petUnit.name}!`, 'godbless');
          await wait(440);
        }
      } else if (ev.type === 'status_msg' && actorDisp) {
        this.spawnFloatingNumber(actorDisp.homeX, actorDisp.homeY - 92, ev.logText.includes('封印') ? '已封印' : '调息中', 'miss');
        await wait(190);
      } else if (ev.type === 'defend' && actorDisp) {
        this.spawnDefendShield(actorDisp.homeX, actorDisp.homeY - 46);
        this.spawnFloatingNumber(actorDisp.homeX, actorDisp.homeY - 88, '防御姿态', 'seal');
        await wait(125);
      }

      this.refreshAllUnits(session);
    }
    if (turnAllyDmgTotal >= 12000) {
      this.showTurnDamageComboBadge(turnAllyDmgTotal);
    }
    } finally {
      this.isPlayingTurn = false;
      this.actingUnitId = null;
      this.actingRing.visible = false;
    }
  }

  public previewFormationSigil(formationId: string, label: string): void {
    this.renderBattleFormationSigil(formationId);
    this.showCalloutBanner(`阵法光印切换 · ${label}`, 0xe8c370, 1100);
  }

  private updateLiveComboHud(hits: number, totalDmg: number): void {
    this.comboContainer.removeChildren();
    this.comboContainer.alpha = 1;
    this.comboFadeTimer = 2.6;
    const accent = hits >= 12 ? 0xe58648 : hits >= 6 ? 0xe8be66 : 0xd6ae62;
    const bg = new Graphics();
    bg.roundRect(-108, -32, 216, 64, 11)
      .fill({ color: 0x160f11, alpha: 0.92 })
      .stroke({ color: accent, width: 2.2, alpha: 0.95 });
    bg.roundRect(-103, -27, 206, 54, 8).stroke({ color: 0xf6dc96, width: 0.8, alpha: 0.3 });
    bg.moveTo(-72, -31).lineTo(72, -31).stroke({ color: 0xfff3c4, width: 1.3, alpha: 0.68 });
    bg.poly([-96, 0, -92, -4, -88, 0, -92, 4]).fill({ color: 0xf6dc96, alpha: 0.88 });
    bg.poly([88, 0, 92, -4, 96, 0, 92, 4]).fill({ color: 0xf6dc96, alpha: 0.88 });
    const hitText = new Text({
      text: `${hits} 连击 · 乘胜破敌`,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: hits >= 10 ? 22 : 19,
        fontWeight: '900',
        fill: hits >= 12 ? '#f6dc96' : '#f3d58d',
        stroke: { color: '#450e0a', width: 4.2 },
      }),
    });
    hitText.anchor.set(0.5, 0.5);
    hitText.y = -10;
    const dmgText = new Text({
      text: `累计爆发 ${totalDmg.toLocaleString()}`,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 12.5,
        fontWeight: '900',
        fill: '#f4ead6',
        stroke: { color: '#140b0c', width: 3 },
      }),
    });
    dmgText.anchor.set(0.5, 0.5);
    dmgText.y = 14;
    this.comboContainer.addChild(bg, hitText, dmgText);
    const popStart = performance.now();
    const popAnim = () => {
      if (!this.comboContainer || this.comboContainer.children.length === 0) return;
      const t = Math.min(1, (performance.now() - popStart) / 160);
      const ease = 1 - Math.pow(1 - t, 3);
      this.comboContainer.scale.set(1.22 - 0.22 * ease);
      if (t < 1) requestAnimationFrame(popAnim);
    };
    this.comboContainer.scale.set(1.22);
    requestAnimationFrame(popAnim);
  }

  private pulseScreenFlash(color: number, peakAlpha = 0.2, durationMs = 260): void {
    this.flashOverlay.clear();
    this.flashOverlay.rect(0, 0, STAGE_W, STAGE_H).fill({ color, alpha: 1 });
    this.flashOverlay.alpha = peakAlpha;
    const start = performance.now();
    const step = () => {
      const t = (performance.now() - start) / durationMs;
      if (t >= 1) {
        this.flashOverlay.alpha = 0;
        this.flashOverlay.clear();
        return;
      }
      this.flashOverlay.alpha = peakAlpha * Math.pow(1 - t, 1.8);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private playVictoryCelebration(): void {
    this.pulseScreenFlash(0xf6dc96, 0.16, 360);
    // Arena-wide imperial antique-gold & peach-blossom petal celebration shower
    for (let si = 0; si < 24; si++) {
      const petal = new Graphics();
      const col = si % 3 === 0 ? 0xf6dc96 : si % 3 === 1 ? 0xf7cbc4 : 0x63cfa7;
      petal.ellipse(0, 0, 5.2, 2.5).fill({ color: col, alpha: 0.9 });
      petal.x = 120 + Math.random() * (STAGE_W - 240);
      petal.y = 18 + Math.random() * 90;
      this.vfxLayer.addChild(petal);
      const vx = (Math.random() - 0.5) * 44;
      const vy = 62 + Math.random() * 58;
      const spin = (Math.random() - 0.5) * 0.18;
      const pDelay = si * 28;
      setTimeout(() => {
        const sStart = performance.now();
        const sDur = 1280 + Math.random() * 420;
        const sAnim = () => {
          if (petal.destroyed) return;
          const st = (performance.now() - sStart) / sDur;
          if (st >= 1) {
            petal.destroy();
            return;
          }
          petal.x += (vx + Math.sin(st * 8 + si) * 26) * 0.016;
          petal.y += vy * 0.016;
          petal.rotation += spin;
          petal.alpha = st < 0.15 ? st / 0.15 : st > 0.72 ? (1 - st) / 0.28 : 0.9;
          requestAnimationFrame(sAnim);
        };
        requestAnimationFrame(sAnim);
      }, pDelay);
    }
    let idx = 0;
    for (const [id, disp] of this.units.entries()) {
      if (!id.startsWith('ally_') || disp.sprite.alpha < 0.5) continue;
      const delay = idx * 75;
      idx += 1;
      setTimeout(() => {
        const start = performance.now();
        const dur = 540;
        const hop = () => {
          const t = (performance.now() - start) / dur;
          if (t >= 1) {
            disp.root.y = disp.homeY;
            disp.shadow.scale.set(1, 1);
            return;
          }
          const arc = Math.sin(t * Math.PI);
          disp.root.y = disp.homeY - arc * 22;
          disp.shadow.scale.set(1 - arc * 0.26, 1 - arc * 0.26);
          requestAnimationFrame(hop);
        };
        requestAnimationFrame(hop);

        for (let pi = 0; pi < 5; pi++) {
          const p = new Graphics();
          const col = pi % 2 === 0 ? 0xf6dc96 : 0xf2b5aa;
          p.ellipse(0, 0, 4.2, 2.2).fill({ color: col, alpha: 0.92 });
          p.x = disp.homeX + (Math.random() - 0.5) * 44;
          p.y = disp.homeY - 35 - Math.random() * 45;
          this.vfxLayer.addChild(p);
          const vx = (Math.random() - 0.5) * 48;
          const vy = -65 - Math.random() * 55;
          const pStart = performance.now();
          const pAnim = () => {
            const pt = (performance.now() - pStart) / 860;
            if (pt >= 1) {
              p.destroy();
              return;
            }
            p.x += vx * 0.016;
            p.y += (vy + pt * 110) * 0.016;
            p.rotation += 0.14;
            p.alpha = 1 - pt;
            requestAnimationFrame(pAnim);
          };
          requestAnimationFrame(pAnim);
        }
      }, delay);
    }
  }

  private showUltimateCutIn(
    actorName: string,
    skillTitle: string,
    spriteKey: string,
    accentColor: number,
    speed: 1 | 2 | 3
  ): void {
    const cut = new Container();
    cut.y = STAGE_H * 0.34;
    cut.alpha = 0;
    this.pulseCameraZoom(1.036, Math.round(420 / speed));
    this.pulseScreenFlash(accentColor, 0.18, Math.round(300 / speed));

    // Imperial Tang Ink-Lacquer & Antique-Gold Calligraphy Cut-In Band
    const band = new Graphics();
    band
      .poly([0, -46, STAGE_W, -64, STAGE_W, 46, 0, 64])
      .fill({ color: 0x160e10, alpha: 0.92 })
      .stroke({ color: 0xe8be66, width: 3, alpha: 0.95 });
    band.moveTo(0, -37).lineTo(STAGE_W, -55).stroke({ color: accentColor, width: 1.6, alpha: 0.65 });
    band.moveTo(0, 55).lineTo(STAGE_W, 37).stroke({ color: accentColor, width: 1.6, alpha: 0.65 });
    // Diagonal imperial gold lacquer kinetic slash lines
    band.moveTo(120, -48).lineTo(290, -52).stroke({ color: 0xf6dc96, width: 1.4, alpha: 0.35 });
    band.moveTo(920, 44).lineTo(1160, 38).stroke({ color: 0xf6dc96, width: 1.4, alpha: 0.35 });
    cut.addChild(band);

    // Sunburst medallion halo framing the hero/pet sprite
    const halo = new Graphics();
    halo.circle(STAGE_W * 0.31, -4, 62).fill({ color: accentColor, alpha: 0.16 }).stroke({ color: 0xf6dc96, width: 2, alpha: 0.72 });
    halo.circle(STAGE_W * 0.31, -4, 48).stroke({ color: 0xe8be66, width: 1.2, alpha: 0.45 });
    cut.addChild(halo);

    const tex = this.textures.get(spriteKey);
    if (tex) {
      const portrait = new Sprite(tex);
      portrait.anchor.set(0.5, 0.5);
      const pScale = 152 / Math.max(1, tex.height);
      portrait.scale.set(pScale);
      portrait.x = STAGE_W * 0.31;
      portrait.y = -4;
      cut.addChild(portrait);
    }

    // Carved crimson imperial seal stamp ("绝") flanking the calligraphy skill title
    const sealBg = new Graphics();
    sealBg
      .roundRect(STAGE_W * 0.415, -24, 30, 30, 5)
      .fill({ color: 0x9b2218, alpha: 0.96 })
      .stroke({ color: 0xf6dc96, width: 1.6 });
    const sealGlyph = new Text({
      text: '绝',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 18,
        fontWeight: '900',
        fill: '#fdf3d7',
      }),
    });
    sealGlyph.anchor.set(0.5);
    sealGlyph.x = STAGE_W * 0.415 + 15;
    sealGlyph.y = -9;
    cut.addChild(sealBg, sealGlyph);

    const titleTxt = new Text({
      text: `${skillTitle}`,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: 36,
        fontWeight: '900',
        fill: '#f8e096',
        stroke: { color: '#450e0a', width: 6 },
        letterSpacing: 3,
      }),
    });
    titleTxt.anchor.set(0, 0.5);
    titleTxt.x = STAGE_W * 0.45;
    titleTxt.y = -8;
    cut.addChild(titleTxt);

    const subTxt = new Text({
      text: `${actorName} · 绝学奥义`,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", sans-serif',
        fontSize: 15,
        fontWeight: '800',
        fill: '#f3d58d',
        stroke: { color: '#1e0e0f', width: 3.5 },
      }),
    });
    subTxt.anchor.set(0, 0.5);
    subTxt.x = STAGE_W * 0.452;
    subTxt.y = 24;
    cut.addChild(subTxt);

    this.uiOverlayLayer.addChild(cut);
    const dur = 580 / speed;
    const start = performance.now();
    const tick = () => {
      const t = (performance.now() - start) / dur;
      if (t >= 1) {
        cut.destroy({ children: true });
        return;
      }
      if (t < 0.2) {
        const k = t / 0.2;
        cut.alpha = k;
        cut.x = (1 - k) * 90;
      } else if (t > 0.72) {
        const k = (1 - t) / 0.28;
        cut.alpha = k;
        cut.x = -(1 - k) * 80;
      } else {
        cut.alpha = 1;
        cut.x = 0;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  private spawnDashStreak(fromX: number, fromY: number, toX: number, toY: number, isHero: boolean): void {
    const g = new Graphics();
    const y0 = fromY - 40;
    const y1 = toY - 40;
    const mx = (fromX + toX) / 2;
    const my = (y0 + y1) / 2 - (isHero ? 14 : 26);
    const outerCol = isHero ? 0xe8c370 : 0x63cfa7;
    const innerCol = isHero ? 0xfff7dc : 0xd8f8ec;
    g.moveTo(fromX, y0).quadraticCurveTo(mx, my, toX, y1).stroke({ color: outerCol, width: 10, alpha: 0.24, cap: 'round' });
    g.moveTo(fromX, y0).quadraticCurveTo(mx, my, toX, y1).stroke({ color: innerCol, width: 3.2, alpha: 0.65, cap: 'round' });
    this.vfxLayer.addChild(g);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 240;
      if (t >= 1) {
        g.destroy();
        return;
      }
      g.alpha = 1 - t;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private async dashWithAfterimages(actor: UnitDisplay, toX: number, toY: number, durationMs: number): Promise<void> {
    const fromX = actor.root.x;
    const fromY = actor.root.y;
    const isPetLeap = !actor.isHero;
    const start = performance.now();
    let ghostSpawned = 0;
    this.spawnDashStreak(fromX, fromY, toX, toY, actor.isHero);

    // Takeoff dust puff for pets & heavy melee dashes!
    for (let di = 0; di < (isPetLeap ? 4 : 2); di++) {
      const dust = new Graphics();
      dust.ellipse(0, 0, 7 + di * 2, 3.2).fill({ color: isPetLeap ? 0xf3d58d : 0xdccbb2, alpha: 0.48 });
      dust.x = fromX + (Math.random() - 0.5) * 20;
      dust.y = fromY + 3;
      this.vfxLayer.addChild(dust);
      const dvx = (fromX > toX ? 1 : -1) * (24 + di * 12);
      const dStart = performance.now();
      const dAnim = () => {
        const dt = (performance.now() - dStart) / 260;
        if (dt >= 1) {
          dust.destroy();
          return;
        }
        dust.x += dvx * 0.016;
        dust.y -= 0.45;
        dust.scale.set(1 + dt * 0.65);
        dust.alpha = 0.48 * (1 - dt);
        requestAnimationFrame(dAnim);
      };
      requestAnimationFrame(dAnim);
    }

    return new Promise((resolve) => {
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / Math.max(16, durationMs));
        const ease = 1 - Math.pow(1 - t, 3);
        const leapArc = isPetLeap ? -Math.sin(t * Math.PI) * 20 : 0;
        actor.root.x = fromX + (toX - fromX) * ease;
        actor.root.y = fromY + (toY - fromY) * ease + leapArc;
        actor.root.zIndex = Math.round(actor.root.y) + 50;

        if (t > ghostSpawned * 0.25 && ghostSpawned < 4) {
          ghostSpawned += 1;
          this.spawnGhostClone(actor, actor.root.x, actor.root.y);
        }

        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  private spawnGhostClone(actor: UnitDisplay, x: number, y: number): void {
    const clone = new Sprite(actor.sprite.texture);
    clone.anchor.set(0.5, 0.9);
    clone.scale.set(actor.baseScale * actor.facingDir, actor.baseScale);
    clone.x = x;
    clone.y = y;
    clone.tint = actor.isHero ? 0xf3d58d : 0x8ecae6;
    clone.alpha = 0.48;
    this.vfxLayer.addChild(clone);

    const start = performance.now();
    const fade = () => {
      const t = (performance.now() - start) / 220;
      if (t >= 1) {
        clone.destroy();
        return;
      }
      clone.alpha = 0.48 * (1 - t);
      requestAnimationFrame(fade);
    };
    requestAnimationFrame(fade);
  }

  private recoilUnit(disp: UnitDisplay, dx: number, tintColor: number): void {
    this.flashUnit(disp, tintColor);
    const ox = disp.homeX;
    const tiltDir = dx >= 0 ? 1 : -1;
    const isCrit = tintColor === 0xfff0b8;
    const start = performance.now();
    const dur = isCrit ? 220 : 165;
    const step = () => {
      const t = (performance.now() - start) / dur;
      if (t >= 1) {
        disp.root.x = ox;
        disp.sprite.rotation = 0;
        return;
      }
      const impulse = t < 0.25 ? t / 0.25 : Math.pow(1 - (t - 0.25) / 0.75, 1.8);
      disp.root.x = ox + dx * impulse;
      disp.sprite.rotation = tiltDir * (isCrit ? 0.16 : 0.1) * impulse;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);

    if (isCrit) {
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.35;
        const spd = 70 + Math.random() * 65;
        const sp = new Graphics();
        sp.poly([-5, 0, 0, -2.2, 5, 0, 0, 2.2]).fill({ color: i % 2 === 0 ? 0xf6dc96 : 0xfff7dc, alpha: 0.95 });
        sp.x = disp.homeX;
        sp.y = disp.homeY - 46;
        sp.rotation = ang;
        this.vfxLayer.addChild(sp);
        const sStart = performance.now();
        const sAnim = () => {
          const st = (performance.now() - sStart) / 280;
          if (st >= 1) {
            sp.destroy();
            return;
          }
          sp.x += Math.cos(ang) * spd * 0.016 * (1 - st * 0.5);
          sp.y += Math.sin(ang) * spd * 0.016 * (1 - st * 0.5);
          sp.alpha = 1 - st;
          sp.scale.set(1 - st * 0.4);
          requestAnimationFrame(sAnim);
        };
        requestAnimationFrame(sAnim);
      }
    }
  }

  private syncUnitSnapshot(
    battleId: string,
    session: BattleSession,
    hpAfter: number,
    mpAfter: number,
    aliveNow: boolean
  ): void {
    const unit = session.units.find((u) => u.battleId === battleId);
    const disp = this.units.get(battleId);
    if (!unit || !disp) return;
    const snapshot: BattleUnit = { ...unit, hp: hpAfter, mp: mpAfter, alive: aliveNow };
    this.updateUnitBars(disp, snapshot);
  }

  private tweenPos(target: Container, toX: number, toY: number, durationMs: number): Promise<void> {
    return new Promise((resolve) => {
      const fromX = target.x;
      const fromY = target.y;
      const start = performance.now();
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / Math.max(16, durationMs));
        const ease = 1 - Math.pow(1 - t, 3);
        target.x = fromX + (toX - fromX) * ease;
        target.y = fromY + (toY - fromY) * ease;
        target.zIndex = Math.round(target.y) + 40;
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  private floatCasterChannel(disp: UnitDisplay, durationMs: number): void {
    const start = performance.now();
    const step = () => {
      if (!disp.root || disp.root.destroyed) return;
      const t = Math.min(1, (performance.now() - start) / Math.max(60, durationMs));
      const arc = Math.sin(t * Math.PI);
      disp.root.y = disp.homeY - arc * 12;
      disp.shadow.scale.set(1 - arc * 0.2, 1 - arc * 0.2);
      if (t < 1) requestAnimationFrame(step);
      else {
        disp.root.y = disp.homeY;
        disp.shadow.scale.set(1, 1);
      }
    };
    requestAnimationFrame(step);
  }

  private flashUnit(disp: UnitDisplay, tintColor: number): void {
    disp.sprite.tint = tintColor;
    setTimeout(() => {
      if (disp.sprite && !disp.sprite.destroyed) {
        disp.sprite.tint = disp.resting ? 0xd4c6b2 : disp.baseTint;
      }
    }, 145);
  }

  private spawnCastAura(x: number, y: number, style: string): void {
    const c =
      style === 'heal'
        ? 0x52c494
        : style === 'fire'
        ? 0xe57a35
        : style === 'water'
        ? 0x56b2e0
        : style === 'thunder'
        ? 0xc48cd8
        : 0xe8c368;
    const holder = new Container();
    holder.x = x;
    holder.y = y + 22;
    holder.scale.set(1, 0.44);

    // Perspective ground-level Tang sacred geometry sigil (rotates cleanly beneath feet, NEVER obscures faces!)
    const ring = new Graphics();
    ring.circle(0, 0, 46).stroke({ color: c, width: 2.8, alpha: 0.88 });
    ring.circle(0, 0, 32).fill({ color: c, alpha: 0.14 }).stroke({ color: 0xf6dc96, width: 1.5, alpha: 0.72 });

    if (style === 'seal' || style === 'stunt') {
      // 8-trigram Tang Bagua radial spokes + imperial gold pearls
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        ring.moveTo(Math.cos(a) * 32, Math.sin(a) * 32).lineTo(Math.cos(a) * 46, Math.sin(a) * 46).stroke({ color: 0xf8e2a2, width: 1.9, alpha: 0.85 });
        ring.circle(Math.cos(a) * 46, Math.sin(a) * 46, 2.8).fill({ color: 0xf6dc96, alpha: 0.9 });
      }
    } else if (style === 'fire' || style === 'thunder') {
      // Twin-triangle crimson-gold 6-point star sigil
      const p1: number[] = [];
      const p2: number[] = [];
      for (let i = 0; i < 3; i++) {
        const a1 = (i * 120 * Math.PI) / 180;
        const a2 = ((i * 120 + 60) * Math.PI) / 180;
        p1.push(Math.cos(a1) * 42, Math.sin(a1) * 42);
        p2.push(Math.cos(a2) * 42, Math.sin(a2) * 42);
      }
      ring.poly(p1).stroke({ color: 0xf6dc96, width: 1.8, alpha: 0.82 });
      ring.poly(p2).stroke({ color: c, width: 1.8, alpha: 0.88 });
    } else if (style === 'heal') {
      // 6-petal celadon-jade lotus ring
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        ring.circle(Math.cos(a) * 34, Math.sin(a) * 34, 8).stroke({ color: 0x79ccb0, width: 1.8, alpha: 0.82 });
      }
    } else {
      // Water / default wave pearls
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        ring.circle(Math.cos(a) * 39, Math.sin(a) * 39, 3.4).fill({ color: 0xe6f7ff, alpha: 0.86 });
      }
    }
    holder.addChild(ring);
    this.vfxLayer.addChild(holder);

    // Rising school-authentic Tang elemental motes circling upward from the caster's feet
    for (let mi = 0; mi < 6; mi++) {
      const m = new Graphics();
      if (style === 'seal' || style === 'stunt') {
        m.roundRect(-2.5, -5, 5, 10, 1).fill({ color: 0xf6dc96, alpha: 0.92 }).stroke({ color: 0x9b2218, width: 0.8 });
      } else if (style === 'heal') {
        m.circle(0, 0, 3.2).fill({ color: mi % 2 === 0 ? 0x63cfa7 : 0xf6dc96, alpha: 0.92 });
        m.circle(0, 0, 6).fill({ color: 0x46b28a, alpha: 0.22 });
      } else if (style === 'fire') {
        m.poly([0, -5, 3, 1, 0, 4, -3, 1]).fill({ color: mi % 2 === 0 ? 0xe87b35 : 0xf6dc96, alpha: 0.92 });
      } else if (style === 'water') {
        m.ellipse(0, 0, 2.8, 4.4).fill({ color: mi % 2 === 0 ? 0x8ecae6 : 0xcfe9f5, alpha: 0.9 });
      } else {
        m.poly([0, -4.5, 3.2, 0, 0, 4.5, -3.2, 0]).fill({ color: mi % 2 === 0 ? c : 0xf6dc96, alpha: 0.92 });
      }
      const ang = (Math.PI * 2 * mi) / 6 + Math.random() * 0.35;
      const rad = 22 + Math.random() * 14;
      m.x = x + Math.cos(ang) * rad;
      m.y = y + 12 + Math.sin(ang) * rad * 0.38;
      this.vfxLayer.addChild(m);
      const riseSpd = 68 + Math.random() * 34;
      const spin = (Math.random() - 0.5) * 0.14;
      const mStart = performance.now();
      const mAnim = () => {
        if (m.destroyed) return;
        const mt = (performance.now() - mStart) / 460;
        if (mt >= 1) {
          m.destroy();
          return;
        }
        m.x += Math.cos(ang + mt * 2.2) * 0.45;
        m.y -= riseSpd * 0.016;
        m.rotation += spin;
        m.alpha = mt < 0.2 ? mt / 0.2 : 1 - (mt - 0.2) / 0.8;
        requestAnimationFrame(mAnim);
      };
      requestAnimationFrame(mAnim);
    }

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 420;
      if (t >= 1) {
        holder.destroy({ children: true });
        return;
      }
      ring.rotation = t * 2.2;
      const sc = 0.68 + t * 0.56;
      holder.scale.set(sc, sc * 0.44);
      holder.alpha = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnCasterShockwave(x: number, y: number, color: number): void {
    const g = new Graphics();
    g.ellipse(0, 0, 52, 19).stroke({ color, width: 3.2, alpha: 0.92 });
    g.ellipse(0, 0, 36, 13).stroke({ color: 0xfff8dc, width: 1.8, alpha: 0.8 });
    g.x = x;
    g.y = y;
    this.vfxLayer.addChild(g);
    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 420;
      if (t >= 1) {
        g.destroy();
        return;
      }
      g.scale.set(0.65 + t * 1.45);
      g.alpha = 1 - t;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnCritStarburst(x: number, y: number): void {
    const g = new Graphics();
    // Crisp 4-point Tang antique-gold impact star + diagonal crimson-gold cross glint
    g.poly([0, -34, 7, -7, 34, 0, 7, 7, 0, 34, -7, 7, -34, 0, -7, -7]).fill({ color: 0xf6dc96, alpha: 0.94 });
    g.poly([0, -20, 4, -4, 20, 0, 4, 4, 0, 20, -4, 4, -20, 0, -4, -4]).fill({ color: 0xfff9e6, alpha: 0.98 });
    g.circle(0, 0, 14).stroke({ color: 0xd9483b, width: 2.2, alpha: 0.72 });
    g.x = x;
    g.y = y;
    this.vfxLayer.addChild(g);
    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 310;
      if (t >= 1) {
        g.destroy();
        return;
      }
      const ease = 1 - Math.pow(1 - t, 3);
      g.scale.set(0.45 + ease * 1.28);
      g.rotation = t * 0.42;
      g.alpha = 1 - t * t;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnFloorImpactDecal(x: number, y: number, style: string): void {
    const g = new Graphics();
    g.x = x;
    g.y = y;
    if (style === 'fire') {
      g.ellipse(0, 0, 44, 16).fill({ color: 0x260c08, alpha: 0.34 }).stroke({ color: 0xe56b2f, width: 2.2, alpha: 0.72 });
      g.ellipse(0, 0, 26, 9.5).stroke({ color: 0xf6dc96, width: 1.4, alpha: 0.62 });
    } else if (style === 'water') {
      g.ellipse(0, 0, 46, 16.5).stroke({ color: 0x56b2e0, width: 2.2, alpha: 0.74 });
      g.ellipse(0, 0, 30, 11).stroke({ color: 0xe0f2fe, width: 1.5, alpha: 0.66 });
    } else if (style === 'rock') {
      g.ellipse(0, 0, 48, 17).fill({ color: 0x2c221c, alpha: 0.34 }).stroke({ color: 0xe8c370, width: 1.8, alpha: 0.68 });
      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5 + 0.3;
        g.moveTo(Math.cos(a) * 10, Math.sin(a) * 4)
          .lineTo(Math.cos(a) * 38, Math.sin(a) * 14)
          .stroke({ color: 0x1a120e, width: 1.6, alpha: 0.62 });
      }
    } else if (style === 'thunder') {
      g.ellipse(0, 0, 44, 16).fill({ color: 0x2c1434, alpha: 0.24 }).stroke({ color: 0xd489c5, width: 2.0, alpha: 0.72 });
      g.ellipse(0, 0, 28, 10).stroke({ color: 0xf6dc96, width: 1.4, alpha: 0.72 });
    } else if (style === 'heal') {
      g.ellipse(0, 0, 44, 15.5).fill({ color: 0x46b28a, alpha: 0.14 }).stroke({ color: 0x63cfa7, width: 2.0, alpha: 0.72 });
      g.ellipse(0, 0, 28, 10).stroke({ color: 0xf6dc96, width: 1.2, alpha: 0.56 });
    } else if (style === 'crit' || style === 'slash') {
      g.ellipse(0, 0, 46, 16).stroke({ color: style === 'crit' ? 0xf6dc96 : 0xd95a4f, width: 2.2, alpha: 0.76 });
      g.ellipse(0, 0, 28, 10).fill({ color: style === 'crit' ? 0xf6dc96 : 0xb83228, alpha: 0.14 });
    } else {
      g.ellipse(0, 0, 42, 15).stroke({ color: 0xe8c370, width: 1.8, alpha: 0.66 });
    }
    this.formationLayer.addChild(g);

    const start = performance.now();
    const dur = style === 'water' || style === 'crit' ? 680 : 760;
    const step = () => {
      const t = (performance.now() - start) / dur;
      if (t >= 1) {
        g.destroy();
        return;
      }
      if (style === 'water' || style === 'crit' || style === 'slash') {
        g.scale.set(0.84 + t * 0.42);
      } else {
        g.scale.set(0.92 + t * 0.16);
      }
      g.alpha = t < 0.2 ? t / 0.2 : Math.pow(1 - (t - 0.2) / 0.8, 1.3);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private spawnDefendShield(x: number, y: number): void {
    const wrap = new Container();
    wrap.x = x;
    wrap.y = y;
    const g = new Graphics();
    const pts: number[] = [];
    for (let i = 0; i < 6; i++) {
      const a = ((i * 60 - 90) * Math.PI) / 180;
      pts.push(Math.cos(a) * 28, Math.sin(a) * 31);
    }
    g.poly(pts).fill({ color: 0xd9a441, alpha: 0.24 }).stroke({ color: 0xf6dc96, width: 2.6, alpha: 0.94 });
    g.circle(0, 0, 15).stroke({ color: 0xfff3c4, width: 1.4, alpha: 0.78 });
    for (let i = 0; i < 6; i++) {
      const a = ((i * 60 - 90) * Math.PI) / 180;
      g.circle(Math.cos(a) * 28, Math.sin(a) * 31, 2.3).fill({ color: 0xfff6d6, alpha: 0.92 });
    }
    const seal = new Text({
      text: '守',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 20,
        fontWeight: '900',
        fill: '#f6dc96',
        stroke: { color: '#4d2b0a', width: 3.2 },
      }),
    });
    seal.anchor.set(0.5);
    wrap.addChild(g, seal);
    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 400;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      const sc = t < 0.28 ? 0.6 + (t / 0.28) * 0.48 : 1.08 - ((t - 0.28) / 0.72) * 0.12;
      wrap.scale.set(sc);
      wrap.alpha = t > 0.5 ? (1 - t) / 0.5 : 1;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnHealDroplets(x: number, y: number): void {
    for (let i = 0; i < 6; i++) {
      const g = new Graphics();
      const isJade = i % 2 === 0;
      g.circle(0, 0, isJade ? 3.2 : 2.6).fill({ color: isJade ? 0x63cfa7 : 0xf6dc96, alpha: 0.9 });
      g.circle(0, 0, isJade ? 6 : 5).fill({ color: isJade ? 0x46b28a : 0xe8c370, alpha: 0.24 });
      const ox = x + (Math.random() - 0.5) * 44;
      const oy = y + (Math.random() - 0.5) * 18;
      g.x = ox;
      g.y = oy;
      this.vfxLayer.addChild(g);
      const driftX = (Math.random() - 0.5) * 16;
      const rise = 42 + Math.random() * 26;
      const start = performance.now();
      const dur = 520 + Math.random() * 140;
      const step = () => {
        const t = (performance.now() - start) / dur;
        if (t >= 1) {
          g.destroy();
          return;
        }
        g.x = ox + driftX * t + Math.sin(t * 7 + i) * 3;
        g.y = oy - rise * t;
        g.alpha = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  private spawnCaptureTether(x1: number, y1: number, x2: number, y2: number): void {
    const wrap = new Container();
    const g = new Graphics();
    const mx = (x1 + x2) / 2;
    const my = Math.min(y1, y2) - 85;
    // Imperial Tang vermilion-gold spirit rope (捆仙索) with braided golden nodes
    g.moveTo(x1, y1).quadraticCurveTo(mx, my, x2, y2).stroke({ color: 0xb83228, width: 5.5, alpha: 0.72, cap: 'round' });
    g.moveTo(x1, y1).quadraticCurveTo(mx, my, x2, y2).stroke({ color: 0xf6dc96, width: 2.2, alpha: 0.95, cap: 'round' });
    for (let k = 1; k <= 4; k++) {
      const u = k / 5;
      const bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2;
      const by = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2;
      g.circle(bx, by, 4.4).fill(0xf6dc96).stroke({ color: 0xb83228, width: 1.5 });
    }
    // Contracting golden spirit-lasso loop encircling the target baby!
    const loop = new Graphics();
    loop.ellipse(0, 0, 44, 18).stroke({ color: 0xf6dc96, width: 2.8, alpha: 0.94 });
    loop.ellipse(0, 0, 32, 13).stroke({ color: 0xb83228, width: 2.0, alpha: 0.85 });
    loop.x = x2;
    loop.y = y2 + 24;
    wrap.addChild(g, loop);
    this.vfxLayer.addChild(wrap);
    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 420;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      loop.scale.set(1.25 - t * 0.55);
      loop.rotation = t * 1.4;
      wrap.alpha = 1 - t * t;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnLuohanBell(): void {
    const wrap = new Container();
    wrap.x = STAGE_W * 0.68;
    wrap.y = STAGE_H * 0.52;

    // 3 Expanding Golden Acoustic Shockwave Rings on the Arena Floor
    const wave = new Graphics();
    wave.ellipse(0, 74, 152, 54).fill({ color: 0xe8c370, alpha: 0.12 }).stroke({ color: 0xf6dc96, width: 3.6, alpha: 0.88 });
    wave.ellipse(0, 74, 108, 38).stroke({ color: 0xf8e2a2, width: 2.2, alpha: 0.72 });
    wrap.addChild(wave);

    // Engraved 3D-Shaded Tang Imperial Bronze-Gold Temple Bell (罗汉金钟)
    const bell = new Graphics();
    // Dragon crown suspension loop
    bell.arc(0, -108, 16, Math.PI, 0).stroke({ color: 0xf6dc96, width: 5.5, cap: 'round' });
    // Bell silhouette (arched crown -> flared lotus rim)
    bell
      .moveTo(-42, -96)
      .bezierCurveTo(-56, -42, -74, 20, -90, 58)
      .quadraticCurveTo(0, 82, 90, 58)
      .bezierCurveTo(74, 20, 56, -42, 42, -96)
      .quadraticCurveTo(0, -110, -42, -96)
      .fill({ color: 0xc98c2b, alpha: 0.36 })
      .stroke({ color: 0xf8e2a2, width: 3.6, alpha: 0.94 });
    // Inner luminous highlight & engraved waist ribs
    bell
      .moveTo(-26, -92)
      .bezierCurveTo(-34, -40, -44, 14, -54, 52)
      .stroke({ color: 0xfff7dc, width: 4.5, alpha: 0.52, cap: 'round' });
    bell.moveTo(-56, -34).quadraticCurveTo(0, -20, 56, -34).stroke({ color: 0xf6dc96, width: 2.6, alpha: 0.88 });
    bell.moveTo(-72, 16).quadraticCurveTo(0, 32, 72, 16).stroke({ color: 0xf6dc96, width: 2.6, alpha: 0.88 });
    bell.ellipse(0, 58, 90, 22).stroke({ color: 0xfff3c4, width: 2.8, alpha: 0.9 });
    for (let bi = 0; bi < 6; bi++) {
      const ba = (Math.PI * 2 * bi) / 6;
      bell.circle(Math.cos(ba) * 90, 58 + Math.sin(ba) * 22, 3.2).fill({ color: 0xfff3c4, alpha: 0.92 });
    }
    const bellGlyph = new Text({
      text: '禅',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 34,
        fontWeight: '900',
        fill: '#fff3cf',
        stroke: { color: '#6e3a0c', width: 4 },
      }),
    });
    bellGlyph.anchor.set(0.5);
    bellGlyph.y = -4;
    bell.addChild(bellGlyph);
    bell.y = -95;
    wrap.addChild(bell);

    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 780;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      const drop = Math.min(1, t * 2.8);
      const easeDrop = 1 - Math.pow(1 - drop, 3);
      bell.y = -95 * (1 - easeDrop);
      bell.scale.set(0.9 + easeDrop * 0.1 + (t > 0.36 ? Math.sin((t - 0.36) * 28) * 0.025 : 0));
      wave.scale.set(0.55 + t * 0.72);
      wrap.alpha = t < 0.65 ? 1 : (1 - t) / 0.35;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnJingqingLotus(): void {
    const wrap = new Container();
    wrap.x = STAGE_W * 0.68;
    wrap.y = STAGE_H * 0.56;
    const beam = new Graphics();
    beam.rect(-68, -210, 136, 210).fill({ color: 0x63cfa7, alpha: 0.14 });
    beam.rect(-34, -220, 68, 220).fill({ color: 0xf6dc96, alpha: 0.16 });
    const outer = new Graphics();
    outer.ellipse(0, 0, 152, 62).fill({ color: 0x46b28a, alpha: 0.14 }).stroke({ color: 0x79ccb0, width: 3.6, alpha: 0.9 });
    outer.ellipse(0, 0, 102, 42).stroke({ color: 0xf6dc96, width: 2.4, alpha: 0.82 });
    // 12-petal layered celadon-jade & antique-gold blooming lotus
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      const rx = Math.cos(a) * 76;
      const ry = Math.sin(a) * 32;
      outer.ellipse(rx, ry, 22, 9).fill({ color: i % 2 === 0 ? 0x63cfa7 : 0xf6dc96, alpha: 0.42 }).stroke({ color: 0xfff8dc, width: 1.2, alpha: 0.72 });
    }
    const centerSeal = new Text({
      text: '净',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 38,
        fontWeight: '900',
        fill: '#f6dc96',
        stroke: { color: '#1b4737', width: 4.5 },
      }),
    });
    centerSeal.anchor.set(0.5);
    centerSeal.y = -48;
    wrap.addChild(beam, outer, centerSeal);

    // 14 rising healing emerald-gold dew motes across the ally side!
    const motes: Array<{ g: Graphics; vy: number }> = [];
    for (let mi = 0; mi < 14; mi++) {
      const m = new Graphics();
      m.circle(0, 0, 3 + (mi % 3)).fill({ color: mi % 2 === 0 ? 0x79ccb0 : 0xf6dc96, alpha: 0.86 });
      m.x = (Math.random() - 0.5) * 240;
      m.y = (Math.random() - 0.5) * 68;
      wrap.addChild(m);
      motes.push({ g: m, vy: -1.8 - Math.random() * 2.4 });
    }
    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 780;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      outer.scale.set(0.55 + t * 0.65);
      beam.scale.x = 1.15 - t * 0.45;
      centerSeal.y = -42 - t * 34;
      centerSeal.scale.set(0.85 + Math.sin(Math.min(1, t * 2) * Math.PI * 0.5) * 0.25);
      for (const m of motes) {
        m.g.y += m.vy * 2.1;
      }
      wrap.alpha = t < 0.62 ? 1 : (1 - t) / 0.38;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnSlashEffect(x: number, y: number, color: number, heavy: boolean, hitIdx = 0, isSweep = false): void {
    const holder = new Container();
    holder.x = x;
    holder.y = y;
    const g = new Graphics();
    // Alternating 3-combo Tang blade sweep angles (down-right / reverse slash / wide crescent finale!)
    const flipX = hitIdx % 2 === 1 ? -1 : 1;
    const rot = hitIdx === 2 ? -0.18 : hitIdx === 1 ? 0.14 : 0;
    g.scale.x = flipX;
    g.rotation = rot;
    // Multi-layered Tang crimson-gold crescent blade sweep arcs
    g.moveTo(-54, -40).quadraticCurveTo(6, -16, 56, 36).stroke({ color, width: heavy ? 11 : 6.5, alpha: 0.35, cap: 'round' });
    g.moveTo(-50, -40).quadraticCurveTo(8, -10, 52, 34).stroke({ color, width: heavy ? 6.5 : 4, alpha: 0.95, cap: 'round' });
    g.moveTo(-44, -36).quadraticCurveTo(10, -6, 46, 30).stroke({ color: 0xfff8dc, width: heavy ? 2.8 : 1.8, alpha: 0.95, cap: 'round' });
    if (isSweep) {
      // Datang 横扫千军 parallel crimson-gold twin blade trail!
      g.moveTo(-60, -24).quadraticCurveTo(2, 0, 58, 44).stroke({ color: 0xd9483b, width: 4.5, alpha: 0.78, cap: 'round' });
      g.moveTo(-56, -22).quadraticCurveTo(4, 2, 54, 40).stroke({ color: 0xf6dc96, width: 2.0, alpha: 0.9, cap: 'round' });
    } else if (heavy) {
      // Pet/physical crit starburst shockwave crosshair!
      g.moveTo(46, -38).quadraticCurveTo(-2, 4, -46, 40).stroke({ color: 0xf6dc96, width: 4.2, alpha: 0.9, cap: 'round' });
      g.moveTo(-36, 0).lineTo(36, 0).moveTo(0, -32).lineTo(0, 32).stroke({ color: 0xfff8dc, width: 2.2, alpha: 0.78, cap: 'round' });
      g.ellipse(0, 26, 44, 14).stroke({ color: 0xe8be66, width: 2, alpha: 0.65 });
    }
    holder.addChild(g);

    // Expanding antique-gold & ivory radial impact shockwave flash ring on heavy/crit blows!
    let impactRing: Graphics | undefined;
    if (heavy) {
      impactRing = new Graphics();
      impactRing.circle(0, 0, 22).stroke({ color: 0xfff8dc, width: 3.6, alpha: 0.92 });
      impactRing.circle(0, 0, 34).stroke({ color: 0xe8c370, width: 2.2, alpha: 0.72 });
      holder.addChild(impactRing);
    }

    const sparks: Array<{ d: Graphics; vx: number; vy: number }> = [];
    for (let i = 0; i < (heavy ? 12 : 6); i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 4.5;
      const d = new Graphics();
      d.circle(0, 0, heavy ? 3.5 : 2.5).fill(i % 2 === 0 ? color : 0xffffff);
      holder.addChild(d);
      sparks.push({ d, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd });
    }
    this.vfxLayer.addChild(holder);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 280;
      if (t >= 1) {
        holder.destroy({ children: true });
        return;
      }
      g.scale.set(0.7 + t * 0.72);
      if (impactRing) {
        impactRing.scale.set(0.55 + t * 1.45);
        impactRing.alpha = Math.max(0, 1 - t * 1.35);
      }
      holder.alpha = 1 - t;
      for (const s of sparks) {
        s.d.x += s.vx * 2.2;
        s.d.y += s.vy * 2.2;
      }
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnSpellProjectiles(
    fromX: number,
    fromY: number,
    targets: UnitDisplay[],
    style: string,
    speed: 1 | 2 | 3
  ): Promise<void> {
    const dur = Math.max(95, Math.round(185 / speed));
    const sampleTargets = targets.slice(0, 5);
    const colorMap: Record<string, [number, number]> = {
      water: [0x56b2e0, 0xe6f7ff],
      fire: [0xe56b2f, 0xf8e096],
      rock: [0xc98c2b, 0xf6dc96],
      thunder: [0xb47ae0, 0xf6dc96],
      seal: [0xf6dc96, 0xb83228],
    };
    const [c1, c2] = colorMap[style] ?? [0xe8c370, 0xfff5dc];
    const items = sampleTargets.map((td) => {
      const g = new Graphics();
      if (style === 'seal') {
        // Spinning Taoist yellow-cinnabar paper talisman flying to target!
        g.roundRect(-8, -14, 16, 28, 2).fill(0xf6dc96).stroke({ color: 0xb83228, width: 1.8 });
        g.moveTo(0, -9).lineTo(0, 9).moveTo(-4, -3).lineTo(4, -3).stroke({ color: 0xb83228, width: 1.6 });
        g.circle(0, -10.5, 1.8).fill(0xb83228);
      } else if (style === 'water') {
        // Glazed-azure Dragon Palace water-pearl orb + shimmering ring
        g.circle(0, 0, 13).fill({ color: c1, alpha: 0.24 });
        g.circle(0, 0, 7.5).fill({ color: c1, alpha: 0.92 }).stroke({ color: c2, width: 1.6, alpha: 0.9 });
        g.circle(-2, -2, 2.8).fill(c2);
      } else if (style === 'fire') {
        // Spinning Mowang crimson-gold blazing ember star
        g.circle(0, 0, 13).fill({ color: c1, alpha: 0.26 });
        g.poly([0, -10, 6, -3, 10, 0, 6, 3, 0, 10, -6, 3, -10, 0, -6, -3]).fill({ color: c1, alpha: 0.94 }).stroke({ color: c2, width: 1.4 });
        g.circle(0, 0, 3.6).fill(c2);
      } else if (style === 'rock') {
        // Tumbling Taishan bronze-gold spirit boulder with rune seam
        g.poly([-8, -5, -2, -10, 7, -6, 9, 4, 2, 10, -7, 6]).fill(0x523926).stroke({ color: c2, width: 1.8 });
        g.moveTo(-4, -4).lineTo(3, 3).stroke({ color: c2, width: 1.3, alpha: 0.88 });
      } else if (style === 'thunder') {
        // Xuan-plum & antique-gold jagged lightning bolt shard
        g.circle(0, 0, 12).fill({ color: c1, alpha: 0.24 });
        g.poly([-9, -3, 1, -11, -1, -2, 9, 3, -1, 11, 1, 2]).fill(c2).stroke({ color: c1, width: 1.8 });
      } else {
        g.circle(0, 0, 11).fill({ color: c1, alpha: 0.28 });
        g.circle(0, 0, 6.2).fill({ color: c1, alpha: 0.92 });
        g.circle(0, 0, 3).fill(c2);
      }
      g.x = fromX;
      g.y = fromY;
      this.vfxLayer.addChild(g);
      const trail1 = new Graphics();
      trail1.circle(0, 0, style === 'seal' ? 5.5 : 6.2).fill({ color: c1, alpha: 0.42 });
      trail1.x = fromX;
      trail1.y = fromY;
      const trail2 = new Graphics();
      trail2.circle(0, 0, style === 'seal' ? 3.4 : 3.8).fill({ color: c2, alpha: 0.3 });
      trail2.x = fromX;
      trail2.y = fromY;
      this.vfxLayer.addChild(trail2, trail1);
      return { g, trail1, trail2, tx: td.homeX, ty: td.homeY - 48 };
    });

    return new Promise((resolve) => {
      const start = performance.now();
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / dur);
        const ease = 1 - Math.pow(1 - t, 2);
        const t1 = Math.max(0, t - 0.08);
        const e1 = 1 - Math.pow(1 - t1, 2);
        const t2 = Math.max(0, t - 0.16);
        const e2 = 1 - Math.pow(1 - t2, 2);
        for (const it of items) {
          const arcLift = Math.sin(t * Math.PI) * 52;
          it.g.x = fromX + (it.tx - fromX) * ease;
          it.g.y = fromY + (it.ty - fromY) * ease - arcLift;
          it.trail1.x = fromX + (it.tx - fromX) * e1;
          it.trail1.y = fromY + (it.ty - fromY) * e1 - Math.sin(t1 * Math.PI) * 52;
          it.trail2.x = fromX + (it.tx - fromX) * e2;
          it.trail2.y = fromY + (it.ty - fromY) * e2 - Math.sin(t2 * Math.PI) * 52;
          if (style === 'seal') it.g.rotation = t * Math.PI * 3.5;
          else if (style === 'fire' || style === 'rock') it.g.rotation = t * Math.PI * 3.8;
          else if (style === 'thunder') it.g.rotation = t * Math.PI * 2.4;
        }
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          for (const it of items) {
            it.g.destroy();
            it.trail1.destroy();
            it.trail2.destroy();
          }
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
  }

  private spawnDefeatPuff(x: number, y: number): void {
    const wrap = new Container();
    wrap.x = x;
    wrap.y = y;
    const ring = new Graphics();
    ring.ellipse(0, 36, 36, 13).stroke({ color: 0xf6dc96, width: 2.2, alpha: 0.85 });
    ring.circle(0, 0, 26).fill({ color: 0xfff5dc, alpha: 0.22 });
    wrap.addChild(ring);

    const wisps: Array<{ g: Graphics; vx: number; vy: number; spin: number }> = [];
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
      const g = new Graphics();
      if (i % 3 === 0) {
        g.poly([0, -5, 3.2, 0, 0, 5, -3.2, 0]).fill({ color: 0xf6dc96, alpha: 0.9 });
      } else {
        g.circle(0, 0, 4.4 + Math.random() * 3.2).fill({ color: i % 2 === 0 ? 0xf6dc96 : 0xe5d8c2, alpha: 0.78 });
      }
      wrap.addChild(g);
      wisps.push({ g, vx: Math.cos(ang) * (1.8 + Math.random() * 2.4), vy: -1.6 - Math.random() * 2.8, spin: (i % 2 === 0 ? 1 : -1) * 0.14 });
    }
    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 380;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      ring.scale.set(0.7 + t * 0.95);
      wrap.alpha = 1 - t * t;
      for (const w of wisps) {
        w.g.x += w.vx * 2.4;
        w.g.y += w.vy * 2.4;
        w.g.rotation += w.spin;
      }
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnMagicBurst(x: number, y: number, style: string): void {
    const holder = new Container();
    holder.x = x;
    holder.y = y;
    this.vfxLayer.addChild(holder);

    const colorMap: Record<string, [number, number]> = {
      water: [0x5aa8cf, 0xe6f6fc],
      fire: [0xe66d2e, 0xf6dc96],
      rock: [0xd97706, 0x78350f],
      thunder: [0xd489c5, 0xf6dc96],
      seal: [0xe8c370, 0xfef6dc],
      heal: [0x46b28a, 0xd8f8ec],
      buff: [0xe8c370, 0xfff8e6],
      stunt: [0xd99b38, 0xf6dc96],
    };
    const [c1, c2] = colorMap[style] ?? [0x5aa8cf, 0xfff8e6];

    const g = new Graphics();
    if (style === 'rock') {
      // Upgraded craggy shaded Taishan Mountain peak with glowing golden fissure cracks & dust ring!
      g.poly([-42, 18, -26, -24, -6, -54, 14, -30, 34, -14, 44, 22, 12, 34, -22, 32])
        .fill(0x57534e)
        .stroke({ color: 0xf6dc96, width: 2.5 });
      g.poly([-6, -54, 14, -30, 34, -14, 20, 20, -4, 14]).fill(0x78716c);
      g.poly([-24, -16, -6, -42, 4, -8, -14, 22]).fill(0x44403c);
      // Glowing magma/gold impact fissures
      g.moveTo(-6, -44).lineTo(-2, -12).lineTo(14, 16).stroke({ color: 0xe8c370, width: 2.4, alpha: 0.9 });
      g.moveTo(-2, -12).lineTo(-20, 12).stroke({ color: 0xe57a35, width: 2, alpha: 0.85 });
      // Ground shockwave ellipse
      g.ellipse(0, 34, 52, 16).stroke({ color: 0xf6dc96, width: 2.5, alpha: 0.68 });
      g.y = -185;
    } else if (style === 'water') {
      // Swirling East-Sea Water Dragon Cyclone (龙卷雨击)
      g.ellipse(0, 34, 46, 15).fill({ color: 0x5aa8cf, alpha: 0.16 }).stroke({ color: 0xcfe9f5, width: 2.4, alpha: 0.85 });
      for (let i = 0; i < 6; i++) {
        const rx = 38 - i * 3.5;
        const yy = 28 - i * 21;
        g.ellipse(0, yy, rx, Math.max(6, rx * 0.34)).stroke({ color: i % 2 === 0 ? 0x5aa8cf : 0xe6f6fc, width: 3.6 - i * 0.25, alpha: 0.86 });
      }
      // Coiled surging S-curve dragon water stream
      g.moveTo(-26, 28)
        .bezierCurveTo(38, 6, -34, -36, 26, -74)
        .bezierCurveTo(44, -92, 6, -110, -8, -118)
        .stroke({ color: 0x8ecae6, width: 6, alpha: 0.85, cap: 'round' });
      g.moveTo(-22, 26)
        .bezierCurveTo(32, 6, -28, -36, 22, -72)
        .stroke({ color: 0xeefaff, width: 2.2, alpha: 0.9, cap: 'round' });
    } else if (style === 'fire') {
      // Blazing Tang Vermilion-Gold Meteor Comet & Scorched Sand Plume (飞砂走石 / 地狱烈火)
      g.poly([-42, -52, -16, -26, -28, -10, 6, -4, -6, 14, -34, -2]).fill({ color: 0xe57a35, alpha: 0.65 });
      g.circle(0, 0, 27).fill({ color: 0xc93b2f, alpha: 0.92 }).stroke({ color: 0xf6dc96, width: 3.6 });
      g.circle(2, 2, 17).fill(0xe66d2e);
      g.circle(4, 3, 9).fill(0xfff6d6);
      // Orbiting scorched sand pebbles
      g.circle(-24, 14, 5).fill(0x6e3514).stroke({ color: 0xe8c370, width: 1.5 });
      g.circle(22, -18, 4.2).fill(0x57534e).stroke({ color: 0xe57a35, width: 1.4 });
      g.x = -95;
      g.y = -150;
    } else if (style === 'thunder') {
      // Forked Imperial Xuan-Plum & Celestial Gold Thunder Bolt + Cloud Crown + Ground Static Ring (奔雷咒)
      g.ellipse(0, -206, 46, 16).fill({ color: 0x5c2b68, alpha: 0.5 }).stroke({ color: 0xf6dc96, width: 2, alpha: 0.84 });
      g.moveTo(0, -206).lineTo(-24, -126).lineTo(18, -94).lineTo(-16, -24).lineTo(8, 22).stroke({ color: 0xd489c5, width: 15, alpha: 0.34, cap: 'round' });
      g.moveTo(0, -206).lineTo(-24, -126).lineTo(18, -94).lineTo(-16, -24).lineTo(8, 22).stroke({ color: 0xfff6d6, width: 5.5, cap: 'round' });
      // Forked side arcs
      g.moveTo(-24, -126).lineTo(-48, -76).stroke({ color: 0xf6dc96, width: 2.8, alpha: 0.86, cap: 'round' });
      g.moveTo(18, -94).lineTo(44, -46).stroke({ color: 0xe8c370, width: 2.6, alpha: 0.86, cap: 'round' });
      g.ellipse(0, 26, 44, 14).stroke({ color: 0xf6dc96, width: 2.5, alpha: 0.84 });
    } else if (style === 'seal') {
      // Spinning Cinnabar-and-Gold Taoist Paper Talisman + Octagonal Bagua Seal (失心符 / 催眠符)
      g.circle(0, 0, 46).stroke({ color: 0xe8be66, width: 3.2, alpha: 0.92 });
      g.circle(0, 0, 34).stroke({ color: 0xb83228, width: 2, alpha: 0.85 });
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        g.moveTo(Math.cos(a) * 34, Math.sin(a) * 34).lineTo(Math.cos(a) * 46, Math.sin(a) * 46).stroke({ color: 0xf6dc96, width: 2.4 });
      }
      // Center vertical yellow-vermilion Taoist paper charm
      g.roundRect(-13, -28, 26, 56, 3).fill({ color: 0xf6dc96, alpha: 0.92 }).stroke({ color: 0xb83228, width: 2.2 });
      g.moveTo(0, -20).lineTo(0, 18).moveTo(-7, -10).lineTo(7, -10).moveTo(-6, 4).lineTo(6, -2).lineTo(-6, 12).stroke({ color: 0xb83228, width: 2.6, cap: 'round' });
    } else if (style === 'heal') {
      // Blooming 8-Petal Celadon-Jade & Gold Buddhist Lotus Plinth (推气过宫 / 活血)
      g.ellipse(0, 24, 46, 16).fill({ color: 0x3eb47e, alpha: 0.16 }).stroke({ color: 0x8cdbc0, width: 2.4, alpha: 0.88 });
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        const px = Math.cos(a) * 28;
        const py = 22 + Math.sin(a) * 10;
        g.ellipse(px, py, 14, 6).fill({ color: i % 2 === 0 ? 0x63cfa7 : 0xf6dc96, alpha: 0.52 }).stroke({ color: 0xfff6d6, width: 1.2, alpha: 0.78 });
      }
      // Subtle translucent rising golden mercy halo ribbons (zero harsh flat rectangle!)
      g.ellipse(0, -8, 34, 11).stroke({ color: 0xf6dc96, width: 2, alpha: 0.65 });
      g.ellipse(0, -44, 24, 8).stroke({ color: 0x63cfa7, width: 1.8, alpha: 0.52 });
    } else {
      g.ellipse(0, 46, 40, 15).fill({ color: c1, alpha: 0.16 }).stroke({ color: c2, width: 2.6, alpha: 0.85 });
      g.ellipse(0, 46, 24, 9).stroke({ color: c1, width: 1.8, alpha: 0.7 });
    }
    holder.addChild(g);

    const sparks: Array<{ dot: Graphics; vx: number; vy: number; spin?: number; grav?: number }> = [];
    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.35;
      const spd = 1.8 + Math.random() * 3.4;
      const dot = new Graphics();
      if (style === 'rock' && i < 5) {
        dot.poly([-5, 3, -2, -4, 4, -2, 5, 4]).fill(i % 2 === 0 ? 0x78716c : 0x57534e).stroke({ color: 0xe8c370, width: 1.1 });
        dot.y = 20;
        holder.addChild(dot);
        sparks.push({ dot, vx: (Math.random() - 0.5) * 6.5, vy: -3.6 - Math.random() * 2.5, spin: (Math.random() - 0.5) * 0.25, grav: 0.24 });
      } else if (style === 'heal' && i < 6) {
        dot.ellipse(0, 0, 5.5, 2.6).fill({ color: i % 2 === 0 ? 0x63cfa7 : 0xf6dc96, alpha: 0.9 });
        dot.x = (Math.random() - 0.5) * 44;
        dot.y = 18;
        holder.addChild(dot);
        sparks.push({ dot, vx: (Math.random() - 0.5) * 1.6, vy: -2.8 - Math.random() * 1.8, spin: (Math.random() - 0.5) * 0.14 });
      } else {
        dot.circle(0, 0, 4.2).fill(i % 2 === 0 ? c1 : c2);
        holder.addChild(dot);
        sparks.push({ dot, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - (style === 'heal' ? 3.2 : 0.4) });
      }
    }

    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 460;
      if (t >= 1) {
        holder.destroy({ children: true });
        return;
      }
      if (style === 'rock') {
        g.y = -185 * Math.max(0, 1 - t * 2.3);
        g.scale.set(0.95 + t * 0.25);
      } else if (style === 'fire') {
        const drop = Math.min(1, t * 2.2);
        g.x = -95 * (1 - drop);
        g.y = -150 * (1 - drop);
        g.scale.set(0.75 + drop * 0.85);
      } else if (style === 'water') {
        g.scale.set(0.75 + t * 0.55, 0.7 + t * 0.6);
        g.y = -t * 28;
      } else if (style === 'seal') {
        g.rotation += 0.14;
        g.scale.set(1.3 - t * 0.45);
      } else {
        g.scale.set(0.65 + t * 0.95);
      }
      holder.alpha = t < 0.72 ? 1 : (1 - t) / 0.28;
      for (const s of sparks) {
        if (s.grav) s.vy += s.grav;
        s.dot.x += s.vx * 2.2;
        s.dot.y += s.vy * 2.2;
        if (s.spin) s.dot.rotation += s.spin;
      }
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnFloatingNumber(
    x: number,
    y: number,
    text: string,
    kind: 'damage' | 'crit' | 'heal' | 'seal' | 'miss' | 'godbless'
  ): void {
    const styleMap = {
      damage: { fill: '#ff8a5b', size: 22 },
      crit: { fill: '#f9dc7a', size: 30 },
      heal: { fill: '#57d49a', size: 22 },
      seal: { fill: '#f3d078', size: 19 },
      miss: { fill: '#d6c8b2', size: 17 },
      godbless: { fill: '#f8e094', size: 23 },
    }[kind];

    const staggerX = ((this.damageStaggerIdx % 3) - 1) * 18;
    const staggerY = (this.damageStaggerIdx % 2) * -12;
    this.damageStaggerIdx = (this.damageStaggerIdx + 1) % 6;

    const numericVal = parseInt(text.replace(/[^0-9]/g, ''), 10) || 0;
    const heavyBoost = (kind === 'damage' || kind === 'crit') && numericVal >= 10000 ? 4 : numericVal >= 4000 ? 2 : 0;

    const wrap = new Container();
    wrap.x = x + staggerX;
    wrap.y = Math.max(82, y + staggerY);

    if (kind === 'crit') {
      const flare = new Graphics();
      flare
        .poly([-42, 0, 0, -17, 42, 0, 0, 17])
        .fill({ color: 0x7c1c14, alpha: 0.62 })
        .stroke({ color: 0xf6dc96, width: 1.4, alpha: 0.85 });
      wrap.addChild(flare);
    } else if (kind === 'godbless') {
      const flare = new Graphics();
      flare
        .poly([-54, 0, 0, -15, 54, 0, 0, 15])
        .fill({ color: 0x4a2a10, alpha: 0.68 })
        .stroke({ color: 0xf8e2a2, width: 1.5, alpha: 0.9 });
      wrap.addChild(flare);
    } else if (kind === 'heal') {
      const glow = new Graphics();
      glow.ellipse(0, 0, 32, 12).fill({ color: 0x1a4d38, alpha: 0.42 }).stroke({ color: 0x63cfa7, width: 1.1, alpha: 0.68 });
      wrap.addChild(glow);
    }

    const label = new Text({
      text: kind === 'crit' ? `暴击 ${text}` : text,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: styleMap.size + heavyBoost,
        fontWeight: '900',
        fill: styleMap.fill,
        stroke: { color: kind === 'crit' ? '#5c1410' : '#160d0b', width: kind === 'crit' ? 6 : 4.8 },
        dropShadow: { color: '#000000', alpha: 0.65, blur: 4, distance: 2 },
      }),
    });
    label.anchor.set(0.5);
    wrap.addChild(label);
    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const duration = kind === 'crit' || kind === 'godbless' ? 940 : 760;
    const baseX = wrap.x;
    const baseY = wrap.y;
    const driftX = (this.damageStaggerIdx % 2 === 0 ? 1 : -1) * (10 + (this.damageStaggerIdx % 3) * 6);
    const anim = () => {
      const t = (performance.now() - start) / duration;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      const lift = Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5) * 48;
      wrap.x = baseX + driftX * t;
      wrap.y = baseY - lift;
      const pop = t < 0.14 ? 0.65 + (t / 0.14) * 0.54 : t < 0.28 ? 1.19 - ((t - 0.14) / 0.14) * 0.19 : 1.0;
      wrap.scale.set(pop);
      wrap.alpha = t > 0.72 ? (1 - t) / 0.28 : 1;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private showTurnDamageComboBadge(totalDamage: number): void {
    const wrap = new Container();
    wrap.x = STAGE_W * 0.77;
    wrap.y = 148;
    const isMega = totalDamage >= 35000;
    const bg = new Graphics();
    bg.roundRect(-126, -24, 252, 48, 10)
      .fill({ color: isMega ? 0x451212 : 0x1a1315, alpha: 0.94 })
      .stroke({ color: isMega ? 0xf6dc96 : 0xd6ae62, width: 2.2 });
    bg.roundRect(-121, -19, 242, 38, 7).stroke({ color: 0xf6dc96, width: 0.7, alpha: 0.28 });
    bg.moveTo(-88, -23.2).lineTo(88, -23.2).stroke({ color: 0xfff6d6, width: 1.2, alpha: 0.62 });
    bg.poly([-114, 0, -110, -4, -106, 0, -110, 4]).fill({ color: 0xf6dc96, alpha: 0.88 });
    bg.poly([106, 0, 110, -4, 114, 0, 110, 4]).fill({ color: 0xf6dc96, alpha: 0.88 });
    const title = new Text({
      text: isMega ? '五开破阵 · 惊天总伤' : '本回合五开总输出',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: 12.5,
        fontWeight: '900',
        fill: '#f3d58d',
      }),
    });
    title.anchor.set(0.5);
    title.y = -9;
    const num = new Text({
      text: `${totalDamage.toLocaleString()}`,
      style: new TextStyle({
        fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
        fontSize: 21,
        fontWeight: '900',
        fill: isMega ? '#f8e096' : '#f3c27a',
        stroke: { color: '#1a0d0d', width: 4 },
      }),
    });
    num.anchor.set(0.5);
    num.y = 10;
    wrap.addChild(bg, title, num);
    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const duration = 1750;
    const anim = () => {
      const t = (performance.now() - start) / duration;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      const pop = t < 0.14 ? 0.65 + (t / 0.14) * 0.45 : t < 0.28 ? 1.1 - ((t - 0.14) / 0.14) * 0.1 : 1.0;
      wrap.scale.set(pop);
      wrap.y = 148 - t * 18;
      wrap.alpha = t > 0.72 ? (1 - t) / 0.28 : 1;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private showCalloutBanner(text: string, accentColor: number, durationMs: number): void {
    this.bannerContainer.removeChildren();
    const cx = STAGE_W * 0.5;
    const label = new Text({
      text,
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", "Microsoft YaHei", serif',
        fontSize: 16,
        fontWeight: '900',
        fill: '#f7e5b6',
        letterSpacing: 1.2,
      }),
    });
    label.anchor.set(0.5);
    label.x = cx;
    label.y = 26;
    const pillW = Math.max(260, Math.min(540, Math.ceil(label.width + 58)));
    const bg = new Graphics();
    bg.roundRect(cx - pillW / 2, 10, pillW, 32, 8)
      .fill({ color: 0x1e1415, alpha: 0.9 })
      .stroke({ color: accentColor, width: 1.6, alpha: 0.92 });
    bg.roundRect(cx - pillW / 2 + 3, 13, pillW - 6, 26, 6)
      .stroke({ color: 0xf4d892, width: 0.6, alpha: 0.26 });
    // Top & bottom Tang filigree sheen lines on the imperial callout tablet
    bg.moveTo(cx - pillW * 0.34, 10.8).lineTo(cx + pillW * 0.34, 10.8).stroke({ color: 0xfff5d6, width: 1.1, alpha: 0.58 });
    bg.moveTo(cx - pillW * 0.26, 41.2).lineTo(cx + pillW * 0.26, 41.2).stroke({ color: accentColor, width: 1, alpha: 0.44 });
    // Antique-gold diamond plaque studs flanking the callout tablet
    const lx = cx - pillW / 2 + 12;
    const rx = cx + pillW / 2 - 12;
    bg.poly([lx - 4, 26, lx, 22, lx + 4, 26, lx, 30]).fill({ color: 0xf6dc96, alpha: 0.86 });
    bg.poly([rx - 4, 26, rx, 22, rx + 4, 26, rx, 30]).fill({ color: 0xf6dc96, alpha: 0.86 });
    const holder = new Container();
    holder.addChild(bg, label);
    holder.alpha = 0;
    holder.y = -8;
    this.bannerContainer.addChild(holder);

    const start = performance.now();
    const step = () => {
      if (holder.parent !== this.bannerContainer) return;
      const elapsed = performance.now() - start;
      if (elapsed >= durationMs) {
        this.bannerContainer.removeChildren();
        return;
      }
      if (elapsed < 160) {
        const k = elapsed / 160;
        const ease = 1 - Math.pow(1 - k, 3);
        holder.alpha = ease;
        holder.y = -8 * (1 - ease);
      } else if (elapsed > durationMs - 200) {
        const k = Math.max(0, (durationMs - elapsed) / 200);
        holder.alpha = k;
        holder.y = -4 * (1 - k);
      } else {
        holder.alpha = 1;
        holder.y = 0;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  spawnEmoteBubble(code: string, face: string, caption: string, allFive = false): void {
    const heroIds = allFive
      ? ['ally_hero_0', 'ally_hero_1', 'ally_hero_2', 'ally_hero_3', 'ally_hero_4']
      : [this.selectedActorId && this.units.has(this.selectedActorId) ? this.selectedActorId : 'ally_hero_0'];
    heroIds.forEach((id, idx) => {
      const disp = this.units.get(id);
      if (!disp || disp.sprite.alpha < 0.5) return;
      setTimeout(() => {
        const wrap = new Container();
        wrap.x = disp.homeX;
        wrap.y = disp.homeY - 124;
        const txt = new Text({
          text: `${face} ${code} ${allFive && idx > 0 ? '' : caption}`.trim(),
          style: new TextStyle({
            fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
            fontSize: 12.5,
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
          .fill({ color: 0xf8eed6, alpha: 0.97 })
          .stroke({ color: 0xc89436, width: 2 });
        bubble.moveTo(-w / 2 + 10, -15.6).lineTo(w / 2 - 10, -15.6).stroke({ color: 0xffffff, width: 1.1, alpha: 0.72 });
        bubble.circle(-w / 2 + 6, -11, 1.8).fill({ color: 0xb83228, alpha: 0.75 });
        bubble.poly([-6, 13, 6, 13, 0, 21]).fill(0xf8eed6).stroke({ color: 0xc89436, width: 1.4 });
        txt.y = -2;
        wrap.addChild(bubble, txt);
        this.vfxLayer.addChild(wrap);

        const start = performance.now();
        const dur = 2100;
        const anim = () => {
          const t = (performance.now() - start) / dur;
          if (t >= 1) {
            wrap.destroy({ children: true });
            return;
          }
          const pop = t < 0.12 ? 0.5 + (t / 0.12) * 0.65 : t < 0.24 ? 1.15 - ((t - 0.12) / 0.12) * 0.15 : 1;
          wrap.scale.set(pop);
          wrap.y = disp.homeY - 124 - t * 24;
          wrap.alpha = t > 0.75 ? (1 - t) / 0.25 : 1;
          requestAnimationFrame(anim);
        };
        requestAnimationFrame(anim);
      }, idx * 80);
    });
  }

  // Sprint 59 + Wave 84: High-Impact Tang Celestial Summon Star-Array Portal
  private spawnSummonPortal(x: number, y: number, petName: string): void {
    const wrap = new Container();
    wrap.x = x;
    wrap.y = y;

    const beam = new Graphics();
    beam.poly([-38, -260, 38, -260, 26, 5, -26, 5]).fill({ color: 0xd489c5, alpha: 0.22 });
    beam.poly([-16, -280, 16, -280, 10, 5, -10, 5]).fill({ color: 0xf6dc96, alpha: 0.44 });
    beam.moveTo(0, -285).lineTo(0, 5).stroke({ color: 0xfff8e6, width: 2.2, alpha: 0.65 });

    const ring = new Graphics();
    ring.circle(0, 0, 56).stroke({ color: 0xf6dc96, width: 3.2, alpha: 0.94 });
    ring.circle(0, 0, 39).stroke({ color: 0xd489c5, width: 2.2, alpha: 0.86 });
    // 6-point hexagram star + 6 celestial vertex pearls
    const pts1: number[] = [];
    const pts2: number[] = [];
    for (let i = 0; i < 3; i++) {
      const a1 = (i * 120 * Math.PI) / 180;
      const a2 = ((i * 120 + 60) * Math.PI) / 180;
      pts1.push(Math.cos(a1) * 49, Math.sin(a1) * 49);
      pts2.push(Math.cos(a2) * 49, Math.sin(a2) * 49);
    }
    ring.poly(pts1).stroke({ color: 0xf8e2a2, width: 1.9, alpha: 0.86 });
    ring.poly(pts2).stroke({ color: 0xe8c370, width: 1.8, alpha: 0.82 });
    for (let vi = 0; vi < 6; vi++) {
      const va = (vi * 60 * Math.PI) / 180;
      ring.circle(Math.cos(va) * 56, Math.sin(va) * 56, 3.2).fill({ color: 0xfff6d6, alpha: 0.94 });
    }
    ring.scale.set(1, 0.48);

    const summonSeal = new Text({
      text: '召',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 32,
        fontWeight: '900',
        fill: '#f6dc96',
        stroke: { color: '#451232', width: 4.2 },
      }),
    });
    summonSeal.anchor.set(0.5);
    summonSeal.y = -36;

    const plumes: Array<{ g: Graphics; vx: number; vy: number }> = [];
    for (let pi = 0; pi < 10; pi++) {
      const ang = (Math.PI * 2 * pi) / 10;
      const pg = new Graphics();
      pg.poly([0, -5.5, 3.2, 0, 0, 5.5, -3.2, 0]).fill({ color: pi % 2 === 0 ? 0xf6dc96 : 0xd489c5, alpha: 0.92 });
      pg.x = Math.cos(ang) * 32;
      pg.y = -12 + Math.sin(ang) * 12;
      wrap.addChild(pg);
      plumes.push({ g: pg, vx: Math.cos(ang) * 28, vy: -96 - (pi % 3) * 22 });
    }

    wrap.addChild(beam, ring, summonSeal);
    this.vfxLayer.addChild(wrap);
    this.showCalloutBanner(`召唤星阵 · ${petName} 破空降临`, 0xe8c370, 1050);

    const start = performance.now();
    const dur = 720;
    const anim = () => {
      const t = (performance.now() - start) / dur;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      ring.rotation = t * 4.5;
      ring.scale.set(0.74 + t * 0.68, (0.74 + t * 0.68) * 0.48);
      beam.scale.x = 1.25 - t * 0.72;
      summonSeal.y = -36 - t * 42;
      summonSeal.scale.set(0.82 + Math.sin(Math.min(1, t * 2.2) * Math.PI * 0.5) * 0.28);
      for (const p of plumes) {
        p.g.x += p.vx * 0.016;
        p.g.y += p.vy * 0.016;
        p.g.rotation = t * 2.6;
      }
      wrap.alpha = t > 0.58 ? (1 - t) / 0.42 : 1;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnChildAssistVfx(skillName: string, targets: UnitDisplay[]): void {
    const isHeal = skillName.includes('皇帝');
    const isFire = skillName.includes('魔劲');
    const accent = isHeal ? 0x46b28a : isFire ? 0xd489c5 : 0xe8c370;
    const ox = STAGE_W * 0.64;
    const oy = STAGE_H * 0.32;

    const wrap = new Container();
    const crestWrap = new Container();
    crestWrap.x = ox;
    crestWrap.y = oy;
    const crest = new Graphics();
    crest.circle(0, 0, 36).fill({ color: 0x221717, alpha: 0.94 }).stroke({ color: accent, width: 3.2 });
    crest.circle(0, 0, 46).stroke({ color: 0xf6dc96, width: 1.8, alpha: 0.78 });
    crest.circle(0, 0, 26).stroke({ color: 0xf6dc96, width: 1, alpha: 0.45 });
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      crest.circle(Math.cos(a) * 46, Math.sin(a) * 46, 3.2).fill(0xfff6d6);
    }
    const glyph = new Text({
      text: isHeal ? '仙' : isFire ? '焰' : '锋',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 28,
        fontWeight: '900',
        fill: '#f6dc96',
        stroke: { color: '#450e0a', width: 4 },
      }),
    });
    glyph.anchor.set(0.5);
    crestWrap.addChild(crest, glyph);

    const beams = new Graphics();
    for (const td of targets) {
      beams
        .moveTo(ox, oy)
        .lineTo(td.homeX, td.homeY - 46)
        .stroke({ color: accent, width: 5.5, alpha: 0.85 });
      beams
        .moveTo(ox, oy)
        .lineTo(td.homeX, td.homeY - 46)
        .stroke({ color: 0xf6dc96, width: 2.2, alpha: 0.95 });
    }
    wrap.addChild(beams, crestWrap);
    this.vfxLayer.addChild(wrap);
    this.showCalloutBanner(`六艺神童助阵 · ${skillName.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').trim()}`, accent, 1100);

    const start = performance.now();
    const dur = 640;
    const anim = () => {
      const t = (performance.now() - start) / dur;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      const pop = t < 0.2 ? 0.62 + (t / 0.2) * 0.46 : 1.08 - (t - 0.2) * 0.1;
      crestWrap.scale.set(pop);
      crest.rotation = t * 1.4;
      wrap.alpha = t > 0.55 ? (1 - t) / 0.45 : 1;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnLandingDust(x: number, y: number): void {
    const g = new Graphics();
    g.ellipse(0, 0, 22, 8).stroke({ color: 0xe8d9be, width: 2.0, alpha: 0.56 });
    g.ellipse(0, 0, 12, 4.5).fill({ color: 0xf3d58d, alpha: 0.16 });
    g.x = x;
    g.y = y;
    this.vfxLayer.addChild(g);
    const start = performance.now();
    const step = () => {
      const t = (performance.now() - start) / 260;
      if (t >= 1) {
        g.destroy();
        return;
      }
      g.scale.set(0.65 + t * 0.85);
      g.alpha = 0.56 * (1 - t);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private spawnReviveHalo(x: number, y: number): void {
    const wrap = new Container();
    wrap.x = x;
    wrap.y = y;
    const beam = new Graphics();
    beam.rect(-22, -210, 44, 214).fill({ color: 0x63cfa7, alpha: 0.18 });
    beam.rect(-9, -230, 18, 234).fill({ color: 0xf6dc96, alpha: 0.42 });
    const ring = new Graphics();
    ring.ellipse(0, 4, 46, 16).stroke({ color: 0xf6dc96, width: 2.6, alpha: 0.92 });
    ring.ellipse(0, 4, 30, 10.5).stroke({ color: 0x63cfa7, width: 1.8, alpha: 0.82 });
    wrap.addChild(beam, ring);
    this.vfxLayer.addChild(wrap);
    const start = performance.now();
    const step = () => {
      const t = (performance.now() - start) / 620;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      ring.scale.set(0.7 + t * 0.65);
      beam.scale.x = 1.15 - t * 0.55;
      wrap.alpha = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private spawnGodBlessHalo(x: number, y: number): void {
    const wrap = new Container();
    wrap.x = x;
    wrap.y = y;
    const beam = new Graphics();
    beam.rect(-26, -152, 52, 156).fill({ color: 0xf6dc96, alpha: 0.24 });
    beam.rect(-12, -162, 24, 166).fill({ color: 0xfff8dc, alpha: 0.32 });
    const ring = new Graphics();
    ring.ellipse(0, 4, 54, 19).stroke({ color: 0xf6dc96, width: 3.2, alpha: 0.96 });
    ring.ellipse(0, 4, 38, 13.5).stroke({ color: 0x63cfa7, width: 2.0, alpha: 0.88 });
    wrap.addChild(beam, ring);

    const plumes: Array<{ g: Graphics; vx: number; vy: number }> = [];
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      const pg = new Graphics();
      pg.poly([0, -6, 3.5, 0, 0, 6, -3.5, 0]).fill({ color: i % 2 === 0 ? 0xf6dc96 : 0x63cfa7, alpha: 0.94 });
      pg.x = Math.cos(ang) * 26;
      pg.y = -24 + Math.sin(ang) * 10;
      wrap.addChild(pg);
      plumes.push({ g: pg, vx: Math.cos(ang) * 42, vy: -82 - (i % 3) * 18 });
    }
    this.vfxLayer.addChild(wrap);
    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 680;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      ring.scale.set(0.75 + t * 0.72);
      beam.scale.x = 1.18 - t * 0.6;
      for (const p of plumes) {
        p.g.x += p.vx * 0.016;
        p.g.y += p.vy * 0.016;
        p.g.rotation = t * 2.2;
      }
      wrap.alpha = t < 0.16 ? t / 0.16 : 1 - (t - 0.16) / 0.84;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  private spawnPanlongShieldVfx(x: number, y: number): void {
    const wrap = new Container();
    wrap.x = x;
    wrap.y = y;
    const shield = new Graphics();
    const pts: number[] = [];
    for (let i = 0; i < 6; i++) {
      const ang = (i * 60 * Math.PI) / 180;
      pts.push(Math.cos(ang) * 44, Math.sin(ang) * 44);
    }
    shield.poly(pts).fill({ color: 0x63cfa7, alpha: 0.24 }).stroke({ color: 0xf6dc96, width: 3.2, alpha: 0.95 });
    shield.circle(0, 0, 32).stroke({ color: 0x63cfa7, width: 2.2, alpha: 0.85 });
    for (let i = 0; i < 6; i++) {
      const ang = (i * 60 * Math.PI) / 180;
      shield.circle(Math.cos(ang) * 44, Math.sin(ang) * 44, 3.2).fill(0xfff6d6);
    }
    const seal = new Text({
      text: '玉',
      style: new TextStyle({
        fontFamily: '"KaiTi", "STKaiti", serif',
        fontSize: 24,
        fontWeight: '900',
        fill: '#f6dc96',
        stroke: { color: '#1a4234', width: 3.5 },
      }),
    });
    seal.anchor.set(0.5);
    wrap.addChild(shield, seal);
    this.vfxLayer.addChild(wrap);

    const start = performance.now();
    const dur = 560;
    const anim = () => {
      const t = (performance.now() - start) / dur;
      if (t >= 1) {
        wrap.destroy({ children: true });
        return;
      }
      shield.rotation = t * 2.2;
      wrap.scale.set(0.85 + t * 0.45);
      wrap.alpha = 1 - t;
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }

  destroy(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    if (this.ready) {
      this.app.destroy(true);
      this.ready = false;
      this.currentArenaKey = '';
    }
  }
}
