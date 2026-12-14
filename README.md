<div align="center">

<img src="./assets/banner.svg" width="100%" alt="COUNTER: DESERT OPS — A browser FPS on a desert battlefield" />

# 🎯 COUNTER: DESERT OPS

**A browser FPS on a desert battlefield**

![JavaScript](https://img.shields.io/badge/JavaScript-Game-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white)
![FPS](https://img.shields.io/badge/FPS-Browser-b45309?style=for-the-badge)
![Bot](https://img.shields.io/badge/Bot-AI-92400e?style=for-the-badge)
![Mobile](https://img.shields.io/badge/Mobile-+%20Desktop-f59e0b?style=for-the-badge)

**[Features](#features)** · **[Architecture](#architecture)** · **[Quick Start](#quick-start)** · **[Roadmap](#roadmap)** · **[Ecosystem](#ecosystem)**

</div>

---

> بازی تیراندازی اول‌شخص داخل مرورگر با نقشهٔ صحرایی، سایت‌های A و B، ربات دشمن، خرید سلاح و کنترل موبایل و کامپیوتر.

<a id="features"></a>

## ✨ Features

| | |
|---|---|
| 🏜️ Desert map | A/B sites, mid doors, crates and explosive barrels |
| 🤖 Tactical bots | Round-based matches with three difficulty levels |
| 💰 Buy economy | Armor, AWP, grenades and ammo between rounds |
| 🎯 Headshots & radar | Kill feed, minimap and hit feedback |
| 🖱️ Desktop controls | WASD + mouse with pointer lock |
| 📱 Mobile controls | Virtual joystick and touch fire buttons |

<a id="architecture"></a>

## 🏗️ Architecture

```mermaid
flowchart LR
    I[Keyboard / Touch] --> G[Round Engine]
    G --> B[Bot AI]
    G --> M[Desert Map · A/B Sites]
    G --> E[Buy Economy]
    G --> H[Radar · Kill Feed]
```

<a id="quick-start"></a>

## 🚀 Quick Start

```bash
git clone https://github.com/reezaya2009k-ui/counter-desert-ops.git
cd counter-desert-ops
# open index.html in your browser
```

<a id="roadmap"></a>

## 🗺️ Roadmap

- [ ] Additional maps and game modes
- [ ] Smarter bot teamwork
- [ ] Weapon skins and loadouts
- [ ] LAN multiplayer experiments

<a id="ecosystem"></a>

---

<div align="center">

### Part of one connected ecosystem

[PERSIAN NEXUS AI](https://github.com/reezaya2009k-ui/persian-nexus-ai) ·
[Fighter Empire](https://github.com/reezaya2009k-ui/fighter-empire) ·
[GLOBAL DOMINION](https://github.com/reezaya2009k-ui/global-dominion-rise-of-nations) ·
[CS & AI Platform](https://github.com/reezaya2009k-ui/cs-ai-learning-platform) ·
[AI BUSINESS OS](https://github.com/reezaya2009k-ui/ai-business-os) ·
[Neon Fighter](https://github.com/reezaya2009k-ui/neon-fighter) ·
[Counter: Desert Ops](https://github.com/reezaya2009k-ui/counter-desert-ops)

**Built by Mohammad Javad** · [Stay connected on Telegram: @Mmd_9946](https://t.me/Mmd_9946)

<sub>Real over decorative — working systems, clean interfaces, honest limits.</sub>

</div>

## Protocol constants

Protocol metadata lives in `src/constants.js` and is mirrored inline in the
standalone `index.html` for offline use. The page exposes the frozen
`window.COUNTER_DESERT_OPS_CONSTANTS` object and protocol data attributes for save
compatibility checks and diagnostics. `PROTOCOL_UPGRADE_FREQUENCY = 7200`
documents a two-hour review cadence, not an automatic upgrade.
