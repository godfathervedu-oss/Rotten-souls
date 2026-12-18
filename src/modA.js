/* ============ ROTTEN SOULS — EXPANSÃO A: utilitários, interface, efeitos ============ */
const rnd = (a, b) => a + Math.random() * (b - a);
const hdist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const MU = {
    ui: null
};

function modUI() {
    if (MU.ui) return MU.ui;
    const css = document.createElement("style");
    css.textContent = `
#mod-dlg{position:fixed;left:50%;bottom:8vh;transform:translateX(-50%);width:min(780px,92vw);padding:18px 28px 20px;background:linear-gradient(180deg,rgba(8,9,12,.80),rgba(6,7,10,.94));border:1px solid rgba(200,170,120,.38);color:#e8e0cf;font-family:Georgia,'Times New Roman',serif;z-index:60;opacity:0;pointer-events:none;transition:opacity .35s;box-shadow:0 0 60px rgba(0,0,0,.7)}
#mod-dlg.on{opacity:1;pointer-events:auto}
#mod-dlg .who{font-variant:small-caps;letter-spacing:.2em;color:#d9b26b;font-size:15px;margin-bottom:8px}
#mod-dlg .txt{font-size:20px;line-height:1.55;min-height:3.1em}
#mod-dlg .hint{position:absolute;right:14px;bottom:6px;font-size:10px;opacity:.45;letter-spacing:.16em}
#mod-fade{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .9s;z-index:55}
#mod-flask{position:fixed;left:26px;bottom:92px;color:#e8d8b0;font:600 13px Georgia,serif;letter-spacing:.14em;z-index:20;text-shadow:0 1px 4px #000;display:none;pointer-events:none}
#mod-flask b{color:#ffb060;font-size:18px}
#mod-title{position:fixed;left:0;right:0;top:32%;text-align:center;color:#e8d8b0;font:italic 40px Georgia,serif;letter-spacing:.22em;opacity:0;transition:opacity 1.1s;z-index:54;pointer-events:none;text-shadow:0 2px 24px #000}
#mod-title small{display:block;font-size:15px;letter-spacing:.35em;opacity:.7;margin-top:10px;font-style:normal}
#mod-title.on{opacity:1}
body.touch #mod-flask{bottom:150px;left:14px}
`;
    document.head.appendChild(css);
    const mk = (id, html = "") => {
        const e = document.createElement("div");
        return e.id = id, e.innerHTML = html, document.body.appendChild(e), e
    };
    const dlg = mk("mod-dlg", '<div class="who"></div><div class="txt"></div><div class="hint">ENTER · CLIQUE</div>'),
        fade = mk("mod-fade"),
        flask = mk("mod-flask"),
        title = mk("mod-title"),
        who = dlg.querySelector(".who"),
        txt = dlg.querySelector(".txt");
    let busy = !1;
    const ui = {
        say(lines) {
            return new Promise(res => {
                if (busy) {
                    res();
                    return
                }
                busy = !0;
                let i = 0,
                    pos = 0,
                    full = "",
                    typing = !1,
                    t1 = 0,
                    t2 = 0;
                const finish = () => {
                        clearTimeout(t1), clearTimeout(t2), window.removeEventListener("keydown", onKey, !0), window.removeEventListener("pointerdown", onPtr, !0), dlg.classList.remove("on"), busy = !1, res()
                    },
                    holdAuto = () => {
                        t2 = setTimeout(next, 1700 + full.length * 42)
                    },
                    tick = () => {
                        if (!typing) return;
                        pos += 2, txt.textContent = full.slice(0, pos), pos >= full.length ? (typing = !1, holdAuto()) : t1 = setTimeout(tick, 24)
                    },
                    show = () => {
                        const L = lines[i];
                        who.textContent = L.who || "", full = L.t, pos = 0, typing = !0, txt.textContent = "", dlg.classList.add("on"), tick()
                    },
                    next = () => {
                        if (clearTimeout(t1), clearTimeout(t2), typing) {
                            typing = !1, txt.textContent = full, holdAuto();
                            return
                        }
                        i++, i >= lines.length ? finish() : show()
                    },
                    onKey = e => {
                        (e.code === "Enter" || e.code === "Space" || e.code === "KeyE" || e.code === "NumpadEnter") && (e.preventDefault(), e.stopPropagation(), e.repeat || next())
                    },
                    onPtr = e => {
                        e.stopPropagation(), e.preventDefault(), next()
                    };
                window.addEventListener("keydown", onKey, !0), window.addEventListener("pointerdown", onPtr, !0), show()
            })
        },
        get talking() {
            return busy
        },
        fade(to, ms = 900) {
            return fade.style.transitionDuration = ms + "ms", fade.style.opacity = String(to), new Promise(r => setTimeout(r, ms))
        },
        title(t, sub = "", ms = 3400) {
            return title.innerHTML = t + (sub ? `<small>${sub}</small>` : ""), title.classList.add("on"), new Promise(r => setTimeout(() => {
                title.classList.remove("on"), setTimeout(r, 1000)
            }, ms))
        },
        setFlasks(n, max) {
            flask.style.display = "block", flask.innerHTML = `FRASCOS <b>${n}</b> / ${max} &nbsp;·&nbsp; [H]`
        },
        hideFlasks() {
            flask.style.display = "none"
        }
    };
    return MU.ui = ui, ui
}
/* ----------- efeitos: ondas de choque, projéteis, perigos de fase ----------- */
class Fx {
    constructor(scene, P, cam) {
        this.scene = scene, this.P = P, this.cam = cam, this.waves = [], this.shots = [], this.blades = [], this.crumbles = [], this.anims = [], this.groundY = 0, this.ringGeo = new ly(.9, 1, 64), this.ringGeo.rotateX(-Math.PI / 2), this.rockGeo = new Ho(.55, 14, 10), this.rockMat = new XB({
            color: new hA("#5a5148"),
            roughness: .9,
            metalness: .1,
            emissive: new hA("#ff5a10"),
            emissiveIntensity: 1
        }), this.onImpact = null
    }
    wave(pos, max, speed, dmg, knock, color = "#ff8a3a") {
        const m = new XB({
                color: new hA(color),
                emissive: new hA(color),
                emissiveIntensity: 3,
                transparent: !0,
                opacity: .85,
                depthWrite: !1,
                side: hC
            }),
            mesh = new $A(this.ringGeo, m);
        mesh.position.set(pos.x, pos.y + .08, pos.z), mesh.scale.setScalar(.4), this.scene.add(mesh), this.waves.push({
            mesh,
            m,
            pos: pos.clone(),
            r: .4,
            max,
            speed,
            dmg,
            knock,
            hit: !dmg
        }), this.onImpact?.(dmg ? .9 : .35)
    }
    shot(from, target, speed, dmg, knock) {
        const mesh = new $A(this.rockGeo, this.rockMat);
        mesh.castShadow = !0, mesh.position.copy(from), mesh.scale.set(1, .85, 1.15), this.scene.add(mesh);
        const d = Math.max(.5, from.distanceTo(target) / speed),
            vel = new Z((target.x - from.x) / d, (target.y - from.y) / d + .5 * 22 * d, (target.z - from.z) / d);
        this.shots.push({
            mesh,
            vel,
            dmg,
            knock,
            life: 5
        })
    }
    blade(center, len, speed, baseY, mat) {
        const g = new Cg,
            bar = new $A(new lC(len, .32, .5), mat);
        bar.position.y = .4, bar.castShadow = !0, g.add(bar);
        const hub = new $A(new xi(.38, .38, .9, 10), mat);
        hub.position.y = .45, g.add(hub), g.position.set(center.x, baseY, center.z), this.scene.add(g), this.blades.push({
            g,
            center: center.clone(),
            len,
            speed,
            baseY,
            ang: Math.random() * 6.28
        })
    }
    crumble(mesh, col, x, y, z, w, d, top) {
        this.crumbles.push({
            mesh,
            col,
            base: new Z(x, y, z),
            w,
            d,
            top,
            st: 0,
            t: 0
        })
    }
    setEnabled(col, on) {
        try {
            col.setEnabled(on)
        } catch (e) {}
    }
    update(A) {
        const P = this.P,
            pp = P.object.position;
        for (let i = this.waves.length - 1; i >= 0; i--) {
            const w = this.waves[i];
            if (w.r += w.speed * A, w.mesh.scale.setScalar(w.r), w.m.opacity = Math.max(0, .85 * (1 - w.r / w.max)), !w.hit && P.alive) {
                const d = hdist(pp, w.pos);
                Math.abs(d - w.r) < 1 && pp.y - w.pos.y < .75 && (w.hit = !0, P.takeHit(w.dmg, new Z(w.pos.x, 0, w.pos.z), w.knock, 1.2))
            }
            w.r >= w.max && (this.scene.remove(w.mesh), w.m.dispose(), this.waves.splice(i, 1))
        }
        for (let i = this.shots.length - 1; i >= 0; i--) {
            const s = this.shots[i];
            s.life -= A, s.vel.y -= 22 * A, s.mesh.position.addScaledVector(s.vel, A), s.mesh.rotation.x += 5 * A, s.mesh.rotation.z += 3 * A;
            const hc = P.hitCenter;
            let boom = s.life <= 0 || s.mesh.position.y < this.groundY + .3;
            if (!boom && P.alive && s.mesh.position.distanceTo(hc) < 1.15 && (P.takeHit(s.dmg, s.mesh.position, s.knock, 1), boom = !0), boom) {
                this.wave(new Z(s.mesh.position.x, this.groundY, s.mesh.position.z), 3, 9, 0, 0, "#ffb070"), this.scene.remove(s.mesh), this.shots.splice(i, 1)
            }
        }
        for (const b of this.blades) {
            b.ang += b.speed * A, b.g.rotation.y = b.ang;
            const dx = pp.x - b.center.x,
                dz = pp.z - b.center.z,
                c = Math.cos(b.ang),
                s = Math.sin(b.ang),
                lx = dx * c - dz * s,
                lz = dx * s + dz * c,
                fy = pp.y - b.baseY;
            P.alive && Math.abs(lx) < b.len / 2 + .3 && Math.abs(lz) < .6 && fy < .8 && fy > -.6 && P.takeHit(20, new Z(b.center.x, 0, b.center.z), 9, 1.3)
        }
        for (const c of this.crumbles) {
            const dx = Math.abs(pp.x - c.base.x),
                dz = Math.abs(pp.z - c.base.z),
                fy = pp.y - c.top;
            if (c.st === 0) {
                dx < c.w / 2 && dz < c.d / 2 && fy > -.3 && fy < .7 && (c.st = 1, c.t = .75)
            } else if (c.st === 1) c.t -= A, c.mesh.position.set(c.base.x + (Math.random() - .5) * .07, c.base.y, c.base.z + (Math.random() - .5) * .07), c.t <= 0 && (c.st = 2, c.t = 0, this.setEnabled(c.col, !1));
            else if (c.st === 2) c.t += A, c.mesh.position.y = c.base.y - 8 * c.t * c.t, c.t > 4.5 && (c.st = 0, c.mesh.position.copy(c.base), this.setEnabled(c.col, !0))
        }
        for (const a of this.anims) a(A)
    }
    clear() {
        for (const w of this.waves) this.scene.remove(w.mesh);
        for (const s of this.shots) this.scene.remove(s.mesh);
        this.waves.length = 0, this.shots.length = 0
    }
}
