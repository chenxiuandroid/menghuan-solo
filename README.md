# 长安幻梦 · 单人五开（Web 2.5D 梦幻西游玩法复刻）

基于 **TypeScript + PixiJS v8 + Node.js (Express) + Vite** 构建的全画面 2.5D 盛唐国风单人五开回合制 RPG。打开浏览器即可畅玩五开回合制战斗、八卦炼妖打书、军火灵饰鉴定、2.5D 七大场景漫游与全套盛唐养成玩法。

## 实机演示截图

### 2.5D 长安城大世界与五开实景漫游
![长安城 2.5D 主界面](docs/screenshots/01_world_changan.png)

### 10v10 盛唐比武实景回合战斗
![10v10 实景回合战斗](docs/screenshots/02_battle_arena.png)

### 八卦炼妖炉 · 召唤兽合宠、五维资质槽与全红打书
![八卦炼妖打书炉](docs/screenshots/03_alchemy_furnace.png)

### 五开纸娃娃 · 光武装备、186 临时符与奇经八脉
![五开纸娃娃与养成面板](docs/screenshots/04_hero_paperdoll.png)

## 核心特性

- **2.5D 盛唐大世界与实景漫游**：长安城、东海湾、大雁塔、幽冥地府、天宫、东海龙宫、花果山 7 张实景地图，支持五开队形跟随、昼/霞/夜时辰流转、祥云飞行坐骑、动态仙鹤/锦鲤/灯笼/水波与野外宝宝幼儿园奇遇。
- **10v10 回合制战斗舞台**：8 大实景战场、阵法石刻与克制、5 门派技能弹道与全屏特技（罗汉金钟 / 晶清诀 / 破血狂攻）、六艺神童助阵、神佑复生、蟠龙玉璧与战斗结算 MVP 统计。
- **八卦炼妖打书与军火鉴定**：多技翻页合宠、自动垫必带、锁技打书、超级神兽兑换；130–160 军火与灵饰鉴定（无级别限制 / 双蓝字 / 三同属性）、五门神器、天工器灵、符石组合与钨金熔炼。
- **盛唐国风 UI 与 30 套高清立绘**：全套自绘 512×512 高清角色/NPC/召唤兽立绘与 1280×720 场景原画，采用深墨鎏金视觉契约、Playfield-First 主视口布局与全站落地阴影底座。

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式（同时启动 Express API 与 Vite 前端）
npm run dev:all

# 或构建生产包后由 Node 服务直出（默认端口 3456）
npm run build
npm start
```

启动后访问 `http://localhost:3456`（开发模式前端端口详见 Vite 输出）。

## 验证命令

```bash
# TypeScript 静态类型检查
npm run typecheck

# 80 项核心玩法与数值引擎自动化验证
npx tsx scripts/verify_engine.ts

# 生产构建
npm run build
```

## 目录结构

- `src/client/`：PixiJS 2.5D 大世界（`worldStage.ts`）、回合战斗舞台（`battleStage.ts`）、HUD 与弹窗交互（`main.ts`）、盛唐国风样式（`style.css`）及矢量徽章图标（`visualIcons.ts`）
- `src/shared/`：共享数据结构、数值表与回合制/养成核心引擎
- `src/server/`：本地 Express 存档与静态资源服务（存档默认保存在本地 `saves/slot1.json`，不纳入版本控制）
- `public/assets/`：30 张 512×512 RGBA 角色/NPC/召唤兽立绘与 10 张 1280×720 场景背景图
- `scripts/`：引擎验证脚本（`verify_engine.ts`）、开发环境启动脚本与素材规范化脚本
