import re
s=open('/tmp/game.js',encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:80])
    s=s.replace(a,b)

# 1 character jump impulse
rep("if (this.velocity.x = I.x, this.velocity.z = I.z, this.grounded) {",
    "if (this.velocity.x = I.x, this.velocity.z = I.z, this.jumpV && (this.velocity.y = this.jumpV, this.jumpV = 0, this.grounded = !1, this.stuck = !1), this.grounded) {")
# QU multi-hit
rep("    hitLanded = !1;\n    elapsed = 0;","    hitLanded = !1;\n    hits = new Set;\n    elapsed = 0;")
# rig: speed scale
rep("        get current() {\n            return D\n        },","        get current() {\n            return D\n        },\n        scale(M) {\n            w && w.setEffectiveTimeScale(M)\n        },")
# player fields
rep("    strideDistance = 0;\n    attachRig(A) {\n        this.rig = A, this.character.object.add(A.root), A.play(Bi.idle)",
    "    strideDistance = 0;\n    enemies = [];\n    spawnPos = null;\n    airT = 0;\n    landT = 0;\n    thrownT = 0;\n    drinkT = 0;\n    flasks = 3;\n    maxFlasks = 3;\n    airSpeed = 0;\n    plungeT = 0;\n    shove = new Z;\n    onFlask = null;\n    onLand = null;\n    attachRig(A) {\n        this.rig = A, this.character.object.add(A.root), A.play(Bi.idle)")
# invulnerable also when grabbed / thrown
rep("return this.iframeTimer > 0 ? !0 : this.state === \"dodge\"","return this.iframeTimer > 0 || this.state === \"grabbed\" || this.state === \"thrown\" ? !0 : this.state === \"dodge\"")
# respawn at checkpoint
rep("this.character.teleport(ae), this.character.snapTo($M), this.character.health = this.character.maxHealth,","this.character.teleport(this.spawnPos || ae), this.thrownT = 0, this.landT = 0, this.drinkT = 0, this.flasks = this.maxFlasks, this.shove.set(0, 0, 0), this.character.snapTo($M), this.character.health = this.character.maxHealth,")
# takeHit knock/stagger
rep("    takeHit(A, I) {\n        if (!(!this.alive || this.invulnerable)) {\n            if (this.character.damage(A), this.iframeTimer = Z4,",
    "    takeHit(A, I, K = 3.2, S = 1) {\n        if (!(!this.alive || this.invulnerable)) {\n            if (this.drinkT = 0, this.character.damage(A), this.iframeTimer = Z4,")
rep("this.state = \"hit\", this.stagger = m4, this.velocity.set(this.character.object.position.x - I.x, 0, this.character.object.position.z - I.z), this.velocity.lengthSq() > 1e-4 && this.velocity.normalize().multiplyScalar(3.2),",
    "this.state = \"hit\", this.stagger = m4 * S, this.velocity.set(this.character.object.position.x - I.x, 0, this.character.object.position.z - I.z), this.velocity.lengthSq() > 1e-4 && this.velocity.normalize().multiplyScalar(K),")
# update(): extra states
rep("            case \"hit\":\n                this.updateStagger(A);\n                break;\n            case \"dodge\":\n                this.updateDodge(A);\n                break;",
    "            case \"hit\":\n                this.updateStagger(A);\n                break;\n            case \"thrown\":\n                this.updateThrown(A);\n                break;\n            case \"grabbed\":\n                this.velocity.set(0, 0, 0);\n                break;\n            case \"plunge\":\n                this.updatePlunge(A);\n                break;\n            case \"dodge\":\n                this.updateDodge(A);\n                break;")
# updateGround: new inputs
rep("""        if (this.recovery <= 0 && this.canAct) {
            if (this.input.consume("light")) {
                this.spend(zQ.light.stamina), this.chain = 1, this.startAttack(zQ.light);
                return
            }""","""        const air = this.airLogic(A);
        if (this.drinkT > 0) return this.updateDrink(A), void 0;
        if (this.input.consume("heal") && this.flasks > 0 && this.character.grounded && this.character.health < this.character.maxHealth) {
            this.drinkT = 1.15, this.state = "drink", this.rig?.play("Interact", {
                once: !0,
                fade: .12,
                restart: !0,
                speed: 1.1
            });
            return
        }
        if (!air && this.recovery <= 0 && this.canAct && this.input.consume("kick") && this.spend(zQ.kick.stamina)) {
            this.chain = 0, this.startAttack(zQ.kick);
            return
        }
        if (this.character.grounded && this.input.consume("jump") && this.spend(10)) {
            this.airSpeed = Math.max(M4, Math.hypot(this.velocity.x, this.velocity.z)), this.character.jumpV = 8.6, this.state = "air", this.airT = 1, this.rig?.play("Jump_Start", {
                once: !0,
                fade: .08,
                restart: !0,
                speed: 1.5
            });
            return
        }
        if (this.recovery <= 0 && this.canAct) {
            if (air && this.input.consume("light") && this.spend(24)) {
                this.startPlunge();
                return
            }
            if (!air && this.input.consume("light")) {
                const run = this.state === "run";
                this.spend((run ? zQ.runAtk : zQ.light).stamina), this.chain = run ? 0 : 1, this.startAttack(run ? zQ.runAtk : zQ.light);
                return
            }""")
# movement in air + animation guard + foot sync
rep("        let E;\n        I ? B ? E = e4 : E = C ? l4 : M4 : E = 0;\n        const w = Math.min(1, J4 * A);",
    "        let E;\n        I ? B ? E = e4 : E = C ? l4 : M4 : E = 0;\n        air && (E = I ? this.airSpeed : 0);\n        const w = Math.min(1, J4 * A) * (air ? .3 : 1);")
rep("I ? C ? this.setState(\"run\", Bi.run) : this.setState(\"walk\", Bi.walk) : this.setState(\"idle\", Bi.idle), I && this.character.grounded) {",
    "air || this.landT > 0 ? this.landT > 0 && (this.landT -= A) : I ? C ? this.setState(\"run\", Bi.run) : this.setState(\"walk\", Bi.walk) : this.setState(\"idle\", Bi.idle), !air && I && this.rig?.scale(Math.min(1.25, Math.max(.8, Math.hypot(this.velocity.x, this.velocity.z) / (C ? l4 : M4)))), I && this.character.grounded) {")
# attack hit -> multi target
rep("C && !I.spent && this.enemy && BU(this.character.object.position, this.character.facing, kM, I.def, this.enemy) && (I.markHit(), this.enemy.takeHit(I.def.damage, this.character.object.position), this.onHitLanded?.()), g > I.def.windowEnd) {",
    "C && this.hitTargets(I), g > I.def.windowEnd) {")
rep("this.spend(zQ.light.stamina), this.chain++, this.attack = null, this.startAttack(zQ.light);",
    "const nx = this.chain + 1 >= a4 ? zQ.finisher : zQ.light;\n                this.spend(nx.stamina), this.chain++, this.attack = null, this.startAttack(nx);")
# attack movement: shove physics
rep("        this.character.step(A, this.velocity)\n    }\n    postStep() {\n        this.character.syncObject()\n    }\n    updateAnimation(A) {\n        this.rig?.update(A)\n    }\n    readWish() {",
    "        this.shove.lengthSq() > 1e-4 && (this.velocity.add(this.shove), this.shove.multiplyScalar(Math.exp(-9 * A))), this.character.step(A, this.velocity), this.shove.lengthSq() > 1e-4 && this.velocity.sub(this.shove)\n    }\n    postStep() {\n        this.character.syncObject()\n    }\n    updateAnimation(A) {\n        this.rig?.update(A)\n    }\n    readWish() {")
# new methods
new_methods = r'''    targets() {
        return this.enemies.length ? this.enemies : this.enemy ? [this.enemy] : []
    }
    hitTargets(I) {
        let A = !1;
        for (const g of this.targets()) {
            if (I.hits.has(g) || !g.alive) continue;
            BU(this.character.object.position, this.character.facing, kM, I.def, g) && (I.hits.add(g), I.markHit(), g.takeHit(Math.round(I.def.damage * (I.def.mult || 1)), this.character.object.position, I.def), A = !0)
        }
        A && this.onHitLanded?.()
    }
    airLogic(A) {
        const I = this.character.grounded;
        if (I) {
            if (this.state === "air") {
                const g = this.airT;
                this.airT = 0, this.state = "idle", g > .45 && (this.landT = .2, this.rig?.play("Jump_Land", {
                    once: !0,
                    fade: .05,
                    restart: !0,
                    speed: 1.8
                })), this.onLand?.(g)
            } else this.airT = 0;
            return !1
        }
        return this.airT += A, this.state !== "air" && this.airT > .14 && (this.airSpeed = Math.max(M4, Math.hypot(this.velocity.x, this.velocity.z)), this.state = "air", this.rig?.play("Jump_Loop", {
            fade: .16
        })), this.state === "air" && this.rig && this.rig.current === "Jump_Start" && this.rig.progress() > .85 && this.rig.play("Jump_Loop", {
            fade: .12
        }), this.state === "air"
    }
    startPlunge() {
        this.state = "plunge", this.plungeT = 0, this.chain = 0, this.attack = null, this.character.velocity.y = -20, this.velocity.multiplyScalar(.2), this.rig?.play("Sword_Attack", {
            once: !0,
            fade: .06,
            restart: !0,
            speed: 1.2
        }), this.onSwing?.(!0)
    }
    updatePlunge(A) {
        if (this.plungeT += A, this.velocity.x *= 1 - Math.min(1, 6 * A), this.velocity.z *= 1 - Math.min(1, 6 * A), this.character.velocity.y > -20 && !this.character.grounded && (this.character.velocity.y = Math.min(this.character.velocity.y, -20)), this.character.grounded && this.plungeT > .05) {
            this.state = "idle", this.recovery = .28, this.rig?.play(Bi.idle, {
                fade: .14
            });
            const g = this.character.object.position;
            for (const C of this.targets()) {
                if (!C.alive) continue;
                const i = Math.hypot(C.object.position.x - g.x, C.object.position.z - g.z);
                i < 3.1 && (C.takeHit(Math.round(30 + Math.min(14, this.plungeT * 30)), g, {
                    knock: 7,
                    guardBreak: !0
                }), this.onHitLanded?.())
            }
            this.onLand?.(1), this.onSlam?.(g)
        }
    }
    updateThrown(A) {
        this.thrownT += A;
        const I = Math.min(1, .6 * A);
        this.velocity.x -= this.velocity.x * I, this.velocity.z -= this.velocity.z * I, this.character.grounded && this.thrownT > .2 && (this.state = "hit", this.stagger = .75, this.velocity.multiplyScalar(.2), this.rig?.play(Bi.hit, {
            once: !0,
            fade: .08,
            restart: !0
        }), this.onLand?.(2))
    }
    launch(A, I, g, C) {
        if (!this.alive) return;
        if (this.state = "idle", this.iframeTimer = 0, this.takeHit(C, new Z(this.object.position.x - A.x, 0, this.object.position.z - A.z), 0), !this.alive) return;
        this.state = "thrown", this.thrownT = 0, this.attack = null, this.velocity.set(A.x * I, 0, A.z * I), this.character.jumpV = g, this.rig?.play(Bi.hit, {
            once: !0,
            fade: .06,
            restart: !0
        })
    }
    updateDrink(A) {
        this.drinkT -= A, this.velocity.x *= 1 - Math.min(1, 8 * A), this.velocity.z *= 1 - Math.min(1, 8 * A), this.drinkT <= 0 && (this.flasks--, this.character.health = Math.min(this.character.maxHealth, this.character.health + 62), this.state = "idle", this.rig?.play(Bi.idle, {
            fade: .2
        }), this.onFlask?.())
    }
    refill() {
        this.flasks = this.maxFlasks, this.character.health = this.character.maxHealth, this.character.stamina = this.character.maxStamina, this.onFlask?.()
    }
    toggleLock(A) {'''
rep("    toggleLock(A) {", new_methods)
# drink state must be handled as ground state (default branch) -> ok; but airLogic runs only in updateGround: state drink falls to default => updateGround. keep drink early return
# attack defs
rep("""    HM = {
        overhead: {""","""    HM = {
        overhead: {""")
rep("    kM = 1.85,\n    Bd = .36,","""    kM = 1.85,
    Bd = .36,""")
rep("""        heavy: {
            name: "pesado",""","""        runAtk: {
            name: "investida",
            clip: "Sword_Attack",
            speed: 1.8,
            windowStart: .3,
            windowEnd: .52,
            damage: 26,
            stamina: 24,
            reach: 2.7,
            radius: 1.4,
            lunge: 7.5,
            recovery: .2,
            knock: 4
        },
        kick: {
            name: "chute",
            clip: "Punch_Cross",
            speed: 1.9,
            windowStart: .3,
            windowEnd: .52,
            damage: 9,
            stamina: 16,
            reach: 1.9,
            radius: 1.15,
            lunge: 1.6,
            recovery: .12,
            guardBreak: !0,
            knock: 8
        },
        finisher: {
            name: "final",
            clip: "Sword_Attack",
            speed: 1.45,
            windowStart: .4,
            windowEnd: .6,
            damage: 30,
            stamina: 26,
            reach: 2.5,
            radius: 1.5,
            lunge: 4.6,
            recovery: .16,
            knock: 6
        },
        heavy: {
            name: "pesado",""")
rep("""            lunge: 3.2,
            recovery: .08
        },""","""            lunge: 3.2,
            recovery: .08,
            knock: 2
        },""")
rep("""            lunge: 4,
            recovery: .18
        }
    },""","""            lunge: 4,
            recovery: .18,
            knock: 6
        }
    },""")
# vharen owner link + knock param
rep('this.character.object.name = "boss", this.character.snapTo(Math.atan2(-v.bossSpawn.x, 1))','this.character.object.name = "boss", this.character.object.userData.owner = this, this.character.snapTo(Math.atan2(-v.bossSpawn.x, 1))')
# Qq wiring
rep("            cameraRig: h,\n            renderer: i.renderer\n        }),","            cameraRig: h,\n            renderer: i.renderer,\n            mats: w,\n            scene: i.scene,\n            lighting: s\n        }),")
rep("t.toggleLock([y.boss.object])","t.toggleLock(y.lockables())")
rep("t.postStep(), y.boss.postStep()","t.postStep(), y.postStepAll()")
open('/tmp/game.js','w',encoding='utf-8').write(s)
print('p1 ok')
