function _M(Q) {
    Q.offsetWidth
}

function Qg(Q) {
    const A = document.querySelector(Q);
    if (!A) throw new Error(`elemento ausente no HTML: ${Q}`);
    return A
}
class Jc {
    constructor(A) {
        this.root = A, this.fill = A.querySelector("b"), this.trail = A.querySelector("i"), this.set(1)
    }
    root;
    fill;
    trail;
    value = 1;
    set(A) {
        const I = Math.max(0, Math.min(1, A));
        this.value = I, this.fill.style.transform = `scaleX(${I})`, this.trail.style.transform = `scaleX(${I})`
    }
    damage(A) {
        const I = Math.max(0, Math.min(1, A)),
            g = this.value;
        this.value = I, this.fill.style.transform = `scaleX(${I})`, I < g ? (_M(this.root), this.trail.style.transform = `scaleX(${I})`) : this.trail.style.transform = `scaleX(${I})`
    }
    addClass(A) {
        this.root.classList.add(A)
    }
    removeClass(A) {
        this.root.classList.remove(A)
    }
}
class hT {
    root = Qg("#hud");
    health = new Jc(Qg(".bar-health"));
    stamina = new Jc(Qg(".bar-stamina"));
    bossRoot = Qg("#hud-boss");
    bossBar = new Jc(Qg(".bar-boss"));
    bossName = Qg(".boss-name");
    lockon = Qg("#lockon");
    hint = Qg("#hint");
    death = Qg("#overlay-death");
    victory = Qg("#overlay-victory");
    areaTitle = Qg("#overlay-area");
    loading = Qg("#loading");
    loadingBar = Qg(".loading-bar i");
    loadingStatus = Qg("#loading-status");
    startGate = Qg("#start-gate");
    threshold = Qg("#threshold");
    hintTimer = 0;
    show() {
        this.root.classList.add("visible")
    }
    hide() {
        this.root.classList.remove("visible")
    }
    setHealth(A) {
        this.health.damage(A)
    }
    setStamina(A, I) {
        this.stamina.set(A), I ? this.stamina.addClass("spent") : this.stamina.removeClass("spent")
    }
    showBoss(A) {
        this.bossName.textContent = A, this.bossRoot.classList.remove("hidden")
    }
    hideBoss() {
        this.bossRoot.classList.add("hidden")
    }
    setBossHealth(A, I) {
        this.bossBar.damage(A), I ? this.bossBar.addClass("phase-two") : this.bossBar.removeClass("phase-two")
    }
    setLockOn(A) {
        if (!A) {
            this.lockon.classList.add("hidden");
            return
        }
        this.lockon.classList.remove("hidden"), this.lockon.style.transform = `translate(${A.x}px, ${A.y}px)`
    }
    showHint(A, I = 3) {
        this.hint.textContent = A, this.hint.classList.add("visible"), this.hintTimer = I
    }
    update(A) {
        this.hintTimer > 0 && (this.hintTimer -= A, this.hintTimer <= 0 && this.hint.classList.remove("visible"))
    }
    showDeath() {
        this.death.classList.remove("hidden"), _M(this.death), this.death.classList.add("showing")
    }
    hideDeath() {
        this.death.classList.remove("showing"), window.setTimeout(() => this.death.classList.add("hidden"), 900)
    }
    showVictory() {
        this.victory.classList.remove("hidden"), _M(this.victory), this.victory.classList.add("showing")
    }
    showAreaTitle(A = 4) {
        this.areaTitle.classList.remove("hidden"), _M(this.areaTitle), this.areaTitle.classList.add("showing"), window.setTimeout(() => {
            this.areaTitle.classList.remove("showing"), window.setTimeout(() => this.areaTitle.classList.add("hidden"), 1300)
        }, A * 1e3)
    }
    setLoading(A, I) {
        A >= 0 && (this.loadingBar.style.width = `${Math.round(A*100)}%`), I && (this.loadingStatus.textContent = I)
    }
    finishLoading() {
        this.loadingBar.style.width = "100%", this.loading.classList.add("gone"), window.setTimeout(() => this.loading.classList.add("hidden"), 900), this.threshold.classList.remove("hidden")
    }
    onThreshold(A) {
        const I = () => {
            this.threshold.classList.contains("hidden") || (A(), this.threshold.classList.add("gone"), window.setTimeout(() => this.threshold.classList.add("hidden"), 700), this.startGate.classList.remove("hidden"))
        };
        this.threshold.addEventListener("click", I), window.addEventListener("keydown", g => {
            (g.key === "Enter" || g.code === "Space") && I()
        })
    }
    onStart(A) {
        Qg("#start-button").addEventListener("click", () => {
            this.startGate.classList.add("gone"), window.setTimeout(() => this.startGate.classList.add("hidden"), 900), A()
        })
    }
}

function yT(Q) {
    Qg("#renderer-badge").textContent = Q
}
const de = ["alto", "medio", "baixo"],
    tT = {
        alto: {
            level: "alto",
            maxPixelRatio: 1.5,
            minScale: .62,
            ao: !0,
            aoSamples: 10,
            shadowMapSize: 1536,
            shadowType: Al,
            brazierLights: 1 / 0
        },
        medio: {
            level: "medio",
            maxPixelRatio: 1.25,
            minScale: .55,
            ao: !0,
            aoSamples: 6,
            shadowMapSize: 1024,
            shadowType: Al,
            brazierLights: 8
        },
        baixo: {
            level: "baixo",
            maxPixelRatio: 1,
            minScale: .5,
            ao: !1,
            aoSamples: 0,
            shadowMapSize: 1024,
            shadowType: Th,
            brazierLights: 6
        }
    },
    pb = "rotten-souls:qualidade";

function pY(Q) {
    return Q !== null && de.includes(Q)
}

function GT() {
    const Q = new URLSearchParams(window.location.search).get("qualidade");
    if (pY(Q)) return {
        level: Q,
        auto: !1
    };
    try {
        const I = window.localStorage.getItem(pb);
        if (pY(I)) return {
            level: I,
            auto: !1
        }
    } catch {}
    return {
        level: window.matchMedia?.("(pointer: coarse)").matches ? "medio" : "alto",
        auto: !0
    }
}

function jT(Q) {
    try {
        window.localStorage.setItem(pb, Q)
    } catch {}
}
const YT = 3,
    KY = 5,
    dT = 1.4,
    aT = 100;
class mT {
    overBudget = 0;
    settle = KY;
    smoothed = 0;
    listeners = [];
    level;
    auto;
    constructor(A = GT()) {
        this.level = A.level, this.auto = A.auto
    }
    get profile() {
        return tT[this.level]
    }
    onChange(A) {
        this.listeners.push(A)
    }
    choose(A) {
        this.auto = !1, jT(A), this.set(A)
    }
    update(A, I, g) {
        if (!this.auto || this.level === "baixo") return;
        if (this.settle > 0) {
            this.settle -= A;
            return
        }
        const C = Math.min(I, aT);
        this.smoothed = this.smoothed === 0 ? C : this.smoothed + (C - this.smoothed) * .08, this.smoothed > g * dT ? (this.overBudget += A, this.overBudget >= YT && (this.overBudget = 0, this.settle = KY, this.set(de[de.indexOf(this.level) + 1]))) : this.overBudget = 0
    }
    set(A) {
        if (A !== this.level) {
            this.level = A, this.smoothed = 0, this.overBudget = 0, console.info(`[qualidade] ${A}${this.auto?" (automático)":""}`);
            for (const I of this.listeners) I(this.profile, this.auto)
        }
    }
}
const ZT = new Set(["Enter", "NumpadEnter", "Escape"]);
class ST {
    constructor(A, I, g) {
        this.onPause = A, this.onResume = I, this.onQuality = g, this.root = document.querySelector("#pause-menu"), this.resumeButton = document.querySelector("#pause-resume"), this.resumeButton.addEventListener("click", () => this.close()), this.qualityAuto = document.querySelector("#pause-quality-auto");
        for (const C of de) {
            const i = this.root.querySelector(`[data-quality="${C}"]`);
            i.addEventListener("click", () => this.onQuality(C)), this.qualityButtons.set(C, i)
        }
        window.addEventListener("keydown", this.onKeyDown)
    }
    onPause;
    onResume;
    onQuality;
    root;
    resumeButton;
    qualityButtons = new Map;
    qualityAuto;
    aberto = !1;
    armado = !1;
    setQuality(A, I) {
        for (const [g, C] of this.qualityButtons) C.setAttribute("aria-pressed", String(g === A));
        this.qualityAuto.hidden = !I
    }
    get open() {
        return this.aberto
    }
    arm() {
        this.armado = !0
    }
    onKeyDown = A => {
        !this.armado || A.repeat || !ZT.has(A.code) || (A.preventDefault(), this.aberto ? this.close() : this.show())
    };
    show() {
        this.aberto || (this.aberto = !0, this.root.classList.remove("hidden"), window.setTimeout(() => {
            this.aberto && this.resumeButton.focus()
        }, 420), this.onPause())
    }
    close() {
        this.aberto && (this.aberto = !1, this.resumeButton.blur(), this.root.classList.add("saindo"), window.setTimeout(() => {
            this.root.classList.add("hidden"), this.root.classList.remove("saindo")
        }, 260), this.onResume())
    }
}
const FT = .85,
    WY = "assets/audio/swings",
    HY = "assets/audio/cues",
    NT = 3.8,
    bT = 26;

function UT() {
    try {
        const Q = new URLSearchParams(window.location.search);
        return Q.has("mudo") || Q.has("mute")
    } catch {
        return !1
    }
}

function XT(Q) {
    return typeof OfflineAudioContext < "u" && Q instanceof OfflineAudioContext
}
class RT {
    context = null;
    buses = null;
    noise = null;
    ambientSource = null;
    musicNodes = [];
    musicFilters = [];
    musicPulse = 0;
    musicBeatMs = 2300;
    musicTimer = null;
    started = !1;
    swings = [];
    lastSwing = -1;
    cues = new Map;
    cuesPromise = null;
    braziers = [];
    brazierTimer = null;
    gateNodes = [];
    listener = {
        x: 0,
        y: 1.6,
        z: 0
    };
    bossStrideDistance = 0;
    bossLast = null;
    exhausted = !1;
    ensureContext() {
        if (this.context) return this.context;
        const A = window.AudioContext ?? window.webkitAudioContext;
        if (!A) return null;
        const I = new A;
        this.context = I;
        const g = I.createGain();
        return g.gain.value = UT() && !XT(I) ? 0 : FT, g.connect(I.destination), this.buses = {
            sfx: nc(I, g, .9),
            ambient: nc(I, g, .168),
            music: nc(I, g, .5)
        }, this.noise = VT(I, 2.5), this.loadCues(I), I
    }
    start() {
        if (this.started) return;
        const A = this.ensureContext();
        A && (this.started = !0, this.startAmbient(), this.loadSwings(A), A.resume())
    }
    get enabled() {
        return this.context !== null
    }
    setBusLevel(A, I) {
        this.buses && (this.buses[A].gain.value = I)
    }
    placeWorld(A) {
        A.braziers && (this.braziers = A.braziers.map(I => ({
            x: I.x,
            y: I.y,
            z: I.z
        })), this.scheduleCrackle()), A.gate && this.startGateHum(A.gate)
    }
    setListener(A) {
        const I = this.context;
        if (!I) return;
        const {
            position: g,
            matrixWorld: C
        } = A;
        this.listener = {
            x: g.x,
            y: g.y,
            z: g.z
        };
        const i = C.elements,
            B = [-i[8], -i[9], -i[10]],
            E = [i[4], i[5], i[6]],
            w = I.listener;
        w.positionX && w.forwardX ? (w.positionX.value = g.x, w.positionY.value = g.y, w.positionZ.value = g.z, w.forwardX.value = B[0], w.forwardY.value = B[1], w.forwardZ.value = B[2], w.upX.value = E[0], w.upY.value = E[1], w.upZ.value = E[2]) : (w.setPosition?.(g.x, g.y, g.z), w.setOrientation?.(B[0], B[1], B[2], E[0], E[1], E[2]))
    }
    dispose() {
        this.stopBossMusic(), this.brazierTimer !== null && window.clearTimeout(this.brazierTimer), this.brazierTimer = null, fY(this.gateNodes), this.ambientSource?.stop(), this.context?.close(), this.context = null
    }
    async loadSwings(A) {
        try {
            const I = await fetch(aB(`${WY}/manifest.json`));
            if (!I.ok) return;
            const C = (await I.json()).amostras ?? [];
            if (C.length === 0) return;
            const i = await Promise.all(C.map(async ({
                arquivo: B
            }) => {
                const E = await fetch(aB(`${WY}/${B}`));
                if (!E.ok) throw new Error(B);
                return A.decodeAudioData(await E.arrayBuffer())
            }));
            this.swings = i
        } catch {}
    }
    loadCues(A) {
        return this.cuesPromise ? this.cuesPromise : (this.cuesPromise = (async () => {
            try {
                const I = await fetch(aB(`${HY}/manifest.json`));
                if (!I.ok) return;
                const g = await I.json(),
                    C = Object.entries(g.cues ?? {});
                await Promise.all(C.map(async ([i, B]) => {
                    try {
                        const E = await fetch(aB(`${HY}/${B.arquivo}`));
                        if (!E.ok) return;
                        this.cues.set(i, await A.decodeAudioData(await E.arrayBuffer()))
                    } catch {}
                }))
            } catch {}
        })(), this.cuesPromise)
    }
    playCue(A, I, g) {
        const {
            context: C,
            buses: i
        } = this, B = this.cues.get(A);
        if (!C || !i || !B) return !1;
        const E = C.createBufferSource();
        E.buffer = B;
        const w = C.createGain();
        return w.gain.value = I, E.connect(w).connect(g ?? i.music), E.start(C.currentTime), !0
    }
    uiConfirm() {
        const {
            context: A,
            buses: I,
            noise: g
        } = this;
        if (!A || !I || !g) return;
        const C = A.currentTime;
        for (const [o, s, M] of [
                [196, .2, 2.2],
                [293, .12, 1.8],
                [431, .07, 1.4],
                [622, .04, 1]
            ]) {
            const l = A.createOscillator();
            l.type = "sine", l.frequency.setValueAtTime(o, C), l.frequency.linearRampToValueAtTime(o * .995, C + M);
            const e = A.createGain();
            e.gain.setValueAtTime(0, C), e.gain.linearRampToValueAtTime(s, C + .004), e.gain.exponentialRampToValueAtTime(1e-4, C + M), l.connect(e).connect(I.sfx), l.start(C), l.stop(C + M + .05)
        }
        const i = A.createOscillator();
        i.type = "sine", i.frequency.setValueAtTime(96, C), i.frequency.exponentialRampToValueAtTime(44, C + .4);
        const B = A.createGain();
        B.gain.setValueAtTime(.34, C), B.gain.exponentialRampToValueAtTime(1e-4, C + .55), i.connect(B).connect(I.sfx), i.start(C), i.stop(C + .6);
        const E = A.createBufferSource();
        E.buffer = g;
        const w = A.createBiquadFilter();
        w.type = "bandpass", w.frequency.value = 2600, w.Q.value = .9;
        const D = A.createGain();
        D.gain.setValueAtTime(.16, C), D.gain.exponentialRampToValueAtTime(1e-4, C + .12), E.connect(w).connect(D).connect(I.sfx), E.start(C, Math.random() * 2), E.stop(C + .16)
    }
    pauseToggle(A) {
        const {
            context: I,
            buses: g,
            noise: C
        } = this;
        if (!I || !g || !C) return;
        const i = I.currentTime,
            B = A ? 190 : 124,
            E = A ? 124 : 190,
            w = I.createOscillator();
        w.type = "sine", w.frequency.setValueAtTime(B, i), w.frequency.exponentialRampToValueAtTime(E, i + .17);
        const D = I.createGain();
        D.gain.setValueAtTime(0, i), D.gain.linearRampToValueAtTime(.075, i + .03), D.gain.exponentialRampToValueAtTime(1e-4, i + .3), w.connect(D).connect(g.sfx), w.start(i), w.stop(i + .34);
        const o = I.createBufferSource();
        o.buffer = C, o.playbackRate.value = .7;
        const s = I.createBiquadFilter();
        s.type = "lowpass", s.frequency.setValueAtTime(A ? 1100 : 520, i), s.frequency.exponentialRampToValueAtTime(A ? 480 : 1200, i + .2);
        const M = I.createGain();
        M.gain.setValueAtTime(0, i), M.gain.linearRampToValueAtTime(.055, i + .035), M.gain.exponentialRampToValueAtTime(1e-4, i + .26), o.connect(s).connect(M).connect(g.sfx), o.start(i, Math.random() * 2), o.stop(i + .3)
    }
    startAmbient() {
        const {
            context: A,
            buses: I,
            noise: g
        } = this;
        if (!A || !I || !g || this.ambientSource) return;
        const C = A.createBufferSource();
        C.buffer = g, C.loop = !0;
        const i = A.createBiquadFilter();
        i.type = "bandpass", i.frequency.value = 380, i.Q.value = .6;
        const B = A.createBiquadFilter();
        B.type = "lowshelf", B.frequency.value = 200, B.gain.value = 6;
        const E = A.createOscillator();
        E.frequency.value = .07;
        const w = A.createGain();
        w.gain.value = 180, E.connect(w).connect(i.frequency), E.start(), C.connect(i).connect(B).connect(I.ambient), C.start(), this.ambientSource = C
    }
    scheduleCrackle() {
        if (this.brazierTimer !== null || this.braziers.length === 0) return;
        const A = () => {
            this.brazierTimer = null, this.context && (this.crackle(), this.brazierTimer = window.setTimeout(A, 150 + Math.random() * 380))
        };
        this.brazierTimer = window.setTimeout(A, 400)
    }
    crackle() {
        const {
            context: A,
            buses: I,
            noise: g
        } = this;
        if (!A || !I || !g) return;
        const C = [];
        let i = 0;
        for (const e of this.braziers) {
            const J = Math.hypot(e.x - this.listener.x, e.y - this.listener.y, e.z - this.listener.z);
            if (J > bT) continue;
            const h = 1 / (1 + J * .35);
            C.push({
                ponto: e,
                peso: h
            }), i += h
        }
        if (C.length === 0) return;
        let B = Math.random() * i,
            E = C[C.length - 1].ponto;
        for (const e of C)
            if (B -= e.peso, B <= 0) {
                E = e.ponto;
                break
            } const w = A.currentTime,
            D = kY(A, E, 2.5, 30, 1.3);
        D.connect(I.ambient);
        const o = A.createBufferSource();
        o.buffer = g, o.playbackRate.value = .9 + Math.random() * 1.1;
        const s = A.createBiquadFilter();
        s.type = "bandpass", s.frequency.value = 900 + Math.random() * 1900, s.Q.value = 1.4 + Math.random() * 1.2;
        const M = .03 + Math.random() * .09,
            l = A.createGain();
        l.gain.setValueAtTime(0, w), l.gain.linearRampToValueAtTime(4.5 + Math.random() * 4.5, w + .003), l.gain.exponentialRampToValueAtTime(1e-4, w + M), o.connect(s).connect(l).connect(D), o.start(w, Math.random() * 2), o.stop(w + M + .05), window.setTimeout(() => D.disconnect(), (M + .3) * 1e3)
    }
    startGateHum(A) {
        const {
            context: I,
            buses: g,
            noise: C
        } = this;
        if (!I || !g || !C || this.gateNodes.length > 0) return;
        const i = I.currentTime,
            B = kY(I, {
                x: A.x,
                y: A.y + 2,
                z: A.z
            }, 4, 34, 1.1);
        B.connect(g.ambient), this.gateNodes.push(B);
        const E = I.createGain();
        E.gain.setValueAtTime(0, i), E.gain.linearRampToValueAtTime(1, i + 4), E.connect(B), this.gateNodes.push(E);
        for (const [l, e] of [
                [43.5, .5],
                [44.9, .4],
                [87, .14]
            ]) {
            const J = I.createOscillator();
            J.type = "triangle", J.frequency.value = l;
            const h = I.createGain();
            h.gain.value = e, J.connect(h).connect(E), J.start(i), this.gateNodes.push(J, h)
        }
        const w = I.createBufferSource();
        w.buffer = C, w.loop = !0;
        const D = I.createBiquadFilter();
        D.type = "bandpass", D.frequency.value = 620, D.Q.value = 1.4;
        const o = I.createGain();
        o.gain.value = .22;
        const s = I.createOscillator();
        s.frequency.value = .19;
        const M = I.createGain();
        M.gain.value = .12, s.connect(M).connect(o.gain), s.start(i), w.connect(D).connect(o).connect(E), w.start(i), this.gateNodes.push(w, D, o, s, M)
    }
    footstep(A = .5) {
        const {
            context: I,
            buses: g,
            noise: C
        } = this;
        if (!I || !g || !C) return;
        const i = I.currentTime,
            B = I.createBufferSource();
        B.buffer = C, B.playbackRate.value = .8 + Math.random() * .5;
        const E = I.createBiquadFilter();
        E.type = "bandpass", E.frequency.value = 900 - A * 350 + Math.random() * 200, E.Q.value = 1.1;
        const w = I.createGain(),
            D = .22 + A * .2;
        w.gain.setValueAtTime(0, i), w.gain.linearRampToValueAtTime(D, i + .006), w.gain.exponentialRampToValueAtTime(1e-4, i + .12 + A * .05), B.connect(E).connect(w).connect(g.sfx), B.start(i, Math.random() * 2), B.stop(i + .24);
        const o = I.createOscillator();
        o.type = "sine", o.frequency.setValueAtTime(168 - A * 26, i), o.frequency.exponentialRampToValueAtTime(72, i + .14);
        const s = I.createGain();
        s.gain.setValueAtTime(0, i), s.gain.linearRampToValueAtTime(.1 + A * .07, i + .006), s.gain.exponentialRampToValueAtTime(1e-4, i + .17), o.connect(s).connect(g.sfx), o.start(i), o.stop(i + .2)
    }
    bossStride(A) {
        if (!this.context) return;
        const I = this.bossLast;
        if (this.bossLast = {
                x: A.x,
                y: A.y,
                z: A.z
            }, !I) return;
        const g = Math.hypot(A.x - I.x, A.z - I.z);
        if (g > 1.5) {
            this.bossStrideDistance = 0;
            return
        }
        this.bossStrideDistance += g, !(this.bossStrideDistance < NT) && (this.bossStrideDistance = 0, this.bossFootstep())
    }
    bossFootstep() {
        const {
            context: A,
            buses: I,
            noise: g
        } = this;
        if (!A || !I || !g) return;
        const C = A.currentTime,
            i = A.createOscillator();
        i.type = "sine", i.frequency.setValueAtTime(88 + Math.random() * 14, C), i.frequency.exponentialRampToValueAtTime(31, C + .36);
        const B = A.createGain();
        B.gain.setValueAtTime(0, C), B.gain.linearRampToValueAtTime(.3, C + .008), B.gain.exponentialRampToValueAtTime(1e-4, C + .5), i.connect(B).connect(I.sfx), i.start(C), i.stop(C + .55);
        const E = A.createBufferSource();
        E.buffer = g, E.playbackRate.value = .45 + Math.random() * .2;
        const w = A.createBiquadFilter();
        w.type = "bandpass", w.frequency.value = 190 + Math.random() * 90, w.Q.value = .9;
        const D = A.createGain();
        D.gain.setValueAtTime(0, C), D.gain.linearRampToValueAtTime(.24, C + .01), D.gain.exponentialRampToValueAtTime(1e-4, C + .3), E.connect(w).connect(D).connect(I.sfx), E.start(C, Math.random() * 2), E.stop(C + .36);
        const o = A.createBufferSource();
        o.buffer = g, o.playbackRate.value = .7 + Math.random() * .3;
        const s = A.createBiquadFilter();
        s.type = "lowpass", s.frequency.setValueAtTime(2200, C), s.frequency.exponentialRampToValueAtTime(420, C + .7);
        const M = A.createGain();
        M.gain.setValueAtTime(0, C), M.gain.linearRampToValueAtTime(.085, C + .05), M.gain.exponentialRampToValueAtTime(1e-4, C + .72), o.connect(s).connect(M).connect(I.sfx), o.start(C, Math.random() * 2), o.stop(C + .8)
    }
    swing(A = !1) {
        this.playSwingSample(A) || this.synthSwing(A)
    }
    playSwingSample(A) {
        const {
            context: I,
            buses: g,
            swings: C
        } = this;
        if (!I || !g || C.length === 0) return !1;
        let i = Math.floor(Math.random() * C.length);
        C.length > 1 && i === this.lastSwing && (i = (i + 1 + Math.floor(Math.random() * (C.length - 1))) % C.length), this.lastSwing = i;
        const B = I.createBufferSource();
        B.buffer = C[i], B.playbackRate.value = (A ? .82 : 1.05) * (.94 + Math.random() * .12);
        const E = I.createGain();
        return E.gain.value = A ? .85 : .6, B.connect(E).connect(g.sfx), B.start(I.currentTime), !0
    }
    synthSwing(A) {
        const {
            context: I,
            buses: g,
            noise: C
        } = this;
        if (!I || !g || !C) return;
        const i = I.currentTime,
            B = A ? .42 : .26,
            E = I.createBufferSource();
        E.buffer = C;
        const w = I.createBiquadFilter();
        w.type = "bandpass", w.Q.value = 2.4, w.frequency.setValueAtTime(A ? 300 : 520, i), w.frequency.exponentialRampToValueAtTime(A ? 1500 : 2400, i + B * .7);
        const D = I.createGain();
        D.gain.setValueAtTime(0, i), D.gain.linearRampToValueAtTime(A ? .34 : .22, i + B * .35), D.gain.exponentialRampToValueAtTime(1e-4, i + B), E.connect(w).connect(D).connect(g.sfx), E.start(i), E.stop(i + B + .05)
    }
    impact(A = .6) {
        const {
            context: I,
            buses: g,
            noise: C
        } = this;
        if (!I || !g || !C) return;
        const i = I.currentTime,
            B = I.createBufferSource();
        B.buffer = C;
        const E = I.createBiquadFilter();
        E.type = "highpass", E.frequency.value = 1200;
        const w = I.createGain();
        w.gain.setValueAtTime(.3 * A, i), w.gain.exponentialRampToValueAtTime(1e-4, i + .09), B.connect(E).connect(w).connect(g.sfx), B.start(i, Math.random() * 2), B.stop(i + .14);
        const D = I.createOscillator();
        D.type = "sine", D.frequency.setValueAtTime(150 + A * 60, i), D.frequency.exponentialRampToValueAtTime(48, i + .22);
        const o = I.createGain();
        o.gain.setValueAtTime(.42 * A, i), o.gain.exponentialRampToValueAtTime(1e-4, i + .3), D.connect(o).connect(g.sfx), D.start(i), D.stop(i + .34)
    }
    roar() {
        const {
            context: A,
            buses: I,
            noise: g
        } = this;
        if (!A || !I || !g) return;
        const C = A.currentTime,
            i = 2.1;
        for (const [D, o] of [
                [1, .3],
                [1.5, .16],
                [2.02, .1]
            ]) {
            const s = A.createOscillator();
            s.type = "sawtooth", s.frequency.setValueAtTime(58 * D, C), s.frequency.linearRampToValueAtTime(42 * D, C + i);
            const M = A.createGain();
            M.gain.setValueAtTime(0, C), M.gain.linearRampToValueAtTime(o, C + .25), M.gain.setValueAtTime(o, C + i * .6), M.gain.exponentialRampToValueAtTime(1e-4, C + i);
            const l = A.createBiquadFilter();
            l.type = "lowpass", l.frequency.setValueAtTime(900, C), l.frequency.exponentialRampToValueAtTime(260, C + i), s.connect(l).connect(M).connect(I.sfx), s.start(C), s.stop(C + i + .1)
        }
        const B = A.createBufferSource();
        B.buffer = g;
        const E = A.createBiquadFilter();
        E.type = "bandpass", E.frequency.value = 420, E.Q.value = .8;
        const w = A.createGain();
        w.gain.setValueAtTime(0, C), w.gain.linearRampToValueAtTime(.22, C + .3), w.gain.exponentialRampToValueAtTime(1e-4, C + i), B.connect(E).connect(w).connect(I.sfx), B.start(C), B.stop(C + i + .1)
    }
    lockOn(A) {
        const {
            context: I,
            buses: g
        } = this;
        if (!I || !g) return;
        const C = I.currentTime;
        (A ? [880, 1320] : [1320, 740]).forEach((B, E) => {
            const w = C + E * .055,
                D = I.createOscillator();
            D.type = "triangle", D.frequency.value = B;
            const o = I.createGain();
            o.gain.setValueAtTime(0, w), o.gain.linearRampToValueAtTime(.27, w + .004), o.gain.exponentialRampToValueAtTime(1e-4, w + .13), D.connect(o).connect(g.sfx), D.start(w), D.stop(w + .16)
        })
    }
    setExhausted(A) {
        if (A === this.exhausted || (this.exhausted = A, !A)) return;
        const {
            context: I,
            buses: g,
            noise: C
        } = this;
        if (!I || !g || !C) return;
        const i = I.currentTime,
            B = I.createBufferSource();
        B.buffer = C, B.playbackRate.value = .85 + Math.random() * .2;
        const E = I.createBiquadFilter();
        E.type = "bandpass", E.frequency.setValueAtTime(760, i), E.frequency.exponentialRampToValueAtTime(340, i + .5), E.Q.value = 1.6;
        const w = I.createGain();
        w.gain.setValueAtTime(0, i), w.gain.linearRampToValueAtTime(.87, i + .09), w.gain.exponentialRampToValueAtTime(1e-4, i + .55), B.connect(E).connect(w).connect(g.sfx), B.start(i, Math.random() * 2), B.stop(i + .6)
    }
    gateStinger() {
        this.playCue("portao-stinger", .95, this.buses?.sfx) || this.synthGateStinger()
    }
    synthGateStinger() {
        const {
            context: A,
            buses: I,
            noise: g
        } = this;
        if (!A || !I || !g) return;
        const C = A.currentTime,
            i = C + 1.6;
        for (const [s, M] of [
                [110, 0],
                [116, 12],
                [147, -9],
                [220, 7]
            ]) {
            const l = A.createOscillator();
            l.type = "sawtooth", l.frequency.setValueAtTime(s * .75, C), l.frequency.exponentialRampToValueAtTime(s, i), l.detune.value = M;
            const e = A.createBiquadFilter();
            e.type = "lowpass", e.frequency.setValueAtTime(300, C), e.frequency.exponentialRampToValueAtTime(2400, i);
            const J = A.createGain();
            J.gain.setValueAtTime(1e-4, C), J.gain.exponentialRampToValueAtTime(.075, i), J.gain.exponentialRampToValueAtTime(1e-4, i + 1.6), l.connect(e).connect(J).connect(I.sfx), l.start(C), l.stop(i + 1.8)
        }
        const B = A.createOscillator();
        B.type = "sine", B.frequency.setValueAtTime(120, i), B.frequency.exponentialRampToValueAtTime(26, i + 1.5);
        const E = A.createGain();
        E.gain.setValueAtTime(0, i), E.gain.linearRampToValueAtTime(.3, i + .01), E.gain.exponentialRampToValueAtTime(1e-4, i + 2), B.connect(E).connect(I.sfx), B.start(i), B.stop(i + 2.1);
        const w = A.createBufferSource();
        w.buffer = g, w.loop = !0;
        const D = A.createBiquadFilter();
        D.type = "lowpass", D.frequency.setValueAtTime(5200, i), D.frequency.exponentialRampToValueAtTime(360, i + 2);
        const o = A.createGain();
        o.gain.setValueAtTime(0, i), o.gain.linearRampToValueAtTime(.17, i + .02), o.gain.exponentialRampToValueAtTime(1e-4, i + 2.2), w.connect(D).connect(o).connect(I.sfx), w.start(i, Math.random() * 2), w.stop(i + 2.3)
    }
    death() {
        this.stopBossMusic(), !this.playCue("morte", .9) && this.synthToll(58, 3.4, .2)
    }
    victory() {
        this.playCue("vitoria", .9) || this.synthToll(87, 4.2, .155)
    }
    synthToll(A, I, g) {
        const {
            context: C,
            buses: i
        } = this;
        if (!C || !i) return;
        const B = C.currentTime;
        for (const [E, w] of [
                [1, 1],
                [1.51, .5],
                [2.02, .32],
                [2.67, .18],
                [4.07, .09]
            ]) {
            const D = C.createOscillator();
            D.type = "sine", D.frequency.setValueAtTime(A * E, B), D.frequency.linearRampToValueAtTime(A * E * .985, B + I);
            const o = C.createGain();
            o.gain.setValueAtTime(0, B), o.gain.linearRampToValueAtTime(g * w, B + .03), o.gain.exponentialRampToValueAtTime(1e-4, B + I * (.5 + w * .5)), D.connect(o).connect(i.music), D.start(B), D.stop(B + I + .2)
        }
    }
    startBossMusic() {
        const {
            context: A,
            buses: I
        } = this;
        if (!A || !I || this.musicNodes.length > 0) return;
        const g = A.currentTime,
            C = A.createGain();
        C.gain.setValueAtTime(0, g), C.gain.linearRampToValueAtTime(1, g + 3.5), C.connect(I.music), this.musicNodes.push(C), this.musicFilters = [], this.musicBeatMs = 2300;
        for (const [B, E, w] of [
                [36.7, .5, 0],
                [55, .34, -6],
                [73.4, .2, 7],
                [110, .11, -11]
            ]) {
            const D = A.createOscillator();
            D.type = "sawtooth", D.frequency.value = B, D.detune.value = w;
            const o = A.createBiquadFilter();
            o.type = "lowpass", o.frequency.value = 320, o.Q.value = .8;
            const s = A.createGain();
            s.gain.value = E, D.connect(o).connect(s).connect(C), D.start(g), this.musicFilters.push(o), this.musicNodes.push(D, o, s)
        }
        this.musicPulse = 0;
        const i = () => {
            !this.context || this.musicNodes.length === 0 || (this.drum(C, this.musicPulse % 4 === 0), this.musicPulse++, this.musicTimer = window.setTimeout(i, this.musicBeatMs + Math.random() * 260))
        };
        this.musicTimer = window.setTimeout(i, 1200)
    }
    intensifyMusic() {
        const {
            context: A
        } = this;
        if (!A || this.musicNodes.length === 0) return;
        const I = A.currentTime;
        for (const g of this.musicFilters) g.frequency.cancelScheduledValues(I), g.frequency.setValueAtTime(g.frequency.value, I), g.frequency.linearRampToValueAtTime(620, I + 4);
        this.musicBeatMs = 1500
    }
    stopBossMusic() {
        const {
            context: A
        } = this;
        if (!A || this.musicNodes.length === 0) return;
        this.musicTimer !== null && (window.clearTimeout(this.musicTimer), this.musicTimer = null);
        const I = A.currentTime,
            g = this.musicNodes[0];
        g.gain.cancelScheduledValues(I), g.gain.setValueAtTime(g.gain.value, I), g.gain.linearRampToValueAtTime(0, I + 1.6);
        const C = this.musicNodes;
        this.musicNodes = [], this.musicFilters = [], window.setTimeout(() => fY(C), 1900)
    }
    drum(A, I) {
        const {
            context: g
        } = this;
        if (!g) return;
        const C = g.currentTime,
            i = g.createOscillator();
        i.type = "sine", i.frequency.setValueAtTime(I ? 78 : 62, C), i.frequency.exponentialRampToValueAtTime(34, C + .5);
        const B = g.createGain();
        B.gain.setValueAtTime(I ? .5 : .3, C), B.gain.exponentialRampToValueAtTime(1e-4, C + .7), i.connect(B).connect(A), i.start(C), i.stop(C + .75)
    }
}

function nc(Q, A, I) {
    const g = Q.createGain();
    return g.gain.value = I, g.connect(A), g
}

function kY(Q, A, I, g, C) {
    const i = Q.createPanner();
    i.panningModel = "equalpower", i.distanceModel = "inverse", i.refDistance = I, i.maxDistance = g, i.rolloffFactor = C;
    const B = i;
    return B.positionX ? (B.positionX.value = A.x, B.positionY.value = A.y, B.positionZ.value = A.z) : B.setPosition?.(A.x, A.y, A.z), i
}

function fY(Q) {
    for (const A of Q) {
        const I = A;
        try {
            typeof I.stop == "function" && I.stop()
        } catch {}
        A.disconnect()
    }
}

function VT(Q, A) {
    const I = Math.floor(Q.sampleRate * A),
        g = Q.createBuffer(1, I, Q.sampleRate),
        C = g.getChannelData(0);
    let i = 0;
    for (let B = 0; B < I; B++) i = (Math.random() * 2 - 1) * .32 + i * .68, C[B] = i * 1.6;
    return g
}
const pT = "assets/audio/menu/tema-menu.m4a",
    KT = .42,
    WT = 1.4,
    HT = 7,
    kT = 5;
class fT {
    element;
    armed = null;
    fading = 0;
    constructor() {
        this.element = new window.Audio(aB(pT)), this.element.loop = !0, this.element.volume = KT, this.element.preload = "auto"
    }
    mute() {
        this.element.muted = !0, this.element.volume = 0
    }
    start() {
        const A = this.element.play();
        !A || typeof A.catch != "function" || A.catch(() => {
            const I = () => {
                this.element.play().catch(() => {}), this.disarm()
            };
            this.armed = I, window.addEventListener("pointerdown", I, {
                once: !0
            }), window.addEventListener("keydown", I, {
                once: !0
            })
        })
    }
    disarm() {
        this.armed && (window.removeEventListener("pointerdown", this.armed), window.removeEventListener("keydown", this.armed), this.armed = null)
    }
    fadeOut() {
        if (this.disarm(), this.element.paused || this.fading) return;
        const A = this.element.currentTime < kT ? HT : WT,
            I = performance.now(),
            g = this.element.volume;
        this.fading = window.setInterval(() => {
            const C = (performance.now() - I) / (A * 1e3);
            if (C >= 1) {
                this.element.pause(), this.element.currentTime = 0, window.clearInterval(this.fading), this.fading = 0;
                return
            }
            this.element.volume = g * (1 - C)
        }, 40)
    }
}
const OT = 21,
    Kb = Math.PI / 2,
    Wb = 9,
    Hb = .95,
    kb = 3.4,
    fb = 7,
    Ob = 22.4,
    Lb = 1.2,
    rb = Ob + Lb + .4,
    xb = rb + Wb * Hb,
    LT = xb + fb / 2 - .5,
    v = {
        floorRadius: OT,
        arcadeRadius: Ob,
        arcadeDepth: Lb,
        arcadeHeight: 9.6,
        bayCount: 12,
        bayOpening: 5.4,
        baySpring: 3.3,
        ruinedBays: [2, 3, 7, 9],
        pillarRadius: 22.9,
        pillarHeight: 12.4,
        pillarWidth: 1.7,
        pillarDepth: 2.6,
        outerRadius: 24.4,
        outerHeight: 13.5,
        outerThickness: 1.8,
        outerSegments: 36,
        parapetHeight: 1.1,
        groundRadius: 38,
        floorRings: [7.5, 12.5, 17.5],
        brazierCount: 12,
        brazierRadius: 19.6,
        brazierHeight: 1.35,
        entranceAngle: Kb,
        entranceArc: .42,
        entranceLandingHeight: kb,
        stairSteps: Wb,
        stairStepDepth: Hb,
        stairStartRadius: rb,
        stairWidth: 7,
        landingDepth: fb,
        landingCenterRadius: LT,
        bossSpawn: {
            x: 0,
            y: 0,
            z: -11
        }
    };

function vC(Q, A) {
    return {
        x: Math.cos(Q) * A,
        z: Math.sin(Q) * A
    }
}

function ZJ(Q) {
    let A = Q - v.entranceAngle;
    for (; A > Math.PI;) A -= Math.PI * 2;
    for (; A < -Math.PI;) A += Math.PI * 2;
    return Math.abs(A) < v.entranceArc
}
const ae = (() => {
        const {
            x: Q,
            z: A
        } = vC(Kb, xb + 1.2);
        return {
            x: Q,
            y: kb + .05,
            z: A
        }
    })(),
    $M = Math.atan2(-ae.x, -ae.z),
    Tb = {
        chao: {
            pasta: "chao-lajota",
            escala: .42,
            cor: "#8d8b84",
            rugosidade: .82,
            metalicidade: 0,
            relevo: 1.1
        },
        muro: {
            pasta: "pedra-muro",
            escala: .34,
            cor: "#7d7c78",
            rugosidade: .95,
            metalicidade: 0,
            relevo: 1.35
        },
        degrau: {
            pasta: "pedra-degrau",
            escala: .5,
            cor: "#87857e",
            rugosidade: .9,
            metalicidade: 0,
            relevo: 1.1
        },
        ferro: {
            pasta: "ferro-oxidado",
            escala: 1.2,
            cor: "#6f6a63",
            rugosidade: .78,
            metalicidade: .85,
            relevo: .8
        },
        rocha: {
            pasta: "rocha-musgo",
            escala: .3,
            cor: "#7a7d70",
            rugosidade: .94,
            metalicidade: 0,
            relevo: 1.25
        }
    };
async function rT(Q) {
    const A = new ey,
        I = Math.min(4, Q.getMaxAnisotropy?.() ?? 4);
    async function g(B, E, w) {
        try {
            const D = await A.loadAsync(aB(`assets/textures/${B}/${E}.webp`));
            return D.wrapS = Pg, D.wrapT = Pg, D.anisotropy = I, w && (D.colorSpace = dI), D
        } catch {
            return null
        }
    }
    const C = await Promise.all(Object.entries(Tb).map(async ([B, E]) => {
        const [w, D, o, s] = await Promise.all([g(E.pasta, "color", !0), g(E.pasta, "normal", !1), g(E.pasta, "roughness", !1), g(E.pasta, "ao", !1)]), M = new XB({
            color: new hA(E.cor),
            roughness: E.rugosidade,
            metalness: E.metalicidade
        });
        return w && (M.map = w), D && (M.normalMap = D, M.normalScale = new _(E.relevo, E.relevo)), o && (M.roughnessMap = o), s && (M.aoMap = s, M.aoMap.channel = 0, M.aoMapIntensity = 1), [B, M]
    }));
    return Object.fromEntries(C)
}

function PC(Q) {
    return Tb[Q].escala
}

function mB(Q, A, I, g) {
    const C = new lC(Q, A, I),
        i = C.attributes.uv,
        B = [
            [I, A],
            [I, A],
            [Q, I],
            [Q, I],
            [Q, A],
            [Q, A]
        ];
    for (let E = 0; E < 6; E++) {
        const [w, D] = B[E];
        for (let o = 0; o < 4; o++) {
            const s = E * 4 + o;
            i.setXY(s, i.getX(s) * w * g, i.getY(s) * D * g)
        }
    }
    return i.needsUpdate = !0, C
}

function Pb(Q, A) {
    const I = Q.attributes.uv;
    for (let g = 0; g < I.count; g++) I.setXY(g, I.getX(g) * A, I.getY(g) * A);
    return I.needsUpdate = !0, Q
}

function qb(Q) {
    const {
        width: A,
        height: I,
        depth: g,
        openingWidth: C,
        springHeight: i,
        uvPerMeter: B
    } = Q, E = new ws;
    return E.moveTo(-A / 2, 0), E.lineTo(A / 2, 0), E.lineTo(A / 2, I), E.lineTo(-A / 2, I), E.closePath(), E.holes.push(ub(C, i)), zb(E, g, B)
}

function xT(Q) {
    const {
        width: A,
        height: I,
        depth: g,
        openingWidth: C,
        springHeight: i,
        uvPerMeter: B,
        seed: E = 1
    } = Q, w = c0(E), D = new ws;
    D.moveTo(-A / 2, 0), D.lineTo(A / 2, 0);
    const o = 7,
        s = [];
    for (let J = 0; J <= o; J++) {
        const h = J / o,
            y = Math.sin(h * Math.PI);
        s.push(I * (.97 - y * .17) - w() * I * .08)
    }
    D.lineTo(A / 2, s[o]);
    for (let J = o - 1; J >= 0; J--) {
        const h = -A / 2 + A * J / o;
        D.lineTo(h, s[J + 1]), D.lineTo(h, s[J])
    }
    D.closePath();
    const M = C * .74,
        l = i * .6;
    return l + Math.sqrt(M * M - M / 2 * (M / 2)) < Math.min(...s) - .5 ? D.holes.push(ub(M, l)) : D.holes.push(PT(M, Math.min(...s) - .6, E)), zb(D, g, B)
}

function TT(Q, A, I) {
    const g = c0(Q),
        C = mB(A, A * (.5 + g() * .5), A * (.7 + g() * .6), I),
        i = C.attributes.position;
    for (let B = 0; B < i.count; B++) i.setXYZ(B, i.getX(B) + (g() - .5) * A * .28, i.getY(B) + (g() - .5) * A * .22, i.getZ(B) + (g() - .5) * A * .28);
    return i.needsUpdate = !0, C.computeVertexNormals(), C
}

function PT(Q, A, I) {
    const g = c0(I + 91),
        C = Q / 2,
        i = new ws;
    i.moveTo(-C, 0), i.lineTo(-C, A * .72);
    const B = 5;
    for (let E = 0; E <= B; E++) {
        const w = -C + Q * E / B;
        i.lineTo(w, A * (.72 + g() * .24))
    }
    return i.lineTo(C, 0), i.closePath(), i
}

function ub(Q, A) {
    const I = Q / 2,
        g = new ws;
    return g.moveTo(-I, 0), g.lineTo(-I, A), g.absarc(I, A, Q, Math.PI, Math.PI * 2 / 3, !0), g.absarc(-I, A, Q, Math.PI / 3, 0, !0), g.lineTo(I, 0), g.closePath(), g
}

function zb(Q, A, I) {
    const g = new My(Q, {
        depth: A,
        bevelEnabled: !0,
        bevelThickness: .05,
        bevelSize: .05,
        bevelSegments: 1,
        curveSegments: 10
    });
    return g.translate(0, 0, -A / 2), Pb(g, I), g.computeVertexNormals(), g
}

function c0(Q) {
    let A = Math.floor(Q * 1e3) + 1;
    return () => (A = (A * 1664525 + 1013904223) % 4294967296, A / 4294967296)
}
c.BRDF_GGX;
c.BRDF_Lambert;
c.BasicPointShadowFilter;
c.BasicShadowFilter;
c.Break;
c.Const;
c.Continue;
c.DFGLUT;
c.D_GGX;
c.Discard;
c.EPSILON;
c.F_Schlick;
const $i = c.Fn;
c.INFINITY;
const OY = c.If,
    Wh = c.Loop;
c.NodeAccess;
c.NodeShaderStage;
c.NodeType;
const qT = c.NodeUpdateType;
c.PCFShadowFilter;
c.PCFSoftShadowFilter;
const uT = c.PI;
c.PI2;
c.TWO_PI;
c.HALF_PI;
c.PointShadowFilter;
c.Return;
c.Schlick_to_F0;
c.ShaderNode;
c.Stack;
c.Switch;
c.TBNViewMatrix;
c.VSMShadowFilter;
c.V_GGX_SmithCorrelated;
c.Var;
c.VarIntent;
const LY = c.abs;
c.acesFilmicToneMapping;
const cc = c.acos;
c.acosh;
const Hh = c.add;
c.addMethodChaining;
c.addNodeElement;
c.agxToneMapping;
c.all;
c.alphaT;
c.ambientOcclusion;
c.and;
c.anisotropy;
c.anisotropyB;
c.anisotropyT;
c.any;
c.append;
c.array;
c.asin;
c.asinh;
c.assign;
c.atan;
c.atanh;
c.atomicAdd;
c.atomicAnd;
c.atomicFunc;
c.atomicLoad;
c.atomicMax;
c.atomicMin;
c.atomicOr;
c.atomicStore;
c.atomicSub;
c.atomicXor;
c.attenuationColor;
c.attenuationDistance;
const vb = c.attribute;
c.attributeArray;
c.backgroundBlurriness;
c.backgroundIntensity;
c.backgroundRotation;
c.batch;
c.bentNormalView;
c.billboarding;
c.bitAnd;
c.bitNot;
c.bitOr;
c.bitXor;
c.bitangentGeometry;
c.bitangentLocal;
c.bitangentView;
c.bitangentWorld;
c.bitcast;
c.blendBurn;
c.blendColor;
c.blendDodge;
c.blendOverlay;
c.blendScreen;
c.blur;
c.bool;
c.buffer;
c.bufferAttribute;
c.bumpMap;
c.builtin;
c.builtinAOContext;
c.builtinShadowContext;
c.bvec2;
c.bvec3;
c.bvec4;
c.bypass;
c.cache;
c.call;
c.cameraFar;
c.cameraIndex;
c.cameraNear;
c.cameraNormalMatrix;
c.cameraPosition;
c.cameraProjectionMatrix;
c.cameraProjectionMatrixInverse;
c.cameraViewMatrix;
c.cameraViewport;
c.cameraWorldMatrix;
c.cbrt;
c.cdl;
c.ceil;
c.checker;
c.cineonToneMapping;
const rY = c.clamp;
c.clearcoat;
c.clearcoatNormalView;
c.clearcoatRoughness;
c.clipSpace;
c.code;
c.color;
c.colorSpaceToWorking;
c.colorToDirection;
c.compute;
c.computeKernel;
c.computeSkinning;
c.context;
c.convert;
c.convertColorSpace;
c.convertToTexture;
c.countLeadingZeros;
c.countOneBits;
c.countTrailingZeros;
const hc = c.cos;
c.cosh;
const yc = c.cross;
c.cubeTexture;
c.cubeTextureBase;
c.dFdx;
c.dFdy;
c.dashSize;
c.debug;
c.decrement;
c.decrementBefore;
c.defaultBuildStages;
c.defaultShaderStages;
c.defined;
c.degrees;
c.deltaTime;
c.densityFog;
c.densityFogFactor;
c.depth;
c.depthPass;
c.determinant;
c.difference;
c.diffuseColor;
c.directPointLight;
c.directionToColor;
c.directionToFaceDirection;
c.dispersion;
c.distance;
const zT = c.div,
    qQ = c.dot;
c.drawIndex;
c.dynamicBufferAttribute;
c.element;
c.emissive;
c.equal;
c.equirectDirection;
c.equirectUV;
const vT = c.exp;
c.exp2;
c.exponentialHeightFogFactor;
c.expression;
c.faceDirection;
c.faceForward;
c.faceforward;
const gI = c.float;
c.floatBitsToInt;
c.floatBitsToUint;
c.floor;
const _T = c.fog,
    $T = c.fract;
c.frameGroup;
c.frameId;
c.frontFacing;
c.fwidth;
c.gain;
c.gapSize;
c.getConstNodeType;
c.getCurrentStack;
c.getDirection;
c.getDistanceAttenuation;
c.getGeometryRoughness;
const AP = c.getNormalFromDepth;
c.interleavedGradientNoise;
c.vogelDiskSample;
c.getParallaxCorrectNormal;
c.getRoughness;
const xY = c.getScreenPosition;
c.getShIrradianceAt;
c.getShadowMaterial;
c.getShadowRenderObjectFunction;
c.getTextureIndex;
const tc = c.getViewPosition;
c.globalId;
c.glsl;
c.glslFn;
c.grayscale;
c.greaterThan;
c.greaterThanEqual;
c.hash;
c.highpModelNormalViewMatrix;
c.highpModelViewMatrix;
c.hue;
c.increment;
c.incrementBefore;
c.instance;
const TY = c.instanceIndex;
c.instancedArray;
c.instancedBufferAttribute;
c.instancedDynamicBufferAttribute;
c.instancedMesh;
const kh = c.int;
c.intBitsToFloat;
c.inverse;
c.inverseSqrt;
c.inversesqrt;
c.invocationLocalIndex;
c.invocationSubgroupIndex;
c.ior;
c.iridescence;
c.iridescenceIOR;
c.iridescenceThickness;
c.ivec2;
c.ivec3;
c.ivec4;
c.js;
c.label;
c.length;
c.lengthSq;
c.lessThan;
c.lessThanEqual;
c.lightPosition;
c.lightProjectionUV;
c.lightShadowMatrix;
c.lightTargetDirection;
c.lightTargetPosition;
c.lightViewPosition;
c.lightingContext;
c.lights;
c.linearDepth;
c.linearToneMapping;
c.localId;
c.log;
c.log2;
const IP = c.logarithmicDepthToViewZ,
    gP = c.luminance;
c.mat2;
const CP = c.mat3;
c.mat4;
c.matcapUV;
c.materialAO;
c.materialAlphaTest;
c.materialAnisotropy;
c.materialAnisotropyVector;
c.materialAttenuationColor;
c.materialAttenuationDistance;
c.materialClearcoat;
c.materialClearcoatNormal;
c.materialClearcoatRoughness;
c.materialColor;
c.materialDispersion;
c.materialEmissive;
c.materialEnvIntensity;
c.materialEnvRotation;
c.materialIOR;
c.materialIridescence;
c.materialIridescenceIOR;
c.materialIridescenceThickness;
c.materialLightMap;
c.materialLineDashOffset;
c.materialLineDashSize;
c.materialLineGapSize;
c.materialLineScale;
c.materialLineWidth;
c.materialMetalness;
c.materialNormal;
c.materialOpacity;
c.materialPointSize;
c.materialReference;
c.materialReflectivity;
c.materialRefractionRatio;
c.materialRotation;
c.materialRoughness;
c.materialSheen;
c.materialSheenRoughness;
c.materialShininess;
c.materialSpecular;
c.materialSpecularColor;
c.materialSpecularIntensity;
c.materialSpecularStrength;
c.materialThickness;
c.materialTransmission;
const Gc = c.max;
c.maxMipLevel;
c.mediumpModelViewMatrix;
c.metalness;
c.min;
const fC = c.mix;
c.mixElement;
c.mod;
c.modelDirection;
c.modelNormalMatrix;
c.modelPosition;
c.modelRadius;
c.modelScale;
c.modelViewMatrix;
c.modelViewPosition;
c.modelViewProjection;
c.modelWorldMatrix;
c.modelWorldMatrixInverse;
c.morphReference;
const iP = c.mrt,
    jc = c.mul;
c.mx_aastep;
c.mx_add;
c.mx_atan2;
c.mx_cell_noise_float;
c.mx_contrast;
c.mx_divide;
c.mx_fractal_noise_float;
c.mx_fractal_noise_vec2;
c.mx_fractal_noise_vec3;
c.mx_fractal_noise_vec4;
c.mx_frame;
c.mx_heighttonormal;
c.mx_hsvtorgb;
c.mx_ifequal;
c.mx_ifgreater;
c.mx_ifgreatereq;
c.mx_invert;
c.mx_modulo;
c.mx_multiply;
const fh = c.mx_noise_float;
c.mx_noise_vec3;
c.mx_noise_vec4;
c.mx_place2d;
c.mx_power;
c.mx_ramp4;
c.mx_ramplr;
c.mx_ramptb;
c.mx_rgbtohsv;
c.mx_rotate2d;
c.mx_rotate3d;
c.mx_safepower;
c.mx_separate;
c.mx_splitlr;
c.mx_splittb;
c.mx_srgb_texture_to_lin_rec709;
c.mx_subtract;
c.mx_timer;
c.mx_transform_uv;
c.mx_unifiednoise2d;
c.mx_unifiednoise3d;
c.mx_worley_noise_float;
c.mx_worley_noise_vec2;
c.mx_worley_noise_vec3;
c.negate;
c.negateOnBackSide;
c.neutralToneMapping;
c.nodeArray;
c.nodeImmutable;
const Oh = c.nodeObject;
c.nodeObjectIntent;
c.nodeObjects;
c.nodeProxy;
c.nodeProxyIntent;
c.normalFlat;
c.normalGeometry;
c.normalLocal;
const BP = c.normalMap,
    QP = c.normalView;
c.normalViewGeometry;
c.normalWorld;
c.normalWorldGeometry;
const TD = c.normalize;
c.not;
c.notEqual;
c.numWorkgroups;
c.objectDirection;
c.objectGroup;
c.objectPosition;
c.objectRadius;
c.objectScale;
c.objectViewPosition;
c.objectWorldMatrix;
c.OnBeforeObjectUpdate;
c.OnBeforeMaterialUpdate;
c.OnObjectUpdate;
c.OnMaterialUpdate;
const tQ = c.oneMinus;
c.or;
c.orthographicDepthToViewZ;
c.oscSawtooth;
c.oscSine;
c.oscSquare;
c.oscTriangle;
const EP = c.output;
c.outputStruct;
c.overloadingFn;
c.overrideNode;
c.overrideNodes;
c.packHalf2x16;
c.packSnorm2x16;
c.packUnorm2x16;
c.packNormalToRGB;
c.parabola;
c.parallaxDirection;
c.parallaxUV;
c.parameter;
const wP = c.pass,
    _b = c.passTexture;
c.pcurve;
c.perspectiveDepthToViewZ;
c.pmremTexture;
c.pointShadow;
c.pointUV;
c.pointWidth;
c.positionGeometry;
c.positionLocal;
c.positionPrevious;
const DP = c.positionView;
c.positionViewDirection;
const AE = c.positionWorld;
c.positionWorldDirection;
c.posterize;
const PY = c.pow;
c.pow2;
c.pow3;
c.pow4;
c.premultiplyAlpha;
c.property;
c.radians;
const oP = c.rand;
c.range;
c.rangeFog;
c.rangeFogFactor;
c.reciprocal;
const qY = c.reference;
c.referenceBuffer;
c.reflect;
c.reflectVector;
c.reflectView;
c.reflector;
c.refract;
c.refractVector;
c.refractView;
c.reinhardToneMapping;
c.remap;
c.remapClamp;
c.renderGroup;
const sP = c.renderOutput;
c.rendererReference;
c.replaceDefaultUV;
c.rotate;
c.rotateUV;
c.roughness;
c.round;
c.rtt;
c.sRGBTransferEOTF;
c.sRGBTransferOETF;
c.sample;
c.sampler;
c.samplerComparison;
c.saturate;
c.saturation;
c.screen;
c.screenCoordinate;
c.screenDPR;
c.screenSize;
const uY = c.screenUV;
c.select;
c.setCurrentStack;
c.setName;
c.shaderStages;
c.shadow;
c.shadowPositionWorld;
c.shapeCircle;
c.sharedUniformGroup;
c.sheen;
c.sheenRoughness;
c.shiftLeft;
c.shiftRight;
c.shininess;
c.sign;
const me = c.sin;
c.sinh;
c.sinc;
c.skinning;
const zg = c.smoothstep;
c.smoothstepElement;
c.specularColor;
c.specularF90;
c.spherizeUV;
c.split;
c.spritesheetUV;
c.sqrt;
c.stack;
c.step;
c.stepElement;
c.storage;
c.storageBarrier;
c.storageTexture;
c.storageTexture3D;
c.struct;
c.sub;
c.subgroupAdd;
c.subgroupAll;
c.subgroupAnd;
c.subgroupAny;
c.subgroupBallot;
c.subgroupBroadcast;
c.subgroupBroadcastFirst;
c.subBuild;
c.subgroupElect;
c.subgroupExclusiveAdd;
c.subgroupExclusiveMul;
c.subgroupInclusiveAdd;
c.subgroupInclusiveMul;
c.subgroupIndex;
c.subgroupMax;
c.subgroupMin;
c.subgroupMul;
c.subgroupOr;
c.subgroupShuffle;
c.subgroupShuffleDown;
c.subgroupShuffleUp;
c.subgroupShuffleXor;
c.subgroupSize;
c.subgroupXor;
c.tan;
c.tanh;
c.tangentGeometry;
c.tangentLocal;
c.tangentView;
c.tangentWorld;
const RC = c.texture;
c.texture3D;
c.textureBarrier;
c.textureBicubic;
c.textureBicubicLevel;
c.textureCubeUV;
c.textureLoad;
const MP = c.textureSize;
c.textureLevel;
c.textureStore;
c.thickness;
const Fw = c.time;
c.toneMapping;
c.toneMappingExposure;
c.toonOutlinePass;
c.transformDirection;
c.transformNormal;
c.transformNormalByInverseViewMatrix;
c.transformNormalByViewMatrix;
c.transformNormalToView;
c.transformedClearcoatNormalView;
c.transformedNormalView;
c.transformedNormalWorld;
c.transmission;
c.transpose;
c.triNoise3D;
c.triplanarTexture;
c.triplanarTextures;
c.trunc;
c.uint;
c.uintBitsToFloat;
const uA = c.uniform,
    Yc = c.uniformArray;
c.uniformCubeTexture;
c.uniformGroup;
c.uniformFlow;
c.uniformTexture;
c.unpackHalf2x16;
c.unpackSnorm2x16;
c.unpackUnorm2x16;
c.unpackRGBToNormal;
c.unpremultiplyAlpha;
c.userData;
const cD = c.uv;
c.uvec2;
c.uvec3;
c.uvec4;
c.varying;
c.varyingProperty;
const ZE = c.vec2,
    Dg = c.vec3,
    sC = c.vec4;
c.vectorComponents;
c.velocity;
c.vertexColor;
c.vertexIndex;
c.vertexStage;
c.vibrance;
c.viewZToLogarithmicDepth;
c.viewZToOrthographicDepth;
const lP = c.viewZToPerspectiveDepth;
c.viewZToReversedOrthographicDepth;
c.viewZToReversedPerspectiveDepth;
c.viewport;
c.viewportCoordinate;
c.viewportDepthTexture;
c.viewportLinearDepth;
c.viewportMipTexture;
c.viewportOpaqueMipTexture;
c.viewportResolution;
c.viewportSafeUV;
c.viewportSharedTexture;
c.viewportSize;
c.viewportTexture;
c.viewportUV;
c.wgsl;
c.wgslFn;
c.workgroupArray;
c.workgroupBarrier;
c.workgroupId;
c.workingToColorSpace;
c.xor;

function eP() {
    return {
        opacity: uA(.66),
        brightness: uA(.72)
    }
}

function JP(Q) {
    const A = new Cg;
    A.name = "fog-gate";
    const I = eP(),
        g = v.entranceAngle,
        C = v.arcadeRadius + v.arcadeDepth / 2,
        {
            x: i,
            z: B
        } = vC(g, C),
        E = Math.PI * 2 / v.bayCount,
        w = 2 * Math.sin(E / 2) * C + .1,
        D = v.bayOpening,
        o = v.baySpring,
        s = new $A(qb({
            width: w,
            height: v.arcadeHeight,
            depth: v.arcadeDepth * 1.6,
            openingWidth: D,
            springHeight: o,
            uvPerMeter: PC("muro")
        }), Q.muro);
    s.position.set(i, 0, B), s.rotation.y = -g + Math.PI / 2, s.castShadow = !0, s.receiveShadow = !0, A.add(s);
    for (const e of [-1, 1]) {
        const J = new $A(mB(.9, v.arcadeHeight + 1.6, 1.9, PC("degrau")), Q.degrau),
            h = new Z(-Math.sin(g), 0, Math.cos(g));
        J.position.set(i + h.x * e * (D / 2 + .55), (v.arcadeHeight + 1.6) / 2, B + h.z * e * (D / 2 + .55)), J.rotation.y = -g + Math.PI / 2, J.castShadow = !0, J.receiveShadow = !0, A.add(J)
    }
    const M = o + Math.sqrt(D * D - D / 2 * (D / 2)),
        l = new $A(new iD(D * .98, M * .99), nP(I, D, M));
    return l.position.set(i, M * .99 / 2, B), l.rotation.y = -g + Math.PI / 2, l.renderOrder = 4, l.name = "fog-wall", A.add(l), {
        root: A,
        controls: I,
        position: new Z(i, 1.6, B)
    }
}

function nP(Q, A, I) {
    const g = new nS({
        transparent: !0,
        depthWrite: !1,
        side: hC,
        fog: !1
    });
    return g.colorNode = $i(() => {
        const C = cD(),
            i = C.y,
            B = gI(1).sub(I === 0 ? 0 : (I - A * .5) / I),
            E = zg(gI(1), B, i).mul(.5).add(.5),
            w = C.x.sub(.5).abs().div(.5),
            D = zg(E, E.mul(.55), w),
            o = Fw.mul(.16),
            s = fh(Dg(AE.x.mul(1.6), AE.y.mul(1.1).sub(o), AE.z.mul(1.6))),
            M = fh(Dg(AE.x.mul(3.7), AE.y.mul(2.4).sub(o.mul(1.8)), AE.z.mul(3.7))),
            l = s.mul(.62).add(M.mul(.38)).mul(.72).add(.55),
            e = zg(gI(.2), gI(.85), w).mul(.35).add(.85),
            J = D.mul(l).mul(e),
            h = tQ(zg(gI(.82), gI(1), i)),
            y = J.mul(h).mul(Q.opacity).clamp(0, 1),
            t = Dg(.62, .72, .86),
            G = Dg(.95, .96, .98),
            j = fC(t, G, l.clamp(0, 1));
        return sC(j.mul(Q.brightness), y)
    })(), g
}
const KE = new Z(0, 1, 0);

function cP(Q, A) {
    const I = new Cg;
    I.name = "arena", I.add(hP(Q, A)), I.add(yP(A)), I.add(jP(Q, A)), I.add(YP(Q, A)), I.add(dP(Q, A)), I.add(aP(A)), I.add(mP(Q, A)), I.add(ZP(Q, A));
    const g = JP(A);
    return I.add(g.root), {
        root: I,
        gate: g
    }
}

function hP(Q, A) {
    const I = v.groundRadius,
        g = new xi(I, I, 1, 96);
    $b(g, I, PC("chao"));
    const C = new $A(g, A.chao);
    return C.position.y = -.5, C.receiveShadow = !0, C.name = "floor", Q.addStaticCylinder(new Z(0, -.5, 0), I, .5), C
}

function yP(Q) {
    const A = new Cg;
    A.name = "floor-rings";
    for (const I of v.floorRings) {
        const g = new ly(I - .26, I + .26, 96);
        g.rotateX(-Math.PI / 2), $b(g, I, PC("degrau"));
        const C = new $A(g, Q.degrau);
        C.position.y = .012, C.receiveShadow = !0, A.add(C)
    }
    return A
}

function tP() {
    const Q = Math.PI * 2 / v.bayCount,
        A = [];
    for (let I = 0; I < v.bayCount; I++) {
        const g = v.entranceAngle + I * Q;
        I !== 0 && A.push({
            angle: g,
            index: I,
            ruined: v.ruinedBays.includes(I)
        })
    }
    return A
}

function GP() {
    const Q = Math.PI * 2 / v.bayCount;
    return 2 * Math.sin(Q / 2) * (v.arcadeRadius + v.arcadeDepth / 2) + .1
}

function jP(Q, A) {
    const I = new Cg;
    I.name = "arcade";
    const g = GP(),
        C = PC("muro"),
        i = {
            width: g,
            height: v.arcadeHeight,
            depth: v.arcadeDepth,
            openingWidth: v.bayOpening,
            springHeight: v.baySpring,
            uvPerMeter: C
        },
        B = tP(),
        E = B.filter(s => !s.ruined),
        w = B.filter(s => s.ruined);
    I.add(zY(qb(i), E, A, "bays-preserved")), w.length > 0 && w.forEach((s, M) => {
        const l = xT({
            ...i,
            seed: s.index * 7 + 3
        });
        I.add(zY(l, [s], A, `bay-ruined-${M}`))
    });
    const D = (g - v.bayOpening) / 2,
        o = new oI;
    for (const s of B) {
        const M = v.arcadeRadius + v.arcadeDepth / 2,
            {
                x: l,
                z: e
            } = vC(s.angle, M),
            J = new Z(-Math.sin(s.angle), 0, Math.cos(s.angle));
        for (const h of [-1, 1]) {
            const y = h * (v.bayOpening / 2 + D / 2);
            o.position.set(l + J.x * y, v.arcadeHeight / 2, e + J.z * y), o.quaternion.setFromAxisAngle(KE, -s.angle + Math.PI / 2), Q.addStaticBox(o, {
                x: D / 2,
                y: v.arcadeHeight / 2,
                z: v.arcadeDepth / 2
            })
        }
    }
    return I
}

function zY(Q, A, I, g) {
    const C = new GC(Q, I.muro, A.length);
    C.name = g, C.castShadow = !0, C.receiveShadow = !0;
    const i = new JA,
        B = new Z,
        E = new KI,
        w = new Z(1, 1, 1);
    return A.forEach((D, o) => {
        const s = v.arcadeRadius + v.arcadeDepth / 2,
            {
                x: M,
                z: l
            } = vC(D.angle, s);
        B.set(M, 0, l), E.setFromAxisAngle(KE, -D.angle + Math.PI / 2), i.compose(B, E, w), C.setMatrixAt(o, i)
    }), C.instanceMatrix.needsUpdate = !0, C
}

function YP(Q, A) {
    const I = Math.PI * 2 / v.bayCount,
        g = [];
    for (let s = 0; s < v.bayCount; s++) {
        const M = v.entranceAngle + s * I + I / 2;
        ZJ(M) || g.push(M)
    }
    const C = mB(v.pillarWidth, v.pillarHeight, v.pillarDepth, PC("muro")),
        i = new GC(C, A.muro, g.length);
    i.name = "buttresses", i.castShadow = !0, i.receiveShadow = !0;
    const B = new JA,
        E = new Z,
        w = new KI,
        D = new Z(1, 1, 1),
        o = new oI;
    return g.forEach((s, M) => {
        const {
            x: l,
            z: e
        } = vC(s, v.pillarRadius);
        E.set(l, v.pillarHeight / 2, e), w.setFromAxisAngle(KE, -s + Math.PI / 2), B.compose(E, w, D), i.setMatrixAt(M, B), o.position.copy(E), o.quaternion.copy(w), Q.addStaticBox(o, {
            x: v.pillarWidth / 2,
            y: v.pillarHeight / 2,
            z: v.pillarDepth / 2
        })
    }), i.instanceMatrix.needsUpdate = !0, i
}

function dP(Q, A) {
    const I = Math.PI * 2 / v.outerSegments,
        g = v.outerRadius + v.outerThickness / 2,
        C = 2 * Math.sin(I / 2) * g + .2,
        i = [];
    for (let l = 0; l < v.outerSegments; l++) {
        const e = l * I;
        ZJ(e) || i.push(e)
    }
    const B = mB(C, v.outerHeight, v.outerThickness, PC("muro")),
        E = new GC(B, A.muro, i.length);
    E.name = "outer-wall", E.castShadow = !1, E.receiveShadow = !0;
    const w = new JA,
        D = new Z,
        o = new KI,
        s = new Z(1, 1, 1),
        M = new oI;
    return i.forEach((l, e) => {
        const {
            x: J,
            z: h
        } = vC(l, g);
        D.set(J, v.outerHeight / 2, h), o.setFromAxisAngle(KE, -l + Math.PI / 2), w.compose(D, o, s), E.setMatrixAt(e, w), M.position.copy(D), M.quaternion.copy(o), Q.addStaticBox(M, {
            x: C / 2,
            y: v.outerHeight / 2,
            z: v.outerThickness / 2
        })
    }), E.instanceMatrix.needsUpdate = !0, E
}

function aP(Q) {
    const A = Math.PI * 2 / v.bayCount,
        I = v.arcadeRadius + v.arcadeDepth / 2,
        g = 2 * Math.sin(A / 2) * I + .12,
        C = [];
    for (let s = 1; s < v.bayCount; s++) C.push(v.entranceAngle + s * A);
    const i = mB(g, v.parapetHeight, v.arcadeDepth * 1.25, PC("degrau")),
        B = new GC(i, Q.degrau, C.length);
    B.name = "parapet", B.castShadow = !1, B.receiveShadow = !0;
    const E = new JA,
        w = new Z,
        D = new KI,
        o = new Z(1, 1, 1);
    return C.forEach((s, M) => {
        const {
            x: l,
            z: e
        } = vC(s, I);
        w.set(l, v.arcadeHeight + v.parapetHeight / 2, e), D.setFromAxisAngle(KE, -s + Math.PI / 2), E.compose(w, D, o), B.setMatrixAt(M, E)
    }), B.instanceMatrix.needsUpdate = !0, B
}

function mP(Q, A) {
    const I = new Cg;
    I.name = "entrance";
    const {
        x: g,
        z: C
    } = vC(v.entranceAngle, 1), i = new Z(g, 0, C), B = v.stairSteps, E = v.entranceLandingHeight / B, w = v.stairStepDepth, D = v.stairStartRadius, o = PC("degrau"), s = mB(v.stairWidth, E, w, o), M = new GC(s, A.degrau, B);
    M.name = "stairs", M.castShadow = !0, M.receiveShadow = !0;
    const l = new JA,
        e = new Z,
        J = new KI().setFromAxisAngle(KE, -v.entranceAngle + Math.PI / 2),
        h = new Z(1, 1, 1),
        y = new oI;
    for (let d = 0; d < B; d++) {
        const S = D + d * w,
            V = (d + 1) * E;
        e.copy(i).multiplyScalar(S).setY(V / 2), h.set(1, d + 1, 1), l.compose(e, J, h), M.setMatrixAt(d, l), y.position.copy(e), y.quaternion.copy(J), Q.addStaticBox(y, {
            x: v.stairWidth / 2,
            y: V / 2,
            z: w / 2
        })
    }
    M.instanceMatrix.needsUpdate = !0, I.add(M);
    const t = v.landingDepth,
        G = .8,
        j = new $A(mB(v.stairWidth + 3, G, t, o), A.degrau);
    j.position.copy(i).multiplyScalar(v.landingCenterRadius).setY(v.entranceLandingHeight - G / 2), j.quaternion.copy(J), j.receiveShadow = !0, j.castShadow = !0, I.add(j), Q.addStaticBox(j, {
        x: (v.stairWidth + 3) / 2,
        y: G / 2,
        z: t / 2
    });
    const m = t + B * w;
    for (const d of [-1, 1]) {
        const S = new $A(mB(1, 8, m, PC("muro")), A.muro),
            V = new Z(-i.z, 0, i.x).multiplyScalar(d * (v.stairWidth / 2 + 1.1));
        S.position.copy(i).multiplyScalar(D + m / 2).add(V).setY(v.entranceLandingHeight + 1), S.quaternion.copy(J), S.castShadow = !0, S.receiveShadow = !0, I.add(S), Q.addStaticBox(S, {
            x: .5,
            y: 4,
            z: m / 2
        })
    }
    const a = new $A(mB(v.stairWidth + 4, 8, 1, PC("muro")), A.muro);
    return a.position.copy(i).multiplyScalar(v.landingCenterRadius + t / 2).setY(v.entranceLandingHeight + 1), a.quaternion.copy(J), a.castShadow = !0, I.add(a), Q.addStaticBox(a, {
        x: (v.stairWidth + 4) / 2,
        y: 4,
        z: .5
    }), I
}

function ZP(Q, A) {
    const I = new Cg;
    I.name = "rubble";
    const g = PC("rocha"),
        C = [],
        i = Math.PI * 2 / v.bayCount;
    for (const M of v.ruinedBays) {
        const l = v.entranceAngle + M * i;
        for (let e = 0; e < 5; e++) {
            const J = (e - 2) * 1.5,
                h = new Z(-Math.sin(l), 0, Math.cos(l)),
                y = v.arcadeRadius - 1.4 - e % 3 * .9,
                {
                    x: t,
                    z: G
                } = vC(l, y),
                j = .9 + e * 37 % 5 * .22;
            C.push({
                position: new Z(t + h.x * J, j * .3, G + h.z * J),
                rotation: l + e * .8,
                size: j,
                seed: M * 11 + e
            })
        }
    }
    for (let M = 0; M < 9; M++) {
        const l = M * 2.39996 % (Math.PI * 2);
        if (ZJ(l)) continue;
        const e = 9 + M * 5 % 9,
            {
                x: J,
                z: h
            } = vC(l, e),
            y = .55 + M * 13 % 4 * .16;
        C.push({
            position: new Z(J, y * .24, h),
            rotation: l * 1.7,
            size: y,
            seed: 100 + M
        })
    }
    const B = [0, 1, 2].map(M => TT(M * 17 + 5, 1, g)),
        E = [
            [],
            [],
            []
        ];
    C.forEach((M, l) => E[l % 3].push(M));
    const w = new JA,
        D = new KI,
        o = new Z,
        s = new oI;
    return E.forEach((M, l) => {
        if (M.length === 0) return;
        const e = new GC(B[l], A.rocha, M.length);
        e.name = `rubble-${l}`, e.castShadow = !1, e.receiveShadow = !0, M.forEach((J, h) => {
            D.setFromAxisAngle(KE, J.rotation), o.setScalar(J.size), w.compose(J.position, D, o), e.setMatrixAt(h, w), s.position.copy(J.position), s.quaternion.copy(D), Q.addStaticBox(s, {
                x: J.size * .5,
                y: J.size * .32,
                z: J.size * .45
            })
        }), e.instanceMatrix.needsUpdate = !0, I.add(e)
    }), I
}

function $b(Q, A, I) {
    Pb(Q, A * 2 * I)
}
const h0 = {
    void: new hA("#05070c"),
    moon: new hA("#8fa9c9"),
    fire: new hA("#ff8a2a"),
    ember: new hA("#ffd17a"),
    moss: new hA("#3d4a2b")
};

function SP(Q) {
    const A = new Cg;
    A.name = "lighting";
    const I = AU(1536);
    A.add(I, I.target);
    const g = new Ia(h0.moon.getHex(), 1314570, .06);
    A.add(g);
    const C = FP(),
        i = C.map(E => new Z(E.position.x, E.position.y - .55, E.position.z));
    Q.add(A);
    const B = {
        moon: I,
        fill: g,
        braziers: [],
        brazierPositions: i,
        root: A,
        sources: C,
        assigned: []
    };
    return Lh(B, 1 / 0), B
}

function AU(Q) {
    const A = new cy(h0.moon.getHex(), 1.05);
    return A.name = "moon", A.position.set(-26, 34, -30), A.target.position.set(0, 0, 4), A.castShadow = !0, A.shadow.mapSize.set(Q, Q), A.shadow.camera.near = 6, A.shadow.camera.far = 110, A.shadow.camera.left = -27, A.shadow.camera.right = 27, A.shadow.camera.top = 27, A.shadow.camera.bottom = -27, A.shadow.bias = -7e-4, A.shadow.normalBias = .035, A.shadow.intensity = .92, A
}

function vY(Q, A) {
    const I = Q.moon;
    if (I.shadow.mapSize.x === A) return;
    const g = AU(A);
    g.intensity = I.intensity, Q.root.remove(I, I.target), I.dispose(), Q.root.add(g, g.target), Q.moon = g
}

function FP() {
    const Q = [],
        A = Math.PI * 2 / v.brazierCount;
    for (let i = 0; i < v.brazierCount; i++) {
        const B = i * A + A / 2;
        if (ZJ(B)) continue;
        const {
            x: E,
            z: w
        } = vC(B, v.brazierRadius);
        Q.push({
            position: new Z(E, v.brazierHeight + .55, w),
            distance: 12,
            seed: Q.length * 12.9898
        })
    }
    const {
        x: I,
        z: g
    } = vC(v.entranceAngle, v.floorRadius + 4), C = new Z(-g, 0, I).normalize().multiplyScalar(3.1);
    for (const i of [-1, 1]) Q.push({
        position: new Z(I + C.x * i, v.entranceLandingHeight + 1.4, g + C.z * i),
        distance: 10,
        seed: Q.length * 12.9898
    });
    return Q
}

function Lh(Q, A) {
    const I = Math.min(Q.sources.length, A);
    for (; Q.braziers.length > I;) {
        const g = Q.braziers.pop();
        Q.root.remove(g), g.dispose()
    }
    for (; Q.braziers.length < I;) {
        const g = new ny(h0.fire.getHex(), 15, 12, 2);
        g.name = `brazier-light-${Q.braziers.length}`, g.castShadow = !1, Q.root.add(g), Q.braziers.push(g)
    }
    Q.assigned = Q.braziers.map((g, C) => C);
    for (let g = 0; g < I; g++) IU(Q.braziers[g], Q.sources[g])
}

function IU(Q, A) {
    Q.position.copy(A.position), Q.distance = A.distance
}
const NP = 1.5,
    WM = [],
    uQ = [];

function bP(Q, A, I) {
    const {
        sources: g,
        braziers: C,
        assigned: i
    } = Q;
    if (C.length < g.length) {
        for (let B = 0; B < g.length; B++) WM[B] = B, uQ[B] = g[B].position.distanceToSquared(A);
        WM.length = g.length, WM.sort((B, E) => uQ[B] - uQ[E]);
        for (let B = 0; B < C.length; B++) {
            const E = WM[B];
            if (i.includes(E)) continue;
            let w = 0;
            for (let o = 1; o < i.length; o++) uQ[i[o]] > uQ[i[w]] && (w = o);
            Math.sqrt(uQ[i[w]]) - Math.sqrt(uQ[E]) < NP || (i[w] = E, IU(C[w], g[E]))
        }
    }
    for (let B = 0; B < C.length; B++) {
        const E = g[i[B]],
            w = Math.sin(I * 11.3 + E.seed) * .5 + Math.sin(I * 23.7 + E.seed * 1.7) * .3 + Math.sin(I * 4.1 + E.seed * .6) * .2;
        C[B].intensity = 14.5 + w * 3.4
    }
}

function UP() {
    return {
        distanceDensity: uA(.0115),
        groundDensity: uA(.042),
        groundHeight: uA(2.4),
        color: uA(new hA("#131c29"))
    }
}

function XP(Q) {
    const A = UP(),
        I = DP.z.negate().max(0),
        g = tQ(zg(gI(0), A.groundHeight, AE.y)),
        C = A.distanceDensity.add(A.groundDensity.mul(g)),
        i = I.mul(C),
        B = tQ(vT(i.mul(i).negate()));
    return Q.fog = null, Q.fogNode = _T(A.color, B.clamp(0, 1)), A
}
const dc = new hA("#ffd17a"),
    ac = new hA("#ff8a2a"),
    gU = Dg(dc.r, dc.g, dc.b),
    CU = Dg(ac.r, ac.g, ac.b),
    rh = Q => vb(Q, "vec3"),
    RP = Q => vb(Q, "float"),
    _Y = 10,
    $Y = 2.1;

function VP() {
    return {
        flameBrightness: uA(2.6),
        sparkBrightness: uA(2.2)
    }
}

function pP(Q, A) {
    const I = new Cg;
    I.name = "brazier-fx";
    const g = VP();
    return I.add(KP(Q, A)), I.add(HP(Q, g)), I.add(kP(Q, g)), {
        root: I,
        controls: g
    }
}

function KP(Q, A) {
    const I = new Cg,
        g = new GC(new xi(.42, .26, .46, 12), A, Q.length),
        C = new GC(new xi(.11, .13, 1.1, 8), A, Q.length);
    g.castShadow = !0, C.castShadow = !0;
    const i = new JA,
        B = new Z(1, 1, 1),
        E = new KI;
    return Q.forEach((w, D) => {
        i.compose(w, E, B), g.setMatrixAt(D, i), i.compose(new Z(w.x, w.y - .78, w.z), E, B), C.setMatrixAt(D, i)
    }), g.instanceMatrix.needsUpdate = !0, C.instanceMatrix.needsUpdate = !0, I.add(g, C), I
}

function WP() {
    const Q = new iD(1, 1);
    return Q.translate(0, .5, 0), Q
}

function HP(Q, A) {
    const I = Q.length * 2,
        g = new Float32Array(I * 3);
    Q.forEach((w, D) => {
        for (let o = 0; o < 2; o++) {
            const s = (D * 2 + o) * 3;
            g[s] = w.x, g[s + 1] = w.y + .12, g[s + 2] = w.z
        }
    });
    const C = WP();
    C.setAttribute("flameOrigin", new yC(g, 3));
    const i = new JJ({
            transparent: !0,
            depthWrite: !1,
            blending: DQ
        }),
        B = gI(TY).mod(2);
    i.positionNode = rh("flameOrigin"), i.scaleNode = fC(ZE(.68, 1.3), ZE(.46, .86), B), i.colorNode = $i(() => {
        const w = cD(),
            D = w.y,
            o = gI(TY).mul(2.399),
            s = Fw.mul(1.35).add(o),
            l = fh(Dg(w.x.mul(3.4), D.mul(2.6).sub(s), o)).mul(.24).mul(D),
            e = tQ(D).pow(.72),
            J = w.x.sub(.5).add(l).abs(),
            h = e.mul(.34).add(.015),
            y = zg(h, h.mul(.2), J),
            t = zg(gI(1), gI(.68), D),
            G = zg(gI(0), gI(.06), D),
            j = y.mul(t).mul(G),
            m = tQ(D).pow(1.5),
            a = fC(CU, gU, m),
            d = me(Fw.mul(9.3).add(o)).mul(.09).add(me(Fw.mul(3.1).add(o)).mul(.07)).add(.94);
        return sC(a.mul(A.flameBrightness).mul(d), j.mul(d))
    })();
    const E = new GC(C, i, I);
    return E.name = "flames", E.frustumCulled = !1, E.renderOrder = 2, E
}

function kP(Q, A) {
    const I = Q.length * _Y,
        g = new Float32Array(I * 3),
        C = new Float32Array(I * 3),
        i = new Float32Array(I);
    let B = 0;
    for (const J of Q)
        for (let h = 0; h < _Y; h++) {
            g[B * 3] = J.x, g[B * 3 + 1] = J.y + .28, g[B * 3 + 2] = J.z;
            const y = Math.random() * Math.PI * 2,
                t = .2 + Math.random() * .42;
            C[B * 3] = Math.cos(y) * t, C[B * 3 + 1] = 1.05 + Math.random() * 1.5, C[B * 3 + 2] = Math.sin(y) * t, i[B] = Math.random(), B++
        }
    const E = new iD(1, 1);
    E.setAttribute("sparkOrigin", new yC(g, 3)), E.setAttribute("sparkDrift", new yC(C, 3)), E.setAttribute("sparkOffset", new yC(i, 1));
    const w = new JJ({
            transparent: !0,
            depthWrite: !1,
            blending: DQ
        }),
        D = $T(Fw.div($Y).add(RP("sparkOffset"))),
        o = D.mul($Y),
        M = rh("sparkDrift").mul(o).sub(Dg(0, o.mul(o).mul(.3), 0));
    w.positionNode = rh("sparkOrigin").add(M);
    const l = me(D.min(1).mul(Math.PI)).mul(.05);
    w.scaleNode = ZE(l, l), w.colorNode = $i(() => {
        const J = cD().sub(ZE(.5, .5)),
            h = zg(gI(.5), gI(.03), J.length()),
            y = fC(CU, gU, h);
        return sC(y.mul(A.sparkBrightness), h)
    })();
    const e = new GC(E, w, I);
    return e.name = "sparks", e.frustumCulled = !1, e.renderOrder = 3, e
}
const ii = new lD,
    fP = new _,
    OP = new _(1, 0),
    LP = new _(0, 1);
let mc;
const rP = $i(({
    input: Q,
    threshold: A,
    smoothWidth: I
}) => {
    const g = gP(Q.rgb),
        C = zg(A, A.add(I), g);
    return fC(sC(0), Q, C)
});
class xP extends SI {
    static get type() {
        return "BloomNode"
    }
    constructor(A, I = 1, g = 0, C = 0) {
        super("vec4"), this.inputNode = A, this.strength = I.isNode ? I : uA(I), this.radius = g.isNode ? g : uA(g), this.threshold = C.isNode ? C : uA(C), this.smoothWidth = uA(.01), this._resolutionScale = .5, this.highPassFn = rP, this._renderTargetsHorizontal = [], this._renderTargetsVertical = [], this._nMips = 5, this._renderTargetBright = new _g(1, 1, {
            depthBuffer: !1,
            type: CI
        }), this._renderTargetBright.texture.name = "UnrealBloomPass.bright", this._renderTargetBright.texture.generateMipmaps = !1;
        for (let i = 0; i < this._nMips; i++) {
            const B = new _g(1, 1, {
                depthBuffer: !1,
                type: CI
            });
            B.texture.name = "UnrealBloomPass.h" + i, B.texture.generateMipmaps = !1, this._renderTargetsHorizontal.push(B);
            const E = new _g(1, 1, {
                depthBuffer: !1,
                type: CI
            });
            E.texture.name = "UnrealBloomPass.v" + i, E.texture.generateMipmaps = !1, this._renderTargetsVertical.push(E)
        }
        this._compositeMaterial = null, this._highPassFilterMaterial = null, this._separableBlurMaterials = [], this._textureNodeBright = RC(this._renderTargetBright.texture), this._textureNodeBlur0 = RC(this._renderTargetsVertical[0].texture), this._textureNodeBlur1 = RC(this._renderTargetsVertical[1].texture), this._textureNodeBlur2 = RC(this._renderTargetsVertical[2].texture), this._textureNodeBlur3 = RC(this._renderTargetsVertical[3].texture), this._textureNodeBlur4 = RC(this._renderTargetsVertical[4].texture), this._textureOutput = _b(this, this._renderTargetsHorizontal[0].texture), this.updateBeforeType = tA.FRAME
    }
    getTextureNode() {
        return this._textureOutput
    }
    setResolutionScale(A) {
        return this._resolutionScale = A, this
    }
    getResolutionScale() {
        return this._resolutionScale
    }
    setSize(A, I) {
        let g = Math.floor(A * this._resolutionScale),
            C = Math.floor(I * this._resolutionScale);
        this._renderTargetBright.setSize(g, C);
        for (let i = 0; i < this._nMips; i++) this._renderTargetsHorizontal[i].setSize(g, C), this._renderTargetsVertical[i].setSize(g, C), this._separableBlurMaterials[i].invSize.value.set(1 / g, 1 / C), g = Math.floor(g / 2), C = Math.floor(C / 2)
    }
    updateBefore(A) {
        const {
            renderer: I
        } = A;
        mc = ql.resetRendererState(I, mc);
        const g = I.getDrawingBufferSize(fP);
        this.setSize(g.width, g.height), I.setRenderTarget(this._renderTargetBright), ii.material = this._highPassFilterMaterial, ii.name = "Bloom [ High Pass ]", ii.render(I);
        let C = this._renderTargetBright;
        for (let i = 0; i < this._nMips; i++) ii.material = this._separableBlurMaterials[i], this._separableBlurMaterials[i].colorTexture.value = C.texture, this._separableBlurMaterials[i].direction.value = OP, I.setRenderTarget(this._renderTargetsHorizontal[i]), ii.name = `Bloom [ Blur Horizontal - ${i} ]`, ii.render(I), this._separableBlurMaterials[i].colorTexture.value = this._renderTargetsHorizontal[i].texture, this._separableBlurMaterials[i].direction.value = LP, I.setRenderTarget(this._renderTargetsVertical[i]), ii.name = `Bloom [ Blur Vertical - ${i} ]`, ii.render(I), C = this._renderTargetsVertical[i];
        I.setRenderTarget(this._renderTargetsHorizontal[0]), ii.material = this._compositeMaterial, ii.name = "Bloom [ Composite ]", ii.render(I), ql.restoreRendererState(I, mc)
    }
    setup(A) {
        this._highPassFilterMaterial = this._highPassFilterMaterial || new JI, this._highPassFilterMaterial.fragmentNode = this.highPassFn({
            input: this.inputNode,
            threshold: this.threshold,
            smoothWidth: this.smoothWidth
        }).context(A.getSharedContext()), this._highPassFilterMaterial.name = "Bloom_highPass", this._highPassFilterMaterial.needsUpdate = !0;
        const I = [6, 10, 14, 18, 22];
        for (let E = 0; E < this._nMips; E++) this._separableBlurMaterials.push(this._getSeparableBlurMaterial(A, I[E]));
        const g = Yc([1, .8, .6, .4, .2]),
            C = Yc([new Z(1, 1, 1), new Z(1, 1, 1), new Z(1, 1, 1), new Z(1, 1, 1), new Z(1, 1, 1)]),
            i = $i(([E, w]) => {
                const D = gI(1.2).sub(E);
                return fC(E, D, w)
            }).setLayout({
                name: "lerpBloomFactor",
                type: "float",
                inputs: [{
                    name: "factor",
                    type: "float"
                }, {
                    name: "radius",
                    type: "float"
                }]
            }),
            B = $i(() => {
                const E = i(g.element(0), this.radius).mul(sC(C.element(0), 1)).mul(this._textureNodeBlur0),
                    w = i(g.element(1), this.radius).mul(sC(C.element(1), 1)).mul(this._textureNodeBlur1),
                    D = i(g.element(2), this.radius).mul(sC(C.element(2), 1)).mul(this._textureNodeBlur2),
                    o = i(g.element(3), this.radius).mul(sC(C.element(3), 1)).mul(this._textureNodeBlur3),
                    s = i(g.element(4), this.radius).mul(sC(C.element(4), 1)).mul(this._textureNodeBlur4);
                return E.add(w).add(D).add(o).add(s).mul(this.strength)
            });
        return this._compositeMaterial = this._compositeMaterial || new JI, this._compositeMaterial.fragmentNode = B().context(A.getSharedContext()), this._compositeMaterial.name = "Bloom_comp", this._compositeMaterial.needsUpdate = !0, this._textureOutput
    }
    dispose() {
        for (let A = 0; A < this._renderTargetsHorizontal.length; A++) this._renderTargetsHorizontal[A].dispose();
        for (let A = 0; A < this._renderTargetsVertical.length; A++) this._renderTargetsVertical[A].dispose();
        this._renderTargetBright.dispose(), this._highPassFilterMaterial !== null && this._highPassFilterMaterial.dispose(), this._compositeMaterial !== null && this._compositeMaterial.dispose();
        for (let A = 0; A < this._separableBlurMaterials.length; A++) this._separableBlurMaterials[A].dispose()
    }
    _getSeparableBlurMaterial(A, I) {
        const g = [],
            C = I / 3;
        for (let l = 0; l < I; l++) g.push(.39894 * Math.exp(-.5 * l * l / (C * C)) / C);
        const i = RC(null),
            B = Yc(g),
            E = uA(new _),
            w = uA(new _(.5, .5)),
            D = cD(),
            o = l => i.sample(l),
            s = $i(() => {
                const l = o(D).rgb.mul(B.element(0)).toVar();
                return Wh({
                    start: kh(1),
                    end: kh(I),
                    type: "int",
                    condition: "<"
                }, ({
                    i: e
                }) => {
                    const J = gI(e),
                        h = B.element(e),
                        y = w.mul(E).mul(J),
                        t = o(D.add(y)).rgb,
                        G = o(D.sub(y)).rgb;
                    l.addAssign(Hh(t, G).mul(h))
                }), sC(l, 1)
            }),
            M = new JI;
        return M.fragmentNode = s().context(A.getSharedContext()), M.name = "Bloom_separable", M.needsUpdate = !0, M.colorTexture = i, M.direction = w, M.invSize = E, M
    }
}
const TP = (Q, A, I, g) => new xP(Oh(Q), A, I, g),
    Zc = new lD,
    PP = new _,
    qP = [60, 300, 180, 240, 120, 0];
let Sc;
class uP extends SI {
    static get type() {
        return "GTAONode"
    }
    constructor(A, I, g) {
        super("float"), this.depthNode = A, this.normalNode = I, this.resolutionScale = 1, this.updateBeforeType = qT.FRAME, this._aoRenderTarget = new _g(1, 1, {
            depthBuffer: !1,
            format: JC
        }), this._aoRenderTarget.texture.name = "GTAONode.AO", this.radius = uA(.25), this.resolution = uA(new _), this.thickness = uA(1), this.distanceExponent = uA(1), this.distanceFallOff = uA(1), this.scale = uA(1), this.samples = uA(16), this.useTemporalFiltering = !1, this._noiseNode = RC(zP()), this._cameraProjectionMatrix = uA(g.projectionMatrix), this._cameraProjectionMatrixInverse = uA(g.projectionMatrixInverse), this._cameraNear = qY("near", "float", g), this._cameraFar = qY("far", "float", g), this._temporalDirection = uA(0), this._material = new JI, this._material.name = "GTAO", this._textureNode = _b(this, this._aoRenderTarget.texture)
    }
    getTextureNode() {
        return this._textureNode
    }
    setSize(A, I) {
        A = Math.round(this.resolutionScale * A), I = Math.round(this.resolutionScale * I), this.resolution.value.set(A, I), this._aoRenderTarget.setSize(A, I)
    }
    updateBefore(A) {
        const {
            renderer: I
        } = A;
        if (Sc = ql.resetRendererState(I, Sc), this.useTemporalFiltering === !0) {
            const C = A.frameId;
            this._temporalDirection.value = qP[C % 6] / 360
        } else this._temporalDirection.value = 0;
        const g = I.getDrawingBufferSize(PP);
        this.setSize(g.width, g.height), Zc.material = this._material, Zc.name = "AO", I.setClearColor(16777215, 1), I.setRenderTarget(this._aoRenderTarget), Zc.render(I), ql.restoreRendererState(I, Sc)
    }
    setup(A) {
        const I = cD(),
            g = E => {
                const w = this.depthNode.sample(E).r;
                if (A.renderer.logarithmicDepthBuffer === !0) {
                    const D = IP(w, this._cameraNear, this._cameraFar);
                    return lP(D, this._cameraNear, this._cameraFar)
                }
                return w
            },
            C = E => this._noiseNode.sample(E),
            i = E => this.normalNode !== null ? this.normalNode.sample(E).rgb.normalize() : AP(E, this.depthNode.value, this._cameraProjectionMatrixInverse),
            B = $i(() => {
                const E = g(I).toVar();
                E.greaterThanEqual(1).discard();
                const w = tc(I, E, this._cameraProjectionMatrixInverse).toVar(),
                    D = i(I).toVar(),
                    o = this.radius,
                    s = MP(this._noiseNode, 0);
                let M = ZE(I.x, I.y.oneMinus());
                M = M.mul(this.resolution.div(s));
                const l = C(M),
                    e = l.xyz.mul(2).sub(1),
                    J = Dg(e.xy, 0).normalize(),
                    h = Dg(J.y.mul(-1), J.x, 0),
                    y = CP(J, h, Dg(0, 0, 1)),
                    t = this.samples.lessThan(30).select(3, 5).toVar(),
                    G = Hh(this.samples, t.sub(1)).div(t).toVar(),
                    j = gI(0).toVar();
                return Wh({
                    start: kh(0),
                    end: t,
                    type: "int",
                    condition: "<"
                }, ({
                    i: m
                }) => {
                    const a = gI(m).div(gI(t)).mul(uT).add(this._temporalDirection).toVar(),
                        d = sC(hc(a), me(a), 0, Hh(.5, jc(.5, l.w)));
                    d.xyz = TD(y.mul(d.xyz));
                    const S = TD(w.xyz.negate()).toVar(),
                        V = TD(yc(d.xyz, S)).toVar(),
                        K = yc(V, S).toVar(),
                        W = D.sub(V.mul(qQ(D, V))).toVar(),
                        x = W.length().toVar(),
                        q = W.div(Gc(x, gI(1e-4))).toVar(),
                        z = qQ(q, K).toVar(),
                        L = rY(qQ(q, S), 0, 1).toVar(),
                        cA = z.greaterThanEqual(0).select(gI(1), gI(-1)).mul(cc(L)).toVar(),
                        NA = yc(q, V).toVar(),
                        YA = ZE(qQ(S, NA), qQ(S, NA.negate())).toVar();
                    Wh({
                        end: G,
                        type: "int",
                        name: "j",
                        condition: "<"
                    }, ({
                        j: EB
                    }) => {
                        const Gs = d.xyz.mul(o).mul(d.w).mul(PY(zT(gI(EB).add(1), gI(G)), this.distanceExponent)),
                            js = xY(w.add(Gs), this._cameraProjectionMatrix).toVar(),
                            Ys = g(js).toVar(),
                            XQ = tc(js, Ys, this._cameraProjectionMatrixInverse).toVar().sub(w).toVar();
                        OY(LY(XQ.z).lessThan(this.thickness), () => {
                            const oA = qQ(S, TD(XQ));
                            YA.x.addAssign(Gc(0, jc(oA.sub(YA.x), fC(1, gI(2).div(gI(EB).add(2)), this.distanceFallOff))))
                        });
                        const ds = xY(w.sub(Gs), this._cameraProjectionMatrix).toVar(),
                            _C = g(ds).toVar(),
                            QA = tc(ds, _C, this._cameraProjectionMatrixInverse).toVar().sub(w).toVar();
                        OY(LY(QA.z).lessThan(this.thickness), () => {
                            const oA = qQ(S, TD(QA));
                            YA.y.addAssign(Gc(0, jc(oA.sub(YA.y), fC(1, gI(2).div(gI(EB).add(2)), this.distanceFallOff))))
                        })
                    });
                    const dA = cc(YA.y).toVar(),
                        yA = cc(YA.x).negate().toVar(),
                        FA = hc(dA.mul(2).sub(cA)).negate().add(L).add(dA.mul(2).mul(z)),
                        RA = hc(yA.mul(2).sub(cA)).negate().add(L).add(yA.mul(2).mul(z)),
                        yg = FA.add(RA).mul(.25);
                    j.addAssign(x.mul(yg))
                }), j.assign(rY(j.div(t), 0, 1)), j.assign(PY(j, this.scale)), j
            });
        return this._material.fragmentNode = B().context(A.getSharedContext()), this._material.needsUpdate = !0, this._textureNode
    }
    dispose() {
        this._aoRenderTarget.dispose(), this._material.dispose()
    }
}

function zP(Q = 5) {
    const A = Math.floor(Q) % 2 === 0 ? Math.floor(Q) + 1 : Math.floor(Q),
        I = vP(A),
        g = I.length,
        C = new Uint8Array(g * 4);
    for (let B = 0; B < g; ++B) {
        const E = I[B],
            w = 2 * Math.PI * E / g,
            D = new Z(Math.cos(w), Math.sin(w), 0).normalize();
        C[B * 4] = (D.x * .5 + .5) * 255, C[B * 4 + 1] = (D.y * .5 + .5) * 255, C[B * 4 + 2] = 127, C[B * 4 + 3] = 255
    }
    const i = new GQ(C, A, A);
    return i.wrapS = Pg, i.wrapT = Pg, i.needsUpdate = !0, i
}

function vP(Q) {
    const A = Math.floor(Q) % 2 === 0 ? Math.floor(Q) + 1 : Math.floor(Q),
        I = A * A,
        g = Array(I).fill(0);
    let C = Math.floor(A / 2),
        i = A - 1;
    for (let B = 1; B <= I;) {
        if (C === -1 && i === A ? (i = A - 2, C = 0) : (i === A && (i = 0), C < 0 && (C = A - 1)), g[C * A + i] !== 0) {
            i -= 2, C++;
            continue
        } else g[C * A + i] = B++;
        i++, C--
    }
    return g
}
const _P = (Q, A, I) => new uP(Oh(Q), Oh(A), I);

function $P() {
    return {
        exposure: uA(1.55),
        bloomStrength: uA(.42),
        bloomRadius: uA(.85),
        bloomThreshold: uA(.62),
        aoIntensity: uA(.8),
        vignette: uA(.8),
        grain: uA(.028),
        shadowTint: uA(1),
        highlightTint: uA(.6),
        saturation: uA(1.06)
    }
}

function A4(Q, A, I, g, C) {
    const i = $P(),
        B = new xr(Q);
    B.outputColorTransform = !1;
    let E = Ad(A, I, g, C, i);
    B.outputNode = E.output;
    let w = 0,
        D = 0;
    return {
        processing: B,
        controls: i,
        setSize(o, s) {
            w = o, D = s, E.setSize(o, s)
        },
        setQuality(o) {
            E.dispose(), E = Ad(A, I, g, o, i), w && D && E.setSize(w, D), B.outputNode = E.output, B.needsUpdate = !0
        },
        render() {
            B.render()
        }
    }
}

function Ad(Q, A, I, g, C) {
    const i = I === "webgpu" && g.ao,
        B = wP(Q, A);
    i && B.setMRT(iP({
        output: EP,
        normal: QP
    }));
    const E = B.getTextureNode("output"),
        w = i ? _P(B.getTextureNode("depth"), B.getTextureNode("normal"), A) : null;
    w && (w.distanceExponent.value = 1, w.distanceFallOff.value = 1, w.radius.value = .3, w.scale.value = 1, w.thickness.value = 1, w.samples.value = g.aoSamples, w.resolutionScale = .5);
    const D = w ? E.mul(fC(gI(1), w.getTextureNode().r, C.aoIntensity)) : E,
        o = TP(D, C.bloomStrength, C.bloomRadius, C.bloomThreshold),
        s = $i(() => {
            const e = D.add(o),
                J = e.rgb.mul(C.exposure),
                h = J.dot(Dg(.2126, .7152, .0722)),
                y = tQ(zg(0, .28, h)),
                t = zg(.22, 1.4, h),
                G = Dg(.74, .95, 1.04),
                j = Dg(1.08, .98, .84),
                m = Dg(1, 1, 1),
                a = J.mul(fC(m, G, y.mul(C.shadowTint))).mul(fC(m, j, t.mul(C.highlightTint)));
            return sC(a, e.a)
        })(),
        M = sP(s);
    return {
        output: $i(() => {
            const e = M.rgb,
                J = e.dot(Dg(.2126, .7152, .0722)),
                h = fC(Dg(J, J, J), e, C.saturation),
                y = uY.sub(.5).length(),
                t = tQ(zg(.34, .86, y).mul(C.vignette)),
                G = oP(uY.add(Fw.mul(.37))).sub(.5),
                j = C.grain.mul(tQ(zg(.05, .6, J)).add(.25)),
                m = h.mul(t).add(G.mul(j));
            return sC(m.clamp(0, 1), M.a)
        })(),
        setSize(e, J) {
            w?.setSize(e, J)
        },
        dispose() {
            o.dispose(), w?.dispose(), B.dispose()
        }
    }
}
const I4 = 1.55,
    g4 = .62,
    C4 = 1.05,
    Id = 4.3,
    i4 = 5.4,
    gd = -.52,
    Cd = .95,
    B4 = .34,
    Q4 = 1.5;
class E4 {
    constructor(A, I) {
        this.camera = A, this.physics = I
    }
    camera;
    physics;
    yaw = $M;
    pitch = .14;
    pivot = new Z;
    desired = new Z;
    lookTarget = new Z;
    lateral = new Z;
    forward = new Z;
    toTarget = new Z;
    rayDirection = new Z;
    distance = Id;
    shake = 0;
    shakeStrength = 0;
    cinematic = null;
    getForward(A) {
        return A.set(Math.sin(this.yaw), 0, Math.cos(this.yaw))
    }
    getRight(A) {
        return A.set(-Math.cos(this.yaw), 0, Math.sin(this.yaw))
    }
    addLook(A) {
        this.yaw -= A.x, this.pitch = Vo.clamp(this.pitch + A.y, gd, Cd)
    }
    punch(A) {
        this.shakeStrength = Math.max(this.shakeStrength, A), this.shake = .28
    }
    playCinematic(A) {
        this.cinematic = {
            time: 0,
            duration: A.duration,
            from: A.from.clone(),
            to: A.to.clone(),
            lookFrom: A.lookFrom.clone(),
            lookTo: A.lookTo.clone()
        }
    }
    get inCinematic() {
        return this.cinematic !== null
    }
    cancelCinematic() {
        this.cinematic = null
    }
    update(A, I, g, C) {
        if (this.cinematic) {
            this.updateCinematic(A);
            return
        }
        if (this.pivot.copy(I.position), this.pivot.y += I4 * (g / 1.85), C) {
            this.toTarget.copy(C.position).sub(I.position);
            const E = Math.hypot(this.toTarget.x, this.toTarget.z),
                w = Math.atan2(this.toTarget.x, this.toTarget.z),
                D = C.position.y + 1.6 - this.pivot.y,
                o = Vo.clamp(-Math.atan2(D, Math.max(2.5, E)) * .55 + .04, gd, Cd);
            this.yaw = w4(this.yaw, w, A * 7), this.pitch += (o - this.pitch) * Math.min(1, A * 6), this.distance += (Math.min(i4, 3.6 + E * .12) - this.distance) * Math.min(1, A * 4)
        } else this.distance += (Id - this.distance) * Math.min(1, A * 4);
        this.getForward(this.forward), this.getRight(this.lateral);
        const i = C ? C4 : g4,
            B = Math.cos(this.pitch);
        if (this.desired.copy(this.pivot).addScaledVector(this.lateral, i).addScaledVector(this.forward, -this.distance * B).setY(this.pivot.y + this.distance * Math.sin(this.pitch)), this.clampAgainstWorld(), this.shake > 0) {
            this.shake -= A;
            const E = this.shakeStrength * Math.max(0, this.shake) * .6;
            this.desired.x += (Math.random() - .5) * E, this.desired.y += (Math.random() - .5) * E, this.desired.z += (Math.random() - .5) * E, this.shake <= 0 && (this.shakeStrength = 0)
        }
        this.camera.position.copy(this.desired), this.lookTarget.copy(this.pivot), C ? this.lookTarget.lerp(this.toTarget.copy(C.position).setY(C.position.y + 1.4), .4) : this.lookTarget.y += .25, this.lookTarget.addScaledVector(this.lateral, i), this.camera.lookAt(this.lookTarget)
    }
    updateCinematic(A) {
        const I = this.cinematic;
        if (!I) return;
        I.time += A;
        const g = Math.min(1, I.time / I.duration),
            C = g * g * (3 - 2 * g);
        this.desired.copy(I.from).lerp(I.to, C), this.camera.position.copy(this.desired), this.lookTarget.copy(I.lookFrom).lerp(I.lookTo, C), this.camera.lookAt(this.lookTarget), g >= 1 && (this.cinematic = null)
    }
    clampAgainstWorld() {
        this.rayDirection.copy(this.desired).sub(this.pivot);
        const A = this.rayDirection.length();
        if (A < .001) return;
        this.rayDirection.divideScalar(A);
        const I = new this.physics.api.Ray({
                x: this.pivot.x,
                y: this.pivot.y,
                z: this.pivot.z
            }, {
                x: this.rayDirection.x,
                y: this.rayDirection.y,
                z: this.rayDirection.z
            }),
            g = this.physics.world.castRay(I, A, !0, void 0, Ye(fg.player, fg.world));
        if (g && g.timeOfImpact < A) {
            const C = Math.max(Q4, g.timeOfImpact - B4);
            this.desired.copy(this.pivot).addScaledVector(this.rayDirection, C)
        }
    }
}

function w4(Q, A, I) {
    let g = A - Q;
    for (; g > Math.PI;) g -= Math.PI * 2;
    for (; g < -Math.PI;) g += Math.PI * 2;
    return Q + g * Math.min(1, I)
}
const D4 = -26,
    o4 = .04,
    s4 = new Z(0, 1, 0);
class iU {
    constructor(A, I) {
        this.physics = A, this.radius = I.radius, this.height = I.height, this.maxHealth = I.maxHealth, this.maxStamina = I.maxStamina, this.health = I.maxHealth, this.stamina = I.maxStamina;
        const g = Math.max(.01, I.height / 2 - I.radius);
        this.body = A.world.createRigidBody(A.api.RigidBodyDesc.kinematicPositionBased().setTranslation(I.position.x, I.position.y + I.height / 2, I.position.z)), this.collider = A.world.createCollider(A.api.ColliderDesc.capsule(g, I.radius).setCollisionGroups(Ye(I.layer, I.mask | fg.world)), this.body), this.controller = A.createCharacterController(), this.syncObject()
    }
    physics;
    object = new Cg;
    velocity = new Z;
    body;
    collider;
    controller;
    desired = new Z;
    quaternion = new KI;
    grounded = !1;
    stuck = !1;
    health;
    stamina;
    facing = 0;
    maxHealth;
    maxStamina;
    radius;
    height;
    get center() {
        const A = this.body.translation();
        return new Z(A.x, A.y, A.z)
    }
    get feet() {
        return this.center.setY(this.center.y - this.height / 2)
    }
    get alive() {
        return this.health > 0
    }
    teleport(A) {
        this.body.setNextKinematicTranslation({
            x: A.x,
            y: A.y + this.height / 2,
            z: A.z
        }), this.body.setTranslation({
            x: A.x,
            y: A.y + this.height / 2,
            z: A.z
        }, !0), this.velocity.set(0, 0, 0), this.syncObject()
    }
    step(A, I) {
        if (this.velocity.x = I.x, this.velocity.z = I.z, this.grounded) {
            this.velocity.y = 0;
            const E = this.stuck ? o4 : -.6 * A;
            this.desired.set(this.velocity.x * A, E, this.velocity.z * A)
        } else this.velocity.y += D4 * A, this.desired.copy(this.velocity).multiplyScalar(A);
        this.controller.computeColliderMovement(this.collider, this.desired);
        const g = this.controller.computedMovement();
        this.grounded = this.controller.computedGrounded(), this.grounded && this.velocity.y < 0 && (this.velocity.y = 0);
        const C = Math.hypot(this.desired.x, this.desired.z),
            i = Math.hypot(g.x, g.z);
        this.stuck = C > 1e-4 && i < C * .02;
        const B = this.body.translation();
        this.body.setNextKinematicTranslation({
            x: B.x + g.x,
            y: B.y + g.y,
            z: B.z + g.z
        })
    }
    turnTo(A, I, g = 12) {
        let C = A - this.facing;
        for (; C > Math.PI;) C -= Math.PI * 2;
        for (; C < -Math.PI;) C += Math.PI * 2;
        this.facing += C * Math.min(1, g * I)
    }
    snapTo(A) {
        this.facing = A
    }
    syncObject() {
        const A = this.body.translation();
        this.object.position.set(A.x, A.y - this.height / 2, A.z), this.quaternion.setFromAxisAngle(s4, this.facing), this.object.quaternion.copy(this.quaternion)
    }
    spendStamina(A) {
        return this.stamina < A ? !1 : (this.stamina -= A, !0)
    }
    regenStamina(A, I) {
        this.stamina = Math.min(this.maxStamina, this.stamina + I * A)
    }
    damage(A) {
        this.health = Math.max(0, this.health - A)
    }
    dispose() {
        this.physics.world.removeCharacterController(this.controller), this.physics.world.removeRigidBody(this.body)
    }
}
const Fc = new Z,
    id = new Z;

function BU(Q, A, I, g, C) {
    return !C.alive || C.invulnerable ? !1 : (Fc.set(Math.sin(A), 0, Math.cos(A)).multiplyScalar(g.reach).add(Q), Fc.y = Q.y + I * .55, id.copy(C.hitCenter).sub(Fc), id.lengthSq() <= (g.radius + C.hitRadius) ** 2)
}
class QU {
    constructor(A) {
        this.def = A
    }
    def;
    hitLanded = !1;
    elapsed = 0;
    advance(A) {
        this.elapsed += A
    }
    inWindow(A) {
        return A >= this.def.windowStart && A <= this.def.windowEnd
    }
    get spent() {
        return this.hitLanded
    }
    markHit() {
        this.hitLanded = !0
    }
    get time() {
        return this.elapsed
    }
}
const zQ = {
        light: {
            name: "leve",
            clip: "Sword_Attack",
            speed: 2.4,
            windowStart: .26,
            windowEnd: .46,
            damage: 17,
            stamina: 20,
            reach: 2.1,
            radius: 1.25,
            lunge: 3.2,
            recovery: .08
        },
        heavy: {
            name: "pesado",
            clip: "Sword_Attack",
            speed: 1.35,
            windowStart: .42,
            windowEnd: .62,
            damage: 34,
            stamina: 34,
            reach: 2.5,
            radius: 1.45,
            lunge: 4,
            recovery: .18
        }
    },
    HM = {
        overhead: {
            name: "corte alto",
            clip: "Sword_Attack",
            speed: .62,
            windowStart: .46,
            windowEnd: .63,
            damage: 22,
            stamina: 0,
            reach: 3.9,
            radius: 2.1,
            lunge: 2.6,
            recovery: 1.05
        },
        sweep: {
            name: "varredura",
            clip: "Punch_Cross",
            speed: .85,
            windowStart: .34,
            windowEnd: .55,
            damage: 16,
            stamina: 0,
            reach: 3.4,
            radius: 2.7,
            lunge: 1.6,
            recovery: .75
        },
        thrust: {
            name: "estocada",
            clip: "Punch_Jab",
            speed: 1.05,
            windowStart: .28,
            windowEnd: .44,
            damage: 14,
            stamina: 0,
            reach: 4.2,
            radius: 1.9,
            lunge: 5.4,
            recovery: .55
        }
    },
    kM = 1.85,
    Bd = .36,
    M4 = 2.6,
    l4 = 5.6,
    e4 = 2.9,
    J4 = 26,
    n4 = 14,
    c4 = 16,
    Nc = .52,
    h4 = 1.46,
    y4 = 13.5,
    Qd = 22,
    t4 = .04,
    G4 = .42,
    j4 = 12,
    Y4 = 26,
    Ed = .55,
    d4 = .2,
    a4 = 3,
    m4 = .42,
    Z4 = .55,
    S4 = 26,
    Bi = {
        idle: "Sword_Idle",
        walk: "Walk_Loop",
        run: "Sprint_Loop",
        dodge: "Roll",
        hit: "Hit_Chest",
        death: "Death01"
    };
class F4 {
    constructor(A, I, g) {
        this.input = I, this.rigCamera = g, this.character = new iU(A, {
            radius: Bd,
            height: kM,
            layer: fg.player,
            mask: fg.enemy | fg.hitbox,
            position: ae,
            maxHealth: 130,
            maxStamina: 110
        }), this.character.snapTo($M), this.character.object.name = "player"
    }
    input;
    rigCamera;
    character;
    state = "idle";
    lockTarget = null;
    enemy = null;
    onDeath = null;
    onSwing = null;
    onStep = null;
    onHitLanded = null;
    onHurt = null;
    rig = null;
    velocity = new Z;
    wish = new Z;
    forward = new Z;
    right = new Z;
    lookDelta = new _;
    dodgeDirection = new Z;
    center = new Z;
    dodgeTime = 0;
    regenTimer = 0;
    staminaSpent = !1;
    attack = null;
    attackTime = 0;
    recovery = 0;
    chain = 0;
    stagger = 0;
    iframeTimer = 0;
    strideDistance = 0;
    attachRig(A) {
        this.rig = A, this.character.object.add(A.root), A.play(Bi.idle)
    }
    get object() {
        return this.character.object
    }
    get height() {
        return kM
    }
    get hitCenter() {
        return this.center.copy(this.character.object.position).setY(this.character.object.position.y + kM * .5)
    }
    get hitRadius() {
        return Bd + .12
    }
    get alive() {
        return this.character.health > 0
    }
    get invulnerable() {
        return this.iframeTimer > 0 ? !0 : this.state === "dodge" && this.dodgeTime > t4 && this.dodgeTime < G4
    }
    get staminaRatio() {
        return this.character.stamina / this.character.maxStamina
    }
    get healthRatio() {
        return this.character.health / this.character.maxHealth
    }
    get exhausted() {
        return this.staminaSpent
    }
    get canAct() {
        return this.character.stamina > 0
    }
    respawn() {
        this.character.teleport(ae), this.character.snapTo($M), this.character.health = this.character.maxHealth, this.character.stamina = this.character.maxStamina, this.state = "idle", this.dodgeTime = 0, this.attack = null, this.chain = 0, this.recovery = 0, this.stagger = 0, this.iframeTimer = 0, this.velocity.set(0, 0, 0), this.lockTarget = null, this.rigCamera.yaw = $M, this.rigCamera.pitch = .14, this.input.clearBuffer(), this.rig?.play(Bi.idle, {
            restart: !0,
            fade: 0
        })
    }
    takeHit(A, I) {
        if (!(!this.alive || this.invulnerable)) {
            if (this.character.damage(A), this.iframeTimer = Z4, this.attack = null, this.onHurt?.(), !this.alive) {
                this.state = "dead", this.velocity.set(0, 0, 0), this.rig?.play(Bi.death, {
                    once: !0,
                    fade: .12
                }), this.onDeath?.();
                return
            }
            this.state = "hit", this.stagger = m4, this.velocity.set(this.character.object.position.x - I.x, 0, this.character.object.position.z - I.z), this.velocity.lengthSq() > 1e-4 && this.velocity.normalize().multiplyScalar(3.2), this.rig?.play(Bi.hit, {
                once: !0,
                fade: .08,
                restart: !0
            })
        }
    }
    toggleLock(A) {
        if (this.lockTarget) {
            this.lockTarget = null;
            return
        }
        const I = this.character.center;
        let g = null,
            C = 1 / 0;
        this.rigCamera.getForward(this.forward);
        for (const i of A) {
            const B = i.position.x - I.x,
                E = i.position.z - I.z,
                w = Math.hypot(B, E);
            if (w > S4 || w < .001) continue;
            const D = B / w * this.forward.x + E / w * this.forward.z;
            if (D < -.2) continue;
            const o = w * (1.6 - D);
            o < C && (C = o, g = i)
        }
        this.lockTarget = g
    }
    update(A) {
        switch (this.input.consumeLook(this.lookDelta), this.lockTarget || this.rigCamera.addLook(this.lookDelta), this.iframeTimer > 0 && (this.iframeTimer -= A), this.readWish(), this.updateStamina(A), this.state) {
            case "dead":
                this.velocity.set(0, 0, 0);
                break;
            case "hit":
                this.updateStagger(A);
                break;
            case "dodge":
                this.updateDodge(A);
                break;
            case "attack":
                this.updateAttack(A);
                break;
            default:
                this.updateGround(A)
        }
        this.character.step(A, this.velocity)
    }
    postStep() {
        this.character.syncObject()
    }
    updateAnimation(A) {
        this.rig?.update(A)
    }
    readWish() {
        this.rigCamera.getForward(this.forward), this.rigCamera.getRight(this.right), this.wish.set(0, 0, 0).addScaledVector(this.forward, this.input.move.y).addScaledVector(this.right, this.input.move.x), this.wish.lengthSq() > 1 && this.wish.normalize()
    }
    updateStamina(A) {
        if (this.regenTimer > 0) {
            this.regenTimer -= A;
            return
        }
        this.character.regenStamina(A, Y4), this.staminaSpent && this.character.stamina > this.character.maxStamina * .3 && (this.staminaSpent = !1)
    }
    spend(A) {
        return this.character.stamina <= 0 ? !1 : (this.character.stamina = Math.max(0, this.character.stamina - A), this.regenTimer = this.character.stamina <= 0 ? d4 : Ed, this.character.stamina <= 0 && (this.staminaSpent = !0), !0)
    }
    updateGround(A) {
        if (this.recovery > 0 && (this.recovery -= A), this.input.consume("dodge") && this.character.grounded && this.spend(Qd)) {
            this.startDodge();
            return
        }
        if (this.recovery <= 0 && this.canAct) {
            if (this.input.consume("light")) {
                this.spend(zQ.light.stamina), this.chain = 1, this.startAttack(zQ.light);
                return
            }
            if (this.input.consume("heavy")) {
                this.spend(zQ.heavy.stamina), this.chain = 0, this.startAttack(zQ.heavy);
                return
            }
        }
        const I = this.wish.lengthSq() > 1e-4,
            C = this.input.running && I && !this.staminaSpent && this.character.stamina > 0;
        C && (this.character.stamina = Math.max(0, this.character.stamina - j4 * A), this.regenTimer = Ed, this.character.stamina <= 0 && (this.staminaSpent = !0));
        const i = C && !this.staminaSpent,
            B = this.lockTarget !== null && !i;
        let E;
        I ? B ? E = e4 : E = C ? l4 : M4 : E = 0;
        const w = Math.min(1, J4 * A);
        if (this.velocity.x += (this.wish.x * E - this.velocity.x) * w, this.velocity.z += (this.wish.z * E - this.velocity.z) * w, this.faceTarget(A, I, B), I ? C ? this.setState("run", Bi.run) : this.setState("walk", Bi.walk) : this.setState("idle", Bi.idle), I && this.character.grounded) {
            this.strideDistance += Math.hypot(this.velocity.x, this.velocity.z) * A;
            const D = C ? 2.05 : 1.5;
            this.strideDistance >= D && (this.strideDistance = 0, this.onStep?.(C ? .85 : .4))
        } else this.strideDistance = Math.min(this.strideDistance, 1)
    }
    faceTarget(A, I, g) {
        if (g) {
            const C = this.lockTarget.position.x - this.character.object.position.x,
                i = this.lockTarget.position.z - this.character.object.position.z;
            this.character.turnTo(Math.atan2(C, i), A, c4)
        } else I && this.character.turnTo(Math.atan2(this.wish.x, this.wish.z), A, n4)
    }
    setState(A, I) {
        this.state !== A && (this.state = A, this.rig?.play(I))
    }
    startDodge() {
        this.chain = 0, this.state = "dodge", this.dodgeTime = 0, this.wish.lengthSq() > 1e-4 ? this.dodgeDirection.copy(this.wish).normalize() : this.dodgeDirection.set(-Math.sin(this.character.facing), 0, -Math.cos(this.character.facing)), this.character.snapTo(Math.atan2(this.dodgeDirection.x, this.dodgeDirection.z)), this.rig?.play(Bi.dodge, {
            once: !0,
            fade: .05,
            restart: !0,
            speed: h4 / Nc
        })
    }
    updateDodge(A) {
        this.dodgeTime += A;
        const I = Math.min(1, this.dodgeTime / Nc),
            g = y4 * (1 - I) * (1 - I * .35);
        this.velocity.x = this.dodgeDirection.x * g, this.velocity.z = this.dodgeDirection.z * g, this.dodgeTime >= Nc && (this.state = "idle", this.dodgeTime = 0, this.rig?.play(Bi.idle))
    }
    startAttack(A) {
        if (this.state = "attack", this.attack = new QU(A), this.attackTime = 0, this.lockTarget) {
            const I = this.lockTarget.position.x - this.character.object.position.x,
                g = this.lockTarget.position.z - this.character.object.position.z;
            this.character.snapTo(Math.atan2(I, g))
        } else this.wish.lengthSq() > 1e-4 && this.character.snapTo(Math.atan2(this.wish.x, this.wish.z));
        this.rig?.play(A.clip, {
            once: !0,
            fade: .1,
            restart: !0,
            speed: A.speed
        }), this.onSwing?.(A === zQ.heavy)
    }
    updateAttack(A) {
        const I = this.attack;
        if (!I) {
            this.state = "idle";
            return
        }
        this.attackTime += A;
        const g = this.rig ? this.rig.progress() : Math.min(1, this.attackTime * I.def.speed),
            C = I.inWindow(g),
            i = C ? I.def.lunge : 0,
            B = Math.min(1, 18 * A);
        if (this.velocity.x += (Math.sin(this.character.facing) * i - this.velocity.x) * B, this.velocity.z += (Math.cos(this.character.facing) * i - this.velocity.z) * B, C && !I.spent && this.enemy && BU(this.character.object.position, this.character.facing, kM, I.def, this.enemy) && (I.markHit(), this.enemy.takeHit(I.def.damage, this.character.object.position), this.onHitLanded?.()), g > I.def.windowEnd) {
            if (this.input.consume("dodge") && this.character.grounded && this.spend(Qd)) {
                this.attack = null, this.chain = 0, this.startDodge();
                return
            }
            if (this.chain < a4 && this.canAct && this.input.consume("light")) {
                this.spend(zQ.light.stamina), this.chain++, this.attack = null, this.startAttack(zQ.light);
                return
            }
        }
        g >= .999 && (this.attack = null, this.recovery = I.def.recovery, this.chain = 0, this.state = "idle", this.rig?.play(Bi.idle, {
            fade: .16
        }))
    }
    updateStagger(A) {
        this.stagger -= A;
        const I = Math.min(1, 9 * A);
        this.velocity.x -= this.velocity.x * I, this.velocity.z -= this.velocity.z * I, this.stagger <= 0 && (this.state = "idle", this.rig?.play(Bi.idle, {
            fade: .14
        }))
    }
}
const N4 = "Vharen, Vigília das Ruínas",
    fM = 4.62,
    b4 = .85,
    U4 = 1.4,
    X4 = 420,
    R4 = 3.4,
    V4 = 6.4,
    wd = 3.4,
    p4 = .5,
    K4 = 5.2,
    Dd = 9.5,
    W4 = .32,
    OM = 34,
    SC = {
        idle: "Idle_Loop",
        walk: "Walk_Loop",
        charge: "Jog_Fwd_Loop",
        hit: "Hit_Chest",
        death: "Death01",
        roar: "Interact"
    },
    od = [{
        speed: 1.12,
        damage: 1,
        cooldown: [.65, 1.35],
        comboChance: .38
    }, {
        speed: 1.3,
        damage: 1.15,
        cooldown: [.4, .95],
        comboChance: .62
    }];
class H4 {
    character;
    state = "dormant";
    phase = 0;
    onPhaseChange = null;
    onDeath = null;
    onAttackStart = null;
    onHitLanded = null;
    onHurt = null;
    rig = null;
    velocity = new Z;
    center = new Z;
    toPlayer = new Z;
    attack = null;
    cooldown = 1.2;
    stagger = 0;
    poise = OM;
    roarTimer = 0;
    deathTimer = 0;
    combo = !1;
    constructor(A) {
        this.character = new iU(A, {
            radius: b4,
            height: fM,
            layer: fg.enemy,
            mask: fg.player | fg.hitbox,
            position: v.bossSpawn,
            maxHealth: X4,
            maxStamina: 1
        }), this.character.object.name = "boss", this.character.snapTo(Math.atan2(-v.bossSpawn.x, 1))
    }
    attachRig(A) {
        this.rig = A, this.character.object.add(A.root), A.play(SC.idle)
    }
    get object() {
        return this.character.object
    }
    get height() {
        return fM
    }
    get hitCenter() {
        return this.center.copy(this.character.object.position).setY(this.character.object.position.y + fM * .45)
    }
    get hitRadius() {
        return U4
    }
    get alive() {
        return this.character.health > 0
    }
    get invulnerable() {
        return this.state === "roar"
    }
    get telegraph() {
        if (this.state === "roar") return 1;
        const A = this.attack;
        if (!A || !this.rig) return 0;
        const I = this.rig.progress(),
            g = A.def.windowStart;
        if (I < g) return I / Math.max(1e-4, g);
        const C = Math.max(1e-4, 1 - g);
        return Math.max(0, 1 - (I - g) / C)
    }
    get healthRatio() {
        return this.character.health / this.character.maxHealth
    }
    wake() {
        this.state === "dormant" && (this.state = "idle", this.cooldown = 1.8)
    }
    reset() {
        this.character.teleport(v.bossSpawn), this.character.snapTo(Math.atan2(-v.bossSpawn.x, 1)), this.character.health = this.character.maxHealth, this.state = "dormant", this.phase = 0, this.attack = null, this.cooldown = 1.2, this.stagger = 0, this.poise = OM, this.roarTimer = 0, this.deathTimer = 0, this.velocity.set(0, 0, 0), this.rig?.play(SC.idle, {
            restart: !0,
            fade: 0
        })
    }
    takeHit(A, I) {
        if (!(!this.alive || this.invulnerable)) {
            if (this.character.damage(A), this.onHurt?.(), !this.alive) {
                this.state = "dead", this.attack = null, this.velocity.set(0, 0, 0), this.deathTimer = 0, this.rig?.play(SC.death, {
                    once: !0,
                    fade: .15
                });
                return
            }
            if (this.phase === 0 && this.healthRatio <= .5) {
                this.enterPhaseTwo();
                return
            }
            this.poise -= A, this.poise <= 0 && (this.poise = OM, this.state = "hit", this.stagger = W4, this.attack = null, this.velocity.set(this.character.object.position.x - I.x, 0, this.character.object.position.z - I.z), this.velocity.lengthSq() > 1e-4 && this.velocity.normalize().multiplyScalar(1.6), this.rig?.play(SC.hit, {
                once: !0,
                fade: .08,
                restart: !0
            }))
        }
    }
    update(A, I) {
        if (this.state === "dormant") {
            this.character.step(A, this.velocity.set(0, 0, 0));
            return
        }
        this.toPlayer.copy(I.object.position).sub(this.character.object.position), this.toPlayer.y = 0;
        const g = this.toPlayer.length(),
            C = Math.atan2(this.toPlayer.x, this.toPlayer.z);
        switch (this.state) {
            case "dead":
                if (this.deathTimer += A, this.velocity.set(0, 0, 0), this.deathTimer > 2.6 && this.onDeath) {
                    const i = this.onDeath;
                    this.onDeath = null, i()
                }
                break;
            case "roar":
                this.roarTimer -= A, this.velocity.set(0, 0, 0), this.character.turnTo(C, A, wd), this.roarTimer <= 0 && (this.state = "idle", this.cooldown = .5, this.rig?.play(SC.idle, {
                    fade: .2
                }));
                break;
            case "hit":
                this.stagger -= A, this.velocity.multiplyScalar(1 - Math.min(1, 8 * A)), this.stagger <= 0 && (this.state = "idle", this.cooldown = Math.max(this.cooldown, .45), this.rig?.play(SC.idle, {
                    fade: .14
                }));
                break;
            case "attack":
                this.updateAttack(A, C, I);
                break;
            default:
                this.decide(A, g, C, I.alive, I)
        }
        this.character.step(A, this.velocity)
    }
    postStep() {
        this.character.syncObject()
    }
    updateAnimation(A) {
        this.rig?.update(A)
    }
    decide(A, I, g, C, P) {
        if (this.character.turnTo(g, A, wd), this.cooldown -= A, !C) {
            this.velocity.set(0, 0, 0), this.state = "idle", this.rig?.play(SC.idle);
            return
        }
        this.strafeT = (this.strafeT || 0) - A;
        if (this.strafeT <= 0) {
            this.strafeT = 1 + Math.random() * 1.4;
            this.strafeDir = Math.random() < .5 ? -1 : 1
        }
        if (this.cooldown <= 0) {
            if (P && P.state === "dodge" && I < Dd) this.cooldown = .15;
            else {
                const i = this.pickAttack(I);
                if (i) {
                    this.startAttack(i);
                    return
                }
            }
        }
        if (I > K4) {
            const i = I > Dd,
                B = i ? V4 : R4;
            this.velocity.x = Math.sin(this.character.facing) * B, this.velocity.z = Math.cos(this.character.facing) * B, this.state = "approach", this.rig?.play(i ? SC.charge : SC.walk)
        } else {
            const f = this.character.facing,
                d = this.strafeDir || 1,
                sp = this.phase ? 3 : 2.2,
                r = I > 3.2 ? 1.2 : -.6;
            this.velocity.x = Math.cos(f) * d * sp + Math.sin(f) * r, this.velocity.z = -Math.sin(f) * d * sp + Math.cos(f) * r, this.state = "approach", this.rig?.play(SC.walk)
        }
    }
    pickAttack(A) {
        return A > Dd ? null : A > HM.overhead.reach + 1.2 ? HM.thrust : A < 2.4 && Math.random() < .5 ? HM.sweep : Math.random() < .5 ? HM.overhead : HM.sweep
    }
    startAttack(A) {
        const I = od[this.phase];
        this.state = "attack", this.attack = new QU(A), this.rig?.play(A.clip, {
            once: !0,
            fade: .12,
            restart: !0,
            speed: A.speed * I.speed
        }), this.onAttackStart?.(A)
    }
    updateAttack(A, I, g) {
        const C = this.attack;
        if (!C) {
            this.state = "idle";
            return
        }
        const i = od[this.phase];
        this.character.turnTo(I, A, p4);
        const B = this.rig ? this.rig.progress() : 1,
            E = C.inWindow(B),
            w = E ? C.def.lunge : 0,
            D = Math.min(1, 14 * A);
        if (this.velocity.x += (Math.sin(this.character.facing) * w - this.velocity.x) * D, this.velocity.z += (Math.cos(this.character.facing) * w - this.velocity.z) * D, E && !C.spent && BU(this.character.object.position, this.character.facing, fM, C.def, g) && (C.markHit(), g.takeHit(Math.round(C.def.damage * i.damage), this.character.object.position), this.onHitLanded?.(C.def)), B >= .999) {
            if (this.attack = null, this.state = "idle", !this.combo && Math.random() < i.comboChance) this.combo = !0, this.cooldown = .12;
            else {
                this.combo = !1;
                const [o, s] = i.cooldown;
                this.cooldown = o + Math.random() * (s - o)
            }
            this.rig?.play(SC.idle, {
                fade: .18
            })
        }
    }
    enterPhaseTwo() {
        this.phase = 1, this.state = "roar", this.roarTimer = 2.1, this.attack = null, this.poise = OM, this.velocity.set(0, 0, 0), this.rig?.play(SC.roar, {
            once: !0,
            fade: .15,
            restart: !0,
            speed: .85
        }), this.onPhaseChange?.(1)
    }
}
const k4 = ["DEF-handR", "DEF-hand.R"];

function bc(Q, A = {}) {
    const I = wN(Q.scene);
    I.scale.setScalar(A.scale ?? 1);
    let g = null,
        C = 0;
    I.traverse(M => {
        M.isBone && k4.includes(M.name) && (g = M);
        const l = M;
        l.isMesh && (l.castShadow = A.castShadow ?? !0, l.receiveShadow = !0, A.materials && (l.material = A.materials[Math.min(C, 1)], C++))
    });
    const i = new sV(I),
        B = new Map;
    for (const M of Q.animations) B.set(M.name, M);
    const E = new Map;
    let w = null,
        D = null;
    const o = [];
    i.addEventListener("finished", M => {
        const l = M.action,
            e = f4(E, l);
        if (e)
            for (const J of o) J(e)
    });

    function s(M) {
        const l = E.get(M);
        if (l) return l;
        const e = B.get(M);
        if (!e) return console.warn(`[rig] clipe ausente: ${M}`), null;
        const J = [i.clipAction(e), i.clipAction(e.clone())];
        return E.set(M, J), J
    }
    return {
        root: I,
        mixer: i,
        get hand() {
            return g
        },
        get current() {
            return D
        },
        play(M, l = {}) {
            if (D === M && !l.restart) return;
            const e = s(M);
            if (!e) return;
            const J = e[0] === w ? e[1] : e[0],
                h = l.fade ?? .24;
            J.enabled = !0, J.setEffectiveTimeScale(l.speed ?? 1), J.setEffectiveWeight(1), J.setLoop(l.once ? Sd : Fd, 1 / 0), J.clampWhenFinished = l.once ?? !1, J.reset(), w && w !== J && h > 0 && J.crossFadeFrom(w, h, !l.once), J.play(), w = J, D = M
        },
        onFinished(M) {
            o.push(M)
        },
        progress() {
            if (!w) return 0;
            const M = w.getClip().duration;
            return M > 0 ? Math.min(1, w.time / M) : 0
        },
        update(M) {
            i.update(M)
        },
        dispose() {
            i.stopAllAction(), i.uncacheRoot(I)
        }
    }
}

function f4(Q, A) {
    for (const [I, g] of Q)
        if (g[0] === A || g[1] === A) return I;
    return null
}

function O4() {
    const Q = new XB({
            color: new hA("#1d1c1b"),
            roughness: .68,
            metalness: .8
        }),
        A = new XB({
            color: new hA("#3a1608"),
            roughness: .5,
            metalness: .3,
            emissive: new hA("#ff6a12"),
            emissiveIntensity: 2.6
        });
    return [Q, A]
}

function L4(Q) {
    const A = new XB({
        color: new hA("#ffffff"),
        roughness: .58,
        metalness: .86,
        emissive: new hA("#ffffff"),
        emissiveIntensity: 2.6,
        side: hC
    });
    return Q.traverse(I => {
        const g = I;
        if (!g.isMesh) return;
        const C = g.material;
        C?.map && (A.map = C.map), C?.emissiveMap && (A.emissiveMap = C.emissiveMap), C?.normalMap && (A.normalMap = C.normalMap), g.material = A, g.castShadow = !0, g.receiveShadow = !0
    }), A
}

function Uc(Q = 1) {
    const A = new Cg;
    A.name = "greatsword";
    const I = new XB({
            color: new hA("#6e7278"),
            roughness: .34,
            metalness: .92
        }),
        g = new XB({
            color: new hA("#241f1b"),
            roughness: .85,
            metalness: .35
        }),
        C = new $A(new lC(.085, 1.32, .024), I);
    C.position.y = .86, A.add(C);
    const i = new $A(new lC(.085, .2, .024), I);
    i.position.y = 1.6, i.scale.set(.62, 1, 1), A.add(i);
    const B = new $A(new lC(.42, .055, .05), g);
    B.position.y = .19, A.add(B);
    const E = new $A(new lC(.05, .3, .05), g);
    E.position.y = .03, A.add(E);
    const w = new $A(new lC(.09, .08, .09), g);
    return w.position.y = -.13, A.add(w), A.traverse(D => {
        const o = D;
        o.isMesh && (o.castShadow = !0)
    }), A.scale.setScalar(Q), A
}

function Xc(Q, A, I = 1) {
    Q.updateWorldMatrix(!0, !1);
    const g = new Z;
    Q.matrixWorld.decompose(new Z, new KI, g);
    const C = g.x > 1e-4 ? I / g.x : I;
    A.rotation.set(Math.PI * .52, 0, Math.PI * .06), A.position.set(0, .04 * C, .02 * C), A.scale.multiplyScalar(C), Q.add(A)
}
const r4 = {
        acoDePlaca: {
            pasta: "aco-placa",
            cor: "#ffffff",
            metalicidade: 1,
            rugosidade: 1,
            relevo: 1.1,
            repeticoesPorMetro: 2.6
        },
        malhaDeFerro: {
            pasta: "malha-ferro",
            cor: "#ffffff",
            metalicidade: 1,
            rugosidade: 1,
            relevo: 1.5,
            repeticoesPorMetro: 7
        },
        couro: {
            pasta: "couro",
            cor: "#ffffff",
            metalicidade: 0,
            rugosidade: 1,
            relevo: 1.2,
            repeticoesPorMetro: 3.2,
            doisLados: !0
        },
        tecido: {
            pasta: "tecido",
            cor: "#ffffff",
            metalicidade: 0,
            rugosidade: 1,
            relevo: 1.3,
            repeticoesPorMetro: 3.6,
            doisLados: !0
        },
        acoDeLamina: {
            pasta: "aco-lamina",
            cor: "#ffffff",
            metalicidade: 1,
            rugosidade: .82,
            relevo: .8,
            repeticoesPorMetro: 1.4
        },
        latao: {
            pasta: "latao",
            cor: "#ffffff",
            metalicidade: 1,
            rugosidade: .95,
            relevo: 1,
            repeticoesPorMetro: 5.5
        }
    },
    x4 = ["color", "normal", "roughness", "ao"],
    sd = new Map;

function T4(Q, A, I, g) {
    const C = `assets/textures/materiais/${A}/${I}.webp`,
        i = sd.get(C);
    if (i) return i;
    const B = Q.loadAsync(aB(C)).then(E => (E.wrapS = Pg, E.wrapT = Pg, E.anisotropy = g, I === "color" && (E.colorSpace = dI), E)).catch(() => null);
    return sd.set(C, B), B
}
async function P4(Q, A = {}) {
    const I = A.alturaRelativa ?? 1,
        g = new ey,
        C = Math.min(4, Q.getMaxAnisotropy?.() ?? 4),
        i = await Promise.all(Object.entries(r4).map(async ([B, E]) => {
            const [w, D, o, s] = await Promise.all(x4.map(h => T4(g, E.pasta, h, C))), M = new XB({
                color: new hA(E.cor),
                metalness: E.metalicidade,
                roughness: 1,
                side: E.doisLados ? hC : OC
            });
            M.name = `armadura-${B}`;
            const l = E.repeticoesPorMetro * I,
                e = cD().mul(l),
                J = new hA(E.cor);
            return w && (M.colorNode = RC(w, e).mul(Dg(J.r, J.g, J.b))), D && (M.normalNode = BP(RC(D, e), ZE(E.relevo, E.relevo))), o ? M.roughnessNode = RC(o, e).r.mul(E.rugosidade) : M.roughness = .9, s && (M.aoNode = RC(s, e).r), M.metalnessNode = gI(E.metalicidade), [B, M]
        }));
    return Object.fromEntries(i)
}

function $B(Q, A, I) {
    const g = Q.attributes.uv;
    if (!g) return Q;
    for (let C = 0; C < g.count; C++) g.setXY(C, g.getX(C) * A, g.getY(C) * I);
    return g.needsUpdate = !0, Q
}

function q4(Q, A = {}) {
    const I = A.altura ?? .28,
        g = I * .42,
        C = new Cg;
    C.name = "elmo";
    const i = I * .105,
        B = I * .15;

    function E(V, K) {
        const W = gA => g * (.9 + .1 * gA),
            x = (V + I / 2) / I,
            q = (K + I / 2) / I,
            z = new xi(W(q), W(x), K - V, 24, 1, !0);
        $B(z, 2 * Math.PI * g, K - V);
        const L = new $A(z, Q.acoDePlaca);
        return L.position.y = (V + K) / 2, L
    }
    C.add(E(-I / 2, i)), C.add(E(B, I / 2));
    const w = new xi(g * .86, g * .82, I, 18, 1, !1);
    $B(w, 2 * Math.PI * g * .86, I);
    const D = new $A(w, Q.malhaDeFerro);
    C.add(D);
    const o = new Ho(g, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    $B(o, 2 * Math.PI * g, g);
    const s = new $A(o, Q.acoDePlaca);
    s.position.y = I / 2, s.scale.y = .42, C.add(s);
    const M = new lC(g * .13, I * .1, g * 2.05);
    $B(M, g * .3, I * .1);
    const l = new $A(M, Q.latao);
    l.position.y = I / 2 + I * .04, C.add(l);
    const e = new lC(g * .16, I * .62, g * .14);
    $B(e, g * .4, I * .62);
    const J = new $A(e, Q.latao);
    J.position.set(0, I * .05, g * .93), C.add(J);
    const h = new lC(g * .07, g * .07, g * .06),
        y = new GC(h, Q.latao, 6),
        t = new JA;
    for (let V = 0; V < 6; V++) {
        const K = (V - 2.5) * .17,
            W = V % 2 === 0 ? -I * .06 : -I * .14;
        t.makeTranslation(Math.sin(K) * g * .93, W, Math.cos(K) * g * .93), y.setMatrixAt(V, t)
    }
    y.instanceMatrix.needsUpdate = !0, C.add(y);
    const G = new xi(g * .93, g * .92, I * .06, 22, 1, !0);
    $B(G, 2 * Math.PI * g, I * .06);
    const j = new $A(G, Q.couro);
    j.position.y = -I * .45, C.add(j);
    const m = new xi(g * .94, g * 1.5, I * .44, 20, 2, !0);
    $B(m, 2 * Math.PI * g * 1.2, I * .44);
    const a = new $A(m, Q.malhaDeFerro);
    a.position.y = -I * .68, C.add(a);
    const d = new Ho(g * .05, 6, 4);
    $B(d, g * .12, g * .12);
    const S = new GC(d, Q.latao, 10);
    for (let V = 0; V < 10; V++) {
        const K = V / 10 * Math.PI * 2 + .3;
        t.makeTranslation(Math.sin(K) * g * .94, I * .38, Math.cos(K) * g * .94), S.setMatrixAt(V, t)
    }
    return S.instanceMatrix.needsUpdate = !0, C.add(S), C.traverse(V => {
        const K = V;
        K.isMesh && (K.castShadow = !0, K.receiveShadow = !0)
    }), C
}
const u4 = "assets/models/personagem-cc0.glb",
    z4 = "assets/models/vharen.glb",
    Md = 4.2,
    v4 = 2.6,
    _4 = 5.4,
    $4 = 5,
    ld = 1.829,
    Aq = 4.62;
async function Iq(Q) {
    const {
        assets: A,
        physics: I,
        input: g,
        hud: C,
        audio: i,
        arena: B,
        cameraRig: E
    } = Q, w = await A.model(u4), D = new F4(I, g, E), o = bc(w, {
        scale: D.height / ld
    });
    D.attachRig(o), o.hand && Xc(o.hand, Uc(1)), new URLSearchParams(window.location.search).has("assada") || await gq(Q.renderer, o);
    const s = new H4(I);
    let M, l;
    const e = new URLSearchParams(window.location.search).has("mannequim");
    try {
        if (e) throw new Error("mannequim provisório pedido na URL");
        const a = await A.model(z4);
        M = bc(a, {
            scale: s.height / Aq
        }), l = L4(M.root);
        const d = M.root.getObjectByName("RightHand");
        d && Xc(d, Uc(1), 2.5)
    } catch (a) {
        e || console.warn("[game] Vharen definitivo não carregou, usando o mannequim", a);
        const d = O4();
        M = bc(w, {
            scale: s.height / ld,
            materials: d
        }), l = d[1], M.hand && Xc(M.hand, Uc(1))
    }
    s.attachRig(M), D.enemy = s;
    const J = {
        phase: "exploring",
        respawnTimer: 0,
        victoryTimer: 0,
        cutscene: 0,
        hitstopUntil: 0
    };

    function h(a) {
        J.hitstopUntil = Math.max(J.hitstopUntil, performance.now() + a * 1e3)
    }
    const y = new Z(B.gate.position.x, 0, B.gate.position.z);
    D.onSwing = a => i.swing(a), D.onStep = a => i.footstep(a), D.onHitLanded = () => {
        i.impact(.75), h(D.state === "attack" ? .075 : .06), E.punch(.35)
    }, D.onHurt = () => {
        i.impact(1), E.punch(.7), h(.11)
    }, s.onAttackStart = () => i.swing(!0), s.onHitLanded = () => E.punch(.8), s.onHurt = () => i.impact(.45), C.setBossHealth(1, !1), D.onDeath = () => {
        J.phase = "dead", J.respawnTimer = 4.2, i.death(), C.showDeath(), g.clearBuffer()
    }, s.onPhaseChange = () => {
        C.setBossHealth(s.healthRatio, !0), C.showHint("a segunda vigília começa", 3), i.roar(), i.intensifyMusic(), E.punch(1.1)
    }, s.onDeath = () => {
        J.phase = "victory", J.victoryTimer = 2, C.showVictory(), C.hideBoss(), i.stopBossMusic(), i.victory()
    };

    function t() {
        const a = D.object.position,
            d = s.object.position,
            S = new Z(a.x - d.x, 0, a.z - d.z);
        S.lengthSq() < .001 && S.set(0, 0, 1), S.normalize(), E.playCinematic({
            from: new Z(a.x + S.x * 4.5, a.y + 2.4, a.z + S.z * 4.5),
            to: new Z(d.x + S.x * 7.5, 1.1, d.z + S.z * 7.5),
            lookFrom: new Z(a.x, a.y + 1.4, a.z),
            lookTo: new Z(d.x, d.y + 3.4, d.z),
            duration: Md
        })
    }

    function G() {
        J.phase === "exploring" && (J.phase = "fighting", J.cutscene = Md, g.enabled = !1, g.clearBuffer(), t(), B.gate.controls.opacity.value = .92, i.gateStinger(), i.startBossMusic())
    }

    function j() {
        g.enabled = !0, s.wake(), C.showBoss(N4), C.setBossHealth(s.healthRatio, s.phase === 1)
    }

    function m() {
        D.respawn(), s.reset(), J.phase = "exploring", J.cutscene = 0, g.enabled = !0, E.cancelCinematic(), i.stopBossMusic(), C.hideDeath(), C.hideBoss(), C.setBossHealth(1, !1), B.gate.controls.opacity.value = .66, C.showHint("desça a escadaria", 4)
    }
    return {
        player: D,
        boss: s,
        get phase() {
            return J.phase
        },
        get timeScale() {
            return performance.now() < J.hitstopUntil ? .05 : 1
        },
        fixedUpdate(a) {
            if (D.update(a), s.update(a, D), J.phase === "exploring") {
                const d = Math.hypot(D.object.position.x - y.x, D.object.position.z - y.z),
                    S = Math.hypot(D.object.position.x, D.object.position.z);
                (d < 3 || S < v.arcadeRadius - 1) && G()
            }
        },
        update(a) {
            D.updateAnimation(a), s.updateAnimation(a);
            const d = s.phase === 1 ? _4 : v4;
            l.emissiveIntensity = d + s.telegraph * $4, C.setHealth(D.healthRatio), C.setStamina(D.staminaRatio, D.exhausted), i.setExhausted(D.exhausted), i.bossStride(s.object.position), (J.phase === "fighting" || J.phase === "dead") && C.setBossHealth(s.healthRatio, s.phase === 1), J.cutscene > 0 && (J.cutscene -= a, J.cutscene <= 0 && j()), J.phase === "dead" && (J.respawnTimer -= a, J.respawnTimer <= 0 && m())
        }
    }
}
async function gq(Q, A) {
    const I = await P4(Q);
    A.root.traverse(E => {
        const w = E;
        w.isMesh && w.name === "Mannequin" && (w.material = I.acoDePlaca)
    });
    const g = A.root.getObjectByName("DEF-head");
    if (!g) {
        console.warn("[game] osso da cabeça não encontrado, elmo não entrou");
        return
    }
    g.updateWorldMatrix(!0, !1);
    const C = new Z;
    g.matrixWorld.decompose(new Z, new KI, C);
    const i = C.x > 1e-4 ? 1 / C.x : 1,
        B = q4(I, {
            altura: .28
        });
    B.scale.multiplyScalar(i), B.position.set(0, .09 * i, .01 * i), g.add(B)
}
const ho = document,
    yo = document.documentElement,
    Hi = Q => document.querySelector(Q),
    ed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === !0,
    y0 = () => !!(yo.requestFullscreen || yo.webkitRequestFullscreen),
    t0 = () => !!(ho.fullscreenElement || ho.webkitFullscreenElement);
let Ze = !1,
    Jd = 0;

function EU(Q, A = 4500) {
    const I = Hi("#toast");
    I.textContent = Q, I.classList.add("show"), clearTimeout(Jd), Jd = window.setTimeout(() => I.classList.remove("show"), A)
}
async function xh() {
    if (!(t0() || !y0())) {
        try {
            yo.requestFullscreen ? await yo.requestFullscreen({
                navigationUI: "hide"
            }) : yo.webkitRequestFullscreen?.()
        } catch {
            return
        }
        try {
            await screen.orientation.lock?.("landscape")
        } catch {}
    }
}

function nd() {
    t0() ? (Ze = !0, ho.exitFullscreen ? ho.exitFullscreen() : ho.webkitExitFullscreen?.()) : y0() ? (Ze = !1, xh()) : EU("No iPhone: toque em Compartilhar › Adicionar à Tela de Início para jogar em tela cheia.", 7e3)
}

function Cq() {
    const Q = Hi("#btn-fs");
    ed() && Q.classList.add("hidden");
    const A = () => {
        const C = t0();
        Q.classList.toggle("on", C), Q.setAttribute("aria-label", C ? "Sair da tela cheia" : "Tela cheia"), !C && Q.dataset.was === "1" && (Ze = !0), Q.dataset.was = C ? "1" : "0"
    };
    document.addEventListener("fullscreenchange", A), document.addEventListener("webkitfullscreenchange", A), Q.addEventListener("click", C => {
        C.stopPropagation(), nd()
    }), window.addEventListener("keydown", C => {
        C.code === "KeyF" && !C.repeat && !C.ctrlKey && !C.metaKey && nd()
    });
    let I = !1;
    const g = () => {
        I || (I = !0, window.removeEventListener("pointerup", g, !0), window.removeEventListener("keydown", g, !0), y0() ? xh() : document.body.classList.contains("touch") && !ed() && EU("Dica: Compartilhar › Adicionar à Tela de Início abre o jogo em tela cheia.", 6e3))
    };
    window.addEventListener("pointerup", g, !0), window.addEventListener("keydown", g, !0), Hi("#start-button").addEventListener("click", () => {
        Ze || xh()
    })
}
class iq {
    constructor(A) {
        this.input = A, (matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0 && !matchMedia("(hover: hover)").matches) && this.setTouchMode(), window.addEventListener("touchstart", () => this.setTouchMode(), {
            once: !0,
            passive: !0
        });
        const g = this.layer;
        g.addEventListener("pointerdown", this.down), g.addEventListener("pointermove", this.move), g.addEventListener("pointerup", this.up), g.addEventListener("pointercancel", this.up), g.addEventListener("contextmenu", C => C.preventDefault());
        for (const C of ["touchstart", "touchmove"]) g.addEventListener(C, i => i.preventDefault(), {
            passive: !1
        });
        document.addEventListener("gesturestart", C => C.preventDefault()), this.bindButtons(), Hi("#btn-pause").addEventListener("click", () => this.togglePause()), document.addEventListener("visibilitychange", () => {
            document.hidden ? this.autoPause() : this.keepAwake()
        }), matchMedia("(orientation: portrait)").addEventListener("change", C => {
            C.matches && document.body.classList.contains("touch") && this.autoPause()
        }), new MutationObserver(() => document.body.classList.toggle("paused", !Hi("#pause-menu").classList.contains("hidden"))).observe(Hi("#pause-menu"), {
            attributes: !0,
            attributeFilter: ["class"]
        })
    }
    input;
    layer = Hi("#touch");
    stick = Hi("#stick");
    knob = Hi("#stick-knob");
    stickId = -1;
    lookId = -1;
    ox = 0;
    oy = 0;
    lx = 0;
    ly = 0;
    radius = 60;
    wake = null;
    get wakeLock() {
        return this.wake
    }
    setTouchMode() {
        document.body.classList.add("touch"), this.input.touchActive = !0
    }
    enable() {
        document.body.classList.add("playing"), this.keepAwake()
    }
    async keepAwake() {
        try {
            const A = navigator.wakeLock;
            A && document.body.classList.contains("playing") && (this.wake = await A.request("screen"))
        } catch {}
    }
    togglePause() {
        window.dispatchEvent(new KeyboardEvent("keydown", {
            code: "Escape",
            key: "Escape"
        }))
    }
    autoPause() {
        document.body.classList.contains("playing") && Hi("#pause-menu").classList.contains("hidden") && this.togglePause()
    }
    buzz(A = 10) {
        navigator.vibrate?.(A)
    }
    bindButtons() {
        for (const A of document.querySelectorAll(".tbtn")) {
            const I = A.dataset.act;
            A.addEventListener("pointerdown", C => {
                C.preventDefault(), C.stopPropagation(), this.input.ignoreMouseUntil = performance.now() + 800, A.classList.add("down"), this.input.virtualPress(I), this.buzz(I === "heavy" ? 18 : 9)
            });
            const g = C => {
                C.stopPropagation(), A.classList.remove("down"), this.input.virtualRelease(I)
            };
            A.addEventListener("pointerup", g), A.addEventListener("pointercancel", g), A.addEventListener("contextmenu", C => C.preventDefault())
        }
    }
    down = A => {
        if (A.pointerType === "mouse") return;
        this.input.ignoreMouseUntil = performance.now() + 800;
        const I = A.clientX < window.innerWidth * .46;
        I && this.stickId < 0 ? (this.stickId = A.pointerId, this.radius = this.stick.offsetWidth / 2, this.ox = A.clientX, this.oy = A.clientY, this.stick.style.transform = `translate(${this.ox-this.radius}px, ${this.oy-this.radius}px)`, this.stick.classList.add("active"), this.layer.setPointerCapture(A.pointerId), this.updateStick(A.clientX, A.clientY)) : !I && this.lookId < 0 && (this.lookId = A.pointerId, this.lx = A.clientX, this.ly = A.clientY, this.layer.setPointerCapture(A.pointerId))
    };
    move = A => {
        A.pointerId === this.stickId ? this.updateStick(A.clientX, A.clientY) : A.pointerId === this.lookId && (this.input.addLook((A.clientX - this.lx) * .0052, (A.clientY - this.ly) * .0052), this.lx = A.clientX, this.ly = A.clientY)
    };
    up = A => {
        A.pointerId === this.stickId ? (this.stickId = -1, this.input.touchMove.set(0, 0), this.input.touchRun = !1, this.stick.classList.remove("active", "run"), this.stick.style.transform = "", this.knob.style.transform = "") : A.pointerId === this.lookId && (this.lookId = -1)
    };
    updateStick(A, I) {
        let g = A - this.ox,
            C = I - this.oy;
        const i = Math.hypot(g, C),
            B = this.radius,
            E = Math.min(i, B);
        i > 0 && (g = g / i * E, C = C / i * E), this.knob.style.transform = `translate(${g}px, ${C}px)`;
        const w = E / B,
            D = w < .14 ? 0 : Math.min(1, (w - .14) / .72);
        this.input.touchMove.set(i > 0 ? (g / E || 0) * D : 0, i > 0 ? (-C / E || 0) * D : 0);
        const o = i > B * 1.18 && D > 0;
        o !== this.input.touchRun && this.buzz(6), this.input.touchRun = o, this.stick.classList.toggle("run", o)
    }
}
const Bq = "assets/hdri/moonlit_golf_1k.hdr";
async function Qq() {
    const Q = document.querySelector("#game"),
        A = new hT,
        I = new URLSearchParams(window.location.search).has("mudo"),
        g = new fT;
    I && g.mute();
    const C = new mT;
    A.setLoading(.05, "acordando a GPU");
    const i = await qr(Q);
    i.maxPixelRatio = C.profile.maxPixelRatio, yT(i.backend === "webgpu" ? "WebGPU" : "WebGL2, pós-processo reduzido");
    const B = new BT(i.renderer);
    B.track((W, x) => A.setLoading(W, x)), A.setLoading(.2, "abrindo o céu");
    const E = await B.environment(Bq);
    i.scene.environment = E, i.scene.environmentIntensity = .1, i.scene.backgroundIntensity = .45, i.scene.background = E, A.setLoading(.4, "talhando a pedra");
    const w = await rT(i.renderer);
    A.setLoading(.6, "assentando a arcada");
    const D = await n0.create(),
        o = cP(D, w);
    i.scene.add(o.root), A.setLoading(.7, "acendendo os braseiros");
    const s = SP(i.scene);
    XP(i.scene);
    const M = pP(s.brazierPositions, w.ferro);
    i.scene.add(M.root), A.setLoading(.86, "afiando o montante");
    const l = new _r(Q),
        e = new iq(l);
    Cq();
    const J = new RT,
        h = new E4(i.camera, D),
        y = await Iq({
            assets: B,
            physics: D,
            input: l,
            hud: A,
            audio: J,
            arena: o,
            camera: i.camera,
            cameraRig: h,
            renderer: i.renderer
        }),
        t = y.player;
    i.scene.add(t.object, y.boss.object), A.setLoading(.96, "compondo a imagem");
    const G = A4(i.renderer, i.scene, i.camera, i.backend, C.profile),
        j = () => G.setSize(window.innerWidth || 1600, window.innerHeight || 900);
    j(), window.addEventListener("resize", j);
    const m = new cT(i, () => `${C.level}${C.auto?" (auto)":""}`);
    new URLSearchParams(window.location.search).has("stats") && m.toggle(!0);
    const a = new ur(i),
        d = new zr,
        S = new Z,
        V = (W, x) => {
            i.maxPixelRatio = W.maxPixelRatio, i.renderer.shadowMap.type = W.shadowType, vY(s, W.shadowMapSize), Lh(s, W.brazierLights), G.setQuality(W), a.setMinScale(W.minScale), Zw(i), K.setQuality(W.level, x)
        },
        K = new ST(() => {
            J.pauseToggle(!0), l.enabled = !1, l.clearBuffer(), l.exitPointerLock()
        }, () => {
            J.pauseToggle(!1), l.enabled = !0, l.requestPointerLock()
        }, W => {
            C.choose(W), K.setQuality(C.level, C.auto)
        });
    i.renderer.shadowMap.type = C.profile.shadowType, vY(s, C.profile.shadowMapSize), Lh(s, C.profile.brazierLights), a.setMinScale(C.profile.minScale), K.setQuality(C.level, C.auto), C.onChange(V), d.on("input", W => {
        K.open || (l.update(W), l.consume("lockOn") && (t.toggleLock([y.boss.object]), J.lockOn(t.lockTarget !== null)))
    }), d.on("simulate", W => {
        K.open || (D.step(W, x => y.fixedUpdate(x)), t.postStep(), y.boss.postStep())
    }), d.on("animate", (W, x) => {
        K.open || (bP(s, t.object.position, x), y.update(W), A.update(W), d.timeScale = y.timeScale)
    }), d.on("camera", W => {
        if (!K.open)
            if (h.update(W, t.object, t.height, t.lockTarget), J.setListener(i.camera), t.lockTarget) {
                S.copy(t.lockTarget.position), S.y += 2.4, S.project(i.camera);
                const x = Q.getBoundingClientRect();
                A.setLockOn({
                    x: (S.x * .5 + .5) * x.width + x.left,
                    y: (-S.y * .5 + .5) * x.height + x.top
                })
            } else A.setLockOn(null)
    }), i.renderer, d.on("render", W => {
        i.beginFrame(), G.render(), m.update(W, d.frameMs), a.update(W, d.frameMs), C.update(W, d.intervalMs, a.targetMs)
    }), A.setLoading(1, "pronto"), A.finishLoading(), A.onThreshold(() => {
        I || g.start()
    }), A.onStart(() => {
        g.fadeOut(), I || (J.start(), J.uiConfirm(), J.placeWorld({
            braziers: s.brazierPositions,
            gate: o.gate.position
        })), l.enabled = !0, l.requestPointerLock(), A.show(), e.enable(), K.arm(), A.showAreaTitle(), A.showHint("desça a escadaria", 5)
    }), Q.addEventListener("click", () => {
        l.enabled && !l.pointerLocked && l.requestPointerLock()
    }), d.start(), console.info(`[boot] backend ${i.backend}`)
}
Qq().catch(Q => {
    console.error(Q);
    const A = document.querySelector("#loading-status");
    A && (A.textContent = "não foi possível iniciar o renderizador nesta máquina")
});