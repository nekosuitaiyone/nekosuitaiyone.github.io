// 銀河の上を動かせるガラスのレンズ。描くのはレンズのまわりの小さな canvas だけで、ページのほかの部分は静止画のまま。
// 中は高解像度のタイル（public/lens/）のうち、レンズの下にある数枚だけを読み込んで拡大する。
// 屈折の考え方は liquidglass.dev（MIT, gentpan）を参考にした。
import { reduced } from './common';

const VERT = 'attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }';
const FRAG = `precision highp float;
uniform sampler2D base, fine; uniform vec4 img, patch_; // どちらもレンズの中心から見た位置と大きさ（CSS px）
uniform vec4 pull; uniform float side, dpr, r, zoom, fade;
vec3 at(vec2 p){
  vec2 u=(p-img.xy)/img.zw, v=(p-patch_.xy)/patch_.zw; vec3 c=texture2D(base,clamp(u,0.,1.)).rgb;
  if(all(greaterThan(v,vec2(0.)))&&all(lessThan(v,vec2(1.)))){ vec4 t=texture2D(fine,v); c=c*(1.-t.a)+t.rgb; }
  float f=step(0.,u.y)*(fade>0.?clamp((1.-u.y)/fade,0.,1.):1.); return mix(vec3(.0314,.0353,.0863),c,f);
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,side*dpr-gl_FragCoord.y)/dpr-side*.5;
  vec2 t=pull.xy; float s=1.+pull.z, a=dot(p,t)/s, b=dot(p,vec2(-t.y,t.x))*sqrt(s), rho=length(vec2(a,b))/r;
  float d=(rho-1.)*r/sqrt(s);
  if(d>.7){ float k=(length(p-vec2(0.,7.))/r-1.)*r; gl_FragColor=vec4(0.,0.,.01,.5*exp(-max(k,0.)/9.)*smoothstep(0.,1.5,d)*smoothstep(side*.5,side*.42,length(p))); return; }
  // 中央はゆがみのない拡大。ふちだけで外の景色へなめらかにつなげる
  float x=min(rho,1.), i=1./zoom; vec3 c=vec3(at(p*mix(i,1.,pow(x,12.2))).r,at(p*mix(i,1.,pow(x,13.))).g,at(p*mix(i,1.,pow(x,13.8))).b);
  c=clamp((c-.42)*1.16+.45,0.,1.); // 中を少しくっきりさせる
  c*=1.-.3*pow(x,22.);
  vec2 n=normalize(p+1e-4); float f=dot(n,normalize(vec2(-.55,-.84))), depth=max(-d,0.);
  float rim=.16+.84*pow(max(f,0.),1.5)+.5*pow(max(-f,0.),2.);
  c+=(exp(-pow((depth-.9)/.95,2.))*.9+exp(-depth/4.)*.14)*rim*vec3(.97,.985,1.);
  float o=clamp(.5-d*dpr*.9,0.,1.); gl_FragColor=vec4(min(c,1.)*o,o);
}`;

class Spring { v = 0; to: number; constructor(public x: number, private k = 210, private c = 17) { this.to = x; }
  step(dt: number) { if (reduced.matches) { this.x = this.to; this.v = 0; return; } const n = Math.max(1, Math.ceil(dt / 0.006)); for (let i = 0; i < n; i++) { this.v += ((this.to - this.x) * this.k - this.v * this.c) * (dt / n); this.x += this.v * (dt / n); } }
  get still() { return Math.abs(this.to - this.x) < 0.05 && Math.abs(this.v) < 0.5; } }

// 高解像度版の全体の大きさと、タイル1枚の大きさ
const SETS = { wide: { w: 5760, h: 3600, tw: 576, th: 600 }, tall: { w: 1920, h: 5120, tw: 480, th: 512 } };
const PATCH = 640;
const get = async (u: string) => { const r = await fetch(u, { cache: 'force-cache' }); if (!r.ok) throw new Error(u); return r; };

function start(scene: HTMLElement) {
  const sky = scene.querySelector<HTMLElement>('.sky')!, img = sky.querySelector<HTMLImageElement>('.photo')!, ink = sky.querySelector<HTMLImageElement>('.ink')!;
  const knob = scene.querySelector<HTMLButtonElement>('.lens')!, cv = knob.querySelector('canvas')!;
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return; // 描けない環境ではレンズを出さない
  const pr = gl.createProgram()!;
  for (const [t, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) { const s = gl.createShader(t)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['base', 'fine', 'img', 'patch_', 'pull', 'side', 'dpr', 'r', 'zoom', 'fade'].map((n) => [n, gl.getUniformLocation(pr, n)]));
  const tex = [0, 1].map((i) => { gl.activeTexture(gl.TEXTURE0 + i); const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; });
  gl.uniform1i(u.base, 0); gl.uniform1i(u.fine, 1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const put = (i: number, c: TexImageSource) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); };

  const patch = document.createElement('canvas'); patch.width = patch.height = PATCH; const pc = patch.getContext('2d')!;
  let kind: keyof typeof SETS = 'wide', notes: Path2D | null = null, notesW = 1, ready = false, dirty = true;
  let tiles = new Map<string, ImageBitmap | null>();
  const lx = new Spring(0), ly = new Spring(0), size = new Spring(1, 260, 15), all = [lx, ly, size];
  let W = 0, H = 0, I = { x: 0, y: 0, w: 1, h: 1 }, r = 0, side = 0, dpr = 1, fade = 0, zoom = 2.2, px = 1e9, py = 1e9, ps = 1;
  let spot: [number, number] | null = null, drag: [number, number] | null = null, raf = 0, last = 0, run = 0;

  function measure() {
    const S = sky.getBoundingClientRect(), b = img.getBoundingClientRect(), cs = getComputedStyle(sky), v = (n: string) => Number(cs.getPropertyValue(n)) || 0;
    W = S.width; H = S.height; I = { x: b.left - S.left, y: b.top - S.top, w: b.width, h: b.height }; fade = v('--fade');
    r = knob.offsetWidth / 2; side = Math.ceil(r * 3.1); dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = cv.height = Math.round(side * dpr); cv.style.width = cv.style.height = side + 'px'; gl!.viewport(0, 0, cv.width, cv.height);
    spot ??= [v('--lens-x'), v('--lens-y')];
    lx.to = I.x + spot[0] * I.w; ly.to = I.y + spot[1] * I.h; keep(); lx.x = lx.to; ly.x = ly.to;
    ps = Math.min(SETS[kind].w / I.w, PATCH / (1.3 * r + 44)); px = 1e9; dirty = true;
  }
  function keep() { lx.to = Math.min(W - r * 0.6, Math.max(r * 0.6, lx.to)); ly.to = Math.min(H - r, Math.max(r * 0.8, ly.to)); }
  // レンズの下にあるタイルを1枚の小さな絵に集める。まだ届いていないところは透明にして、下の画像を見せる
  function gather() {
    const s = SETS[kind], half = PATCH / ps / 2; px = lx.x; py = ly.x; dirty = false;
    const k = s.w / I.w, x0 = (px - half - I.x) * k, y0 = (py - half - I.y) * k, q = ps / k; // 高解像度版の画素 → 集めた絵の画素
    pc.setTransform(1, 0, 0, 1, 0, 0); pc.clearRect(0, 0, PATCH, PATCH);
    for (let j = Math.max(0, Math.floor(y0 / s.th)); j * s.th < Math.min(s.h, y0 + PATCH / q); j++) for (let i = Math.max(0, Math.floor(x0 / s.tw)); i * s.tw < Math.min(s.w, x0 + PATCH / q); i++) {
      const key = `${kind}-${i}-${j}`, t = tiles.get(key);
      if (t) { const l = Math.round((i * s.tw - x0) * q), m = Math.round((j * s.th - y0) * q); pc.drawImage(t, l, m, Math.round(((i + 1) * s.tw - x0) * q) - l, Math.round(((j + 1) * s.th - y0) * q) - m); }
      else if (t === undefined) { tiles.set(key, null); get(new URL(`lens/${key}.webp`, img.currentSrc).href).then((x) => x.blob()).then(createImageBitmap).then((b) => { tiles.set(key, b); dirty = true; wake(); }).catch(() => {}); }
    }
    if (notes) { const z = (s.w / notesW) * q; pc.setTransform(z, 0, 0, z, -x0 * q, -y0 * q); pc.fillStyle = pc.strokeStyle = '#fff'; pc.lineWidth = 2; pc.fill(notes); pc.stroke(notes); }
    put(1, patch);
  }
  function draw() {
    if (dirty || Math.hypot(lx.x - px, ly.x - py) > 16) gather();
    const h = PATCH / ps, sp = Math.hypot(lx.v, ly.v), a = sp > 1 ? [lx.v / sp, ly.v / sp] : [1, 0];
    gl!.uniform4f(u.img, I.x - lx.x, I.y - ly.x, I.w, I.h); gl!.uniform4f(u.patch_, px - h / 2 - lx.x, py - h / 2 - ly.x, h, h);
    gl!.uniform4f(u.pull, a[0], a[1], Math.min(sp / 3600, 0.3), 0);
    gl!.uniform1f(u.side, side); gl!.uniform1f(u.dpr, dpr); gl!.uniform1f(u.r, r * size.x); gl!.uniform1f(u.zoom, zoom); gl!.uniform1f(u.fade, fade);
    gl!.clear(gl!.COLOR_BUFFER_BIT); gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    knob.style.transform = `translate3d(${lx.x - r}px, ${ly.x - r}px, 0)`;
  }
  function tick(t: number) { const dt = Math.min((t - last) / 1000 || 0.016, 0.05); last = t; all.forEach((s) => s.step(dt)); draw(); raf = all.every((s) => s.still) ? 0 : requestAnimationFrame(tick); }
  function wake() { if (ready && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

  // 画面に出ている画像と手書きを読む。どちらも表示のときに読み込み済みなので、通信は増えない
  let loadedFor = '', pending = '';
  async function load() {
    if (!sky.offsetWidth || !img.currentSrc) return;
    if (loadedFor !== img.currentSrc) {
      if (pending === img.currentSrc) return; // 同じ画像を読んでいる途中
      const id = ++run, src = (pending = img.currentSrc), [bmp, svg] = await Promise.all([get(src).then((x) => x.blob()).then((b) => createImageBitmap(b)), get(ink.currentSrc).then((x) => x.text())]);
      if (id !== run) return;
      const c = document.createElement('canvas'), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)); c.width = bmp.width * k; c.height = bmp.height * k;
      const x = c.getContext('2d')!; x.drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
      notes = new Path2D(svg.match(/ d="([^"]+)"/)![1]); notesW = Number(svg.match(/viewBox="0 0 (\d+)/)![1]);
      x.scale(c.width / notesW, c.width / notesW); x.fillStyle = '#fff'; x.fill(notes); put(0, c);
      const next = src.includes('tall') ? 'tall' : 'wide'; if (next !== kind) { kind = next; tiles = new Map(); spot = null; } loadedFor = src; pending = '';
    }
    measure(); ready = true; wake(); scene.classList.add('lens-on');
  }
  const again = () => { load().catch((e) => console.warn(e)); };

  const grab = (e: PointerEvent) => { const b = sky.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const remember = () => { spot = [(lx.to - I.x) / I.w, (ly.to - I.y) / I.h]; };
  knob.addEventListener('pointerdown', (e) => { const [x, y] = grab(e); drag = [x - lx.x, y - ly.x]; knob.setPointerCapture(e.pointerId); size.to = 1.1; scene.classList.add('moved'); wake(); });
  knob.addEventListener('pointermove', (e) => { if (!drag) return; const [x, y] = grab(e); lx.to = x - drag[0]; ly.to = y - drag[1]; keep(); wake(); });
  for (const n of ['pointerup', 'pointercancel']) knob.addEventListener(n, () => { if (!drag) return; drag = null; size.to = 1; remember(); wake(); });
  knob.addEventListener('keydown', (e) => { const m = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key]; if (!m) return; e.preventDefault(); lx.to += m[0] * 40; ly.to += m[1] * 40; keep(); remember(); scene.classList.add('moved'); wake(); });
  cv.addEventListener('webglcontextlost', () => { ready = false; scene.classList.remove('lens-on'); });
  img.addEventListener('load', again); new ResizeObserver(again).observe(sky);
}
document.querySelectorAll<HTMLElement>('[data-scene]').forEach(start);
