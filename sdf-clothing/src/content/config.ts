import { defineCollection, z } from 'astro:content';

const pagesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    metaDescription: z.string().optional(),
    primaryKeyword: z.string().optional(),
    secondaryKeywords: z.array(z.string()).optional(),
    pageType: z.enum(['money', 'pillar', 'blog', 'case-study', 'news', 'tool', 'legal', 'utility', 'index']).optional(),
    publishDate: z.coerce.date().optional(),
    lastUpdated: z.coerce.date().optional(),
    canonicalUrl: z.string().optional(),
    ogImage: z.string().optional(),
  }),
});

export const collections = {
  pages: pagesCollection,
};
