/* ============================================================
   npc-chaos-director.excerpt.js — NPC State Machine (curated snippet)
   ============================================================
   Manages NPC behavior during cinematic sequences.
   Separates each NPC into strict states (Run, Fight, React)
   to prevent animation sliding and enforce professional movement.
   ============================================================ */

var NPCChaosDirector = (function () {
    'use strict';

    var _RUN   = ['Run', 'Walk'];
    var _FIGHT = ['Punch_Left', 'Punch_Right', 'Kick_Left', 'Kick_Right'];
    var _REACT = ['HitRecieve', 'HitRecieve_2', 'Roll'];

    /**
     * Update all NPCs each frame during a chaos event.
     * @param {number} ct  - chaos time factor
     * @param {number} dt  - delta time (seconds)
     * @param {number} cx  - player X position (center of chaos arena)
     * @param {number} cz  - player Z position
     */
    function update(ct, dt, cx, cz) {
        if (typeof NPCSpawner === 'undefined') return;
        var npcs = NPCSpawner.getAllNPCs();

        // Register player into shared collision grid
        if (typeof CollisionNPC !== 'undefined') {
            CollisionNPC.register('player', 1.0, cx, cz);
        }

        for (var i = 0; i < npcs.length; i++) {
            var npc = npcs[i];
            if (!npc.entity || npc.state === 'loading' || npc.state === 'error') continue;

            // First entry into chaos mode — initialize per-NPC state
            if (npc.state !== 'chaosMode') {
                npc.state       = 'chaosMode';
                npc._ct         = 0;
                npc._chaosAction = 'run';
                var sx = cx + (Math.random() - 0.5) * 30;
                var sz = cz + (Math.random() - 0.5) * 30;
                npc.entity.setPosition(sx, 0, sz);
            }

            var p    = npc.entity.getPosition();
            var dx   = cx - p.x;
            var dz   = cz - p.z;
            var dist = Math.sqrt(dx * dx + dz * dz);

            // Register NPC into shared collision grid
            if (typeof CollisionNPC !== 'undefined') {
                CollisionNPC.register('npc_' + npc.id, 0.8, p.x, p.z);
            }

            // ── State Machine Transition ────────────────────────────────────
            npc._ct -= dt;
            if (npc._ct <= 0 || (dist > 15 && npc._chaosAction !== 'run')) {
                var rand = Math.random();

                if (dist > 15) {
                    // Too far — force back into fight range
                    npc._chaosAction = 'run';
                    npc._ct = 1.5 + Math.random() * 1.0;
                } else if (rand < 0.5) {
                    npc._chaosAction = 'fight';
                    npc._ct = 0.8 + Math.random() * 1.2;
                } else if (rand < 0.75) {
                    npc._chaosAction = 'react';
                    npc._ct = 0.4 + Math.random() * 0.6;
                } else {
                    npc._chaosAction = 'run';
                    npc._ct = 1.0 + Math.random() * 1.5;
                }
            }

            // ── Apply Behaviour ─────────────────────────────────────────────
            _applyBehaviour(npc, cx, cz, dist);
        }
    }

    function _applyBehaviour(npc, cx, cz, dist) {
        // Movement and animation application — full implementation private
        var action = npc._chaosAction;
        if (action === 'run')   { /* move toward cx,cz; play _RUN animation */ }
        if (action === 'fight') { /* stay; play random _FIGHT animation */ }
        if (action === 'react') { /* stagger; play random _REACT animation */ }
    }

    return { update };
})();
