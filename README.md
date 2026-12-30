# 鸣潮配队手法 · wuwa-team-guides

鸣潮（Wuthering Waves）配队手法：启动轴、循环轴、按键、原理与常见错误。

线上地址：https://kohlarnhin.github.io/wuwa-team-guides/

## 技术栈

Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui（radix）+ lucide-react + react-router（HashRouter）。

## 开发

```bash
pnpm install
pnpm dev        # http://localhost:5173/wuwa-team-guides/
pnpm build      # tsc -b && vite build
pnpm preview    # http://localhost:4173/wuwa-team-guides/
```

推送到 `main` 会通过 GitHub Actions 自动部署到 GitHub Pages。

## 新增配队

1. 在 `src/data/teams/` 新建 `xxx.ts`，导出一个 `Team`（类型见 `src/data/types.ts`）。
2. 在 `src/data/teams/index.ts` 的 `teams` 数组里加入。
3. 新角色：在 `src/data/characters.ts` 增加角色，并把头像放到 `public/img/portraits/<id>_avatar.webp`、技能图标放到 `public/img/icons/`（`<id>_A/E/R/F.webp`）。

按键记法：A=普攻，重击A=长按左键，E=共鸣技能，R=共鸣解放，Q=声骸技能，F=谐度破坏（处决）。延奏不是按键，不要写进轴里。

素材来自 BWIKI 鸣潮 WIKI，版权归库洛游戏所有，仅用于攻略学习交流。
