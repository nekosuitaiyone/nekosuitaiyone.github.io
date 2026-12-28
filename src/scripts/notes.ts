// ノートの一覧を、検索の言葉とタグで絞り込む
document.querySelectorAll<HTMLElement>('[data-notes]').forEach((root) => {
  const input = root.querySelector('input')!, none = root.querySelector<HTMLElement>('.none')!;
  const tags = [...root.querySelectorAll<HTMLButtonElement>('[data-tag]')];
  const plain = (s: string) => s.normalize('NFKC').toLowerCase();
  const rows = [...root.querySelectorAll<HTMLElement>('.year li')].map((el) => ({ el, tags: JSON.parse(el.dataset.tags!) as string[], text: plain(el.textContent!) }));
  let tag = '';
  function apply() {
    const words = plain(input.value).split(/\s+/).filter(Boolean); let n = 0;
    for (const r of rows) { const ok = (!tag || r.tags.includes(tag)) && words.every((w) => r.text.includes(w)); r.el.hidden = !ok; if (ok) n++; }
    root.querySelectorAll<HTMLElement>('.year').forEach((y) => (y.hidden = !y.querySelector('li:not([hidden])')));
    none.hidden = n > 0;
  }
  const pick = (t: string) => { tag = t; tags.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tag === t))); apply(); };
  input.addEventListener('input', apply);
  tags.forEach((b) => b.addEventListener('click', () => pick(b.dataset.tag!)));
  root.querySelector('[data-clear]')!.addEventListener('click', () => { input.value = ''; pick(''); input.focus(); });
});
