/* ============ ROTTEN SOULS — EXPANSÃO C: níveis (parkour, arena do mutante, floresta) ============ */
const _dm = new Cg;

function mxf(x, y, z, sx, sy, sz, ry = 0, rx = 0, rz = 0) {
    return _dm.position.set(x, y, z), _dm.rotation.set(rx, ry, rz), _dm.scale.set(sx, sy, sz), _dm.updateMatrix(), _dm.matrix
}

function inst(geo, mat, n, fn, shadow = !1) {
    const m = new GC(geo, mat, n);
    for (let i = 0; i < n; i++) m.setMatrixAt(i, fn(i));
    return m.instanceMatrix.needsUpdate = !0, m.castShadow = shadow, m.receiveShadow = !0, m.frustumCulled = !1, m
}

function pbox(ctx, g, x, top, z, w, h, d, key = "degrau", ry = 0) {
    const m = new $A(mB(w, h, d, PC(key)), ctx.mats[key]);
    m.position.set(x, top - h / 2, z), m.rotation.y = ry, m.castShadow = !0, m.receiveShadow = !0, g.add(m), m.updateMatrixWorld();
    const col = ctx.phys.addStaticBox(m, new Z(w / 2, h / 2, d / 2));
    return {
        mesh: m,
        col
    }
}

function pcyl(ctx, g, x, top, z, r, h, key = "chao") {
    const geo = new xi(r, r, h, 48);
    Pb(geo, r * 2 * PC(key));
    const m = new $A(geo, ctx.mats[key]);
    return m.position.set(x, top - h / 2, z), m.receiveShadow = !0, m.castShadow = !0, g.add(m), ctx.phys.addStaticCylinder(new Z(x, top - h / 2, z), r, h / 2), m
}

function brazier(ctx, g, x, y, z) {
    const bowl = new $A(new xi(.55, .32, .55, 12), ctx.mats.ferro);
    bowl.position.set(x, y + .9, z), bowl.castShadow = !0, g.add(bowl);
    const leg = new $A(new xi(.14, .2, .9, 8), ctx.mats.ferro);
    leg.position.set(x, y + .45, z), g.add(leg);
    const fm = new XB({
            color: new hA("#ffb347"),
            emissive: new hA("#ff7a1a"),
            emissiveIntensity: 3.4,
            roughness: 1
        }),
        fl = new $A(new xi(0, .38, .95, 7), fm);
    fl.position.set(x, y + 1.5, z), g.add(fl), ctx.lighting.sources.push({
        position: new Z(x, y + 1.6, z),
        distance: 14,
        seed: ctx.lighting.sources.length * 12.9898
    });
    const ph = Math.random() * 6;
    ctx.fx.anims.push((A, t) => {
        const s = 1 + Math.sin(performance.now() * .012 + ph) * .12 + Math.sin(performance.now() * .031 + ph) * .08;
        fl.scale.set(s, 1 + (s - 1) * 1.8, s)
    })
}

function ruinColumn(ctx, g, x, z, h, w = 3) {
    const m = new $A(mB(w, h, w, PC("muro")), ctx.mats.muro);
    return m.position.set(x, h / 2 - 20, z), m.rotation.y = Math.random() * 1.5, m.castShadow = !0, g.add(m), m
}

function noise2(x, z) {
    return Math.sin(x * .071) * Math.cos(z * .093) * .6 + Math.sin(x * .19 + z * .13) * .3 + Math.sin(z * .31 - x * .27) * .1
}

function smooth(a, b, x) {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t)
}
/* ---------------------------------- PARKOUR + ARENA DO MUTANTE ---------------------------------- */
function buildParkour(ctx, O) {
    const g = new Cg;
    g.name = "parkour";
    const P = (x, top, z, w, d, key) => pbox(ctx, g, O.x + x, O.y + top, O.z + z, w, 1.2, d, key || "degrau"),
        V = (x, y, z) => new Z(O.x + x, O.y + y, O.z + z),
        cps = [],
        spawns = [];
    P(0, 0, 0, 14, 14, "chao"), brazier(ctx, g, O.x + 5.5, O.y, O.z - 5.5), brazier(ctx, g, O.x - 5.5, O.y, O.z - 5.5), cps.push({
        pos: V(0, 0, 3),
        name: "Portão Norte"
    }), P(0, .5, 12.2, 5, 5);
    const pil = [
        [-1.5, 1.1, 17.6],
        [1.5, 1.7, 21.8],
        [-1.5, 2.3, 26],
        [1.5, 2.9, 30.2]
    ];
    for (const [x, t, z] of pil) P(x, t, z, 2.4, 2.4);
    P(0, 3.2, 34.6, 3.4, 3.4);
    const beam = P(0, 3.2, 45.1, 1.4, 15.8, "ferro");
    ctx.fx.blade(V(0, 3.2, 41), 3.6, 1.7, O.y + 3.2, ctx.mats.ferro), ctx.fx.blade(V(0, 3.2, 47.4), 3.6, -2.1, O.y + 3.2, ctx.mats.ferro), P(0, 3.2, 62.5, 16, 16, "chao"), brazier(ctx, g, O.x + 6.5, O.y + 3.2, O.z + 56), brazier(ctx, g, O.x - 6.5, O.y + 3.2, O.z + 56), cps.push({
        pos: V(0, 3.2, 57),
        name: "Terraço das Sentinelas"
    }), spawns.push({
        t: "soldier",
        p: V(-4, 3.2, 64)
    }, {
        t: "soldier",
        p: V(4, 3.2, 66)
    }, {
        t: "crawler",
        p: V(0, 3.2, 68.5)
    });
    for (let i = 0; i < 4; i++) {
        const x = i % 2 ? 1.4 : -1.4,
            top = 3.5 + .3 * i,
            z = 74 + 5.2 * i,
            tl = P(x, top, z, 3.2, 3.2, "ferro");
        ctx.fx.crumble(tl.mesh, tl.col, O.x + x, tl.mesh.position.y, O.z + z, 3.2, 3.2, O.y + top)
    }
    P(0, 4.4, 96, 6, 6), spawns.push({
        t: "crawler",
        p: V(-1.6, 4.4, 97)
    }, {
        t: "crawler",
        p: V(1.6, 4.4, 97.5)
    });
    const TC = {
        x: 0,
        z: 108.5
    };
    for (let k = 0; k < 8; k++) {
        const a = Math.PI + k * (Math.PI / 4),
            x = TC.x + 7 * Math.sin(a),
            z = TC.z + 7 * Math.cos(a);
        P(x, 5.3 + .9 * k, z, 3.4, 3.4), (k === 3 || k === 6) && spawns.push({
            t: "crawler",
            p: V(x, 5.3 + .9 * k, z)
        })
    }
    pcyl(ctx, g, O.x + TC.x, O.y + 12.5, O.z + TC.z, 5, 1.2, "chao"), brazier(ctx, g, O.x + 3.5, O.y + 12.5, O.z + 105.6), brazier(ctx, g, O.x - 3.5, O.y + 12.5, O.z + 105.6), cps.push({
        pos: V(0, 12.5, 106),
        name: "Cume da Torre"
    }), spawns.push({
        t: "brute",
        p: V(0, 12.5, 110.5)
    }, {
        t: "soldier",
        p: V(3, 12.5, 112)
    }), P(0, 12.5, 129.75, 2.2, 32.5, "ferro");
    for (const z of [121, 129, 137]) ctx.fx.blade(V(0, 12.5, z), 4.4, z === 129 ? -2.4 : 2, O.y + 12.5, ctx.mats.ferro);
    spawns.push({
        t: "crawler",
        p: V(-.5, 12.5, 142)
    }, {
        t: "crawler",
        p: V(.5, 12.5, 143.5)
    }, {
        t: "crawler",
        p: V(0, 12.5, 145)
    });
    const AC = {
            x: 0,
            z: 170
        },
        AR = 24,
        top = 12.5,
        floor = pcyl(ctx, g, O.x + AC.x, O.y + top, O.z + AC.z, AR, 1.4, "chao"),
        n = 30;
    for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2 + .05,
            zr = Math.cos(a),
            xr = Math.sin(a);
        if (zr < -.93) continue;
        const rr = AR - .8;
        pbox(ctx, g, O.x + AC.x + xr * rr, O.y + top + 1.3, O.z + AC.z + zr * rr, 5.2, 1.3, 1.5, "muro", a)
    }
    for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3 + Math.PI / 6,
            x = AC.x + Math.sin(a) * 15,
            z = AC.z + Math.cos(a) * 15,
            pc = pbox(ctx, g, O.x + x, O.y + top + 8, O.z + z, 2.6, 8, 2.6, "muro", a)
    }
    brazier(ctx, g, O.x - 4, O.y + top, O.z + 148.5), brazier(ctx, g, O.x + 4, O.y + top, O.z + 148.5);
    for (let k = 0; k < 18; k++) {
        const a = k / 18 * Math.PI * 2 + rnd(-.2, .2),
            r = rnd(34, 70),
            h = rnd(14, 38);
        ruinColumn(ctx, g, O.x + Math.sin(a) * r * 1.2, O.z + 85 + Math.cos(a) * r * 2.2, h, rnd(2.6, 5))
    }
    return {
        group: g,
        start: V(0, 0, 0),
        checkpoints: cps,
        spawns,
        arena: {
            center: V(AC.x, top, AC.z),
            radius: AR,
            spawn: V(0, top, AC.z + 12),
            enter: V(0, top, AC.z - 22)
        },
        killY: O.y - 11
    }
}
/* ---------------------------------- FLORESTA (duelo final) ---------------------------------- */
function buildForest(ctx, O) {
    const g = new Cg;
    g.name = "floresta";
    const R = 31,
        gh = (x, z) => {
            const r = Math.hypot(x, z),
                t = smooth(R - 1, 58, r);
            return t * (5 + 7 * noise2(x, z) + 3 * Math.sin(x * .17 + z * .11))
        },
        geo = new iD(230, 230, 120, 120);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position,
        cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
            z = pos.getZ(i),
            y = gh(x, z);
        pos.setY(i, y);
        const r = Math.hypot(x, z),
            n = noise2(x * 3, z * 3) * .5 + .5,
            dirt = 1 - smooth(8, 11.5, r),
            moss = smooth(30, 55, r);
        cols[i * 3] = .085 + n * .06 + dirt * .17 + moss * .02, cols[i * 3 + 1] = .15 + n * .09 + dirt * .06 - moss * .03, cols[i * 3 + 2] = .06 + n * .03 + dirt * .05
    }
    geo.setAttribute("color", new pos.constructor(cols, 3)), geo.computeVertexNormals();
    const gm = new XB({
            color: new hA("#ffffff"),
            roughness: .96,
            metalness: 0,
            vertexColors: !0
        }),
        ground = new $A(geo, gm);
    ground.receiveShadow = !0, ground.position.set(O.x, O.y, O.z), g.add(ground), ctx.phys.addStaticCylinder(new Z(O.x, O.y - .5, O.z), R, .5);
    const lm = (c, e = 0, ei = 0) => new XB({
            color: new hA(c),
            roughness: .92,
            metalness: 0,
            emissive: new hA(e || "#000000"),
            emissiveIntensity: ei
        }),
        trunkM = lm("#2b2118"),
        leafM = lm("#16301a"),
        leafM2 = lm("#1f3b1c"),
        pineM = lm("#10261a"),
        rockM = lm("#4a4d48"),
        grassM = lm("#2f5a22"),
        grassM2 = lm("#47702a"),
        bushM = lm("#1a3a1c"),
        fl1 = lm("#cfd9ff", "#9fb4ff", 1.6),
        fl2 = lm("#ffb0c8", "#ff7aa0", 1.1),
        stoneM = ctx.mats.rocha,
        wy = (x, z) => O.y + gh(x, z),
        rn = (a, b) => rnd(a, b),
        NB = 64,
        trunkG = new xi(1.1, 1.5, 15, 10),
        canG = new Ho(5.2, 10, 8);
    for (let i = 0; i < NB; i++) {
        const a = i / NB * Math.PI * 2;
        ctx.phys.addStaticCylinder(new Z(O.x + Math.sin(a) * (R + .6), O.y + 6, O.z + Math.cos(a) * (R + .6)), 1.15, 6)
    }
    g.add(inst(trunkG, trunkM, NB, i => {
        const a = i / NB * Math.PI * 2;
        return mxf(O.x + Math.sin(a) * (R + .6), wy(Math.sin(a) * (R + .6), Math.cos(a) * (R + .6)) + 6.5, O.z + Math.cos(a) * (R + .6), 1, 1, 1)
    }, !0)), g.add(inst(canG, leafM, NB, i => {
        const a = i / NB * Math.PI * 2;
        return mxf(O.x + Math.sin(a) * (R + .3), wy(Math.sin(a) * R, Math.cos(a) * R) + 15 + rn(-1, 2), O.z + Math.cos(a) * (R + .3), 1.15, .8, 1.15)
    }, !0));
    const NP = 320,
        pp = [];
    for (let i = 0; i < NP; i++) {
        const a = rn(0, 6.283),
            r = rn(R + 4, 92);
        pp.push({
            x: Math.sin(a) * r,
            z: Math.cos(a) * r,
            s: rn(.8, 1.7)
        })
    }
    g.add(inst(new xi(.3, .5, 8, 6), trunkM, NP, i => mxf(O.x + pp[i].x, wy(pp[i].x, pp[i].z) + 4 * pp[i].s, O.z + pp[i].z, pp[i].s, pp[i].s, pp[i].s), !0));
    for (let L = 0; L < 3; L++) g.add(inst(new xi(0, 2.9 - L * .7, 5.2, 8), L === 1 ? leafM2 : pineM, NP, i => mxf(O.x + pp[i].x, wy(pp[i].x, pp[i].z) + (5.2 + L * 2.8) * pp[i].s, O.z + pp[i].z, pp[i].s, pp[i].s, pp[i].s), !0));
    const NG = 5200,
        gp = [];
    for (let i = 0; i < NG; i++) {
        const a = rn(0, 6.283),
            r = Math.sqrt(rn(30, R * R - 2));
        gp.push({
            x: Math.sin(a) * r,
            z: Math.cos(a) * r,
            s: rn(.7, 1.6),
            a: rn(0, 6.28)
        })
    }
    const bladeG = new xi(0, .05, .8, 3);
    bladeG.translate(0, .4, 0), g.add(inst(bladeG, grassM, NG, i => mxf(O.x + gp[i].x, O.y, O.z + gp[i].z, 1, gp[i].s, 1, gp[i].a, rn(-.2, .2), rn(-.2, .2)))), g.add(inst(bladeG, grassM2, 2600, i => mxf(O.x + gp[i].x + .1, O.y, O.z + gp[i].z + .1, 1.3, gp[i].s * 1.3, 1.3, gp[i].a + 1, rn(-.3, .3), rn(-.3, .3))));
    const NBu = 110,
        bp = [];
    for (let i = 0; i < NBu; i++) {
        const a = rn(0, 6.283),
            r = Math.sqrt(rn(120, R * R - 4));
        bp.push({
            x: Math.sin(a) * r,
            z: Math.cos(a) * r,
            s: rn(.7, 1.5)
        })
    }
    g.add(inst(new Ho(1, 8, 6), bushM, NBu, i => mxf(O.x + bp[i].x, O.y + .35 * bp[i].s, O.z + bp[i].z, bp[i].s * 1.2, bp[i].s * .75, bp[i].s * 1.2), !0));
    const NF = 260,
        fp = [];
    for (let i = 0; i < NF; i++) {
        const a = rn(0, 6.283),
            r = Math.sqrt(rn(80, R * R - 4));
        fp.push({
            x: Math.sin(a) * r,
            z: Math.cos(a) * r
        })
    }
    g.add(inst(new Ho(.07, 5, 4), fl1, NF, i => mxf(O.x + fp[i].x, O.y + .38, O.z + fp[i].z, 1, 1, 1))), g.add(inst(new Ho(.07, 5, 4), fl2, NF, i => mxf(O.x + fp[i].x + .6, O.y + .3, O.z + fp[i].z - .4, 1, 1, 1)));
    const NR = 60,
        rp = [];
    for (let i = 0; i < NR; i++) {
        const a = rn(0, 6.283),
            r = rn(12, 88);
        rp.push({
            x: Math.sin(a) * r,
            z: Math.cos(a) * r,
            s: rn(.5, 2.2)
        })
    }
    g.add(inst(new Ho(1, 7, 5), rockM, NR, i => mxf(O.x + rp[i].x, wy(rp[i].x, rp[i].z) + .2 * rp[i].s, O.z + rp[i].z, rp[i].s, rp[i].s * .6, rp[i].s * .9, rn(0, 6)), !0));
    for (let k = 0; k < 10; k++) {
        const a = k / 10 * Math.PI * 2 + .3,
            x = Math.sin(a) * 25,
            z = Math.cos(a) * 25,
            st = pbox(ctx, g, O.x + x, O.y + 3.6 + rn(-.4, .3), O.z + z, 1.5, 3.6, .9, "rocha", a),
            rune = new $A(new lC(.5, 1.3, .05), lm("#1c2a40", "#5a9cff", 2.2));
        rune.position.set(O.x + x - Math.sin(a) * .5, O.y + 2, O.z + z - Math.cos(a) * .5), rune.rotation.y = a, g.add(rune)
    }
    const red = lm("#7a1c14", "#401008", .3),
        tz = O.z - 27,
        t1 = new $A(new lC(1, 8, 1), red),
        t2 = new $A(new lC(1, 8, 1), red),
        t3 = new $A(new lC(12, .9, 1.2), red),
        t4 = new $A(new lC(10, .6, .9), red);
    t1.position.set(O.x - 4.3, O.y + 4, tz), t2.position.set(O.x + 4.3, O.y + 4, tz), t3.position.set(O.x, O.y + 8.2, tz), t4.position.set(O.x, O.y + 6.6, tz);
    for (const m of [t1, t2, t3, t4]) m.castShadow = !0, g.add(m);
    ctx.phys.addStaticCylinder(new Z(O.x - 4.3, O.y + 4, tz), .6, 4), ctx.phys.addStaticCylinder(new Z(O.x + 4.3, O.y + 4, tz), .6, 4);
    for (let k = 0; k < 6; k++) {
        const a = k / 6 * Math.PI * 2 + .5,
            x = O.x + Math.sin(a) * 19,
            z = O.z + Math.cos(a) * 19,
            base = new $A(new lC(.9, 1.1, .9), stoneM),
            win = new $A(new lC(.6, .55, .6), lm("#3a2a10", "#ffb14a", 3)),
            cap = new $A(new lC(1.3, .3, 1.3), stoneM);
        base.position.set(x, O.y + .55, z), win.position.set(x, O.y + 1.4, z), cap.position.set(x, O.y + 1.8, z), g.add(base, win, cap), ctx.lighting.sources.push({
            position: new Z(x, O.y + 1.5, z),
            distance: 16,
            seed: ctx.lighting.sources.length * 12.9898
        })
    }
    const NFF = 90,
        ffM = lm("#d8ff9a", "#b8ff60", 4),
        ff = inst(new Ho(.06, 5, 4), ffM, NFF, () => mxf(0, -50, 0, 1, 1, 1)),
        fd = [];
    for (let i = 0; i < NFF; i++) fd.push({
        x: rn(-28, 28),
        y: rn(.6, 4),
        z: rn(-28, 28),
        p: rn(0, 6.28),
        s: rn(.3, .9)
    });
    g.add(ff);
    const NL = 140,
        lf = lm("#a0381a", "#401005", .4),
        lv = inst(new lC(.16, .015, .1), lf, NL, () => mxf(0, -50, 0, 1, 1, 1)),
        ld = [];
    for (let i = 0; i < NL; i++) ld.push({
        x: rn(-30, 30),
        y: rn(0, 14),
        z: rn(-30, 30),
        p: rn(0, 6.28)
    });
    g.add(lv), ctx.fx.anims.push((A, t) => {
        const T = performance.now() * .001;
        for (let i = 0; i < NFF; i++) {
            const d = fd[i];
            ff.setMatrixAt(i, mxf(O.x + d.x + Math.sin(T * d.s + d.p) * 1.5, O.y + d.y + Math.sin(T * d.s * 1.7 + d.p) * .5, O.z + d.z + Math.cos(T * d.s + d.p) * 1.5, 1, 1, 1))
        }
        ff.instanceMatrix.needsUpdate = !0;
        for (let i = 0; i < NL; i++) {
            const d = ld[i];
            d.y -= A * (.7 + Math.sin(d.p) * .2), d.x += A * .5, d.y < 0 && (d.y = rn(10, 15), d.x = rn(-30, 30), d.z = rn(-30, 30)), lv.setMatrixAt(i, mxf(O.x + d.x + Math.sin(T + d.p) * .8, O.y + d.y, O.z + d.z, 1, 1, 1, T * 2 + d.p, T + d.p))
        }
        lv.instanceMatrix.needsUpdate = !0
    });
    return {
        group: g,
        start: new Z(O.x, O.y, O.z - 22),
        rivalPos: new Z(O.x, O.y, O.z + 10),
        center: new Z(O.x, O.y, O.z),
        killY: O.y - 11
    }
}
