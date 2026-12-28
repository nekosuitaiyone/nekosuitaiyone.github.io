// 図で共通に使う道具。毎回同じ図になるように、乱数は種を固定する
export function random(seed: number) {
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  return { rand, gauss };
}

export function colorScale(stops: [number, number[]][]) {
  return (v: number) => {
    let i = 0;
    while (i < stops.length - 2 && v > stops[i + 1][0]) i++;
    const [a, A] = stops[i], [b, B] = stops[i + 1];
    const f = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return `rgb(${A.map((x, k) => Math.round(x + (B[k] - x) * f)).join(' ')})`;
  };
}

export const INK = '#f0f2f8';
export const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// 画面の画素密度に合わせて canvas の大きさを整える
export function fit(canvas: HTMLCanvasElement, draw: (w: number, h: number) => void) {
  const ctx = canvas.getContext('2d')!;
  new ResizeObserver(() => {
    const d = Math.min(2, devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    draw(w, h);
  }).observe(canvas);
  return ctx;
}
