// 研究ページの図の文言。図そのものは src/scripts/ の cluster.ts と gas.ts が描く
export const figures = {
  cluster: {
    label: 'Simulated stars of a globular cluster',
    go: 'Sort stars by color and brightness', back: 'Put stars back on the sky',
    a: 'A simulated globular cluster. Each dot is one star.',
    b: 'The same stars in a color-magnitude diagram. Its shape tells us the age and the distance of a cluster.',
  },
  gas: {
    label: 'Simulated gas clouds in a disk galaxy',
    go: 'Sort clouds by velocity', back: 'Put clouds back on the sky',
    a: 'A simulated galaxy with a ring of gas, loosely based on NGC 1068. Blue clouds move toward us. Red clouds move away.',
    b: 'The same clouds in a position-velocity diagram. The steep line in the middle is gas that orbits close to the center.',
  },
} as const;
export type FigureName = keyof typeof figures;
