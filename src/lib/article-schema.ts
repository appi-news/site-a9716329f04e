import { z } from 'astro/zod';

// evidencetoday 文章 frontmatter 的複本。唯一來源是 cape 的 src/lib/rules/frontmatter.ts；
// 版型庫的測試會比對這份與 contract.json 的 schemas.article。
// 客戶站建好不更新，所以這份之後只能加選填欄位，不能改或刪既有欄位。
export const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  author: z.string(),
  reviewer: z.string().optional(),
  publishDate: z.coerce.date(),
  updatedDate: z.coerce.date(),
  tags: z.array(z.string()),
  queryPattern: z.enum(['ingredient-explainer', 'myth-check', 'taiwan-regulation-market', 'audience-stage-guide', 'comparison']).optional(),
  tldr: z.string(),
  readingTime: z.number(),
  editorReviewed: z.boolean(),
  featured: z.boolean(),
  disclosure: z.string().optional(),
  coverImage: z.string().url().optional(),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  references: z.array(z.object({ title: z.string(), url: z.string().url().optional(), type: z.string() })).optional(),
  draft: z.boolean(),
});
