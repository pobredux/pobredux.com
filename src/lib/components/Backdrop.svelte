<script lang="ts">
  import { onMount } from "svelte";

  let { paused = false }: { paused?: boolean } = $props();

  const IMAGE = "/assets/tree.webp";
  const WIDE = 1080;
  const MAX_DPR = 1.5;
  const HOLLOW = 0.12;

  const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

  const FRAG = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uPx;
uniform float uCell;
uniform vec3 uTree;
uniform vec4 uAvoid;
uniform vec3 uBrand;
uniform float uLight;
uniform sampler2D uImg;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

float tree(vec2 p) {
  vec2 uv = (p - uTree.xy) / uTree.z + 0.5;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  return smoothstep(0.08, 0.7, texture2D(uImg, uv).r);
}

float clear(vec2 p) {
  float f = 48.0 * uPx;
  vec2 lo = smoothstep(uAvoid.xy - f, uAvoid.xy, p);
  vec2 hi = 1.0 - smoothstep(uAvoid.zw, uAvoid.zw + f, p);
  return 1.0 - 0.6 * lo.x * lo.y * hi.x * hi.y;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 uv = p / uRes.y;
  float t = uTime;

  vec2 w = uv * 1.1;
  w += 0.35 * vec2(
    snoise(w * 0.9 + vec2(t * 0.03, -t * 0.02)),
    snoise(w * 0.9 + vec2(-t * 0.025, t * 0.035) + 4.7)
  );
  float n1 = snoise(w * 1.3 + t * 0.02) * 0.5 + 0.5;
  float n2 = snoise(w * 0.7 - t * 0.015 + 9.1) * 0.5 + 0.5;

  float glow = smoothstep(0.3, 1.0, n1);
  float g = floor(glow * 5.0 + bayer8(p / (2.0 * uPx))) / 5.0;
  float blue = g * smoothstep(0.5, 1.0, n2);

  vec3 dark = vec3(0.043, 0.043, 0.047);
  dark = mix(dark, uBrand * 0.18, g * 0.4);
  dark += uBrand * blue * 0.06;

  vec3 light = vec3(0.984, 0.98, 0.969);
  light = mix(light, vec3(0.92, 0.93, 0.97), g * 0.5);
  light = mix(light, uBrand, blue * 0.04);

  vec3 col = mix(dark, light, uLight);

  vec2 c = (floor(p / uCell) + 0.5) * uCell;
  float f = tree(c) * clear(c);
  float sweep = 0.5 + 0.5 * sin((c.x * 0.6 + c.y) / uRes.y * 5.0 - t * 0.4);

  float size = max(f * (0.75 + 0.25 * sweep), 0.12 + 0.12 * glow);
  float r = 0.45 * uCell * size;
  float dotA = 1.0 - smoothstep(r - 0.75 * uPx, r + 0.75 * uPx, length(p - c));
  float bright = (mix(0.07, 0.42, f) + 0.08 * f * sweep) * mix(1.0, 0.75, uLight);
  vec3 ink = mix(vec3(0.66, 0.69, 0.8), vec3(0.15, 0.16, 0.21), uLight);
  vec3 dotCol = mix(ink, uBrand, 0.25 * f);
  col = mix(col, dotCol, dotA * bright);

  vec2 v = (p / uRes - vec2(0.5, 0.4)) * vec2(uRes.x / uRes.y, 1.0);
  col *= mix(mix(0.55, 0.96, uLight), 1.0, smoothstep(1.3, 0.2, length(v)));

  gl_FragColor = vec4(col, 1.0);
}
`;

  let canvas: HTMLCanvasElement;
  let failed = $state(false);
  let resync = () => {};

  $effect(() => {
    void paused;
    resync();
  });

  function shader(gl: WebGLRenderingContext, type: number, src: string) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  }

  function rgb(hex: string): [number, number, number] {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex.trim());
    return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [0.27, 0.49, 0.99];
  }

  onMount(() => {
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      failed = true;
      return;
    }

    const prog = gl.createProgram()!;
    try {
      gl.attachShader(prog, shader(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, shader(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
    } catch (e) {
      console.warn(e);
      failed = true;
      return;
    }
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = u("uRes");
    const uTime = u("uTime");
    const uPx = u("uPx");
    const uCell = u("uCell");
    const uTree = u("uTree");
    const uAvoid = u("uAvoid");
    const uBrand = u("uBrand");
    const uLight = u("uLight");

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(u("uImg"), 0);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = matchMedia("(prefers-color-scheme: light)");
    let dpr = 1;
    let width = 0;
    let height = 0;
    let visible = true;
    let raf = 0;
    let last = 0;
    let time = 0;

    function layout() {
      dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl!.viewport(0, 0, canvas.width, canvas.height);

      const wide = width >= WIDE;
      const a = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
      for (const el of document.querySelectorAll("[data-backdrop-text]")) {
        if (!wide && el.getAttribute("data-backdrop-text") === "wide") continue;
        const r = el.getBoundingClientRect();
        a.l = Math.min(a.l, r.left - rect.left);
        a.t = Math.min(a.t, r.top - rect.top);
        a.r = Math.max(a.r, r.right - rect.left);
        a.b = Math.max(a.b, r.bottom - rect.top);
      }
      if (!Number.isFinite(a.l)) Object.assign(a, { l: 0, t: 0, r: width * 0.3, b: height * 0.8 });
      const cx = (a.l + a.r) / 2;
      const cy = (a.t + a.b) / 2;
      const size = Math.min((Math.max(a.r - a.l, a.b - a.t) * 0.5) / HOLLOW, height * 2.4);
      const avoid = [a.l - 16, a.t - 16, a.r + 16, a.b + 16];
      gl!.uniform2f(uRes, canvas.width, canvas.height);
      gl!.uniform1f(uPx, dpr);
      gl!.uniform1f(uCell, (wide ? 6 : 5) * dpr);
      gl!.uniform3f(uTree, cx * dpr, cy * dpr, size * dpr);
      gl!.uniform4f(uAvoid, avoid[0] * dpr, avoid[1] * dpr, avoid[2] * dpr, avoid[3] * dpr);
    }

    function draw() {
      gl!.uniform1f(uTime, time);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    function tone() {
      const t = document.documentElement.dataset.theme;
      const light = t ? t === "light" : scheme.matches;
      gl!.uniform1f(uLight, light ? 1 : 0);
      gl!.uniform3f(uBrand, ...rgb(getComputedStyle(document.documentElement).getPropertyValue("--brand")));
      if (width > 0 && height > 0) draw();
    }

    function tick(now: number) {
      time += Math.min(now - last, 64) / 1000;
      last = now;
      draw();
      raf = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(raf);
      raf = 0;
      if (width === 0 || height === 0) return;
      if (reduce.matches || paused) {
        draw();
        return;
      }
      if (visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }
    resync = sync;

    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      if (!raf) draw();
    };
    img.src = IMAGE;

    const relayout = () => {
      layout();
      sync();
    };
    const resize = new ResizeObserver(relayout);
    resize.observe(canvas);
    for (const el of document.querySelectorAll("[data-backdrop-text]")) resize.observe(el);
    const seeing = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    seeing.observe(canvas);
    tone();
    const themed = new MutationObserver(tone);
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    scheme.addEventListener("change", tone);
    addEventListener("pobredux:theme", tone);

    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);

    return () => {
      resync = () => {};
      cancelAnimationFrame(raf);
      resize.disconnect();
      seeing.disconnect();
      themed.disconnect();
      scheme.removeEventListener("change", tone);
      removeEventListener("pobredux:theme", tone);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  });
</script>

<div class="backdrop" class:failed aria-hidden="true">
  <canvas bind:this={canvas}></canvas>
</div>

<style>
  .backdrop {
    position: absolute;
    inset: 0 0 auto;
    z-index: 0;
    height: max(100dvh, 720px);
    overflow: hidden;
    background: var(--bg-0);
    pointer-events: none;
    -webkit-mask-image: linear-gradient(to bottom, #000 65%, transparent);
    mask-image: linear-gradient(to bottom, #000 65%, transparent);
  }
  canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .failed {
    display: none;
  }
</style>
