# I Identify As A Horse

> A 3D open-world game. Procedural city generation, NPC state machines, soft-body physics — deployed as a native Android app.

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](.)
[![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=java&logoColor=white)](.)
[![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)](.)
[![Android](https://img.shields.io/badge/Android-Native-3DDC84?style=flat-square&logo=android&logoColor=white)](.)
[![Status](https://img.shields.io/badge/status-Active-success?style=flat-square)](.)

**[→ Live Demo](https://genom-showcase.pages.dev/applications/games/)** · [Portfolio](https://genom-showcase.pages.dev/)

---

## What It Is

A 3D open-world game built with PlayCanvas v2.18.1 WebGL and deployed as a native Android application. Procedural city generation, multi-tier NPC behavior, spring-damper camera physics, and terrain heightmaps — all running in JavaScript, accessed at native speed.

---

## Systems Built

### Procedural City Generator
Roads, intersections, and building plots generated algorithmically at runtime. Textures synthesized directly on canvas at load time — no pre-authored level data, no external assets required.

### NPC State Machine

```javascript
// npc-chaos-director.excerpt.js — State Machine Transition
npc._ct -= dt;
if (npc._ct <= 0 || (dist > 15 && npc._chaosAction !== 'run')) {
    if (dist > 15)         { npc._chaosAction = 'run';   npc._ct = 1.5; }
    else if (rand < 0.5)   { npc._chaosAction = 'fight'; npc._ct = 0.8; }
    else if (rand < 0.75)  { npc._chaosAction = 'react'; npc._ct = 0.4; }
    else                   { npc._chaosAction = 'run';   npc._ct = 1.0; }
}
```

Each NPC is registered into a shared spatial collision grid every frame. State transitions are distance-aware and timer-driven, preventing animation sliding and logic gaps.

### Other Systems
- **Spring-damper follow camera** with obstacle detection and angle clamping
- **Terrain engine** with heightmap-based LOD mesh construction
- **Soft-body physics** layer for organic object simulation
- **Build pipeline** — Python/PowerShell scripts package and deploy the game as an Android APK

---

## Skills Demonstrated

`PlayCanvas WebGL` `JavaScript` `Java (Android Native)` `Python` `Procedural Generation` `NPC AI` `Physics Simulation` `3D Camera Systems` `Android Deployment`
