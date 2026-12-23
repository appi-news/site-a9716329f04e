import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

/** 已發布（非草稿）的文章，新的在前。 */
export async function publishedArticles(): Promise<Article[]> {
  const all = await getCollection('articles', (entry) => !entry.data.draft);
  return all.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export const articlePath = (article: Article) => `/articles/${article.id}/`;
