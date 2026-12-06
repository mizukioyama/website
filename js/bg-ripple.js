/* Background ripple for the TOP page (Mizuki 2026-12-04).
   The card's background artwork (.back__img, which lives in a
   card-sized frame and is never visible outside the card) is
   re-rendered on a WebGL canvas with a water-ripple
   distortion and a tilt that follows the pointer (desktop)
   or the device orientation (mobile). Only the image inside
   the card moves; the field, the text and everything outside
   the card are untouched. Ripple strength is the STRONG step
   Mizuki chose from the three-way comparison. If WebGL is
   unavailable, or the user prefers reduced motion, the DOM
   background stays exactly as before. Smartphones (viewport
   under 600px) are excluded entirely — static background,
   no extra GPU loop (Mizuki 2026-12-04).
   Performance (Mizuki reported heaviness the same day): the
   canvas carries NO CSS filter — the img's blur and both
   grayscale steps (img 30% + slide 40% = 58% composed) are
   baked into the shader, because a CSS blur on an animated
   canvas forces a full-layer repaint every frame. The
   canvas also renders at 0.75x and caps at ~30fps, which
   the slow ripple does not visibly need more of. It sits in
   .back at the card's geometry (mirroring .back__shadow),
   below the slides, so the slides' labels still paint above
   it and the slides' own filter no longer applies to it. */
(function () {
  "use strict";
  /* The script tag sits in <head>, so wait for the body markup. */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  function init() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  /* Smartphones keep the original static background (Mizuki
     2026-12-04): the ripple changed how the artwork reads on
     the phone and the extra WebGL loop made the page feel
     heavy on a low-end device, so below the SP breakpoint
     (600px) the DOM background stays exactly as it was
     before the ripple existed. The frame loop also stops
     itself if the viewport shrinks into that range. */
  if (window.matchMedia("(max-width: 599px)").matches) return;
  var back = document.querySelector(".back");
  if (!back) return;

  var canvas = document.createElement("canvas");
  canvas.className = "back-ripple-gl";
  canvas.setAttribute("aria-hidden", "true");
  back.appendChild(canvas);
  var gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) { canvas.remove(); return; }

  var VS = [
    "attribute vec2 p;",
    "varying vec2 vUv;",
    "void main(){ vUv = p*0.5+0.5; gl_Position = vec4(p,0.,1.); }"
  ].join("\n");
  var FS = [
    "precision mediump float;",
    "varying vec2 vUv;",
    "uniform sampler2D t1;",
    "uniform sampler2D t2;",
    "uniform float uTime;",
    "uniform float uMix;",
    "uniform vec2 uTilt;",
    "uniform vec2 uRes;",
    "uniform vec2 uView;",
    "uniform vec4 uRect;",
    "uniform vec2 i1;",
    "uniform vec2 i2;",
    "vec2 cover(vec2 uv, vec2 res, vec2 img){",
    "  float rs = res.x/res.y;",
    "  float ri = img.x/img.y;",
    "  vec2 s = rs > ri ? vec2(1.0, ri/rs) : vec2(rs/ri, 1.0);",
    "  return (uv - 0.5) * s + 0.5;",
    "}",
    /* 3x3 binomial blur, standing in for .back__img's blur(5px). */
    "vec3 sampleBlur(sampler2D tex, vec2 uv, vec2 img, vec2 step){",
    "  vec3 acc = texture2D(tex, cover(uv, uView, img)).rgb * 0.25;",
    "  acc += texture2D(tex, cover(uv + vec2(step.x, 0.0), uView, img)).rgb * 0.125;",
    "  acc += texture2D(tex, cover(uv - vec2(step.x, 0.0), uView, img)).rgb * 0.125;",
    "  acc += texture2D(tex, cover(uv + vec2(0.0, step.y), uView, img)).rgb * 0.125;",
    "  acc += texture2D(tex, cover(uv - vec2(0.0, step.y), uView, img)).rgb * 0.125;",
    "  acc += texture2D(tex, cover(uv + step, uView, img)).rgb * 0.0625;",
    "  acc += texture2D(tex, cover(uv - step, uView, img)).rgb * 0.0625;",
    "  acc += texture2D(tex, cover(uv + vec2(step.x, -step.y), uView, img)).rgb * 0.0625;",
    "  acc += texture2D(tex, cover(uv + vec2(-step.x, step.y), uView, img)).rgb * 0.0625;",
    "  return acc;",
    "}",
    "void main(){",
    "  vec2 uv = vUv;",
    "  vec2 c = uv - 0.5;",
    "  uv += uTilt * 0.016;",
    "  uv += c * (uTilt.x * c.x + uTilt.y * c.y) * -0.10;",
    "  vec2 o = vec2(0.0);",
    "  o.x += sin(uv.y*16.0 + uTime*0.70)*0.0032 + sin(uv.y*6.0 - uTime*0.45)*0.0026;",
    "  o.y += cos(uv.x*13.0 + uTime*0.55)*0.0032 + cos(uv.x*5.0 - uTime*0.38)*0.0026;",
    "  uv += o * 2.0;",
    "  uv = (uv - 0.5) / 1.08 + 0.5;",
    /* The still (CSS) background is a full-viewport cover
       image; this canvas is only card-sized, so covering
       the canvas cropped and scaled the artwork differently
       from the phone's rendering. Map the fragment into
       viewport space and cover against the viewport, so
       the artwork's scale and position match the still
       rendering exactly (Mizuki 2026-12-06). */
    "  vec2 vuv = vec2((uRect.x + uv.x * uRect.z) / uView.x, 1.0 - (uRect.y + (1.0 - uv.y) * uRect.w) / uView.y);",
    "  vec2 step = vec2(4.0) / uRes * uRect.zw / uView;",
    "  vec3 c1 = sampleBlur(t1, vuv, i1, step);",
    "  c1 = mix(c1, vec3(180.0/255.0), 0.62);",
    "  vec3 c2 = sampleBlur(t2, vuv, i2, step);",
    "  c2 = mix(c2, vec3(20.0/255.0), 0.20);",
    /* Per-slide tone fitted against the still (CSS)
       rendering of the same window: this canvas read
       lighter and flatter on slide 1 and slightly dark
       on slide 2. The corrections restore the still
       rendering's level and contrast per slide (Mizuki
       2026-12-06: match the phone, keep the ripple). */
    "  c1 = c1 * 0.72 - 0.19;",
    "  c2 = c2 * 1.32 + 0.39;",
    "  vec3 col = mix(c1, c2, uMix);",
    /* grayscale(30%) on the img composed with grayscale(40%) */
    /* on the slide: saturation x0.42, i.e. a 58% gray mix.   */
    "  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));",
    "  col = mix(col, vec3(lum), 0.58);",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }
  var program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(program);
  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var pLoc = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(pLoc);
  gl.vertexAttribPointer(pLoc, 2, gl.FLOAT, false, 0, 0);
  var U = {};
  ["uTime", "uMix", "uTilt", "uRes", "uView", "uRect", "i1", "i2", "t1", "t2"].forEach(function (n) {
    U[n] = gl.getUniformLocation(program, n);
  });
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  function loadTexture(unit, url, imgLoc) {
    var texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    var img = new Image();
    img.onload = function () {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.uniform2f(imgLoc, img.naturalWidth, img.naturalHeight);
    };
    img.src = url;
  }
  loadTexture(0, "img/202501.jpg", U.i1);
  loadTexture(1, "img/202402.jpg", U.i2);
  gl.uniform1i(U.t1, 0);
  gl.uniform1i(U.t2, 1);
  gl.uniform2f(U.i1, 4, 3);
  gl.uniform2f(U.i2, 4, 3);

  var tiltX = 0, tiltY = 0, targetX = 0, targetY = 0, mix = 0, started = false;
  var lastActivity = performance.now(), lastActiveIndex = -1, rippleRunning = true;
  var wakeRipple = function () { lastActivity = performance.now(); if (!rippleRunning) { rippleRunning = true; requestAnimationFrame(rippleFrame); } };
  window.addEventListener("mousemove", function (e) {
    targetX = (e.clientX / window.innerWidth) * 2 - 1;
    targetY = (e.clientY / window.innerHeight) * 2 - 1;
    wakeRipple();
  }, { passive: true });
  window.addEventListener("pointerdown", wakeRipple, { passive: true });
  window.addEventListener("deviceorientation", function (e) {
    if (e.gamma == null) return;
    targetX = Math.max(-1, Math.min(1, e.gamma / 30));
    targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
  }, { passive: true });
  /* iOS asks for orientation permission from a user gesture;
     the gate's START tap is that gesture. */
  var startButton = document.getElementById("home-start");
  if (startButton && typeof window.DeviceOrientationEvent !== "undefined" &&
      typeof window.DeviceOrientationEvent.requestPermission === "function") {
    startButton.addEventListener("click", function () {
      try { window.DeviceOrientationEvent.requestPermission(); } catch (err) { /* ignored */ }
    });
  }

  var slides = back.querySelectorAll(".back__slide");
  var lastDraw = 0;
  /* A var-held function expression with a distinctive name:
     the production minifier once renamed a `function frame`
     declaration and its loop variable to the same identifier,
     which broke the recursive requestAnimationFrame call. */
  var rippleFrame = function (now) {
    /* If the viewport has shrunk into the smartphone range
       (rotation / resize), stop for good and hand the card
       back to the static DOM background. */
    if (window.matchMedia("(max-width: 599px)").matches) {
      document.body.classList.remove("bg-ripple-on");
      canvas.remove();
      return;
    }
    if (document.hidden || window.__PORTFOLIO_FOG_ACTIVE__) { requestAnimationFrame(rippleFrame); return; }
    var earlyIndex = 0;
    for (var ei = 0; ei < slides.length; ei++) { if (slides[ei].classList.contains("active")) earlyIndex = ei; }
    if (lastActiveIndex === -1) { lastActiveIndex = earlyIndex; lastActivity = now; }
    if (earlyIndex !== lastActiveIndex) { lastActiveIndex = earlyIndex; lastActivity = now; }
    if (now - lastActivity > 3000 && Math.abs(mix - (earlyIndex === 1 ? 1 : 0)) < 0.02) { rippleRunning = false; return; }
    requestAnimationFrame(rippleFrame);
    if (now - lastDraw < 30) return; /* ~30fps is enough */
    lastDraw = now;
    var cw = canvas.clientWidth;
    var ch = canvas.clientHeight;
    if (!cw || !ch) return;
    var w = Math.max(2, Math.round(cw * 0.75));
    var h = Math.max(2, Math.round(ch * 0.75));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    tiltX += (targetX - tiltX) * 0.09;
    tiltY += (targetY - tiltY) * 0.09;
    var activeIndex = 0;
    for (var slideIdx = 0; slideIdx < slides.length; slideIdx++) {
      if (slides[slideIdx].classList.contains("active")) activeIndex = slideIdx;
    }
    mix += ((activeIndex === 1 ? 1 : 0) - mix) * 0.06;
    gl.uniform1f(U.uTime, now / 1000);
    gl.uniform1f(U.uMix, mix);
    gl.uniform2f(U.uTilt, tiltX, -tiltY);
    gl.uniform2f(U.uRes, cw, ch);
    var rect = canvas.getBoundingClientRect();
    gl.uniform2f(U.uView, window.innerWidth, window.innerHeight);
    gl.uniform4f(U.uRect, rect.left, rect.top, rect.width, rect.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!started) {
      started = true;
      document.body.classList.add("bg-ripple-on");
    }
  };
  requestAnimationFrame(rippleFrame);
  if (window.MutationObserver) {
    var slideObserver = new MutationObserver(function () { wakeRipple(); });
    for (var si = 0; si < slides.length; si++) slideObserver.observe(slides[si], { attributes: true, attributeFilter: ["class"] });
  }
  }
})();
