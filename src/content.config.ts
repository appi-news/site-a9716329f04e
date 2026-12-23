import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { articleSchema } from './lib/article-schema';

// 文章：src/content/articles/{slug}.mdx（與 writer 的協議，路徑不可改）。
const articles = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/articles' }),
  schema: articleSchema,
});

export const collections = { articles };
