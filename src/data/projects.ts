export interface Project { name: string; description: string; url: string; source?: string }

// 自作のサイトやツール。研究と関係のないものも、ここに足せば一覧に並ぶ
export const projects: Project[] = [
  {
    name: 'Turnoff',
    description:
      'A timer for conference talks that runs in the browser. It counts down your talk and your question time. When the time runs out it becomes a stopwatch and shows how far over you are.',
    url: 'https://nekosuitaiyone.github.io/turnoff/',
    source: 'https://github.com/nekosuitaiyone/turnoff',
  },
];
