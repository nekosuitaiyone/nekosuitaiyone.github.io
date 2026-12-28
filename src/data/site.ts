// サイト全体で使う情報。title と description は検索結果に出る。cv は空のままなら表示されない
export const site = {
  name: 'Takuma Ishimoto',
  nameJa: '石本 匠眞',
  title: 'Takuma Ishimoto (石本 匠眞) | Astronomy, SOKENDAI', // トップページの題名
  description:
    'Takuma Ishimoto (石本 匠眞) is a master’s student in astronomy at SOKENDAI, Japan. Research on galaxy formation and evolution: the globular cluster NGC 288 with Subaru, and dense gas in NGC 1068 with ALMA.',
  github: 'https://github.com/nekosuitaiyone',
  orcid: 'https://orcid.org/0009-0008-4643-3932',
  googleVerification: 'zx8FmELHFOr5dP8mVK4KaOMzB532UnLRSpD3hocyhaQ', // Google Search Console の確認コード。content="…" の中身だけを入れる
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
