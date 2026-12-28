// 球状星団の星。「空の上の配置」と「色等級図」。値は模式的な模擬データで、観測データではない
import { random, colorScale } from './common';
import { morph, type Dot } from './morph';

type P = [number, number]; // [色, 等級]
const ms: P[] = [[0.3, 19], [0.36, 20], [0.52, 21], [0.75, 22], [1.0, 23], [1.28, 24]];
const giants: P[] = [[0.3, 19], [0.36, 18.55], [0.55, 18.25], [0.63, 17.6], [0.72, 16.4], [0.86, 15], [1.08, 13.7], [1.45, 12.7]];
const hb: P[] = [[-0.32, 17], [-0.25, 16.2], [-0.12, 15.6], [0.06, 15.3]];
const at = (line: P[], t: number): P => {
  const x = t * (line.length - 1), i = Math.min(line.length - 2, Math.floor(x)), f = x - i;
  return [line[i][0] + (line[i + 1][0] - line[i][0]) * f, line[i][1] + (line[i + 1][1] - line[i][1]) * f];
};
const cx = (c: number, w: number) => (0.13 + ((c + 0.45) / 2.05) * 0.8) * w;
const cy = (m: number, h: number) => (0.05 + ((m - 12.3) / 12.1) * 0.83) * h;

for (const fig of document.querySelectorAll<HTMLElement>('[data-fig="cluster"]')) {
  const { rand, gauss } = random(288);
  const color = colorScale([[-0.3, [112, 158, 255]], [0.35, [196, 216, 255]], [0.72, [255, 214, 160]], [1.35, [255, 118, 76]]]);
  const dots: Dot[] = [];
  const add = (c: number, m: number, field = false) => {
    let sx = rand() * 2.6 - 1.3, sy = rand() * 2.6 - 1.3;
    if (!field) {
      let r = 9;
      while (r > 1.25) r = 0.2 / Math.sqrt(1 / (rand() * 0.985 + 0.001) - 1); // Plummer分布を投影したもの
      const t = rand() * 2 * Math.PI;
      sx = r * Math.cos(t); sy = r * Math.sin(t);
    }
    const ra = Math.max(0.9, 1 + (20.5 - m) * 0.38);
    dots.push({
      a: (w, h) => [w / 2 + sx * Math.min(w, h) * 0.525, h / 2 + sy * Math.min(w, h) * 0.525],
      b: (w, h) => [cx(c, w), cy(m, h)],
      ra, rb: Math.max(1.15, ra * 0.62), fill: color(c), delay: rand(),
    });
  };
  for (let i = 0; i < 950; i++) { const [c, m] = at(ms, rand() ** 0.75); add(c + gauss() * (0.012 + 0.012 * (m - 19)), m + gauss() * 0.05); }
  for (let i = 0; i < 190; i++) { const [c, m] = at(giants, rand() ** 1.5); add(c + gauss() * 0.012, m + gauss() * 0.04); }
  for (let i = 0; i < 42; i++) { const [c, m] = at(hb, rand()); add(c + gauss() * 0.012, m + gauss() * 0.06); }
  for (let i = 0; i < 90; i++) {
    const c = 0.35 + rand() * 1.1, m = 14 + rand() * 10;
    const onLabel = (c < 0.64 && m > 15.9 && m < 17) || (c > 0.84 && c < 1.36 && m > 21 && m < 21.9);
    if (!onLabel) add(c, m, true);
  } // 手前や奥にある無関係な星
  dots.sort((p, q) => q.ra - p.ra);

  morph(fig, dots, (ctx, w, h) => {
    const x = 0.07 * w, y = 0.93 * h;
    ctx.beginPath(); ctx.moveTo(x, 0.05 * h); ctx.lineTo(x, y); ctx.lineTo(0.95 * w, y); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillText('Bluer', x + 8, y - 9);
    ctx.fillText('Main sequence', cx(0.88, w), cy(21.6, h));
    ctx.fillText('Horizontal branch', cx(-0.36, w), cy(14.5, h));
    ctx.textAlign = 'right'; ctx.fillText('Redder', 0.95 * w, y - 9);
    ctx.fillText('Red giants', cx(0.6, w), cy(16.6, h));
    ctx.save(); ctx.translate(x - 8, 0.05 * h); ctx.rotate(-Math.PI / 2); ctx.fillText('Brighter', 0, 0); ctx.restore();
  });
}
