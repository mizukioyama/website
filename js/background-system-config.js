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
    if (!element || element.querySelector("canvas") || !window.VANTA || typeof window.VANTA.TRUNK !== "function") {
      return null;
    }

    trunkInstance = window.VANTA.TRUNK({
      el: "#vanta-bg-bio",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 0.70,
      color: 0xffffff,
      chaos: 2.50
    });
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
