/* Living artwork for the TOP page card (Mizuki 2026-12-07):
   the confirmed "null" piece replaces the still card artwork
   and the earlier ripple rendering. Materials, chosen by
   Mizuki on the canonical prototype: 202501 x 202402 until
   2026-12-08, then "Shinju" alone for a few hours, and
   from 2026-12-08 evening the confirmed site setting is
   the pair "Shinju" (img/shinju.jpg) x 202501 with
   u_amp 1.6 and u_refl 0.7. The fragment shader is
   the confirmed v6 shader verbatim (4-layer flow, 5 vortices,
   shear band, no periodic pulse); only the integration
   differs: the field is evaluated in viewport space so the
   artwork's scale and position match the still rendering
   exactly (the same mapping js/bg-ripple.js used), the flow
   speed is re-rolled at random (v7). A grade pass
   (u_grade) that would reproduce the still artwork's tone
   + composed grayscale is present but off: Mizuki chose
   the piece's own colours (2026-12-07). Light reflection
   (u_refl, 0.7 in the current setting) was added 2026-12-08
   with the canonical update: normals from the warp gradient,
   a wandering light plus the pointer give specular
   highlights, and tilted areas reflect the facing artwork
   with a thin-film iridescent tint.
   Smartphones (under 600px), reduced motion and no-WebGL
   keep the DOM still background, as before. */
(function () {
  "use strict";
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  function init() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(max-width: 599px)").matches) return;
  var back = document.querySelector(".back");
  if (!back) return;

  var canvas = document.createElement("canvas");
  canvas.className = "back-ripple-gl";
  canvas.setAttribute("aria-hidden", "true");
  back.appendChild(canvas);
  var gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) { canvas.remove(); return; }

  var VS = "attribute vec2 a_pos;varying vec2 v_uv;void main(){v_uv=a_pos*.5+.5;gl_Position=vec4(a_pos,0.,1.);}";
  var FS = [
    'precision highp float; varying vec2 v_uv;',
    'uniform sampler2D u_artA; uniform sampler2D u_artB; uniform sampler2D u_prev;',
    'uniform float u_t; uniform vec2 u_res; uniform vec3 u_ptr; uniform float u_single; uniform float u_fbReady;',
    'uniform float u_aspectA; uniform float u_aspectB; uniform float u_amp; uniform float u_swirl; uniform vec4 u_rect; uniform vec2 u_view; uniform float u_grade; uniform float u_refl;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.;float a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(17.3,9.1);a*=.55;}return v;}',
    'float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}',
    'vec2 cover(vec2 uv,float artAspect){',
    ' float scr=u_res.x/u_res.y; vec2 s=vec2(1.);',
    ' if(scr>artAspect){s.y=artAspect/scr;}else{s.x=scr/artAspect;}',
    ' return (uv-.5)*s+.5;}',
    'void main(){',
    'vec2 cuv=v_uv; vec2 uv=vec2((u_rect.x+cuv.x*u_rect.z)/u_view.x, 1.0-(u_rect.y+(1.0-cuv.y)*u_rect.w)/u_view.y); vec2 p=(uv-.5)*vec2(u_res.x/u_res.y,1.); float t=u_t;',
    ' float mixAB = u_single>.5 ? 0. : clamp(.5+.9*(noise(vec2(t*.023,4.7))-.5)+.3*(noise(vec2(t*.011,9.1))-.5),.05,.95);',
    ' float amp = u_amp;',
    ' vec2 buv = uv + vec2((noise(vec2(t*.013,2.2))-.5)*.03,(noise(vec2(t*.017,8.8))-.5)*.024);',
    ' vec2 q=vec2(fbm(uv*3.+vec2(t*.03,0.)), fbm(uv*3.+vec2(5.2,1.3)-t*.025));',
    ' vec2 r=vec2(fbm(uv*3.+2.2*q+vec2(1.7,9.2)+t*.04), fbm(uv*3.+2.0*q+vec2(8.3,2.8)-t*.03));',
    ' vec2 m=vec2(fbm(uv*6.+r*2.5+vec2(-t*.07,t*.05)), fbm(uv*6.+r*2.5+vec2(4.1,7.7)+vec2(t*.06,-t*.045)));',
    ' vec2 f=vec2(fbm(uv*13.+m*3.5-vec2(t*.12,t*.09)), fbm(uv*13.+m*3.5+vec2(9.4,3.3)+vec2(-t*.1,t*.13)));',
    ' vec2 g=vec2(fbm(uv*23.+f*4.+vec2(t*.16,-t*.13)), fbm(uv*23.+f*4.+vec2(6.7,2.2)+vec2(-t*.14,t*.17)));',
    ' vec2 warpN=(r-.5)*.11*amp + (m-.5)*.06*amp + (f-.5)*.022*amp + (g-.5)*.012*amp;',
    ' vec2 vort=vec2(0.); vec2 dc;',
    ' dc=p-vec2(sin(t*.21)*.50,cos(t*.17)*.30); vort+=vec2(-dc.y,dc.x)*exp(-dot(dc,dc)*3.5)*.14*amp;',
    ' dc=p-vec2(cos(t*.13+2.)*.55,sin(t*.19+1.)*.32); vort-=vec2(-dc.y,dc.x)*exp(-dot(dc,dc)*3.0)*.12*amp;',
    ' dc=p-vec2(sin(t*.09+4.)*.30,sin(t*.23+3.)*.40); vort+=vec2(-dc.y,dc.x)*exp(-dot(dc,dc)*5.0)*.09*amp;',
    ' dc=p-vec2(sin(t*.271+1.)*.42,cos(t*.193+5.)*.34); vort+=vec2(-dc.y,dc.x)*exp(-dot(dc,dc)*4.2)*.10*amp*(.6+.4*noise(vec2(t*.05,3.3)));',
    ' dc=p-vec2(cos(t*.157+3.)*.48,sin(t*.227)*.28); vort-=vec2(-dc.y,dc.x)*exp(-dot(dc,dc)*2.6)*.08*amp*(.6+.4*noise(vec2(t*.04,6.6)));',
    ' float shear=smoothstep(-.15,.15,p.x)*2.-1.; warpN.x+=shear*.014*amp*(.6+.4*noise(vec2(t*.03,5.5)));',
    ' float wv=sin(dot(p,vec2(3.,1.2))-t*1.1)+sin(dot(p,vec2(-1.5,3.4))-t*.83)+sin(dot(p,vec2(2.2,-2.6))+t*.67);',
    ' warpN += vec2(wv*.011,cos(dot(p,vec2(1.7,2.3))-t*.9)*.011)*amp;',
    ' float wv2=sin(dot(p,vec2(-2.6,1.8))+t*.53)+sin(dot(p,vec2(1.1,-3.1))-t*.41);',
    ' warpN += vec2(wv2*.008,cos(dot(p,vec2(-2.,1.4))+t*.47)*.008)*amp;',
    ' vec2 ptr=(u_ptr.xy-.5)*vec2(u_res.x/u_res.y,1.);',
    ' float dent=exp(-pow(length(p-ptr)*2.6,2.))*u_ptr.z;',
    ' warpN += normalize(p-ptr+vec2(1e-4))*dent*.05;',
    ' dc=p-ptr; vort+=vec2(-dc.y,dc.x)*exp(-dot(dc,dc)*6.)*u_swirl*.4;',
    ' warpN += vort;',
    ' vec2 uvA=cover(buv+warpN,u_aspectA);',
    ' vec2 uvB=cover(buv-warpN*.8,u_aspectB);',
    ' vec3 artB0=texture2D(u_artB,uvB).rgb;',
    ' uvA += (lum(artB0)-.5)*.07*vec2(cos(t*.2),sin(t*.17));',
    ' vec3 artA=texture2D(u_artA,uvA).rgb;',
    ' if(u_grade>.5){ artA=mix(artA, vec3(180.0/255.0), 0.62); artA=artA*0.72-0.19; }',
    ' uvB += (lum(artA)-.5)*.07*vec2(-sin(t*.19),cos(t*.23));',
    ' vec3 artB=texture2D(u_artB,uvB).rgb;',
    ' if(u_grade>.5){ artB=mix(artB, vec3(20.0/255.0), 0.20); artB=artB*1.32+0.39; }',
    ' vec3 col=mix(artA,artB,mixAB);',
    ' vec3 fineA=texture2D(u_artA,cover(buv*.92+.04+warpN*1.6,u_aspectA)).rgb;',
    ' if(u_grade>.5){ fineA=mix(fineA, vec3(180.0/255.0), 0.62); fineA=fineA*0.72-0.19; }',
    ' vec3 fineB=texture2D(u_artB,cover(buv*.92+.04-warpN*1.6,u_aspectB)).rgb;',
    ' if(u_grade>.5){ fineB=mix(fineB, vec3(20.0/255.0), 0.20); fineB=fineB*1.32+0.39; }',
    ' col=mix(col,mix(fineA,fineB,mixAB),.22);',
    ' float sheen=pow(abs(r.x-r.y),2.)*1.4 + dent*.35;',
    ' col+=sheen*vec3(.9,.95,1.)*.28;',
    ' float fleck=smoothstep(.75,.95,lum(col))*(0.85+0.3*noise(uv*70.+t*1.5));',
    ' col*=(0.92+0.16*fleck);',
    ' vec2 grad=(r-.5)*1.1+(m-.5)*.7+warpN*1.6;',
    ' vec3 nrm=normalize(vec3(-grad.x*.85,-grad.y*.85,1.));',
    ' vec2 lp=vec2(noise(vec2(t*.05,1.3)),noise(vec2(6.1,t*.043)))*1.7-.85;',
    ' vec3 Ld=normalize(vec3(lp,.55)-vec3(p,0.));',
    ' float spec=pow(max(dot(nrm,normalize(Ld+vec3(0.,0.,1.))),0.),48.);',
    ' vec3 Ld2=normalize(vec3(ptr,.30)-vec3(p,0.));',
    ' float spec2=pow(max(dot(nrm,normalize(Ld2+vec3(0.,0.,1.))),0.),36.)*u_ptr.z;',
    ' float fres=pow(1.-max(nrm.z,0.),2.5);',
    ' vec2 ruv=buv+grad*.30;',
    ' vec3 env=mix(texture2D(u_artA,cover(ruv,u_aspectA)).rgb, texture2D(u_artB,cover(ruv*.97+.015,u_aspectB)).rgb, mixAB);',
    ' float ga=atan(grad.y,grad.x);',
    ' vec3 irid=.85+.30*vec3(sin(ga),sin(ga+2.1),sin(ga+4.2));',
    ' col=mix(col, env*irid*1.05, clamp(fres*.6+spec*.4,0.,1.)*.38*u_refl);',
    ' col+=(spec*.8+spec2*.6)*u_refl;',
    ' if(u_fbReady>.5){',
    '   float ang=.004*(noise(vec2(t*.02,1.7))-.5)*2.+dent*.02+u_swirl*.01; float ca=cos(ang); float sa=sin(ang);',
    '   vec2 fc=mat2(ca,-sa,sa,ca)*(cuv-.5);',
    '   vec2 fuv=fc*(0.982-0.02*dent)+.5 + (q-.5)*.014 + (m-.5)*.006;',
    '   vec3 prev=texture2D(u_prev,fuv).rgb;',
    '   col=mix(col,prev,.40);',
    ' }',
    ' float vig=smoothstep(1.3,.4,length(p)); col*=mix(.7,1.,vig);',
    'if(u_grade>.5){ float lum2=dot(col, vec3(0.2126,0.7152,0.0722)); col=mix(col, vec3(lum2), 0.58); } gl_FragColor=vec4(col,1.);',
    '}'
  ].join("\n");
  var COPY = "precision highp float;varying vec2 v_uv;uniform sampler2D u_tex;" +
    "void main(){gl_FragColor=texture2D(u_tex,v_uv);}";

  function makeProg(fs) {
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    return pr;
  }
  var sceneProg = makeProg(FS), copyProg = makeProg(COPY);
  if (!sceneProg || !copyProg) { canvas.remove(); return; }
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  function bindQuad(prog) {
    var loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }
  function U(prog, name) { return gl.getUniformLocation(prog, name); }

  var texA = { tex: gl.createTexture(), aspect: 4 / 3, ready: false };
  var texB = { tex: gl.createTexture(), aspect: 4 / 3, ready: false };
  function loadArt(entry, url) {
    var img = new Image();
    img.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, entry.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      entry.aspect = img.naturalWidth / img.naturalHeight;
      entry.ready = true;
    };
    img.src = url;
  }
  loadArt(texA, "img/shinju.jpg");
  loadArt(texB, "img/202501.jpg");

  var fbos = [], cur = 0, fbReady = 0;
  function makeFBOs() {
    fbos.forEach(function (f) { if (f) { gl.deleteFramebuffer(f.fb); gl.deleteTexture(f.tex); } });
    fbos = [];
    for (var i = 0; i < 2; i++) {
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      var fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      fbos.push({ fb: fb, tex: tex });
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    fbReady = 0;
  }

  var px = .5, py = .5, pActive = 0, pSmooth = { x: .5, y: .5 }, swirl = 0, lastPX = null, lastPY = null;
  window.addEventListener("pointermove", function (e) {
    var nx = e.clientX / window.innerWidth, ny = 1 - e.clientY / window.innerHeight;
    if (lastPX !== null) { var d = Math.hypot(nx - lastPX, ny - lastPY); swirl = Math.min(1.6, swirl + d * 4.5); }
    lastPX = nx; lastPY = ny; px = nx; py = ny; pActive = 1;
  }, { passive: true });
  window.addEventListener("pointerdown", function (e) {
    px = e.clientX / window.innerWidth; py = 1 - e.clientY / window.innerHeight; pActive = 1;
  }, { passive: true });
  document.addEventListener("pointerleave", function () { pActive = 0; });

  /* Mizuki chose the piece's own colours (B) over the
     still artwork's tone on 2026-12-07; the grade pass
     stays in the shader but is switched off. */
  var grade = 0;

  var phase = 0, lastNow = performance.now(), speed = 1, speedTarget = 1, nextSpeedAt = 0, lastDraw = 0, started = false;
  var pageVisible = true, inView = true;
  document.addEventListener("visibilitychange", function () { pageVisible = !document.hidden; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
  }
  /* A var-held function expression with a distinctive name,
     for the same minifier safety as js/bg-ripple.js. */
  var nullFrame = function (now) {
    if (window.matchMedia("(max-width: 599px)").matches) {
      document.body.classList.remove("bg-ripple-on");
      canvas.remove();
      return;
    }
    requestAnimationFrame(nullFrame);
    if (!pageVisible || !inView || window.__PORTFOLIO_FOG_ACTIVE__) return;
    if (now - lastDraw < 33) return;
    var dt = Math.min(.05, Math.max(0, (now - lastNow) / 1000));
    lastNow = now; lastDraw = now;
    if (now > nextSpeedAt) { speedTarget = .25 + Math.random() * 2.1; nextSpeedAt = now + 1200 + Math.random() * 2800; }
    speed += (speedTarget - speed) * Math.min(1, dt * 1.6);
    phase += dt * speed;
    var cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (!cw || !ch) return;
    var w = Math.max(2, Math.round(cw * 0.75)), h = Math.max(2, Math.round(ch * 0.75));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; makeFBOs(); }
    if (!fbos.length) makeFBOs();
    if (!texA.ready || !texB.ready) return;
    pSmooth.x += (px - pSmooth.x) * .06;
    pSmooth.y += (py - pSmooth.y) * .06;
    var prevF = fbos[1 - cur], nextF = fbos[cur];
    gl.bindFramebuffer(gl.FRAMEBUFFER, nextF.fb);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(sceneProg); bindQuad(sceneProg);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texA.tex);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texB.tex);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, prevF.tex);
    gl.uniform1i(U(sceneProg, "u_artA"), 0);
    gl.uniform1i(U(sceneProg, "u_artB"), 1);
    gl.uniform1i(U(sceneProg, "u_prev"), 2);
    gl.uniform1f(U(sceneProg, "u_t"), phase);
    gl.uniform2f(U(sceneProg, "u_res"), window.innerWidth, window.innerHeight);
    gl.uniform3f(U(sceneProg, "u_ptr"), pSmooth.x, pSmooth.y, pActive);
    gl.uniform1f(U(sceneProg, "u_single"), 0);
    gl.uniform1f(U(sceneProg, "u_aspectA"), texA.aspect);
    gl.uniform1f(U(sceneProg, "u_aspectB"), texB.aspect);
    gl.uniform1f(U(sceneProg, "u_fbReady"), fbReady);
    gl.uniform1f(U(sceneProg, "u_amp"), 1.6);
    swirl *= .965;
    gl.uniform1f(U(sceneProg, "u_swirl"), swirl);
    var rect = canvas.getBoundingClientRect();
    gl.uniform4f(U(sceneProg, "u_rect"), rect.left, rect.top, rect.width, rect.height);
    gl.uniform2f(U(sceneProg, "u_view"), window.innerWidth, window.innerHeight);
    gl.uniform1f(U(sceneProg, "u_grade"), grade);
    gl.uniform1f(U(sceneProg, "u_refl"), 0.7);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(copyProg); bindQuad(copyProg);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, nextF.tex);
    gl.uniform1i(U(copyProg, "u_tex"), 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    cur = 1 - cur; fbReady = 1;
    if (!started) { started = true; document.body.classList.add("bg-ripple-on"); }
  };
  requestAnimationFrame(nullFrame);
  }
})();
