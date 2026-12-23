import rss from '@astrojs/rss';
import { articlePath, publishedArticles } from '../lib/articles';
import { field, site } from '../lib/site';

export async function GET() {
  const articles = await publishedArticles();
  return rss({
    title: field('org.name'),
    description: field('org.tagline') || field('org.name'),
    site: site.platform.siteUrl,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.publishDate,
      link: articlePath(article),
    })),
  });
}
