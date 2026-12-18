/* ============ ROTTEN SOULS — EXPANSÃO B: inimigos, diretor de combate, configurações ============ */
const CL = {
    idle: "Sword_Idle",
    walk: "Walk_Loop",
    run: "Sprint_Loop",
    hit: "Hit_Chest",
    death: "Death01",
    roar: "Interact",
    dodge: "Roll"
};
class Foe {
    constructor(phys, cfg, pos, fx) {
        this.cfg = cfg, this.fx = fx, this.character = new iU(phys, {
            radius: cfg.radius,
            height: cfg.height,
            layer: fg.enemy,
            mask: fg.player | fg.hitbox,
            position: pos,
            maxHealth: cfg.hp,
            maxStamina: 1
        });
        const o = this.character.object;
        o.name = cfg.id, o.userData.owner = this, this.state = "dormant", this.phase = 0, this.poise = cfg.poise, this.velocity = new Z, this.shove = new Z, this.center = new Z, this.tmp = new Z, this.dodgeDir = new Z, this.leapDir = new Z, this.attack = null, this.combo = 0, this.rig = null, this.slot = Math.random() * 6.28, this.strafeDir = Math.random() < .5 ? -1 : 1, this.strafeT = rnd(.5, 1.6), this.cooldown = rnd(cfg.cd[0], cfg.cd[1]), this.dodgeT = 0, this.dodgeCd = rnd(.5, 2), this.stunT = 0, this.stagger = 0, this.roarT = 0, this.deathT = 0, this.guarding = !1, this.guardT = 0, this.guardHit = !1, this.fired = !1, this.grabbed = null, this.seenAtk = null, this.seenGuard = null, this.flash = 0, this.leaping = !1, this.leapAir = 0, this.crashed = !1, this.dir = null, this.cds = {}, this.mats = [], this.forced = null, this.tel = 0, this.gone = !1, this.spawn = new Z(pos.x, pos.y, pos.z), this.clips = Object.assign({}, CL, cfg.clips || {}), this._gk = "", this.onDeath = null, this.onHurt = null, this.onHitLanded = null, this.onAttackStart = null, this.onPhaseChange = null, this.onSlam = null, this.onGrab = null, this.onThrow = null, this.onCrash = null, this.onGuardHit = null, this.onGuardBreak = null, this.character.snapTo(Math.random() * 6.28)
    }
    attachRig(r) {
        this.rig = r, this.character.object.add(r.root), r.root.traverse(m => {
            if (!m.isMesh) return;
            const mat = m.material.clone();
            m.material = mat, mat.emissive && this.mats.push({
                m: mat,
                c: mat.emissive.clone(),
                i: mat.emissiveIntensity
            })
        }), r.play(this.clips.idle)
    }
    get object() {
        return this.character.object
    }
    get alive() {
        return this.character.health > 0
    }
    get height() {
        return this.cfg.height
    }
    get healthRatio() {
        return this.character.health / this.character.maxHealth
    }
    get hitCenter() {
        return this.center.copy(this.character.object.position).setY(this.character.object.position.y + this.cfg.height * .5)
    }
    get hitRadius() {
        return this.cfg.radius * 1.15 + .25
    }
    get invulnerable() {
        return this.state === "roar" || this.state === "dead" || this.state === "dodge" && this.dodgeT > .08
    }
    get telegraph() {
        return this.tel
    }
    phaseDmg() {
        return this.cfg.phaseDmg?.[this.phase] ?? 1
    }
    play(n, o) {
        this.rig?.play(n, o)
    }
    setGlow(color, k) {
        const key = color + k.toFixed(1);
        if (key === this._gk) return;
        this._gk = key;
        for (const r of this.mats) k <= .01 || !color ? (r.m.emissive.copy(r.c), r.m.emissiveIntensity = r.i) : (r.m.emissive.set(color), r.m.emissiveIntensity = r.i + k)
    }
    wake(first) {
        this.state === "dormant" && (this.state = "idle", this.cooldown = rnd(.3, 1.1), this.dir?.alert(this))
    }
    reset() {
        this.character.teleport(this.spawn), this.character.health = this.character.maxHealth, this.state = "dormant", this.phase = 0, this.attack = null, this.combo = 0, this.poise = this.cfg.poise, this.guarding = !1, this.grabbed = null, this.velocity.set(0, 0, 0), this.shove.set(0, 0, 0), this.cooldown = rnd(.8, 1.6), this.cds = {}, this.fired = !1, this.deathT = 0, this.forced = null, this.setGlow(null, 0), this.play(this.clips.idle, {
            restart: !0,
            fade: 0
        })
    }
    takeHit(dmg, from, def) {
        if (!this.alive || this.invulnerable) return;
        const cfg = this.cfg;
        this.state === "dormant" && this.wake(!0);
        let d = dmg;
        if (this.guarding)
            if (def && def.guardBreak) this.guarding = !1, this.setGlow(null, 0), this.stun(cfg.guardStun ?? 1.6), d = Math.round(dmg * 1.3), this.onGuardBreak?.();
            else d = Math.max(1, Math.round(dmg * .1)), this.guardHit = !0, this.onGuardHit?.();
        else this.state === "stun" && (d = Math.round(dmg * 1.5));
        if (this.character.damage(d), this.flash = .14, this.onHurt?.(d), !this.alive) {
            this.die();
            return
        }
        const ph = cfg.phases;
        if (ph && this.phase < ph.length && this.healthRatio <= ph[this.phase]) {
            this.nextPhase();
            return
        }
        if (this.guarding) return;
        def && def.guardBreak && cfg.kickStun && this.state !== "stun" && this.stun(cfg.kickStun);
        const kb = (def?.knock ?? 0) * (cfg.knockRes ?? 1);
        kb > 0 && (this.tmp.set(this.object.position.x - from.x, 0, this.object.position.z - from.z), this.tmp.lengthSq() > 1e-4 && (this.tmp.normalize().multiplyScalar(kb), this.shove.add(this.tmp))), this.poise -= dmg;
        const armored = this.state === "attack" && cfg.atkArmor;
        this.poise <= 0 && (this.poise = cfg.poise, armored || this.staggerNow(from, cfg.stagger ?? .45))
    }
    freeGrab() {
        this.grabbed && (this.grabbed.state === "grabbed" && (this.grabbed.state = "idle"), this.grabbed = null)
    }
    staggerNow(from, t) {
        this.freeGrab(), this.dir?.release(this), this.state = "hit", this.stagger = t, this.attack = null, this.fired = !1, this.leaping = !1, this.combo = 0, this.play(this.clips.hit, {
            once: !0,
            fade: .08,
            restart: !0
        })
    }
    stun(t) {
        this.freeGrab(), this.dir?.release(this), this.state = "stun", this.stunT = t, this.attack = null, this.fired = !1, this.leaping = !1, this.guarding = !1, this.play(this.clips.hit, {
            once: !0,
            fade: .1,
            restart: !0,
            speed: .7
        })
    }
    die() {
        this.freeGrab(), this.dir?.release(this), this.state = "dead", this.attack = null, this.deathT = 0, this.guarding = !1, this.setGlow(null, 0), this.velocity.set(0, 0, 0);
        try {
            this.character.collider.setEnabled(!1)
        } catch (e) {}
        this.play(this.clips.death, {
            once: !0,
            fade: .15,
            restart: !0
        }), this.onDeath?.(this)
    }
    nextPhase() {
        this.phase++, this.freeGrab(), this.dir?.release(this), this.state = "roar", this.attack = null, this.fired = !1, this.leaping = !1, this.roarT = this.cfg.roarT ?? 2, this.poise = this.cfg.poise, this.velocity.set(0, 0, 0), this.play(this.clips.roar, {
            once: !0,
            fade: .15,
            restart: !0,
            speed: .85
        }), this.onPhaseChange?.(this.phase, this)
    }
    dispose(scene) {
        this.gone = !0, scene.remove(this.object);
        try {
            this.character.dispose()
        } catch (e) {}
    }
    update(A, P) {
        const c = this.character,
            cfg = this.cfg;
        for (const k in this.cds) this.cds[k] -= A;
        if (this.flash > 0 && (this.flash -= A), this.shove.multiplyScalar(Math.exp(-7 * A)), this.state === "dead") {
            this.deathT += A;
            return
        }
        const pp = P.object.position,
            op = c.object.position,
            dx = pp.x - op.x,
            dz = pp.z - op.z,
            dist = Math.hypot(dx, dz),
            ang = Math.atan2(dx, dz);
        if (this.state === "dormant") {
            P.alive && dist < cfg.aggro && Math.abs(pp.y - op.y) < 7 && this.wake(!0), c.step(A, this.tmp.set(0, 0, 0));
            return
        }
        switch (this.state) {
            case "roar":
                this.roarT -= A, this.velocity.set(0, 0, 0), c.turnTo(ang, A, 3), this.roarT <= 0 && (this.state = "idle", this.cooldown = .5, this.play(this.clips.idle, {
                    fade: .2
                }));
                break;
            case "hit":
                this.stagger -= A, this.velocity.multiplyScalar(1 - Math.min(1, 8 * A)), this.stagger <= 0 && (this.state = "idle", this.cooldown = Math.max(this.cooldown * .5, .25), this.play(this.clips.idle, {
                    fade: .14
                }));
                break;
            case "stun":
                this.stunT -= A, this.velocity.multiplyScalar(1 - Math.min(1, 8 * A)), this.stunT <= 0 && (this.state = "idle", this.cooldown = .4, this.play(this.clips.idle, {
                    fade: .2
                }));
                break;
            case "dodge":
                this.dodgeT -= A;
                const k = 11 * Math.max(.15, this.dodgeT / .42);
                this.velocity.set(this.dodgeDir.x * k, 0, this.dodgeDir.z * k), this.dodgeT <= 0 && (this.state = "idle", this.cooldown = Math.min(this.cooldown, .12), this.play(this.clips.idle, {
                    fade: .1
                }));
                break;
            case "guard":
                this.guardT -= A, this.velocity.multiplyScalar(1 - Math.min(1, 8 * A)), c.turnTo(ang, A, 8), this.guardHit && P.alive ? (this.guarding = !1, this.guardHit = !1, this.setGlow(null, 0), this.forced = cfg.riposte || null, this.state = "idle", this.cooldown = 0) : this.guardT <= 0 && (this.guarding = !1, this.setGlow(null, 0), this.state = "idle", this.cooldown = Math.min(this.cooldown, .2));
                break;
            case "attack":
                this.updateAttack(A, ang, P, dist);
                break;
            default:
                this.decide(A, dist, ang, P)
        }
        this.tmp.copy(this.velocity).add(this.shove), c.step(A, this.tmp)
    }
    postStep() {
        this.character.syncObject()
    }
    updateAnimation(A) {
        this.rig?.update(A);
        let t = 0;
        if (this.state === "roar") t = 1;
        else if (this.attack && this.rig) {
            const p = this.rig.progress(),
                s = this.attack.def.windowStart;
            t = p < s ? p / Math.max(1e-4, s) : Math.max(0, 1 - (p - s) / Math.max(1e-4, 1 - s))
        }
        this.tel = t;
        const cfg = this.cfg;
        if (this.guarding) this.setGlow("#6aa8ff", 1.8);
        else if (this.state === "stun") this.setGlow("#ffe9a0", 1.2);
        else {
            const k = (cfg.glowBase ?? 0) + t * (cfg.glowTel ?? 1.5) + (this.flash > 0 ? 1.6 : 0);
            this.setGlow(k > .05 ? this.flash > 0 ? "#ffffff" : cfg.glow || "#ff7a30" : null, k)
        }
    }
    startDodge() {
        const c = this.character,
            f = c.facing,
            side = Math.random() < .5 ? -1 : 1,
            back = Math.random() < (this.cfg.dodgeBack ?? .3);
        back ? this.dodgeDir.set(-Math.sin(f), 0, -Math.cos(f)) : this.dodgeDir.set(Math.cos(f) * side, 0, -Math.sin(f) * side), this.state = "dodge", this.dodgeT = .42, this.dodgeCd = rnd(1.4, 3) * (this.cfg.dodgeCdMul ?? 1), this.attack = null, this.dir?.release(this), this.play(this.clips.dodge, {
            once: !0,
            fade: .06,
            restart: !0,
            speed: 1.7
        })
    }
    startGuard() {
        this.state = "guard", this.guardT = rnd(.8, 1.3), this.guarding = !0, this.guardHit = !1, this.attack = null, this.play(this.clips.idle, {
            fade: .1
        })
    }
    pickAttack(dist, P) {
        const ph = this.phase,
            list = this.cfg.attacks.filter(a => (a.phase ?? 0) <= ph && dist >= (a.minD ?? 0) && dist <= (a.maxD ?? 99) && !(this.cds[a.name] > 0) && (!a.when || a.when(this, dist, P)));
        if (!list.length) return null;
        let tot = 0;
        for (const a of list) tot += a.weight ?? 1;
        let r = Math.random() * tot;
        for (const a of list)
            if (r -= a.weight ?? 1, r <= 0) return a;
        return list[0]
    }
    decide(A, dist, ang, P) {
        const c = this.character,
            cfg = this.cfg,
            clips = this.clips;
        if (c.turnTo(ang, A, cfg.turn ?? 10), this.cooldown -= A, this.dodgeCd -= A, this.strafeT -= A, !P.alive) {
            this.velocity.multiplyScalar(.85), this.play(clips.idle);
            return
        }
        if (this.strafeT <= 0 && (this.strafeT = rnd(.9, 2.4), this.strafeDir = Math.random() < .5 ? -1 : 1), cfg.dodgeChance && this.dodgeCd <= 0 && P.state === "attack" && P.attack !== this.seenAtk && dist < 4.2 && (this.seenAtk = P.attack, Math.random() < cfg.dodgeChance * (this.phase ? 1.2 : 1))) {
            this.startDodge();
            return
        }
        const g = cfg.guard;
        if (g && this.phase >= (g.phase ?? 0) && P.state === "attack" && P.attack !== this.seenGuard && dist < 3.6 && (this.seenGuard = P.attack, Math.random() < g.chance)) {
            this.startGuard();
            return
        }
        if (this.forced) {
            const f = this.forced;
            this.forced = null, this.startAttack(f);
            return
        }
        if (this.cooldown <= 0) {
            const def = this.pickAttack(dist, P);
            if (def && (!this.dir || this.dir.request(this, def))) {
                this.startAttack(def);
                return
            }
        }
        const op = c.object.position,
            pp = P.object.position,
            [lo, hi] = cfg.orbit,
            fx = Math.sin(c.facing),
            fz = Math.cos(c.facing),
            px = Math.cos(c.facing) * this.strafeDir,
            pz = -Math.sin(c.facing) * this.strafeDir,
            engage = cfg.engage ?? lo + .5,
            closing = this.cooldown < (cfg.closeAt ?? .55);
        let tx = 0,
            tz = 0,
            sp = 0,
            run = !1;
        if (dist > hi + 1 || closing && dist > engage) {
            run = dist > (cfg.runDist ?? 8) || closing && cfg.pressureRun && dist > engage + 1.5, sp = run ? cfg.run : cfg.walk;
            let ex = pp.x - op.x,
                ez = pp.z - op.z;
            this.dir && !cfg.boss && dist > 7 && (ex += Math.sin(this.slot) * 4.5, ez += Math.cos(this.slot) * 4.5);
            const l = Math.hypot(ex, ez) || 1;
            tx = ex / l * sp, tz = ez / l * sp
        } else if (dist < lo) sp = cfg.walk, tx = (-fx * .8 + px * .6) * sp, tz = (-fz * .8 + pz * .6) * sp;
        else {
            sp = cfg.walk * .7;
            const r = (dist - (lo + hi) / 2) * .4;
            tx = px * sp + fx * r, tz = pz * sp + fz * r
        }
        if (this.dir)
            for (const f of this.dir.foes) {
                if (f === this || !f.alive) continue;
                const ox = op.x - f.object.position.x,
                    oz = op.z - f.object.position.z,
                    d = Math.hypot(ox, oz),
                    m = cfg.radius + f.cfg.radius + .9;
                if (d < m && d > .001) {
                    const k = (m - d) / m * 3.2;
                    tx += ox / d * k, tz += oz / d * k
                }
            }
        const s = Math.min(1, 9 * A);
        this.velocity.x += (tx - this.velocity.x) * s, this.velocity.z += (tz - this.velocity.z) * s;
        const moving = Math.hypot(tx, tz) > .3;
        moving ? (this.play(run ? clips.run : clips.walk), this.rig?.scale(Math.min(1.3, Math.max(.8, Math.hypot(this.velocity.x, this.velocity.z) / (run ? cfg.run : cfg.walk))))) : this.play(clips.idle)
    }
    startAttack(def) {
        const cfg = this.cfg;
        this.state = "attack", this.attack = new QU(def), this.fired = !1, this.crashed = !1, this.grabbed = null, this.play(def.clip, {
            once: !0,
            fade: def.fade ?? .12,
            restart: !0,
            speed: def.speed * (cfg.phaseSpeed?.[this.phase] ?? 1)
        }), this.onAttackStart?.(def)
    }
    strike(P, d) {
        const dmg = Math.round(d.damage * (this.cfg.dmg ?? 1) * this.phaseDmg());
        P.takeHit(dmg, this.object.position, d.knock ?? 3.2, d.stagger ?? 1), d.drain && (P.character.stamina = Math.max(0, P.character.stamina - d.drain)), this.onHitLanded?.(d)
    }
    updateAttack(A, ang, P, dist) {
        const C = this.attack;
        if (!C) {
            this.state = "idle";
            return
        }
        const d = C.def,
            c = this.character,
            cfg = this.cfg,
            kind = d.kind || "melee",
            p = this.rig ? this.rig.progress() : 1;
        p < d.windowStart && kind !== "leap" ? c.turnTo(ang, A, d.turn ?? cfg.atkTurn ?? 3.8) : kind === "charge" && c.turnTo(ang, A, .8);
        const inW = C.inWindow(p),
            f = c.facing,
            sx = Math.sin(f),
            sz = Math.cos(f);
        let lunge = inW ? d.lunge || 0 : 0;
        const k = Math.min(1, (kind === "charge" ? 22 : 14) * A);
        kind === "charge" && (lunge = inW ? d.rush : 0), kind === "leap" && this.leaping || (this.velocity.x += (sx * lunge - this.velocity.x) * k, this.velocity.z += (sz * lunge - this.velocity.z) * k);
        const pos = this.object.position;
        switch (kind) {
            case "melee":
                inW && !C.spent && BU(pos, f, cfg.height, d, P) && (C.markHit(), this.strike(P, d));
                break;
            case "slam":
                if (p >= d.windowStart && !this.fired) {
                    this.fired = !0;
                    const cx = pos.x + sx * (d.reach || 0),
                        cz = pos.z + sz * (d.reach || 0);
                    this.fx.wave(new Z(cx, pos.y, cz), d.aoe, d.waveSpeed || 11, Math.round(d.damage * (cfg.dmg ?? 1) * this.phaseDmg()), d.knock ?? 8, d.color), this.onSlam?.(d)
                }
                break;
            case "grab":
                if (p >= d.windowStart && !this.fired) {
                    this.fired = !0;
                    const dd = hdist(P.object.position, pos),
                        da = Math.abs(Math.atan2(P.object.position.x - pos.x, P.object.position.z - pos.z) - f) % 6.283;
                    dd < d.reach + .8 && (da < 1.1 || da > 5.2) && !P.invulnerable && P.alive && (this.grabbed = P, P.state = "grabbed", P.attack = null, P.drinkT = 0, P.velocity.set(0, 0, 0), P.rig?.play("Hit_Chest", {
                        once: !0,
                        fade: .06,
                        restart: !0,
                        speed: .5
                    }), this.onGrab?.(d))
                }
                if (this.grabbed) {
                    const G = this.grabbed;
                    if (G.state !== "grabbed" || !G.alive) this.grabbed = null;
                    else if (G.character.teleport(this.tmp.set(pos.x + sx * (cfg.radius + .9), pos.y + cfg.height * .42, pos.z + sz * (cfg.radius + .9))), p >= d.windowEnd) {
                        const dir = this.tmp.set(sx, 0, sz).clone();
                        this.grabbed = null, G.launch(dir, d.throwSpeed || 16, d.throwUp || 6, Math.round(d.damage * (cfg.dmg ?? 1) * this.phaseDmg())), this.onThrow?.(d)
                    }
                }
                break;
            case "charge":
                if (inW) {
                    if (!C.spent && hdist(P.object.position, pos) < cfg.radius + P.hitRadius + .5 && Math.abs(P.object.position.y - pos.y) < 2 && P.alive) {
                        C.markHit();
                        const dmg = Math.round(d.damage * (cfg.dmg ?? 1) * this.phaseDmg());
                        P.takeHit(dmg, pos, d.knock ?? 10, 1.3), this.onHitLanded?.(d)
                    }
                    p > d.windowStart + .12 && c.stuck && !this.crashed && (this.crashed = !0, this.stun(d.crashStun ?? 2), this.onCrash?.(d))
                }
                break;
            case "throw":
                if (p >= d.windowStart && !this.fired) {
                    this.fired = !0;
                    const from = new Z(pos.x + sx * (cfg.radius + .6), pos.y + cfg.height * .75, pos.z + sz * (cfg.radius + .6)),
                        tgt = P.hitCenter.clone(),
                        t = dist / (d.shotSpeed || 18);
                    tgt.x += P.velocity.x * t * .7, tgt.z += P.velocity.z * t * .7, this.fx.shot(from, tgt, d.shotSpeed || 18, Math.round(d.damage * (cfg.dmg ?? 1) * this.phaseDmg()), d.knock ?? 7), this.onThrow?.(d)
                }
                break;
            case "leap":
                if (p >= d.windowStart && !this.fired) {
                    this.fired = !0, this.leaping = !0, this.leapAir = 0, c.jumpV = d.jumpV || 9;
                    const l = Math.max(1, dist);
                    this.leapDir.set(P.object.position.x - pos.x, 0, P.object.position.z - pos.z).normalize().multiplyScalar(Math.min(14, Math.max(5, (l - .6) / .68)))
                }
                if (this.leaping) {
                    this.velocity.x = this.leapDir.x, this.velocity.z = this.leapDir.z, this.leapAir += A;
                    if (c.grounded && this.leapAir > .25) {
                        this.leaping = !1, this.velocity.set(0, 0, 0), this.fx.wave(new Z(pos.x, pos.y, pos.z), d.aoe || 3, 12, 0, 0, "#ffd090");
                        const dd = hdist(P.object.position, pos);
                        dd < (d.aoe || 3) && P.object.position.y - pos.y < .8 && P.alive && this.strike(P, d), this.onSlam?.(d)
                    }
                }
                break
        }
        p >= .999 && !this.leaping && this.endAttack(d)
    }
    endAttack(d) {
        const cfg = this.cfg,
            ph = this.phase;
        this.attack = null, this.state = "idle", this.fired = !1, this.crashed = !1, this.leaping = !1, this.freeGrab(), d.cd && (this.cds[d.name] = d.cd);
        const chain = !d.noChain && this.combo < (cfg.maxCombo ?? 1) && Math.random() < (cfg.combo?.[ph] ?? cfg.combo?.[0] ?? 0);
        if (chain) this.combo++, this.cooldown = rnd(.04, .16);
        else {
            this.combo = 0, this.dir?.release(this);
            const [lo, hi] = cfg.cd;
            this.cooldown = (lo + Math.random() * (hi - lo)) * (cfg.phaseCd?.[ph] ?? 1) + (d.recovery ?? 0) * (cfg.recScale ?? .5)
        }
        this.play(this.clips.idle, {
            fade: .18
        })
    }
}
class Dir {
    constructor(max = 2) {
        this.foes = [], this.active = new Set, this.max = max
    }
    add(f) {
        this.foes.push(f), f.dir = this, this.reslot()
    }
    reslot() {
        const n = this.foes.filter(f => f.alive && !f.cfg.boss);
        n.forEach((f, i) => f.slot = i / Math.max(1, n.length) * Math.PI * 2 + rnd(-.3, .3))
    }
    request(f) {
        return f.cfg.boss || f.cfg.ignoreTokens ? !0 : this.active.has(f) ? !0 : this.active.size >= this.max ? !1 : (this.active.add(f), !0)
    }
    release(f) {
        this.active.delete(f)
    }
    alert(src) {
        for (const f of this.foes) f.alive && f.state === "dormant" && hdist(f.object.position, src.object.position) < 34 && f.wake(!1)
    }
    alive() {
        return this.foes.filter(f => f.alive)
    }
    clear(scene) {
        for (const f of this.foes) f.dispose(scene);
        this.foes.length = 0, this.active.clear()
    }
}
/* ------------------------------ configurações ------------------------------ */
const FT = {
    crawler: {
        id: "vulto",
        title: "Vulto",
        look: "crawler",
        hp: 48,
        height: 1.3,
        radius: .4,
        walk: 3.4,
        run: 6.9,
        runDist: 5,
        poise: 10,
        stagger: .55,
        aggro: 22,
        cd: [.45, 1],
        orbit: [1.6, 3.2],
        engage: 2,
        closeAt: .8,
        dodgeChance: .3,
        combo: [.45],
        maxCombo: 2,
        turn: 11,
        dmg: 1,
        glow: "#9dff7a",
        glowTel: 1.8,
        kickStun: 1.2,
        attacks: [{
            name: "garra",
            clip: "Punch_Jab",
            speed: 1.7,
            windowStart: .3,
            windowEnd: .5,
            damage: 9,
            reach: 1.5,
            radius: .85,
            lunge: 5.5,
            recovery: .3,
            weight: 3,
            minD: 0,
            maxD: 3.4,
            knock: 2.5
        }, {
            name: "salto",
            clip: "Punch_Cross",
            speed: 1.5,
            windowStart: .32,
            windowEnd: .55,
            damage: 11,
            reach: 1.7,
            radius: .95,
            lunge: 8.5,
            recovery: .45,
            weight: 1.2,
            minD: 2.2,
            maxD: 6.5,
            knock: 3.5
        }]
    },
    soldier: {
        id: "sentinela",
        title: "Sentinela",
        look: "soldier",
        hp: 135,
        height: 1.85,
        radius: .38,
        walk: 2.8,
        run: 5.4,
        runDist: 8,
        poise: 32,
        stagger: .5,
        aggro: 20,
        cd: [.7, 1.5],
        orbit: [2.6, 4.2],
        engage: 2.8,
        closeAt: .6,
        dodgeChance: .22,
        guard: {
            chance: .2,
            phase: 0
        },
        combo: [.5],
        maxCombo: 2,
        turn: 9,
        dmg: 1,
        glow: "#ffb060",
        glowTel: 1.6,
        kickStun: 1.4,
        attacks: [{
            name: "corte",
            clip: "Sword_Attack",
            speed: 1.1,
            windowStart: .4,
            windowEnd: .6,
            damage: 17,
            reach: 2.3,
            radius: 1.2,
            lunge: 3.2,
            recovery: .5,
            weight: 3,
            maxD: 3.4,
            knock: 3.5
        }, {
            name: "estocada",
            clip: "Punch_Jab",
            speed: 1.2,
            windowStart: .3,
            windowEnd: .46,
            damage: 13,
            reach: 3,
            radius: 1,
            lunge: 6,
            recovery: .4,
            weight: 2,
            minD: 2,
            maxD: 5,
            knock: 3
        }, {
            name: "golpe pesado",
            clip: "Sword_Attack",
            speed: .8,
            windowStart: .5,
            windowEnd: .66,
            damage: 27,
            reach: 2.6,
            radius: 1.4,
            lunge: 3,
            recovery: .8,
            weight: 1,
            maxD: 3.4,
            knock: 6
        }]
    },
    brute: {
        id: "algoz",
        title: "Algoz",
        look: "brute",
        hp: 360,
        height: 2.5,
        radius: .62,
        walk: 2.5,
        run: 5.6,
        runDist: 7,
        poise: 95,
        stagger: .5,
        aggro: 22,
        cd: [.8, 1.6],
        orbit: [3.2, 5],
        engage: 3.4,
        closeAt: .7,
        atkArmor: !0,
        knockRes: .35,
        kickStun: .8,
        combo: [.3],
        maxCombo: 1,
        turn: 7,
        dmg: 1,
        glow: "#ff4a20",
        glowTel: 2.2,
        attacks: [{
            name: "esmagar",
            clip: "Sword_Attack",
            speed: .7,
            windowStart: .5,
            windowEnd: .66,
            damage: 32,
            reach: 3.4,
            radius: 1.9,
            lunge: 3.5,
            recovery: 1,
            weight: 3,
            maxD: 4.6,
            knock: 9
        }, {
            name: "varrer",
            clip: "Punch_Cross",
            speed: .85,
            windowStart: .36,
            windowEnd: .56,
            damage: 24,
            reach: 3.1,
            radius: 2.4,
            lunge: 2.4,
            recovery: .7,
            weight: 2,
            maxD: 4.2,
            knock: 8
        }, {
            name: "tremor",
            clip: "Sword_Attack",
            kind: "slam",
            speed: .62,
            windowStart: .52,
            windowEnd: .66,
            damage: 24,
            reach: 3,
            aoe: 6.2,
            waveSpeed: 10,
            knock: 8,
            cd: 6,
            recovery: 1,
            weight: 2,
            maxD: 7
        }, {
            name: "investida",
            clip: "Jog_Fwd_Loop",
            kind: "charge",
            speed: 1.05,
            windowStart: .15,
            windowEnd: .85,
            damage: 34,
            rush: 12,
            knock: 11,
            cd: 8,
            recovery: 1,
            crashStun: 1.8,
            weight: 3,
            minD: 6,
            maxD: 16
        }]
    },
    mutant: {
        id: "amalgama",
        title: "Amálgama, Carne e Ferro",
        look: "mutant",
        boss: !0,
        hp: 980,
        height: 6.6,
        radius: 1.35,
        walk: 3,
        run: 7.2,
        runDist: 11,
        poise: 240,
        stagger: .7,
        aggro: 60,
        cd: [1, 2],
        phaseCd: [1, .75, .55],
        phaseSpeed: [1, 1.15, 1.3],
        phaseDmg: [1, 1.1, 1.25],
        orbit: [4.6, 7],
        engage: 5,
        closeAt: .9,
        pressureRun: !0,
        atkArmor: !0,
        knockRes: .08,
        roarT: 2.6,
        phases: [.66, .33],
        combo: [.25, .4, .55],
        maxCombo: 2,
        turn: 5,
        dmg: 1,
        glow: "#ff5a18",
        glowBase: .9,
        glowTel: 2.4,
        attacks: [{
            name: "punho",
            clip: "Sword_Attack",
            speed: .5,
            windowStart: .52,
            windowEnd: .66,
            damage: 36,
            reach: 5.4,
            radius: 2.8,
            lunge: 3,
            recovery: 1.2,
            weight: 3,
            maxD: 7,
            knock: 11
        }, {
            name: "revés",
            clip: "Punch_Cross",
            speed: .62,
            windowStart: .4,
            windowEnd: .58,
            damage: 28,
            reach: 5,
            radius: 3.6,
            lunge: 2.4,
            recovery: .9,
            weight: 2,
            maxD: 6.4,
            knock: 10
        }, {
            name: "terremoto",
            clip: "Sword_Attack",
            kind: "slam",
            speed: .45,
            windowStart: .55,
            windowEnd: .7,
            damage: 30,
            reach: 4.6,
            aoe: 10,
            waveSpeed: 12,
            knock: 9,
            cd: 5.5,
            recovery: 1.4,
            weight: 2,
            maxD: 9
        }, {
            name: "agarrar",
            clip: "Punch_Jab",
            kind: "grab",
            speed: .6,
            windowStart: .4,
            windowEnd: .74,
            damage: 46,
            reach: 5,
            throwSpeed: 17,
            throwUp: 7,
            cd: 9,
            recovery: 1.6,
            weight: 3,
            maxD: 6,
            noChain: !0
        }, {
            name: "investida",
            clip: "Jog_Fwd_Loop",
            kind: "charge",
            speed: .85,
            windowStart: .12,
            windowEnd: .92,
            damage: 42,
            rush: 15,
            knock: 13,
            cd: 9,
            recovery: 1,
            crashStun: 2.6,
            weight: 3,
            minD: 7,
            maxD: 24,
            phase: 1
        }, {
            name: "rocha",
            clip: "Sword_Attack",
            kind: "throw",
            speed: .6,
            windowStart: .52,
            windowEnd: .7,
            damage: 28,
            shotSpeed: 19,
            knock: 7,
            cd: 6,
            recovery: .8,
            weight: 2,
            minD: 9,
            maxD: 32,
            phase: 1
        }]
    },
    rival: {
        id: "aldren",
        title: "Aldren, o Juramentado",
        look: "rival",
        boss: !0,
        hp: 800,
        height: 1.9,
        radius: .4,
        walk: 3.5,
        run: 7,
        runDist: 6,
        poise: 80,
        stagger: .35,
        aggro: 80,
        cd: [.2, .55],
        phaseCd: [1, .65],
        phaseSpeed: [1, 1.15],
        phaseDmg: [1, 1.15],
        orbit: [2.2, 3.4],
        engage: 2.4,
        closeAt: 1,
        pressureRun: !0,
        dodgeChance: .38,
        dodgeBack: .35,
        knockRes: .5,
        kickStun: .5,
        guardStun: 1.5,
        guard: {
            chance: .2,
            phase: 0
        },
        roarT: 2.2,
        phases: [.5],
        combo: [.8, .9],
        maxCombo: 3,
        turn: 12,
        atkTurn: 5,
        dmg: 1,
        glow: "#ff9a40",
        glowTel: 1.2,
        riposte: {
            name: "contragolpe",
            clip: "Sword_Attack",
            speed: 1.9,
            windowStart: .3,
            windowEnd: .46,
            damage: 24,
            reach: 2.7,
            radius: 1.4,
            lunge: 6,
            recovery: .3,
            knock: 7
        },
        attacks: [{
            name: "corte rápido",
            clip: "Sword_Attack",
            speed: 1.55,
            windowStart: .36,
            windowEnd: .52,
            damage: 15,
            reach: 2.5,
            radius: 1.3,
            lunge: 5,
            recovery: .3,
            weight: 4,
            maxD: 3.8,
            knock: 3
        }, {
            name: "corte duplo",
            clip: "Sword_Attack",
            speed: 1.35,
            windowStart: .38,
            windowEnd: .54,
            damage: 17,
            reach: 2.6,
            radius: 1.4,
            lunge: 6,
            recovery: .35,
            weight: 3,
            maxD: 4,
            knock: 4
        }, {
            name: "golpe final",
            clip: "Sword_Attack",
            speed: .85,
            windowStart: .5,
            windowEnd: .64,
            damage: 32,
            reach: 2.9,
            radius: 1.6,
            lunge: 4.5,
            recovery: .7,
            weight: 2,
            maxD: 3.6,
            knock: 9
        }, {
            name: "chute",
            clip: "Punch_Cross",
            speed: 1.5,
            windowStart: .32,
            windowEnd: .5,
            damage: 10,
            reach: 1.9,
            radius: 1.1,
            lunge: 1.5,
            recovery: .3,
            weight: 2,
            maxD: 2.5,
            knock: 8,
            drain: 45
        }, {
            name: "avanço",
            clip: "Punch_Jab",
            speed: 1.3,
            windowStart: .3,
            windowEnd: .44,
            damage: 18,
            reach: 3.4,
            radius: 1.2,
            lunge: 9,
            recovery: .4,
            weight: 2,
            minD: 3,
            maxD: 8,
            knock: 4
        }, {
            name: "salto",
            clip: "Sword_Attack",
            kind: "leap",
            speed: .75,
            windowStart: .35,
            windowEnd: .7,
            damage: 30,
            aoe: 3,
            jumpV: 9,
            knock: 8,
            cd: 7,
            recovery: .6,
            weight: 2.5,
            minD: 5,
            maxD: 14
        }]
    }
};
