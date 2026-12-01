(function configurePortfolioBackground() {
  "use strict";

  const html = document.documentElement;
  // Primary background and optional page accents remain independently controlled.
  // Set to "legacy" to restore the previous Ripple/VANTA background path.
  const backgroundMode = "selectedInkField";
  window.__PORTFOLIO_BACKGROUND_SYSTEM__ = backgroundMode;

  if (backgroundMode === "selectedInkField") {
    html.classList.add("selected-ink-field-mode");
  }

  const existingAccents = window.__PORTFOLIO_BACKGROUND_ACCENTS__;
  if (existingAccents && existingAccents.version === 1) return;

  const hasTrunkSphereProfile = html.dataset.backgroundAccent === "trunkSphere";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let trunkInstance = null;
  let motionListenerCleanup = null;

  /* Sphere gradient tint (Mizuki, 2026-11-29): the TRUNK sphere keeps
     its own line drawing, but the lines are recoloured with a round
     gradient in the button colours - white 80% (centre and outside),
     blue 5%, charcoal grey 15% - whose bands drift slowly (60s cycle).
     The VANTA canvas itself is used as the alpha mask, so only the
     lines take the gradient; the ink background stays untouched. */
  const SPHERE_GRADIENT = {
    white: "#f9fafb",
    cyan: "#79aebb",
    blue: "#54648f",
    grey: "#6b7278",
    periodMs: 60000,
    swing: 0.05
  };
  let sphereGradient = null;

  function sphereGradientStops(offset) {
    const c = SPHERE_GRADIENT;
    const raw = [
      [0.0, c.white],
      [0.4 + offset, c.white],
      [0.425 + offset, c.cyan],
      [0.45 + offset, c.blue],
      [0.475 + offset, c.grey],
      [0.6 + offset, c.grey],
      [0.66 + offset, c.white],
      [1.0, c.white]
    ];
    return raw.map(function (stop) {
      return [Math.min(1, Math.max(0, stop[0])), stop[1]];
    });
  }

  function startSphereGradient() {
    const host = document.querySelector("#vanta-bg-bio");
    if (!host || sphereGradient) return;
    const out = document.createElement("canvas");
    out.id = "sphere-gradient-canvas";
    out.setAttribute("aria-hidden", "true");
    out.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    host.appendChild(out);
    const state = { raf: 0, host: host, out: out, ctx: out.getContext("2d"), src: null };
    sphereGradient = state;
    const tick = function (t) {
      if (sphereGradient !== state) return;
      let src = null;
      const canvases = state.host.querySelectorAll("canvas");
      for (let i = 0; i < canvases.length; i++) {
        if (canvases[i] !== state.out) { src = canvases[i]; break; }
      }
      if (src) {
        if (src !== state.src) {
          state.src = src;
          src.style.visibility = "hidden";
        }
        if (state.out.width !== src.width || state.out.height !== src.height) {
          state.out.width = src.width;
          state.out.height = src.height;
        }
        const w = state.out.width;
        const h = state.out.height;
        if (w > 0 && h > 0) {
          const radius = Math.min(w, h) * 0.62;
          const offset = SPHERE_GRADIENT.swing * Math.sin((t * Math.PI * 2) / SPHERE_GRADIENT.periodMs);
          const grad = state.ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, radius);
          const stops = sphereGradientStops(offset);
          for (let i = 0; i < stops.length; i++) grad.addColorStop(stops[i][0], stops[i][1]);
          state.ctx.globalCompositeOperation = "source-over";
          state.ctx.clearRect(0, 0, w, h);
          state.ctx.fillStyle = grad;
          state.ctx.fillRect(0, 0, w, h);
          state.ctx.globalCompositeOperation = "destination-in";
          state.ctx.drawImage(src, 0, 0);
        }
      }
      state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }

  function stopSphereGradient() {
    if (!sphereGradient) return;
    cancelAnimationFrame(sphereGradient.raf);
    sphereGradient.out.remove();
    sphereGradient = null;
  }

  /* Self-drawn trunk sphere (2026-12-01): replaces the VANTA TRUNK
     effect and its p5 dependency (~185 KB of scripts on every lower
     page) with the same drawing recipe on a plain canvas - white
     concentric rings whose radius is wobbled by 3D Perlin noise
     (chaos 2.50, 55 rings / 35 on narrow screens, slow seed drift).
     The sphere gradient above only needs a white-on-transparent
     canvas inside #vanta-bg-bio as its alpha mask, so the tint,
     the fog pause and the motion-preference handling are unchanged.
     The noise field differs in detail from p5's, so the wobble
     pattern is similar in character, not identical. */
  const TRUNK_PERM = new Uint8Array(512);
  (function seedTrunkPerm() {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      const t = p[i]; p[i] = p[j]; p[j] = t;
    }
    for (let i = 0; i < 512; i++) TRUNK_PERM[i] = p[i & 255];
  })();

  function trunkFade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function trunkLerp(a, b, t) { return a + t * (b - a); }
  function trunkGrad(hash, x, y, z) {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : (h === 12 || h === 14 ? x : z);
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }
  function trunkPerlin(x, y, z) {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const zi = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = trunkFade(x), v = trunkFade(y), w = trunkFade(z);
    const P = TRUNK_PERM;
    const a = P[xi] + yi, aa = P[a] + zi, ab = P[a + 1] + zi;
    const b = P[xi + 1] + yi, ba = P[b] + zi, bb = P[b + 1] + zi;
    return trunkLerp(
      trunkLerp(
        trunkLerp(trunkGrad(P[aa], x, y, z), trunkGrad(P[ba], x - 1, y, z), u),
        trunkLerp(trunkGrad(P[ab], x, y - 1, z), trunkGrad(P[bb], x - 1, y - 1, z), u), v),
      trunkLerp(
        trunkLerp(trunkGrad(P[aa + 1], x, y, z - 1), trunkGrad(P[ba + 1], x - 1, y, z - 1), u),
        trunkLerp(trunkGrad(P[ab + 1], x, y - 1, z - 1), trunkGrad(P[bb + 1], x - 1, y - 1, z - 1), u), v),
      w);
  }
  function trunkNoise(x, y, z) {
    let value = 0, amp = 0.5, freq = 1, norm = 0;
    for (let o = 0; o < 4; o++) {
      value += amp * (trunkPerlin(x * freq, y * freq, z * freq) * 0.5 + 0.5);
      norm += amp; amp *= 0.5; freq *= 2;
    }
    return value / norm;
  }

  function createTrunkSphere(element) {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;top:0;left:0;z-index:0;width:100%;height:100%;";
    element.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const narrow = window.innerWidth < 600;
    const rings = narrow ? 35 : 55;
    const sphereScale = narrow ? 0.7 : 1;
    const chaos = 2.5;
    const seedX = Math.random() * 10000;
    let seedY = Math.random() * 10000;
    let seedZ = Math.random() * 10000;
    let raf = 0;
    let last = performance.now();
    let destroyed = false;

    function resize() {
      const w = Math.max(element.offsetWidth, 200);
      const h = Math.max(element.offsetHeight, 200);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
    }
    resize();

    function frame(now) {
      if (destroyed) return;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      /* TRUNK drift per 60fps frame: seedY -0.02, seedZ +0.0001. */
      seedY -= dt * 1.2;
      seedZ += dt * 0.006;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";
      for (let i = 0; i < rings; i++) {
        const k = 0.12 * i + 0.2;
        const base = (4 * i + 50) * sphereScale;
        const amp = 20 * chaos * sphereScale;
        ctx.beginPath();
        for (let s = 0; s < 360; s += 2) {
          const a = (s * Math.PI) / 180;
          const n = trunkNoise(seedX + Math.cos(a) * k, seedY + Math.sin(a) * k, seedZ);
          const r = amp * n + base;
          const x = r * Math.cos(a), y = r * Math.sin(a);
          if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    const onResize = function () { resize(); };
    window.addEventListener("resize", onResize);
    return {
      destroy: function () {
        destroyed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        canvas.remove();
      }
    };
  }

  function mountTrunkSphere() {
    const mode = window.__PORTFOLIO_BACKGROUND_SYSTEM__;
    if (!hasTrunkSphereProfile || (mode !== "selectedInkField" && mode !== "legacy")) return null;
    /* While the page-transition fog is up, stay unmounted: the
       fog-end listener below mounts the sphere once the fog
       clears, and the page is covered until then anyway. */
    if (window.__PORTFOLIO_FOG_ACTIVE__) return null;
    if (mode === "selectedInkField" && reducedMotion.matches) return null;
    if (trunkInstance) return trunkInstance;

    const element = document.querySelector("#vanta-bg-bio");
    if (!element || element.querySelector("canvas")) {
      return null;
    }

    trunkInstance = createTrunkSphere(element);
    startSphereGradient();
    return trunkInstance;
  }

  function destroyTrunkSphere() {
    stopSphereGradient();
    const instance = trunkInstance;
    trunkInstance = null;
    if (instance && typeof instance.destroy === "function") instance.destroy();
  }

  function onMotionPreferenceChange(event) {
    if (window.__PORTFOLIO_BACKGROUND_SYSTEM__ !== "selectedInkField") return;
    if (event.matches) destroyTrunkSphere();
    else mountTrunkSphere();
  }

  function addMotionListener() {
    if (!hasTrunkSphereProfile || motionListenerCleanup) return;
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", onMotionPreferenceChange);
      motionListenerCleanup = function () { reducedMotion.removeEventListener("change", onMotionPreferenceChange); };
    } else if (reducedMotion.addListener) {
      reducedMotion.addListener(onMotionPreferenceChange);
      motionListenerCleanup = function () { reducedMotion.removeListener(onMotionPreferenceChange); };
    }
  }

  function cleanup() {
    destroyTrunkSphere();
    if (motionListenerCleanup) {
      motionListenerCleanup();
      motionListenerCleanup = null;
    }
  }

  function restoreAfterBackForwardCache(event) {
    if (!event.persisted) return;
    addMotionListener();
    if (!reducedMotion.matches) mountTrunkSphere();
  }

  const accents = {
    version: 1,
    mountTrunkSphere: mountTrunkSphere,
    destroyTrunkSphere: destroyTrunkSphere,
    cleanup: cleanup,
    getTrunkSphereInstance: function () { return trunkInstance; }
  };
  window.__PORTFOLIO_BACKGROUND_ACCENTS__ = accents;

  if (hasTrunkSphereProfile) {
    document.addEventListener("DOMContentLoaded", mountTrunkSphere, { once: true });
    /* The WebGL sphere idles while the page-transition fog is
       up: destroyed as the fog gathers, remounted as it clears. */
    window.addEventListener("portfolio:fog-start", destroyTrunkSphere);
    window.addEventListener("portfolio:fog-end", function () {
      if (!reducedMotion.matches) mountTrunkSphere();
    });
    window.addEventListener("pagehide", cleanup);
    window.addEventListener("pageshow", restoreAfterBackForwardCache);
    addMotionListener();
  }
})();
