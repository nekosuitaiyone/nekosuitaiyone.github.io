export interface Presentation { date: string; kind: 'Oral' | 'Poster' | 'Seminar'; title: string; event: string; place: string; url?: string }

// 新しいものを上に足す。年ごとの見出しは自動で付く。日が決まっていなければ date は '2026-03' のように月まででよい
export const presentations: Presentation[] = [
  {
    date: '2026-12-24', kind: 'Oral',
    title: 'Cloud-scale ALMA Observations Reveal a Nonlinear N₂H⁺–HCN Relationship in the Nearby Seyfert Galaxy NGC 1068',
    event: 'ALMA Workshop 2026 “From Molecular Clouds to Galaxy Evolution: Lessons from the Milky Way and Nearby Galaxies”',
    place: 'Seikei University, Tokyo, Japan', url: 'https://sites.google.com/view/almaws26-mwngs',
  },
  { date: '2026-12-21', kind: 'Oral', event: 'ALMA/45m/ASTE Users Meeting 2026', place: 'NAOJ, Tokyo, Japan',
    title: 'Cloud-scale ALMA Observations Reveal a Nonlinear N₂H⁺–HCN Relationship in the Nearby Seyfert Galaxy NGC 1068' },
  { date: '2026-08-29', kind: 'Poster', event: 'Nobeyama Open House 2026, research session of the 45m telescope', place: 'Nobeyama Radio Observatory, Nagano, Japan',
    title: 'Dense Gas in Star-forming Galaxies Seen with ALMA (in Japanese)' },
  { date: '2026-03', kind: 'Oral', event: 'Astronomical Society of Japan, 2026 Spring Annual Meeting (R21a)', place: 'Kyoto Sangyo University, Kyoto, Japan',
    title: 'N₂H⁺ as a Tracer of Dense Molecular Gas in the Nearby Spiral Galaxy NGC 1068 (in Japanese)' },
];
