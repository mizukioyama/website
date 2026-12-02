// jQueryがロードされるまで待機する
function waitForJQuery(callback) {
    if (window.jQuery) {
        callback(jQuery);
    } else {
        setTimeout(function () {
            waitForJQuery(callback);
        }, 50);
    }
}

// jQueryがロードされた後にすべて実行
waitForJQuery(function ($) {
    const initializeHomeSlides = () => {
        // スライド処理
        const slideElements = ['.back__slide', '.card__slide', '.content__slide'];
        const syncContentControls = () => {
            $('.content__slide').each((_, element) => {
                const active = element.classList.contains('active');
                element.inert = !active;
                element.setAttribute('aria-hidden', String(!active));
            });
        };
        syncContentControls();
        let inProgress = false;

        const restartPing = () => {
            const ping = document.querySelector('.content__ping');
            if (!ping) return;
            ping.classList.remove('play');
            void ping.offsetWidth;
            ping.classList.add('play');
        };
        restartPing();

        const goToSlide = (slideElements, index, speed) => {
            if (!inProgress) {
                inProgress = true;
                // Auto switches run at 1.60x, manual ones at
                // 0.85x (Mizuki 2026-11-21). The class selects
                // the CSS timing set; T mirrors it for timers.
                // The class is LEFT ON after the switch: taking
                // it off changes animation-name back to the
                // manual set, which restarts both background
                // animations and replays the whole switch with
                // the old choreography (Mizuki 2026-11-21: two
                // extra slides after the auto pair). The next
                // goToSlide call sets the class for its own
                // profile before flipping the slides.
                const auto = speed === 'auto';
                const T = auto
                    ? { fog: 2062, exit: 938, lock: 1875, layer: 1438 }
                    : { fog: 3882, exit: 1765, lock: 3529, layer: 2485 };
                document.body.classList.toggle('auto-speed', auto);
                // Keep the outgoing background on the top
                // layer until it has finished exiting.
                document.body.classList.add('bg-switching');
                clearTimeout(goToSlide._layerTimer);
                goToSlide._layerTimer = setTimeout(() => document.body.classList.remove('bg-switching'), T.layer);
                // Phones only: hide the fog glow while the
                // switch runs (Mizuki 2026-11-20). Restored
                // when the incoming background lands.
                if (window.matchMedia("(max-width: 599px)").matches) {
                    document.body.classList.add("is-switching");
                    clearTimeout(goToSlide._fogTimer);
                    goToSlide._fogTimer = setTimeout(() => document.body.classList.remove("is-switching"), T.fog);
                }
                // Belt and braces (Mizuki reported the glow
                // still visible after PR #154): fade the
                // ink-field canvas element itself. The class
                // rule only lives in the <=599px stylesheet
                // block, so set the element style directly
                // and cover phone and portrait-tablet widths.
                const inkCanvas = document.getElementById("selected-ink-field-canvas");
                if (inkCanvas && window.matchMedia("(max-width: 599px), (max-width: 1023px) and (orientation: portrait)").matches) {
                    inkCanvas.style.transition = "opacity 300ms ease";
                    inkCanvas.style.opacity = "0";
                    clearTimeout(goToSlide._inkTimer);
                    goToSlide._inkTimer = setTimeout(() => { inkCanvas.style.opacity = ""; }, T.fog);
                }
                document.body.classList.add('back--anim');
                restartPing();

                $('.active').addClass('exit');
                $('.active').not('#langChange .active').removeClass('active');
                slideElements.forEach(elem => {
                    $(`${elem}:nth-child(${index})`).addClass('active');
                });

                syncContentControls();

                setTimeout(() => $('.exit').removeClass('exit'), T.exit);
                setTimeout(() => inProgress = false, T.lock);
            }
        };

        $('.card [data-home-slide]').on('click', function () {
            goToSlide(slideElements, Number(this.dataset.homeSlide));
        });

        // The two welcome switches run on every fresh TOP
        // load (Mizuki 2026-12-01: restore the auto slide.
        // The once-per-session gate from 2026-11-21 left it
        // looking disabled whenever the tab session lived
        // on, so the gate is removed again).
        const autoTimers = [
            setTimeout(() => goToSlide(slideElements, 2, 'auto'), 2000),
            setTimeout(() => goToSlide(slideElements, 1, 'auto'), 6138)
        ];

        $('[data-card-nav]').on('click', function () {
            autoTimers.forEach(timer => clearTimeout(timer));
            const count = $('.back__slide').length;
            const current = $('.back__slide.active').index() + 1;
            const step = this.dataset.cardNav === 'next' ? 1 : -1;
            goToSlide(slideElements, ((current - 1 + step + count) % count) + 1);
        });

        // 時刻表示
        function updateParisTime() {
            var now = new Date();
            var utc = now.getTime() + (now.getTimezoneOffset() * 60000);
            var parisTime = new Date(utc + (3600000 * 2));

            var hours = parisTime.getHours().toString().padStart(2, '0');
            var minutes = parisTime.getMinutes().toString().padStart(2, '0');

            $('#paris-time').text(`${hours}:${minutes}`);
        }

        function updateTokyoTime() {
            var now = new Date();
            var utc = now.getTime() + (now.getTimezoneOffset() * 60000);
            var tokyoTime = new Date(utc + (3600000 * 9));

            var hours = tokyoTime.getHours().toString().padStart(2, '0');
            var minutes = tokyoTime.getMinutes().toString().padStart(2, '0');

            $('#tokyo-time').text(`${hours}:${minutes}`);
        }

        // Update both clocks together once per minute.
        const CLOCK_UPDATE_INTERVAL = 60 * 1000;
        const updateClocks = () => {
            updateParisTime();
            updateTokyoTime();
        };

        // Keep the initial render immediate while reducing background work.
        updateClocks();
        setInterval(updateClocks, CLOCK_UPDATE_INTERVAL);
    };
    // The card itself is rendered as a liquid-metal droplet
    // by a small WebGL shader (user settings, 2026-11-19):
    // the flowing chrome (metal strength 180%: streak
    // x1.64) at the very back, the real artwork images
    // (cover) over it at the original 50% opacity, grain
    // on top (100%). Material softness 55%, sliminess 0%.
    // Surface opacity 26% and pattern aspect 0.50
    // (Mizuki, 2026-11-24 tuner values; opacity lowered
    // 2026-12-01).
    // No automatic surface animation: the pattern is
    // frozen during a visit (no drift), but its phase is
    // chosen at random on each load so the pattern differs
    // per visit (Mizuki, 2026-12-01); only the
    // pointer-driven bulge moves. Deformation
    // 0%. The surface drift direction random-walks on its
    // own; the silhouette swells only where the pointer
    // touches an edge (bulge 30px, gel spring 100%, follow
    // lag 700ms, tau = 280ms). When WebGL is unavailable
    // the card keeps its plain styling.
    const initializeCardLiquidGL = () => {
        const canvas = document.querySelector(".card-liquid-gl");
        const card = document.querySelector(".card");
        const wrap = card ? card.closest(".wrap") : null;
        if (!canvas || !card || !wrap) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        // The full layer stack (background, liquid metal,
        // artwork at 50% over it, grain on top) runs on
        // every viewport. The metal itself stays exactly
        // as tuned: still surface, bulge on contact.
        const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
        if (!gl) return;
        const VS = "attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }";
        const FS = [
            "precision highp float;",
            "uniform vec2 u_res;",
            "uniform vec4 u_card;",
            "uniform vec2 u_ptr;",
            "uniform vec2 u_q;",
            "uniform vec2 u_vel;",
            "uniform vec2 u_flow;",
            "uniform float u_amp;",
            "uniform float u_on;",
            "uniform float u_time;",
            "uniform float u_soft;",
            "uniform float u_opaque;",
            "uniform float u_aspect;",
            "uniform float u_slim;",
            "uniform float u_wob;",
            "uniform float u_phase;",
            "uniform vec4 u_notch;",
            "uniform float u_radius;",
            "float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }",
            "float vnoise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);",
            "  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }",
            "float fbm(vec2 p){ float v = 0.0; float a = 0.55; for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.55; } return v; }",
            "float sdRBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }",
            "float smax(float a, float b, float k){ float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0); return mix(b, a, h) + k * h * (1.0 - h); }",
            "float field(vec2 p){",
            "  vec2 cc = u_card.xy + u_card.zw * 0.5;",
            "  vec2 lp = p - cc;",
            "  lp.x *= 1.0 - 0.012 * sin(u_phase) * u_wob;",
            "  lp.y *= 1.0 + 0.012 * sin(u_phase) * u_wob;",
            "  float d = sdRBox(lp, u_card.zw * 0.5 - u_radius, u_radius);",
            "  vec2 q = clamp(u_q, u_card.xy, u_card.xy + u_card.zw);",
            "  float dL = u_q.x - u_card.x;",
            "  float dR = (u_card.x + u_card.z) - u_q.x;",
            "  float dT = u_q.y - u_card.y;",
            "  float dB = (u_card.y + u_card.w) - u_q.y;",
            "  float mE = min(min(dL, dR), min(dT, dB));",
            "  vec2 nOut = mE == dL ? vec2(-1.0, 0.0) : (mE == dR ? vec2(1.0, 0.0) : (mE == dT ? vec2(0.0, -1.0) : vec2(0.0, 1.0)));",
            "  vec2 rel = p - q;",
            "  float t = dot(rel, vec2(-nOut.y, nOut.x));",
            "  float nrm = dot(rel, nOut);",
            "  float g = exp(-(t * t) / (52.0 * 52.0));",
            "  float band = exp(-(d * d) / (34.0 * 34.0)) * exp(-(nrm * nrm) / (40.0 * 40.0));",
            "  float per = (p.x - cc.x) / u_card.z + (p.y - cc.y) / u_card.w;",
            "  float und = (vnoise(vec2(per * 4.0, u_time * 0.22)) - 0.5) * u_slim * 4.4 * exp(-(d * d) / (20.0 * 20.0));",
            "  float dOut = d - u_amp * u_on * g * band - und;",
            "  if (u_notch.z > 0.0) {",
            "    vec2 capC = vec2(u_card.x + u_notch.x, u_card.y + u_card.w - u_notch.w);",
            "    vec2 pa = p - capC + vec2(u_notch.y, 0.0);",
            "    vec2 ba = vec2(2.0 * u_notch.y, 0.0);",
            "    float hh = clamp(dot(pa, ba) / max(dot(ba, ba), 1.0), 0.0, 1.0);",
            "    float sdCap = length(pa - ba * hh) - u_notch.z;",
            "    dOut = -smax(-dOut, -sdCap, clamp(u_notch.z * 0.6, 8.0, 40.0));",
            "  }",
            "  return dOut;",
            "}",
            "void main(){",
            "  vec2 p = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);",
            "  float d = field(p);",
            "  float body = smoothstep(1.6, -1.6, d);",
            "  float shadow = smoothstep(26.0, 2.0, d) * 0.0;",
            "  float zone = 1.0;",
            "  if (u_notch.z > 0.0) {",
            "    vec2 zc = vec2(u_card.x + u_notch.x, u_card.y + u_card.w - u_notch.w);",
            "    vec2 zp = p - zc + vec2(u_notch.y, 0.0);",
            "    vec2 zb = vec2(2.0 * u_notch.y, 0.0);",
            "    float zh = clamp(dot(zp, zb) / max(dot(zb, zb), 1.0), 0.0, 1.0);",
            "    float zsd = length(zp - zb * zh) - (u_notch.z + 26.0);",
            "    zone = smoothstep(-4.0, 10.0, zsd);",
            "    shadow *= zone;",
            "  }",
            "  float alpha = max(body * u_opaque, shadow * (1.0 - body));",
            "  if (alpha <= 0.004) { gl_FragColor = vec4(0.0); return; }",
            "  vec2 uv = (p - u_card.xy) / u_card.zw;",
            "  float tm = u_time * 0.010;",
            "  vec2 fp = uv * vec2(3.2 * u_aspect, 2.1);",
            "  float w1 = fbm(fp + u_flow + fbm(fp * 1.4 - tm * 0.3) * mix(1.6, 2.7, u_slim) - u_vel * 0.010 * (0.4 + u_slim));",
            "  float ridge = 1.0 - abs(w1 * 2.0 - 1.0);",
            "  float streak = pow(ridge, mix(3.4, 2.0, u_soft)) * 1.64;",
            "  float w2 = fbm(fp * 0.8 - vec2(tm * 0.5, 0.0));",
            "  vec3 chrome = mix(vec3(0.028, 0.032, 0.042), vec3(0.105, 0.115, 0.135), u_soft);",
            "  chrome += vec3(0.88, 0.94, 1.05) * streak * mix(0.95, 0.55, u_soft);",
            "  chrome += vec3(0.35, 0.42, 0.55) * pow(ridge, 1.6) * mix(0.35, 0.30, u_soft);",
            "  chrome += vec3(1.0, 0.80, 0.52) * smoothstep(0.55, 0.85, w2) * streak * 0.35;",
            "  float e = 1.5;",
            "  vec2 grad = vec2(field(p + vec2(e, 0.0)) - field(p - vec2(e, 0.0)), field(p + vec2(0.0, e)) - field(p - vec2(0.0, e)));",
            "  vec2 n = length(grad) > 0.0001 ? normalize(grad) : vec2(0.0, -1.0);",
            "  float rim = smoothstep(9.0, 0.0, abs(d + 1.0));",
            "  chrome += vec3(1.0) * rim * (0.10 + 0.38 * max(dot(n, normalize(vec2(-0.45, -0.89))), 0.0)) * zone;",
            "  vec3 col = chrome;",
            "  col += mix(hash(p * 1.71) - 0.5, vnoise(p * 0.35) - 0.5, u_soft * 0.7) * mix(0.14, 0.075, u_soft);",
            "  vec3 outC = body >= shadow ? col : vec3(0.0);",
            "  gl_FragColor = vec4(outC, alpha);",
            "}"
        ].join("\n");
        const compile = (type, src) => {
            const s = gl.createShader(type);
            gl.shaderSource(s, src);
            gl.compileShader(s);
            return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
        };
        const vs = compile(gl.VERTEX_SHADER, VS);
        const fs = compile(gl.FRAGMENT_SHADER, FS);
        if (!vs || !fs) return;
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const uni = {};
        ["u_res", "u_card", "u_ptr", "u_q", "u_vel", "u_flow", "u_amp", "u_on", "u_time", "u_soft", "u_slim", "u_wob", "u_phase", "u_opaque", "u_aspect", "u_notch", "u_radius"].forEach((name) => {
            uni[name] = gl.getUniformLocation(prog, name);
        });
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        document.body.classList.add("card-liquid-on");
        // The card carries no artwork layer (Mizuki,
        // 2026-11-20): the sliding image is the page
        // background (.back__slide in css/index.css),
        // which switches by sliding. The card surface
        // is the liquid metal plus grain only.

        const PAD = 40;
        const REACH = 90;
        const AMP = 30;
        const TAU = 280;
        const SOFT = 0.55;
        // Random pattern phase per load (Mizuki 2026-12-01).
        const metalPhase = Math.random() * 100;
        const SLIM = 0.0;
        // Gel spring at 100% (user setting).
        const STIFF = 0.215;
        const DAMP = 0.76;
        let tx = -9999, ty = -9999, px = -9999, py = -9999, pvx = 0, pvy = 0;
        let on = 0, onTarget = 0, lastT = 0;
        let ampS = 0, ampV = 0, wob = 0, phase = 0;
        let qx = -9999, qy = -9999;
        let autoT = 0, flowAng = Math.random() * 6.28, flowTgt = flowAng;
        const flowOff = { x: 0, y: 0 };
        const onMove = (event) => {
            const rect = card.getBoundingClientRect();
            tx = event.clientX - rect.left;
            ty = event.clientY - rect.top;
            if (px < -1000) { px = tx; py = ty; qx = tx; qy = ty; }
            const outX = Math.max(0, -tx, tx - rect.width);
            const outY = Math.max(0, -ty, ty - rect.height);
            onTarget = Math.hypot(outX, outY) <= REACH ? 1 : 0;
        };
        wrap.addEventListener("pointermove", onMove);
        wrap.addEventListener("pointerdown", onMove);
        wrap.addEventListener("pointerleave", () => { onTarget = 0; });

        let radiusCss = 0;
        const readRadius = () => {
            const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--card-radius"));
            radiusCss = isNaN(v) ? 0 : Math.max(0, v);
        };
        readRadius();
        window.addEventListener("resize", readRadius);
        const frame = (t) => {
            requestAnimationFrame(frame);
            const dt = Math.min(50, t - lastT || 16);
            lastT = t;
            const k = 1 - Math.exp(-dt / TAU);
            const ox = px, oy = py;
            px += (tx - px) * k;
            py += (ty - py) * k;
            pvx = (px - ox) / Math.max(1, dt) * 16.7;
            pvy = (py - oy) / Math.max(1, dt) * 16.7;
            on += (onTarget - on) * (1 - Math.exp(-dt / 120));
            // No automatic surface animation (user instruction,
            // 2026-11-19): the flow offset stays fixed at zero
            // and u_time below is a per-load random phase, so
            // the metal surface is static during the visit but
            // differs between visits. Only the pointer-driven
            // bulge still moves.
            const qk = 1 - Math.exp(-dt / (200 + 380 * SLIM));
            qx += (px - qx) * qk;
            qy += (py - qy) * qk;
            const crd = card.getBoundingClientRect();
            const qxc = Math.min(Math.max(px, 0), crd.width);
            const qyc = Math.min(Math.max(py, 0), crd.height);
            const distEdge = Math.hypot(px - qxc, py - qyc);
            const insidePt = px >= 0 && px <= crd.width && py >= 0 && py <= crd.height;
            const edgeNear = insidePt ? Math.min(px, crd.width - px, py, crd.height - py) : distEdge;
            const contact = Math.max(0, 1 - Math.max(0, edgeNear - 3) / 13);
            const target = onTarget > 0 ? Math.pow(contact, 1.2) : 0;
            ampV += (target - ampS) * STIFF * (dt / 16.7);
            ampV *= Math.pow(DAMP, dt / 16.7);
            ampS += ampV * (dt / 16.7);
            const speed = Math.hypot(pvx, pvy);
            wob = Math.min(1, Math.max(wob * Math.pow(0.95, dt / 16.7), Math.abs(ampV) * 2.4, (ampS > 0.4 ? speed * 0.012 : 0), on * 0.25));
            phase += dt * 0.020;
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const w = Math.round(canvas.clientWidth * dpr);
            const h = Math.round(canvas.clientHeight * dpr);
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            gl.viewport(0, 0, canvas.width, canvas.height);
            const cr = card.getBoundingClientRect();
            const cvr = canvas.getBoundingClientRect();
            if (!cvr.width || !cvr.height) return;
            const sx = canvas.width / cvr.width;
            const sy = canvas.height / cvr.height;
            gl.uniform2f(uni.u_res, canvas.width, canvas.height);
            gl.uniform4f(uni.u_card, (cr.left - cvr.left) * sx, (cr.top - cvr.top) * sy, cr.width * sx, cr.height * sy);
            gl.uniform4f(uni.u_notch, notchShape.cx * sx, notchShape.capA * sx, notchShape.capR * sx, notchShape.cy * sx);
            gl.uniform2f(uni.u_ptr, (px + PAD) * sx, (py + PAD) * sy);
            gl.uniform2f(uni.u_q, (qx + PAD) * sx, (qy + PAD) * sy);
            gl.uniform2f(uni.u_vel, pvx * sx, pvy * sy);
            gl.uniform2f(uni.u_flow, flowOff.x * sx, flowOff.y * sy);
            gl.uniform1f(uni.u_amp, Math.max(0, ampS) * AMP * sx);
            gl.uniform1f(uni.u_on, on);
            gl.uniform1f(uni.u_time, metalPhase);
            gl.uniform1f(uni.u_soft, SOFT);
            gl.uniform1f(uni.u_opaque, 0.26);
            gl.uniform1f(uni.u_aspect, 0.5);
            gl.uniform1f(uni.u_slim, SLIM);
            gl.uniform1f(uni.u_wob, wob);
            gl.uniform1f(uni.u_phase, phase);
            gl.uniform1f(uni.u_radius, radiusCss * sx);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        requestAnimationFrame(frame);
    };
    document.addEventListener("portfolio:homeready", initializeHomeSlides, { once: true });
    document.addEventListener("portfolio:homeready", initializeCardLiquidGL, { once: true });

    // The notch's capsule in CSS px (center x relative to
    // the card's left edge, cap half-length, radius):
    // updateCardNotch fills it in, and the liquid-metal
    // shader carves the same capsule out of its field, so
    // the metal and its own edge shadow take the notch
    // shape too instead of staying rectangular.
    const notchShape = { cx: 0, capA: 0, capR: 0, cy: 0 };

    // Card notch (Mizuki 2026-11-20): the card's outline
    // follows the NEXT button where it straddles the edge.
    // Since 2026-12-02 the corner rounds outward along the
    // button's circle (a union silhouette) instead of
    // scooping into a hollow. The same outline is clipped
    // into every card layer (background frame, liquid
    // canvas, card body, outline) in each element's own
    // coordinates, and recomputed whenever the layout
    // may have changed.
    function updateCardNotch() {
        const btn = document.querySelector(".card-nav");
        if (!btn) return;
        const b = btn.getBoundingClientRect();
        if (!b.width) return;
        const cx = b.left + b.width / 2;
        const cyB = b.top + b.height / 2;
        // The hollow follows the button's own pill outline
        // (Mizuki 2026-11-20): a capsule with the button's
        // cap centers, its radius widened by a small even
        // gap, so the card edge wraps the button like a
        // socket. (An offset capsule keeps the cap centers
        // and only grows the radius.)
        const gap = 6;
        const capR = b.height / 2 + gap;
        const capA = Math.max(0, (b.width - b.height) / 2);
        notchShape.capA = capA;
        notchShape.capR = capR;
        // Card corner radius (Mizuki 2026-11-20), shared
        // with the liquid metal shader through the same
        // --card-radius custom property, so the clipped
        // outline and the metal round their corners alike.
        const cardR = Math.max(0, parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--card-radius")) || 0);
        // The card outline with the button's capsule
        // socket cut out of it, for a box whose top-left
        // corner is (x, y) and whose size is (w, h);
        // (ccx, ccy) is the capsule's center in the same
        // coordinate space and r its radius (the cap
        // centers stay capA either side of the center).
        // Where the capsule sits decides the construction:
        // fully inside, the outline gains a capsule hole;
        // crossing the bottom edge, the edge dips around
        // it; crossing the right edge, the edge detours
        // around it. One shape, shared by every layer.
        const capsuleHole = (ccx, ccy, r) =>
            "M " + (ccx - capA - r).toFixed(1) + " " + ccy.toFixed(1) +
            " A " + r.toFixed(1) + " " + r.toFixed(1) + " 0 0 0 " + (ccx - capA).toFixed(1) + " " + (ccy + r).toFixed(1) +
            " H " + (ccx + capA).toFixed(1) +
            " A " + r.toFixed(1) + " " + r.toFixed(1) + " 0 0 0 " + (ccx + capA + r).toFixed(1) + " " + ccy.toFixed(1) +
            " A " + r.toFixed(1) + " " + r.toFixed(1) + " 0 0 0 " + (ccx + capA).toFixed(1) + " " + (ccy - r).toFixed(1) +
            " H " + (ccx - capA).toFixed(1) +
            " A " + r.toFixed(1) + " " + r.toFixed(1) + " 0 0 0 " + (ccx - capA - r).toFixed(1) + " " + ccy.toFixed(1) + " Z";
        const outlineAt = (x, y, w, h, ccx, ccy, rUse, mode) => {
            const r = rUse === undefined ? capR : rUse;
            const by = y + h, rx = x + w;
            const capL = ccx - capA, capRt = ccx + capA;
            const arc = (rr, sw, px, py) => " A " + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 0 " + sw + " " + px.toFixed(1) + " " + py.toFixed(1);
            // Rounded card corners: every layer sharing this
            // outline rounds together. The bottom-right corner
            // shares its edge with the socket detour, so it
            // takes only the edge length the detour leaves.
            const cr = Math.min(cardR, w / 2, h / 2);
            let crBR = cr;
            const crossB = ccy + r > by && ccy - r < by;
            const crossR = capRt + r > rx && capL - r < rx;
            if (crossR && !crossB) {
                const dRx = rx - capRt;
                const fx = Math.min(16, r);
                const dFx = Math.sqrt(Math.max(0, (r + fx) * (r + fx) - (dRx - fx) * (dRx - fx)));
                crBR = Math.max(0, Math.min(cr, by - (ccy + dFx)));
            }
            const head = "M " + (x + cr).toFixed(1) + " " + y.toFixed(1) + " H " + (rx - cr).toFixed(1) + arc(cr, 1, rx, y + cr);
            const afterBR = (radBR) => arc(radBR, 1, rx - radBR, by) +
                " H " + (x + cr).toFixed(1) + arc(cr, 1, x, by - cr) +
                " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
            if (!crossB && !crossR) {
                // The circle sits inside the box: the union
                // silhouette is the plain rounded rect.
                return head + " V " + (by - crBR).toFixed(1) + afterBR(crBR);
            }
            if (crossB && crossR) {
                // Union corner (Mizuki 2026-12-02): the
                // card's corner rounds outward along the
                // button's circle instead of scooping in
                // around it. The outline leaves the right
                // edge where the offset circle crosses it,
                // follows the circle around the corner
                // through its rightmost point, and lands on
                // the bottom edge where the circle crosses
                // it: the silhouette is the union of the
                // card box and the circle. The shadow takes
                // the same outline (mode "cut" included):
                // the region behind the button is card now.
                const dxC = rx - ccx, dyC = by - ccy;
                const s1 = Math.sqrt(Math.max(0, r * r - dxC * dxC));
                const s2 = Math.sqrt(Math.max(0, r * r - dyC * dyC));
                const p1 = { x: rx, y: ccy - s1 };
                const pM = { x: ccx + r, y: ccy };
                const p2 = { x: ccx - s2, y: by };
                const crBLu = Math.max(0, Math.min(cr, p2.x - x));
                return head +
                    " V " + p1.y.toFixed(1) +
                    arc(r, 1, pM.x, pM.y) +
                    arc(r, 1, p2.x, p2.y) +
                    " H " + (x + crBLu).toFixed(1) + arc(crBLu, 1, x, by - crBLu) +
                    " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
            }
            if (crossR) {
                // Union detour (Mizuki 2026-12-02): the
                // right edge bulges out around the button's
                // circle, through its rightmost point.
                const dxU = rx - ccx;
                const sU = Math.sqrt(Math.max(0, r * r - dxU * dxU));
                const p1 = { x: rx, y: ccy - sU };
                const pM = { x: ccx + r, y: ccy };
                const p2 = { x: rx, y: ccy + sU };
                const crBRu = Math.max(0, Math.min(cr, by - p2.y));
                return head +
                    " V " + p1.y.toFixed(1) +
                    arc(r, 1, pM.x, pM.y) +
                    arc(r, 1, p2.x, p2.y) +
                    " V " + (by - crBRu).toFixed(1) + afterBR(crBRu);
            }
            // Union dip (Mizuki 2026-12-02): the bottom
            // edge bulges down around the button's circle
            // instead of scooping up into the card, landing
            // back on the edge where the circle crosses it.
            const dyU = by - ccy;
            const sU = Math.sqrt(Math.max(0, r * r - dyU * dyU));
            const q1 = { x: ccx + sU, y: by };
            const q2 = { x: ccx - sU, y: by };
            const crBRu = Math.max(0, Math.min(crBR, rx - q1.x));
            const crBLu = Math.max(0, Math.min(cr, q2.x - x));
            return head +
                " V " + (by - crBRu).toFixed(1) + arc(crBRu, 1, rx - crBRu, by) +
                " H " + q1.x.toFixed(1) +
                arc(r, 1, q2.x, q2.y) +
                " H " + (x + crBLu).toFixed(1) + arc(crBLu, 1, x, by - crBLu) +
                " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
        };
        // Socket outline (the pre-2026-12-02-union shape):
        // the card, photo and noise layers scoop in
        // around the button with this outline, while the
        // metal and the SVG rim keep the union outline
        // above (Mizuki 2026-12-02: card and noise are
        // indented, not bulged).
        const outlineSocketAt = (x, y, w, h, ccx, ccy, rUse, mode) => {
            const r = rUse === undefined ? capR : rUse;
            const by = y + h, rx = x + w;
            const capL = ccx - capA, capRt = ccx + capA;
            const arc = (rr, sw, px, py) => " A " + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 0 " + sw + " " + px.toFixed(1) + " " + py.toFixed(1);
            // Rounded card corners: every layer sharing this
            // outline rounds together. The bottom-right corner
            // shares its edge with the socket detour, so it
            // takes only the edge length the detour leaves.
            const cr = Math.min(cardR, w / 2, h / 2);
            let crBR = cr;
            const crossB = ccy + r > by && ccy - r < by;
            const crossR = capRt + r > rx && capL - r < rx;
            if (crossR && !crossB) {
                const dRx = rx - capRt;
                const fx = Math.min(16, r);
                const dFx = Math.sqrt(Math.max(0, (r + fx) * (r + fx) - (dRx - fx) * (dRx - fx)));
                crBR = Math.max(0, Math.min(cr, by - (ccy + dFx)));
            }
            const head = "M " + (x + cr).toFixed(1) + " " + y.toFixed(1) + " H " + (rx - cr).toFixed(1) + arc(cr, 1, rx, y + cr);
            const afterBR = (radBR) => arc(radBR, 1, rx - radBR, by) +
                " H " + (x + cr).toFixed(1) + arc(cr, 1, x, by - cr) +
                " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
            if (!crossB && !crossR) {
                let out = head + " V " + (by - crBR).toFixed(1) + afterBR(crBR);
                if (ccy - r >= y && ccy + r <= by && capL - r >= x && capRt + r <= rx) {
                    out += " " + capsuleHole(ccx, ccy, r);
                }
                return out;
            }
            if (crossB && crossR) {
                if (mode === "cut") {
                    // Shadow-only outline (Mizuki 2026-11-25:
                    // remove the line behind NEXT). Instead of
                    // wrapping the capsule's bottom, the path
                    // drops straight down from the socket's
                    // left end to the bottom edge, so no shadow
                    // fill runs behind or under the button.
                    const crBLcut = Math.max(0, Math.min(cr, capL - x));
                    return head +
                        " V " + (ccy - r - 12).toFixed(1) +
                        " H " + capL.toFixed(1) +
                        " V " + by.toFixed(1) +
                        " H " + (x + crBLcut).toFixed(1) + arc(crBLcut, 1, x, by - crBLcut) +
                        " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
                }
                // Corner case: the capsule crosses the bottom
                // and the right edge at once (the button sits
                // in the card's bottom-right corner). The
                // socket's top edge leaves through the right
                // edge and its left cap meets the bottom edge:
                // a fillet joins the right edge to the top
                // edge, and the bottom join reuses the dip's
                // fillet. (The right-edge detour and the dip
                // constructions both overshoot the box here:
                // the detour wraps the cap's full circle, the
                // dip's right fillet lands past the corner.)
                const fc = Math.min(16, r);
                const dyC = by - ccy;
                const dFC = Math.sqrt(Math.max(0, (r + fc) * (r + fc) - (dyC - fc) * (dyC - fc)));
                const cfLC = { x: capL - dFC, y: by - fc };
                const tLC = { x: capL + r * (cfLC.x - capL) / (r + fc), y: ccy + r * (cfLC.y - ccy) / (r + fc) };
                const crBLC = Math.max(0, Math.min(cr, cfLC.x - x));
                return head +
                    " V " + (ccy - r + fc).toFixed(1) +
                    arc(fc, 0, rx - fc, ccy - r) +
                    " H " + capL.toFixed(1) +
                    arc(r, 0, tLC.x, tLC.y) +
                    arc(fc, 1, cfLC.x, by) +
                    " H " + (x + crBLC).toFixed(1) + arc(crBLC, 1, x, by - crBLC) +
                    " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
            }
            if (crossR) {
                // The joins where the detour meets the
                // right edge are rounded with fillet arcs
                // tangent to both the edge and the cap
                // circle (like the site frame's corners),
                // so the socket has no pointed corners.
                const dR = rx - capRt;
                const f = Math.min(16, r);
                const dF = Math.sqrt(Math.max(0, (r + f) * (r + f) - (dR - f) * (dR - f)));
                const cfU = { x: rx - f, y: ccy - dF };
                const cfL = { x: rx - f, y: ccy + dF };
                const tU = { x: capRt + r * (cfU.x - capRt) / (r + f), y: ccy + r * (cfU.y - ccy) / (r + f) };
                const tL = { x: capRt + r * (cfL.x - capRt) / (r + f), y: ccy + r * (cfL.y - ccy) / (r + f) };
                return head +
                    " V " + cfU.y.toFixed(1) +
                    arc(f, 1, tU.x, tU.y) +
                    arc(r, 1, capRt, ccy - r) +
                    " H " + capL.toFixed(1) +
                    arc(r, 0, capL - r, ccy) +
                    arc(r, 0, capL, ccy + r) +
                    " H " + capRt.toFixed(1) +
                    arc(r, 1, tL.x, tL.y) +
                    arc(f, 1, rx, cfL.y) +
                    " V " + (by - crBR).toFixed(1) + afterBR(crBR);
            }
            // Crossing the bottom edge (the dip), including
            // the corner case where the capsule also
            // crosses the right edge: the dip's arcs then
            // overshoot the corner by a sub-pixel amount,
            // which only the blurred shadow path can hit.
            // The joins on the bottom edge get the same
            // tangent fillets as the right-edge detour.
            const dy = by - ccy;
            const f = Math.min(16, r);
            const dF = Math.sqrt(Math.max(0, (r + f) * (r + f) - (dy - f) * (dy - f)));
            const cfR = { x: capRt + dF, y: by - f };
            const cfLd = { x: capL - dF, y: by - f };
            const tR = { x: capRt + r * (cfR.x - capRt) / (r + f), y: ccy + r * (cfR.y - ccy) / (r + f) };
            const tL = { x: capL + r * (cfLd.x - capL) / (r + f), y: ccy + r * (cfLd.y - ccy) / (r + f) };
            const crBRd = Math.max(0, Math.min(crBR, rx - cfR.x));
            const crBLd = Math.max(0, Math.min(cr, cfLd.x - x));
            return head +
                " V " + (by - crBRd).toFixed(1) + arc(crBRd, 1, rx - crBRd, by) +
                " H " + cfR.x.toFixed(1) +
                arc(f, 1, tR.x, tR.y) +
                arc(r, 0, capRt, ccy - r) +
                " H " + capL.toFixed(1) +
                arc(r, 0, tL.x, tL.y) +
                arc(f, 1, cfLd.x, by) +
                " H " + (x + crBLd).toFixed(1) + arc(crBLd, 1, x, by - crBLd) +
                " V " + (y + cr).toFixed(1) + arc(cr, 1, x + cr, y) + " Z";
        };
        const card = document.querySelector(".card");
        // The outline's source of truth is the transparent
        // SVG overlay (Mizuki 2026-11-20): its path holds the
        // shape in card coordinates, it is laid exactly over
        // the card, and every layer below is clipped from
        // that same outline, mapped into its own coordinates
        // (the layers have different boxes, so a bare SVG
        // clip reference could not line them up).
        const shapeSvg = document.querySelector(".card-shape");
        const shapePath = document.getElementById("cardShapePath");
        if (card && shapeSvg && shapePath) {
            const kr = card.getBoundingClientRect();
            if (kr.width) {
                notchShape.cx = cx - kr.left;
                notchShape.cy = kr.bottom - cyB;
                shapeSvg.style.left = kr.left.toFixed(1) + "px";
                shapeSvg.style.top = kr.top.toFixed(1) + "px";
                shapeSvg.style.width = kr.width.toFixed(1) + "px";
                shapeSvg.style.height = kr.height.toFixed(1) + "px";
                shapePath.setAttribute("d", outlineAt(0, 0, kr.width, kr.height, cx - kr.left, cyB - kr.top));
                // The shadow is cast from its own path with
                // the same socket as the outline itself, so
                // no extra dark mass pools around the button
                // where it nestles into the corner (Mizuki
                // 2026-11-21: remove the button's heavy
                // shadow; the earlier +22 deepening dated
                // from the button's old position).
                const shadowPath = document.getElementById("cardShadowPath");
                if (shadowPath) {
                    shadowPath.setAttribute("d", outlineAt(0, 0, kr.width, kr.height, cx - kr.left, cyB - kr.top, capR, "cut"));
                }
            }
        }
        // Layers whose own bottom edge is the card's bottom
        // edge: the outline ends at the dip. The card's noise
        // veil is clipped on its own element too, so the
        // grain cannot linger over the scoop on engines that
        // composite its animated mask separately.
        // The liquid-metal canvas is NOT clipped to the
        // outline. Its shader bounds itself (the card
        // field and the notch carve), and the droplet
        // bulge on pointer contact swells past the
        // silhouette — a clip to the outline cuts the
        // bulge off, which is how the deformation was
        // lost when the notch clips were introduced.
        const glCanvas = document.querySelector(".card-liquid-gl");
        if (glCanvas) glCanvas.style.clipPath = "";
        document.querySelectorAll(".card, .back__frame, #mainContent > .noise").forEach((el) => {
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height || !card) return;
            const kr = card.getBoundingClientRect();
            if (!kr.width) return;
            el.style.clipPath = "path('" + outlineSocketAt(kr.left - r.left, kr.top - r.top, kr.width, kr.height, cx - r.left, cyB - r.top) + "')";
        });
        // The page-wide noise veil keeps covering the page,
        // but the scoop is cut out of it at the card's
        // bottom line (Mizuki 2026-11-20: the noise filter
        // takes the same shape).
        const veil = document.querySelector("main > .noise");
        if (card && veil) {
            const r = veil.getBoundingClientRect();
            const cr = card.getBoundingClientRect();
            if (r.width && r.height && cr.width) {
                const lx = cx - r.left;
                const ly = cyB - r.top;
                const by = cr.bottom - r.top;
                if (cyB + capR > cr.bottom && cyB - capR < cr.bottom) {
                    // The socket crosses the card's bottom
                    // edge: the veil's boundary runs along
                    // that line and detours around the dip,
                    // so no grain sits in the scoop.
                    const dy = by - ly;
                    const capL = lx - capA, capRt = lx + capA;
                    const f = Math.min(16, capR);
                    const dF = Math.sqrt(Math.max(0, (capR + f) * (capR + f) - (dy - f) * (dy - f)));
                    const cfR = { x: capRt + dF, y: by - f };
                    const cfL = { x: capL - dF, y: by - f };
                    const tR = { x: capRt + capR * (cfR.x - capRt) / (capR + f), y: ly + capR * (cfR.y - ly) / (capR + f) };
                    const tL = { x: capL + capR * (cfL.x - capL) / (capR + f), y: ly + capR * (cfL.y - ly) / (capR + f) };
                    const arc = (rr, sw, px, py) => " A " + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 0 " + sw + " " + px.toFixed(1) + " " + py.toFixed(1);
                    // Full-rect outline plus the dip as a
                    // counter-wound hole (the crater
                    // branch's construction). A single
                    // folded outline cannot close here:
                    // the plain Z ran diagonally from the
                    // bottom right corner to the origin,
                    // and closing up the right edge
                    // retraced the top and right edges,
                    // cancelling the top region's winding
                    // so the grain survived only below the
                    // card's bottom line (both seen by
                    // Mizuki, 2026-11-22).
                    veil.style.clipPath = "path('M 0 0 H " + r.width.toFixed(1) + " V " + r.height.toFixed(1) + " H 0 Z" +
                        " M " + cfL.x.toFixed(1) + " " + by.toFixed(1) +
                        " H " + cfR.x.toFixed(1) +
                        arc(f, 1, tR.x, tR.y) +
                        arc(capR, 0, capRt, ly - capR) +
                        " H " + capL.toFixed(1) +
                        arc(capR, 0, tL.x, tL.y) +
                        arc(f, 1, cfL.x, by) +
                        " Z')";
                } else if (cyB - capR < cr.bottom) {
                    // The socket is a crater inside the
                    // card: cut the capsule out of the veil
                    // as a hole, so no grain sits in it.
                    veil.style.clipPath = "path('M 0 0 H " + r.width.toFixed(1) + " V " + r.height.toFixed(1) + " H 0 Z " + capsuleHole(lx, ly, capR) + "')";
                } else {
                    veil.style.clipPath = "path('M 0 0 H " + r.width.toFixed(1) + " V " + r.height.toFixed(1) + " H 0 Z')";
                }
            }
        }
        // The full-screen glowing ink canvas behind the page
        // is trimmed to the card's own outline (same dip as
        // the other layers) on phones and tablets, so the
        // glow never spills past the card (Mizuki
        // 2026-11-20). Wide screens keep the full-screen
        // mist as designed.
        const ink = document.getElementById("selected-ink-field-canvas");
        if (ink && card) {
            if (window.innerWidth > 1023) {
                if (ink.style.clipPath) ink.style.clipPath = "";
            } else {
                const c = ink.getBoundingClientRect();
                const kr = card.getBoundingClientRect();
                if (c.width && kr.width) {
                    const ox = kr.left - c.left;
                    const oy = kr.top - c.top;
                    ink.style.clipPath = "path('" + outlineAt(ox, oy, kr.width, kr.height, cx - c.left, cyB - c.top) + "')";
                }
            }
        }
    }
    window.addEventListener("resize", updateCardNotch);
    window.addEventListener("load", updateCardNotch);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateCardNotch);
    document.addEventListener("portfolio:homeready", updateCardNotch);
    updateCardNotch();
});
