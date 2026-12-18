/* ============ ROTTEN SOULS — EXPANSÃO D: campanha em etapas ============ */
FT.rival.aggro = 0, FT.mutant.aggro = 0;
const DLG = {
    rivalIntro: [{
        who: "Aldren",
        t: "Você chegou mais longe do que eu esperava, peregrino."
    }, {
        who: "Aldren",
        t: "Eu abri essas portas antes de você. Cada vulto naquelas arcadas... fui eu quem os deixou ali."
    }, {
        who: "Aldren",
        t: "Vharen, a Vigília. A Amálgama. Guardiões de um juramento que eu mesmo quebrei."
    }, {
        who: "Aldren",
        t: "Sabe o que existe atrás dessas árvores? Nada. A chama que você procura morreu comigo no dia em que jurei protegê-la."
    }, {
        who: "Aldren",
        t: "Mas o aço ainda lembra. E eu ainda lembro como se usa."
    }, {
        who: "Aldren",
        t: "Não vou pedir que recue. Gente como nós não recua."
    }, {
        who: "Aldren",
        t: "Saque a lâmina. Quero ver se o caminho valeu a pena."
    }],
    rivalPhase2: [{
        who: "Aldren",
        t: "Hm. Faz muito tempo que ninguém me faz sangrar."
    }, {
        who: "Aldren",
        t: "Chega de cortesia. Agora lutamos de verdade."
    }],
    rivalRetry: [{
        who: "Aldren",
        t: "De novo? Ótimo. Eu estava gostando."
    }],
    rivalDefeat: [{
        who: "Aldren",
        t: "Então... era isso que faltava."
    }, {
        who: "Aldren",
        t: "O juramento é seu agora, peregrino. Carregue-o melhor do que eu carreguei."
    }, {
        who: "Aldren",
        t: "A chama... apague-a, ou acenda-a de novo. Eu já não importo."
    }, {
        who: "",
        t: "A clareira silencia. Pela primeira vez, ninguém vigia o caminho."
    }],
    parkour: [{
        who: "",
        t: "As marcas na pedra são recentes. Alguém atravessou estes arcos antes de você."
    }],
    mutant: [{
        who: "",
        t: "O que sobrou dos cavaleiros da Vigília foi costurado ao ferro. Algo ainda respira lá dentro."
    }]
};
const ORG2 = new Z(0, 0, 300),
    ORG4 = new Z(800, 0, 0);
async function Iq(Q) {
    const {
        assets: A,
        physics: I,
        input: g,
        hud: C,
        audio: i,
        arena: B,
        cameraRig: E,
        mats: MT,
        scene: SC,
        lighting: LT
    } = Q, ui = modUI(), w = await A.model(u4), D = new F4(I, g, E), o = bc(w, {
        scale: D.height / ld
    });
    D.attachRig(o), o.hand && Xc(o.hand, Uc(1)), new URLSearchParams(window.location.search).has("assada") || await gq(Q.renderer, o);
    const armor = await P4(Q.renderer);
    let vmodel = null;
    try {
        vmodel = await A.model(z4)
    } catch (e) {
        console.warn("[game] modelo do Vharen indisponível", e)
    }
    const s = new H4(I);
    let M, l;
    const fx = new Fx(SC, D, E),
        dir = new Dir(2),
        ctx = {
            scene: SC,
            phys: I,
            mats: MT,
            fx,
            lighting: LT,
            ui
        };
    try {
        if (!vmodel) throw new Error("sem modelo");
        M = bc(vmodel, {
            scale: s.height / Aq
        }), l = L4(M.root);
        const d = M.root.getObjectByName("RightHand");
        d && Xc(d, Uc(1), 2.5)
    } catch (a) {
        const d = O4();
        M = bc(w, {
            scale: s.height / ld,
            materials: d
        }), l = d[1], M.hand && Xc(M.hand, Uc(1))
    }
    s.attachRig(M), D.enemies = [s], D.enemy = null, D.maxFlasks = 3;
    const J = {
            phase: "exploring",
            stage: 1,
            respawnTimer: 0,
            cutscene: 0,
            hitstopUntil: 0,
            freeze: !1,
            boss: null,
            cp: -1,
            bossDead: !1
        },
        waiters = [];
    let tok = 0,
        P2 = null,
        P4s = null,
        mutantFoe = null,
        rivalFoe = null;
    const abort = () => Promise.reject("abort"),
        sleep = t => {
            const my = tok;
            return new Promise((res, rej) => setTimeout(() => my === tok ? res() : rej("abort"), t * 1e3))
        },
        until = fn => {
            const my = tok;
            return new Promise((res, rej) => waiters.push({
                fn,
                res,
                rej,
                my
            }))
        },
        run = f => f().catch(e => {
            e !== "abort" && console.error("[campanha]", e)
        });

    function h(a) {
        J.hitstopUntil = Math.max(J.hitstopUntil, performance.now() + a * 1e3)
    }
    const y = new Z(B.gate.position.x, 0, B.gate.position.z);
    fx.onImpact = k => E.punch(k * 1.1), D.onSwing = a => i.swing(a), D.onStep = a => i.footstep(a), D.onHitLanded = () => {
        i.impact(.75), h(D.state === "attack" ? .075 : .06), E.punch(.35)
    }, D.onHurt = () => {
        i.impact(1), E.punch(.7), h(.11)
    }, D.onSlam = () => {
        i.impact(1), E.punch(.9)
    }, D.onFlask = () => ui.setFlasks(D.flasks, D.maxFlasks), s.onAttackStart = () => i.swing(!0), s.onHitLanded = () => E.punch(.8), s.onHurt = () => i.impact(.45), C.setBossHealth(1, !1), D.onDeath = () => {
        J.respawnTimer = 4.2, J.prevPhase = J.phase, J.phase = "dead", i.death(), C.showDeath(), g.clearBuffer()
    }, s.onPhaseChange = () => {
        C.setBossHealth(s.healthRatio, !0), C.showHint("a segunda vigília começa", 3), i.roar(), i.intensifyMusic(), E.punch(1.1)
    }, s.onDeath = () => {
        J.bossDead = !0
    };

    function syncEnemies() {
        D.enemies = (J.stage === 1 ? [s] : []).concat(dir.foes)
    }

    function head(r, k = 1, crest = null) {
        const gg = r.root.getObjectByName("DEF-head");
        if (!gg) return;
        gg.updateWorldMatrix(!0, !1);
        const c = new Z;
        gg.matrixWorld.decompose(new Z, new KI, c);
        const q = c.x > 1e-4 ? 1 / c.x : 1,
            b = q4(armor, {
                altura: .28
            });
        if (b.scale.multiplyScalar(q * k), b.position.set(0, .09 * q, .01 * q), crest) {
            const cr = new $A(new lC(.04, .2, .36), crest);
            cr.position.set(0, .2, -.02), b.add(cr)
        }
        gg.add(b)
    }

    function skin(r, mat) {
        r.root.traverse(m => {
            m.isMesh && m.name === "Mannequin" && (m.material = mat)
        })
    }

    function foeRig(cfg) {
        const sc = cfg.height / ld;
        if (cfg.look === "mutant") {
            let M2, mm;
            try {
                if (!vmodel) throw new Error("x");
                M2 = bc(vmodel, {
                    scale: cfg.height / Aq
                }), mm = L4(M2.root), mm.color.set("#9db57c"), mm.emissive.set("#ff4a10"), mm.emissiveIntensity = 1.2
            } catch (e) {
                const d = O4();
                M2 = bc(w, {
                    scale: cfg.height / ld,
                    materials: d
                }), mm = d[1]
            }
            const flesh = new XB({
                    color: new hA("#6b3a3a"),
                    roughness: .7,
                    metalness: .05,
                    emissive: new hA("#ff3a10"),
                    emissiveIntensity: 1.4
                }),
                iron = new XB({
                    color: new hA("#2a2622"),
                    roughness: .5,
                    metalness: .9
                }),
                att = (n, mesh, x, y, z) => {
                    const b = M2.root.getObjectByName(n);
                    b && (mesh.position.set(x, y, z), b.add(mesh))
                };
            for (const [n, x, y, z, r] of [
                    ["Spine01", .32, .1, .25, .42],
                    ["Spine01", -.3, .25, -.3, .5],
                    ["Spine02", .1, .2, -.4, .6],
                    ["LeftShoulder", 0, .15, .1, .34],
                    ["RightShoulder", 0, .1, 0, .5],
                    ["Hips", .25, .1, .3, .36]
                ]) {
                const t = new $A(new Ho(r, 10, 8), flesh);
                att(n, t, x, y, z)
            }
            for (const sd of [-1, 1]) {
                const hn = new $A(new xi(0, .13, .85, 6), iron);
                hn.rotation.z = -sd * .45, att("Head", hn, sd * .2, .25, 0)
            }
            for (const [n, x, y, z] of [
                    ["Spine", 0, .25, -.25],
                    ["Spine01", 0, .3, -.3],
                    ["Spine02", 0, .3, -.3]
                ]) {
                const sp = new $A(new xi(0, .11, .8, 5), iron);
                sp.rotation.x = -1.2, att(n, sp, x, y, z)
            }
            const ra = M2.root.getObjectByName("RightArm"),
                la = M2.root.getObjectByName("LeftArm");
            return ra && ra.scale.multiplyScalar(1.5), la && la.scale.multiplyScalar(.82), M2
        }
        const r = bc(w, {
            scale: sc
        });
        if (cfg.look === "crawler") skin(r, armor.couro), r.root.scale.set(sc * 1.08, sc * .98, sc * 1.08);
        else if (cfg.look === "soldier") skin(r, armor.acoDePlaca), head(r, .95), r.hand && Xc(r.hand, Uc(.95));
        else if (cfg.look === "brute") skin(r, MT.ferro), head(r, 1.25), r.hand && Xc(r.hand, Uc(1.5)), r.root.scale.set(sc * 1.2, sc, sc * 1.2);
        else if (cfg.look === "rival") {
            skin(r, armor.acoDePlaca), head(r, 1.06, new XB({
                color: new hA("#8a1a12"),
                emissive: new hA("#501008"),
                emissiveIntensity: .6,
                roughness: .6
            })), r.hand && Xc(r.hand, Uc(1.18)), r.root.scale.set(sc * 1.16, sc, sc * 1.16);
            for (const nm of ["DEF-upper_arm.L", "DEF-upper_arm.R"]) {
                const b = r.root.getObjectByName(nm);
                if (b) {
                    b.updateWorldMatrix(!0, !1);
                    const c = new Z;
                    b.matrixWorld.decompose(new Z, new KI, c);
                    const q = c.x > 1e-4 ? 1 / c.x : 1,
                        p = new $A(new Ho(.2 * q, 12, 8), armor.latao);
                    p.scale.set(1.25, .8, 1.25), p.castShadow = !0, b.add(p)
                }
            }
        }
        return r
    }

    function mk(key, pos, wake) {
        const cfg = FT[key],
            f = new Foe(I, cfg, pos, fx);
        return f.attachRig(foeRig(cfg)), SC.add(f.object), dir.add(f), f.onAttackStart = () => i.swing(!!(cfg.boss || cfg.hp > 200)), f.onHitLanded = () => E.punch(cfg.boss ? .9 : .5), f.onHurt = () => i.impact(cfg.boss ? .45 : .6), f.onSlam = () => {
            i.impact(1.1), E.punch(1)
        }, f.onGrab = () => E.punch(.8), f.onThrow = () => E.punch(1.2), f.onCrash = () => {
            i.impact(1.4), E.punch(1.6), C.showHint("ele colidiu — ataque agora!", 2)
        }, f.onGuardHit = () => i.impact(.3), f.onGuardBreak = () => {
            i.impact(1), E.punch(.7)
        }, syncEnemies(), wake && f.wake(), f
    }

    function cleanFoes() {
        dir.clear(SC), fx.clear(), syncEnemies()
    }
    const tgtCine = (from, to, lf, lt, d) => E.playCinematic({
        from,
        to,
        lookFrom: lf,
        lookTo: lt,
        duration: d
    });

    function bossCine(b) {
        const a = D.object.position,
            d = b.object.position,
            S = new Z(a.x - d.x, 0, a.z - d.z);
        S.lengthSq() < .001 && S.set(0, 0, 1), S.normalize();
        const hh = b.cfg ? b.cfg.height : 4.6;
        tgtCine(new Z(a.x + S.x * 4.5, a.y + 2.4, a.z + S.z * 4.5), new Z(d.x + S.x * (hh * 1.55 + 3), d.y + 1.1, d.z + S.z * (hh * 1.55 + 3)), new Z(a.x, a.y + 1.4, a.z), new Z(d.x, d.y + hh * .72, d.z), Md)
    }

    function showBossBar(b, name) {
        J.boss = b, C.showBoss(name), C.setBossHealth(b.healthRatio, b.phase > 0)
    }

    function hideBossBar() {
        J.boss = null, C.hideBoss()
    }
    const heal = f => {
        D.flasks = D.maxFlasks, D.character.health = Math.min(D.character.maxHealth, D.character.health + D.character.maxHealth * f), D.character.stamina = D.character.maxStamina, ui.setFlasks(D.flasks, D.maxFlasks)
    };
    async function dialogue(lines, keepFrozen) {
        g.enabled = !1, g.clearBuffer(), J.freeze = !0, await ui.say(lines), J.freeze = !!keepFrozen, g.clearBuffer(), keepFrozen || (g.enabled = !0)
    }
    const spots = [];
    for (let k = 0; k < 10; k++) spots.push(k / 10 * Math.PI * 2);

    function spawnWave(list) {
        const used = [];
        for (const [k, n] of list)
            for (let j = 0; j < n; j++) {
                let a = rnd(0, 6.283),
                    p;
                for (let t = 0; t < 8; t++) {
                    a = rnd(0, 6.283), p = new Z(Math.sin(a) * 15, 0, Math.cos(a) * 15);
                    if (hdist(p, D.object.position) > 8) break
                }
                mk(k, p, !0)
            }
    }
    const aliveFoes = () => dir.foes.filter(f => f.alive && !f.cfg.boss).length;
    /* ------------------------------- ETAPA 1: arcadas + Vharen ------------------------------- */
    async function stage1() {
        ++tok, cleanFoes(), s.reset(), s.onDeath = () => {
            J.bossDead = !0
        }, J.stage = 1, J.bossDead = !1, J.cutscene = 0, J.freeze = !1, J.phase = "exploring", syncEnemies(), hideBossBar(), B.gate.controls.opacity.value = .66, ui.setFlasks(D.flasks, D.maxFlasks), C.showHint("desça a escadaria", 4);
        const my = tok;
        await until(() => {
            const a = D.object.position;
            return Math.hypot(a.x - y.x, a.z - y.z) < 3 || Math.hypot(a.x, a.z) < v.arcadeRadius - 1
        }), J.phase = "wave", C.showHint("os vultos despertam nas arcadas", 3), i.gateStinger(), B.gate.controls.opacity.value = .92, await sleep(1.4), spawnWave([
            ["crawler", 3]
        ]), await until(() => aliveFoes() === 0), await sleep(1.6), heal(.25), C.showHint("as sentinelas descem das arcadas", 3), spawnWave([
            ["soldier", 2],
            ["crawler", 2]
        ]), await until(() => aliveFoes() === 0), await sleep(1.8), heal(.3), C.showHint("o algoz arrasta sua corrente", 3), spawnWave([
            ["brute", 1],
            ["soldier", 1],
            ["crawler", 2]
        ]), await until(() => aliveFoes() === 0), await sleep(2), heal(.4), J.phase = "fighting", J.cutscene = Md, g.enabled = !1, g.clearBuffer(), bossCine(s), i.startBossMusic(), await sleep(Md), g.enabled = !0, s.wake(), syncEnemies(), showBossBar(s, N4), await until(() => J.bossDead), i.stopBossMusic(), i.victory(), hideBossBar(), heal(1), await sleep(2.2), await ui.title("A VIGÍLIA CAIU", "o portão norte se abre", 3600), stage2()
    }
    /* ------------------------------- ETAPA 2: parkour + Amálgama ------------------------------- */
    function placeAt(p, yaw = 0) {
        D.character.teleport(p), D.character.snapTo(yaw), E.yaw = yaw, E.pitch = .14, D.velocity.set(0, 0, 0), D.state = "idle", D.attack = null
    }
    async function stage2() {
        ++tok, cleanFoes(), J.stage = 2, J.phase = "transition", J.freeze = !0, g.enabled = !1, await ui.fade(1, 1e3), i.stopBossMusic(), P2 || (P2 = buildParkour(ctx, ORG2), SC.add(P2.group)), cleanFoes(), D.spawnPos = P2.start, placeAt(P2.start, 0), D.flasks = D.maxFlasks, ui.setFlasks(D.flasks, D.maxFlasks), fx.groundY = ORG2.y, J.cp = 0;
        for (const sp of P2.spawns) mk(sp.t, sp.p, !1);
        syncEnemies(), J.freeze = !1, await sleep(.5), await ui.fade(0, 1100), g.enabled = !0, J.phase = "parkour", ui.title("A TRAVESSIA DOS ARCOS", "salte com V · chute com C · frasco com H", 4200), await sleep(4), C.showHint("pule as lâminas — elas giram na altura dos tornozelos", 4), await until(() => J.phase === "parkour" && hdist(D.object.position, P2.arena.enter) < 7), await mutantFight(!0)
    }
    async function mutantFight(first) {
        ++tok, J.phase = "mutant", J.bossDead = !1, fx.groundY = P2.arena.center.y;
        for (const f of dir.foes.slice()) f.cfg.boss || f.alive && f.dispose(SC);
        dir.foes = dir.foes.filter(f => !f.gone), D.spawnPos = P2.arena.enter, mutantFoe && (mutantFoe.dispose(SC), dir.foes = dir.foes.filter(f => f !== mutantFoe)), mutantFoe = mk("mutant", P2.arena.spawn, !1);
        const m = mutantFoe;
        m.onDeath = () => {
            J.bossDead = !0
        }, m.onPhaseChange = ph => {
            C.setBossHealth(m.healthRatio, !0), C.showHint(ph === 1 ? "a carne se rasga — ele arranca pedras do chão" : "fúria final — ele não vai parar", 3.2), i.roar(), i.intensifyMusic(), E.punch(1.4);
            const n = ph === 1 ? 2 : 3;
            for (let k = 0; k < n; k++) {
                const a = rnd(0, 6.283);
                mk("crawler", new Z(P2.arena.center.x + Math.sin(a) * 17, P2.arena.center.y, P2.arena.center.z + Math.cos(a) * 17), !0)
            }
        }, syncEnemies(), g.enabled = !1, g.clearBuffer(), J.freeze = !1, first ? (await dialogue(DLG.mutant, !0), J.freeze = !1) : 0, g.enabled = !1, bossCine(m), i.startBossMusic(), await sleep(Md), g.enabled = !0, m.wake(), showBossBar(m, FT.mutant.title), await until(() => J.bossDead), i.stopBossMusic(), i.victory(), hideBossBar(), heal(1), await sleep(2.4), await ui.title("A CARNE CALOU", "uma trilha de cinzas leva à floresta", 3800), stage3()
    }
    /* ------------------------------- ETAPA 3: floresta + Aldren ------------------------------- */
    async function stage3() {
        ++tok, cleanFoes(), J.stage = 3, J.phase = "transition", J.freeze = !0, g.enabled = !1, await ui.fade(1, 1200), i.stopBossMusic(), P4s || (P4s = buildForest(ctx, ORG4), SC.add(P4s.group)), cleanFoes(), D.spawnPos = P4s.start, placeAt(P4s.start, 0), heal(1), fx.groundY = ORG4.y, rivalFoe = mk("rival", P4s.rivalPos, !1), rivalFoe.character.snapTo(Math.PI), syncEnemies(), J.freeze = !1, await sleep(.6), await ui.fade(0, 1400), g.enabled = !0, J.phase = "forest", ui.title("A CLAREIRA DOS JURAMENTOS", "", 4200), await sleep(4), C.showHint("siga a trilha até o homem de armadura", 5), await until(() => hdist(D.object.position, P4s.rivalPos) < 19), await rivalFight(!0)
    }
    async function rivalFight(first) {
        ++tok, J.phase = "rival", fx.groundY = ORG4.y, rivalFoe && (rivalFoe.dispose(SC), dir.foes = dir.foes.filter(f => f !== rivalFoe));
        const r = rivalFoe = mk("rival", P4s.rivalPos, !1);
        r.character.snapTo(Math.PI), r.onDeath = () => {
            J.bossDead = !0
        }, r.onPhaseChange = async () => {
            C.setBossHealth(r.healthRatio, !0), E.punch(1.2), i.roar(), i.intensifyMusic(), g.enabled = !1, J.freeze = !0, await ui.say(DLG.rivalPhase2), J.freeze = !1, g.enabled = !0
        }, J.bossDead = !1, syncEnemies(), g.enabled = !1, g.clearBuffer();
        const a = D.object.position,
            d = r.object.position,
            S = new Z(a.x - d.x, 0, a.z - d.z).normalize();
        J.freeze = !0, tgtCine(new Z(d.x + S.x * 7 + 2.5, d.y + 1.2, d.z + S.z * 7), new Z(d.x + S.x * 4 - 1, d.y + 1.5, d.z + S.z * 4 + 1), new Z(d.x, d.y + 1.6, d.z), new Z(d.x, d.y + 1.7, d.z), 5), await ui.say(first ? DLG.rivalIntro : DLG.rivalRetry), E.cancelCinematic(), J.freeze = !1, g.enabled = !0, i.startBossMusic(), r.wake(), showBossBar(r, FT.rival.title), await until(() => J.bossDead), i.stopBossMusic(), hideBossBar(), await sleep(2.8), J.freeze = !0, g.enabled = !1, await ui.say(DLG.rivalDefeat), J.freeze = !1, C.showVictory(), i.victory(), J.phase = "victory"
    }

    function respawnFlow() {
        const ph = J.prevPhase;
        D.respawn(), E.cancelCinematic(), g.enabled = !0, J.freeze = !1, i.stopBossMusic(), C.hideDeath(), hideBossBar(), ui.setFlasks(D.flasks, D.maxFlasks), J.phase = ph === "mutant" || ph === "rival" || ph === "parkour" ? ph : "exploring";
        if (J.stage === 1) run(stage1);
        else if (J.stage === 2) {
            if (ph === "mutant") ++tok, run(() => mutantFight(!1));
            else {
                J.phase = "parkour";
                for (const f of dir.foes) f.alive && !f.cfg.boss && f.reset();
                C.showHint("a brasa te chama de volta", 3)
            }
        } else J.stage === 3 && (ph === "rival" ? (++tok, run(() => rivalFight(!1))) : (J.phase = "forest", C.showHint("a clareira espera", 3)))
    }
    const debug = new URLSearchParams(window.location.search).get("stage");
    window.__rs = {
        D,
        s,
        dir,
        J,
        fx,
        E,
        mk,
        goStage(n) {
            run(n === 2 ? stage2 : n === 3 ? stage3 : stage1)
        },
        fight(n) {
            J.stage = n === "rival" ? 3 : 2, n === "rival" ? (P4s || (P4s = buildForest(ctx, ORG4), SC.add(P4s.group)), D.spawnPos = P4s.start, placeAt(P4s.start), run(() => rivalFight(!1))) : (P2 || (P2 = buildParkour(ctx, ORG2), SC.add(P2.group)), placeAt(P2.arena.enter), run(() => mutantFight(!1)))
        },
        tp(x, y2, z) {
            D.character.teleport(new Z(x, y2, z))
        }
    };
    return debug && setTimeout(() => {
        g.enabled = !0, debug === "2" ? run(stage2) : debug === "3" ? run(stage3) : debug === "mutant" ? window.__rs.fight("mutant") : debug === "rival" && window.__rs.fight("rival")
    }, 1500), ui.setFlasks(D.flasks, D.maxFlasks), ui.hideFlasks(), {
        player: D,
        boss: s,
        get phase() {
            return J.phase
        },
        get timeScale() {
            return performance.now() < J.hitstopUntil ? .05 : 1
        },
        lockables() {
            return dir.foes.concat(J.stage === 1 ? [s] : []).filter(f => f.alive && f.state !== "dormant" && hdist(f.object.position, D.object.position) < 45).map(f => f.object)
        },
        postStepAll() {
            D.postStep(), s.postStep();
            for (const f of dir.foes) f.gone || f.postStep()
        },
        fixedUpdate(a) {
            if (J.freeze) return;
            if (D.update(a), D.lockTarget && D.lockTarget.userData.owner && !D.lockTarget.userData.owner.alive && (D.lockTarget = null), J.stage === 1 && s.update(a, D), J.phase !== "dead")
                for (const f of dir.foes) f.gone || f.update(a, D);
            fx.update(a);
            for (let k = dir.foes.length - 1; k >= 0; k--) {
                const f = dir.foes[k];
                f.state === "dead" && f.deathT > 6 && !f.cfg.boss && (f.dispose(SC), dir.foes.splice(k, 1), syncEnemies())
            }
        },
        update(a) {
            D.updateAnimation(a), s.updateAnimation(a);
            for (const f of dir.foes) f.gone || f.updateAnimation(a);
            const d = s.phase === 1 ? _4 : v4;
            if (l.emissiveIntensity = d + s.telegraph * $4, C.setHealth(D.healthRatio), C.setStamina(D.staminaRatio, D.exhausted), i.setExhausted(D.exhausted), i.bossStride(s.object.position), J.boss && C.setBossHealth(J.boss.healthRatio, J.boss.phase > 0), J.phase === "exploring" || J.stage > 1 ? ui.setFlasks(D.flasks, D.maxFlasks) : 0, J.cutscene > 0 && (J.cutscene -= a), J.phase === "dead" && (J.respawnTimer -= a, J.respawnTimer <= 0 && (J.respawnTimer = 99, respawnFlow())), J.stage >= 2) {
                const mn = LT.moon,
                    px = Math.round(D.object.position.x / 3) * 3,
                    pz = Math.round(D.object.position.z / 3) * 3;
                mn.target.position.set(px, D.object.position.y, pz), mn.position.set(px - 26, D.object.position.y + 34, pz - 30)
            }
            const T = J.stage === 2 && P2 ? P2 : J.stage === 3 && P4s ? P4s : null;
            if (T && D.alive && J.phase !== "dead" && D.object.position.y < T.killY && (J.phase === "parkour" || J.phase === "forest" || J.phase === "mutant" || J.phase === "rival")) {
                const cp = J.stage === 2 && J.cp >= 0 && P2.checkpoints[J.cp] ? P2.checkpoints[J.cp].pos : D.spawnPos;
                D.character.teleport(cp), D.velocity.set(0, 0, 0), D.state = "idle", D.takeHit(14, new Z(cp.x, 0, cp.z), 0), C.showHint("a queda custou sangue", 2.5)
            }
            if (J.stage === 2 && P2 && J.phase === "parkour")
                for (let k = J.cp + 1; k < P2.checkpoints.length; k++) {
                    const c = P2.checkpoints[k];
                    hdist(D.object.position, c.pos) < 3.4 && Math.abs(D.object.position.y - c.pos.y) < 2 && (J.cp = k, D.spawnPos = c.pos, heal(.5), ui.title(c.name, "brasa acesa", 2200), C.showHint("frascos renovados", 3))
                }
            fx.anims.length && J.stage >= 2 && 0;
            for (let k = waiters.length - 1; k >= 0; k--) {
                const wt = waiters[k];
                wt.my !== tok ? (wt.rej("abort"), waiters.splice(k, 1)) : wt.fn() && (wt.res(), waiters.splice(k, 1))
            }
        }
    }
}
