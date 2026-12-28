// サイト全体で使う情報。cv は空のままなら表示されない
export const site = {
  name: 'Takuma Ishimoto',
  nameJa: '石本 匠眞',
  description:
    'Takuma Ishimoto is a graduate student in astronomy at SOKENDAI. He studies the formation and evolution of galaxies.',
  github: 'https://github.com/nekosuitaiyone',
  cv: '',    // PDFを置くなら '/cv.pdf'（public/cv.pdf に置く）
};

export const nav = [
  { href: '/news/', label: 'News' },
  { href: '/research/', label: 'Research' },
  { href: '/publications/', label: 'Publications' },
  { href: '/presentations/', label: 'Presentations' },
  { href: '/notes/', label: 'Notes' },
  { href: '/cv/', label: 'CV' },
  { href: '/contact/', label: 'Contact' },
  { href: '/others/', label: 'Others' },
];
