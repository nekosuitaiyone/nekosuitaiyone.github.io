// 円盤銀河の分子雲。「空の上の配置」と「位置速度図」。
// NGC 1068 の中心円盤とリングを大まかにまねた模擬データで、観測データではない
import { random, colorScale } from './common';
import { morph, type Dot } from './morph';

const INC = (40 * Math.PI) / 180; // 円盤の傾き
const VMAX = 1.25;

for (const fig of document.querySelectorAll<HTMLElement>('[data-fig="gas"]')) {
  const { rand, gauss } = random(1068);
  // 青は近づく雲、赤は遠ざかる雲
  const color = colorScale([[-0.62, [74, 124, 255]], [-0.1, [186, 206, 255]], [0.1, [255, 220, 200]], [0.62, [255, 92, 60]]]);
  const dots: Dot[] = [];
  const add = (r: number, phi: number, size: number, sigma: number) => {
    const x = r * Math.cos(phi), y = r * Math.sin(phi) * Math.cos(INC);
    const v = (r / Math.hypot(r, 0.13)) * Math.cos(phi) * Math.sin(INC) + gauss() * sigma;
    dots.push({
      a: (w, h) => { const s = Math.min(w * 0.44, h * 0.5); return [w / 2 + x * s, h / 2 - y * s]; },
      b: (w, h) => { const s = Math.min(w * 0.44, h * 0.5); return [w / 2 + x * s, h / 2 - (v / VMAX) * h * 0.62]; }, // 横の位置は変えない
      ra: size, rb: Math.max(1.1, size * 0.72), fill: color(v), delay: rand(),
    });
  };
  const size = () => 0.9 + 3.6 * rand() ** 3.2;
  for (let i = 0; i < 170; i++) add(Math.abs(gauss()) * 0.07 + 0.015, rand() * 7, size(), 0.07); // 中心の円盤
  for (let i = 0; i < 900; i++) { // リングと、そこから伸びる2本の腕
    const t = rand() ** 1.25 * 1.25 * Math.PI, arm = rand() < 0.5 ? 0 : Math.PI;
    add((0.43 * Math.exp(0.21 * t)) * (1 + gauss() * 0.045), arm + t + gauss() * 0.05, size(), 0.022);
  }
  for (let i = 0; i < 330; i++) add(0.16 + rand() * 0.85, rand() * 7, 0.8 + rand() * 0.9, 0.03);
  dots.sort((p, q) => q.ra - p.ra);

  morph(fig, dots, (ctx, w, h) => {
    const x = 0.07 * w, y = 0.93 * h;
    ctx.beginPath(); ctx.moveTo(x, 0.05 * h); ctx.lineTo(x, y); ctx.lineTo(0.95 * w, y); ctx.stroke();
    ctx.save(); ctx.globalAlpha *= 0.35; ctx.setLineDash([4, 5]);
    ctx.beginPath(); ctx.moveTo(x, h / 2); ctx.lineTo(0.95 * w, h / 2); ctx.stroke(); ctx.restore();
    ctx.textAlign = 'left';
    ctx.fillText('Moving away from us', x + 10, 0.05 * h + 14);
    ctx.fillText('Moving toward us', x + 10, y - 10);
    ctx.textAlign = 'right'; ctx.fillText('Position along the disk', 0.95 * w, y + 20);
  }, 0.6);
}
