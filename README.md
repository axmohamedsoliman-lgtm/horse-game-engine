# I Identify As A Horse — 3D Game

> A fully 3D open-world game built with PlayCanvas — procedural city generation, physics, NPC state machines, and cinematic systems.

[![Stack](https://img.shields.io/badge/stack-PlayCanvas_%7C_Vite_%7C_JavaScript-f7981d?style=flat-square)](.)
[![Runtime](https://img.shields.io/badge/runtime-Genom_(Proprietary)-blueviolet?style=flat-square)](.)
[![Status](https://img.shields.io/badge/status-Paused-yellow?style=flat-square)](.)

---

## What It Is

A 3D open-world game where you play as a horse in a procedurally generated city populated with NPCs, vehicles, and physics interactions. Built entirely in JavaScript using PlayCanvas v2.18.1, bundled with Vite, and deployed as a native Android app via Genom.

---

## What It Solves

Building a real-time 3D game that runs smoothly on mid-range Android hardware without a dedicated game engine binary — instead shipping as a web app inside a hardware-accelerated WebView with GPU compositing.

---

## Technical Highlights

- **Procedural city layout** — `city-planner.js` generates roads, intersections, and building plots algorithmically; no pre-authored level data
- **Procedural texture generation** — `texture-generator.js` creates building facades, road markings, and terrain materials at runtime using canvas 2D
- **NPC state machine** — `npc-chaos-director.js` manages NPC behavior transitions (Run → Fight → React) during cinematic events; each NPC registered in a shared collision grid
- **Terrain engine** — `terrain-engine.js` generates heightmap-based terrain with LOD-aware mesh construction
- **Character controller** — `character-controller.js` handles horse locomotion, animation blending, and physics-based movement on the PlayCanvas entity system
- **Follow camera** — `follow-camera.js` implements a spring-damper third-person camera with obstacle avoidance and angle limits
- **Soft body physics** — simplified soft-body simulation for cloth and organic objects (`soft-body-physics.js`)
- **Vehicle spawner + collision** — city traffic system with dynamic vehicle spawning and NPC collision response

---

## Stack

`PlayCanvas v2.18.1` · `Vite` · `JavaScript` · `HammerJS (mobile touch)` · `Genom Runtime`

---

## Files In This Repo

- `npc-chaos-director.excerpt.js` — NPC state machine for cinematic chaos sequences
- `world-generator.excerpt.js` — Procedural world bootstrap (structure overview)

---

## Screenshots

→ [View full app showcase on the portfolio landing page](https://axmohamedsoliman-lgtm.github.io/Genom-framework-profile-landing-page/)

---

*Full source is private. This repo contains architecture overview and curated implementation snippets.*
