import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';

const base = 'https://harsh-kumar-blush.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    { url: base + '/resume', priority: 0.8 },
    ...PROJECTS.map((project) => ({ url: base + '/projects/' + project.id, priority: 0.7 })),
  ];
}
