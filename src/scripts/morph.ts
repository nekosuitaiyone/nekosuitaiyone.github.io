import { fit, reduced, INK } from './common';

export interface Dot {
  a: (w: number, h: number) => [number, number]; // 1つ目の並べ方での位置
  b: (w: number, h: number) => [number, number]; // 2つ目の並べ方での位置
  ra: number; rb: number; fill: string; delay: number;
}

// 同じ点を2通りの並べ方の間で動かす。ボタンか図を押すと切り替わる
export function morph(
  fig: HTMLElement,
  dots: Dot[],
  axes: (ctx: CanvasRenderingContext2D, w: number, h: number, k: number) => void,
  alpha = 0.82,
) {
  const button = fig.querySelector<HTMLButtonElement>('button[data-toggle]');
  const texts = [...fig.querySelectorAll<HTMLElement>('[data-text]')];
  const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  let now = 0, target = 0, raf = 0, W = 0, H = 0;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const k = Math.min(1.25, Math.max(0.85, W / 560));
    ctx.globalAlpha = alpha;
    ctx.globalCompositeOperation = 'screen'; // 重なった光は明るくなる
    for (const p of dots) {
      const t = ease(Math.max(0, Math.min(1, now * 1.35 - p.delay * 0.35)));
      const [x0, y0] = p.a(W, H), [x1, y1] = p.b(W, H);
      ctx.fillStyle = p.fill;
      ctx.beginPath();
      ctx.arc(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, (p.ra + (p.rb - p.ra) * t) * k, 0, 7);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    const a = Math.max(0, (now - 0.75) / 0.25);
    if (a > 0) {
      ctx.globalAlpha = a;
      ctx.fillStyle = ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.font = `${Math.round(16 * k)}px "Zen Old Mincho", serif`;
      axes(ctx, W, H, k);
    }
    ctx.globalAlpha = 1;
  };
  const ctx = fit(fig.querySelector('canvas')!, (w, h) => { W = w; H = h; draw(); });

  const go = (toB: boolean) => {
    target = toB ? 1 : 0;
    if (button) button.querySelector('span')!.textContent = toB ? button.dataset.back! : button.dataset.go!;
    texts.forEach((t) => (t.hidden = t.dataset.text !== (toB ? 'b' : 'a')));
    cancelAnimationFrame(raf);
    if (reduced.matches) { now = target; draw(); return; }
    let last = performance.now();
    const step = (t: number) => {
      const d = Math.max(0, Math.min(60, t - last)) / 1500; last = t;
      now = target ? Math.min(1, now + d) : Math.max(0, now - d);
      draw();
      if (now !== target) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  let touched = false;
  const toggle = () => { touched = true; go(!target); };
  button?.addEventListener('click', toggle);
  fig.querySelector('canvas')!.addEventListener('click', toggle); // 図そのものを押しても切り替わる
  // 動く図だと気付けるように、初めて見えたときに1回だけ自分で並び替わる
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    if (!reduced.matches) setTimeout(() => { if (!touched) go(true); }, 1100);
  }, { threshold: 0.6 });
  io.observe(fig.querySelector('canvas')!);
}
