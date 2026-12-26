// MOVEMENT. Flowing silk and gold dust behind the moon, drawn by the phone's graphics chip, and pages that arrive softly.
// It rests when nobody looks, stays a still picture on a slow phone, and stops with Reduce Motion, "Keep things still" and "Easier to see"
const Sky = (() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), root = document.documentElement, still = () => calm.matches || root.classList.contains("still") || root.classList.contains("see");
  let cv, gl, U, on = false, slow = false, raf = 0, last = 0, T0 = performance.now(), burst = 0, touch = [0, 0, 9], quiet = 0, seen = true, hero = null, eye, gaps = [];
  const FRAG = `#version 300 es
precision highp float; uniform vec2 r,q; uniform float t,b,u,g; uniform vec3 a,c,d,m; out vec4 o;
float h(vec2 p){p=fract(p*vec2(127.31,311.77));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float w(vec2 p){return n(p)*.6+n(p*2.03+7.)*.28+n(p*4.1+3.)*.12;}
float s(vec2 p,float k){vec2 f=floor(p),z=fract(p)-.5;float e=h(f);vec2 j=vec2(h(f+3.1),h(f+7.7))-.5;return step(k,e)*smoothstep(.09,.0,length(z-j*.7))*(.45+.55*sin(t*(.6+e*1.7)+e*40.));}
void main(){vec2 p=gl_FragCoord.xy/r.x;float y=gl_FragCoord.y/r.y;float l=length(p-q),R=exp(-pow((l-u*.55)*8.,2.))*exp(-u*1.5);
vec2 v=p*vec2(1.1,.95)+R*.05;float k=w(v*1.5+vec2(t*.035,-t*.022)),e=w(v*1.1-vec2(t*.02,t*.03)+k*1.3);
float f=sin(v.x*3.1+v.y*4.6+e*8.5+t*.1+R*3.),f2=sin(v.x*-2.4+v.y*5.2+k*7.-t*.07);
float A=.5+.5*f,B=.5+.5*f2;vec3 x=mix(a,c,A*.72+B*.2);x+=d*(pow(A,7.)*.2+pow(B,14.)*.13);x+=m*(pow(A,30.)*.16+R*.3);
x*=mix(.68,1.06,smoothstep(.44,.8,y));float z=s(p*13.+vec2(t*.03,-t*.05),.8)+s(p*24.+vec2(-t*.03,-t*.09),.86)*.7+g*(s(p*18.-vec2(0.,t*.5),.5)+s(p*30.-vec2(t*.1,t*.8),.6));
x+=m*z*b*mix(.35,1.,smoothstep(.2,.7,y));x+=(h(gl_FragCoord.xy+t)-.5)*.018;o=vec4(x,1.);}`;
  const rgb = v => { const s = getComputedStyle(root).getPropertyValue(v).trim(), x = /^#[0-9a-f]{6}$/i.test(s) ? s : "#222244"; return [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255); };
  const make = () => { cv = document.createElement("canvas"); cv.className = "silk"; cv.setAttribute("aria-hidden", "true"); gl = cv.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!gl) return;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, "#version 300 es\nin vec2 z;void main(){gl_Position=vec4(z,0.,1.);}")); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const z = gl.getAttribLocation(p, "z"); gl.enableVertexAttribArray(z); gl.vertexAttribPointer(z, 2, gl.FLOAT, false, 0, 0); U = Object.fromEntries([..."rqtbugacdm"].map(k => [k, gl.getUniformLocation(p, k)]));
    cv.addEventListener("webglcontextlost", e => { e.preventDefault(); gl = null; cv.remove(); cv = null; }); };
  const paint = now => { if (!gl || !hero) return; const w = hero.clientWidth, h = hero.clientHeight, k = .7; if (!w || !h) return; const W = Math.round(w * k), H = Math.round(h * k); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
    gl.uniform2f(U.r, W, H); gl.uniform1f(U.t, (now - T0) / 1000 + 20); gl.uniform1f(U.b, quiet ? 0 : 1); gl.uniform1f(U.g, burst); gl.uniform2f(U.q, touch[0], touch[1]); gl.uniform1f(U.u, touch[2]); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const tick = now => { raf = 0; if (!on || slow || still() || !seen || document.hidden || !hero?.isConnected) return; raf = requestAnimationFrame(tick); const dt = now - last; if (dt < 30) return; last = now;
    if (dt < 1000 && gaps.length < 24) { gaps.push(dt); if (gaps.length === 24 && gaps.sort((x, y) => x - y)[12] > 58) { slow = true; root.classList.add("slow"); } }
    burst = Math.max(0, burst - dt / 1800); touch[2] = Math.min(9, touch[2] + dt / 1000); paint(now); };
  const go = () => { if (!raf && on) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  document.addEventListener("visibilitychange", go); calm.addEventListener?.("change", go);
  // Touching the silk sends a ripple through it
  document.addEventListener("pointerdown", e => { const h = e.target.closest?.(".hero"); if (h && h === hero) { const x = h.getBoundingClientRect(); touch = [(e.clientX - x.left) / x.width, (x.bottom - e.clientY) / x.width, 0]; } if (e.target.closest?.("button,a.btn") && !still()) navigator.vibrate?.(6); }, { passive: true });
  addEventListener("scroll", () => { if (hero && !still()) hero.style.setProperty("--drift", Math.min(40, scrollY * .12).toFixed(1) + "px"); }, { passive: true });
  return { still, hush: () => quiet, at: s => { slow = true; T0 = 0; paint(s * 1000); }, burst: () => { if (!quiet) burst = 1; },
    mount: (h, hush) => { hero = h; quiet = hush; on = !!h && !root.classList.contains("see"); if (!on) return; if (cv === undefined) make(); if (!gl) return; h.append(cv); for (const [k, v] of [["a", "--n0"], ["c", "--n1"], ["d", "--n2"], ["m", "--pm3"]]) gl.uniform3fv(U[k], rgb(v)); paint(performance.now()); eye ??= new IntersectionObserver(l => { seen = l.at(-1).isIntersecting; if (seen) go(); }); eye.disconnect(); eye.observe(h); go(); },
    // A new page: its parts rise one after another, like cloth settling
    arrive: el => { if (still() || !el.animate) return; [...el.children].filter(e => !e.classList.contains("testbar")).slice(0, 8).forEach((e, i) => e.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: i * 45, easing: "cubic-bezier(.2,.75,.25,1)", fill: "backwards" })); const s = el.querySelector(".hero>svg"); s?.animate([{ transform: "scale(.9) rotate(-9deg)" }, { transform: "none" }], { duration: 1300, easing: "cubic-bezier(.16,.8,.24,1)" }); },
    rise: el => { if (!still() && el?.animate) el.animate([{ transform: "translateY(60px)", opacity: .3 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.25,1)" }); },
    glide: (nav, from) => { const pill = nav.querySelector(".pill"), to = nav.querySelector("[aria-current]"); if (!pill || !to) return; pill.style.cssText = `left:${to.offsetLeft}px;top:${to.offsetTop}px;width:${to.offsetWidth}px;height:${to.offsetHeight}px`; if (from != null && !still() && pill.animate && from !== to.offsetLeft) pill.animate([{ transform: `translateX(${from - to.offsetLeft}px)` }, { transform: "none" }], { duration: 460, easing: "cubic-bezier(.3,1.25,.4,1)" }); return to.offsetLeft; } };
})();
