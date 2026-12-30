# Art Direction Brief — 长安幻梦 (Single-Player 5-Account Turn-Based RPG)

## Technical Frame
- **Engine**: Web — PixiJS v8 (WebGL/Canvas2D) + HTML/CSS Guofeng HUD
- **View**: Classic 2.5D isometric three-quarter turn-based battle stage
  - Battle arena canvas logical resolution: `1280x720` (16:9)
  - Player squad (bottom-right): 5 heroes (back diagonal) + 5 summoned pets (front diagonal), facing **upper-left**
  - Enemy squad (top-left): up to 5 main enemies + 5 minions, facing **lower-right**
- **Asset Dimensions**:
  - Battle background: `1280x720` opaque PNG (`public/assets/bg/battle_bg_changan.png`)
  - Unit sprites (heroes & pets/bosses): `256x256` RGBA PNG with genuine alpha transparency, bottom-center grounded anchor (`anchor(0.5, 0.90)`), displayed at `~0.42–0.58` scale on the 1280x720 stage
- **UI & Item Icons**: Crisp code-native inline SVG icons (equipment slots, gems, beast books, gold/silver, elements)

## Visual System
- **Style**: Classic early-2000s Tang Dynasty Xianxia 2.5D hand-painted Q-chibi RPG sprites (approx 2.8-head proportions, heroic cute silhouette, expressive posture, clean warm dark-brown/ink linework, rich cel-painted silk & lacquer shading with subtle warm golden rim light).
- **Palette Roles**:
  - Arena backdrop: muted jade-slate flagstones, misty celadon mountains, warm golden late-afternoon sky, soft willow/bamboo greens so foreground units pop clearly.
  - Heroes: jewel-toned Tang dynasty attire — crisp azure/white (剑客), deep ocean blue/gold (龙族), mystic violet/cream (道士), saffron-gold/vermilion (佛门), crimson/obsidian-gold (魔族).
  - Pets & Bosses: distinctive fantasy silhouettes with vibrant focal hues and zero neon-green spill.
- **Lighting**: Upper-left warm daylight key, soft cool ambient bounce, crisp readable dark silhouette outlines.
- **Exclusions**: No text, no watermarks, no UI boxes, no fake checkerboard backgrounds, no floor cast shadows baked into unit sprites (shadows are rendered dynamically by PixiJS ellipses underneath each unit).
