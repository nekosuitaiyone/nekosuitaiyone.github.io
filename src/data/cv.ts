export interface Entry { period: string; title: string; detail: string }

export const education: Entry[] = [
  { period: 'April 2026 to present', title: 'Master’s student in astronomy', detail: 'Astronomical Science Program, SOKENDAI (The Graduate University for Advanced Studies), Japan. Supervisor: Sakurako Okamoto' },
  { period: 'March 2026', title: 'Bachelor’s degree in physics', detail: 'Department of Physics, Faculty of Science, Shizuoka University, Japan' },
];

// 1件でも書くと、CVのページにそれぞれの見出しが出る
export const experience: Entry[] = [
  { period: 'October 2026 to present', title: 'Associate Researcher', detail: 'Observational study of the accretion history of galaxies with globular clusters, SOKENDAI and NAOJ' },
  { period: 'October 2025', title: 'Commissioning and Science Verification observations', detail: 'Nobeyama 45m radio telescope, Nobeyama Radio Observatory, NAOJ' },
];
export const grants: Entry[] = [];
export const outreach: Entry[] = [
  { period: 'August 2026', title: 'Poster at Nobeyama Open House 2026', detail: 'Dense gas in star-forming galaxies seen with ALMA. For the general public, in Japanese' },
];

export const skills = [
  { name: 'Data analysis', items: 'Python, hscPipe, CASA, CARTA' },
  { name: 'Tools', items: 'Linux, Git, LaTeX' },
];
export const memberships = ['Astronomical Society of Japan (student member)'];
