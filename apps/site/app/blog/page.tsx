import type { Metadata } from 'next';
import { SITE, ogImages, pageJsonLd, pageMeta } from '@/lib/seo';
import { formatDate, posts } from '@/lib/posts';


const description = 'Guides to connecting Apple Health with AI assistants over MCP, privately, plus notes on health data, encryption and setup.';
export const metadata: Metadata = pageMeta('/blog', 'Blog', description, ogImages.blog);
const base = pageJsonLd('/blog', 'Blog', description, 'Blog');
const jsonLd = { ...base, '@graph': [{ ...base['@graph'][0], blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date, dateModified: p.updated ?? p.date })) }, ...base['@graph'].slice(1)] };

export default function Blog() {
  return <main className="guide wrap blog-index">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <p className="eyebrow">THE HEALTH MCP BLOG</p>
    <h1>Guides and notes.</h1>
    <p className="lead">How to bring Apple Health into your AI assistant without giving up control of your data.</p>
    {posts.length === 0 ? <p>The first guides are on their way.</p> : <ul className="post-list">
      {posts.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}`}><h2>{p.title}</h2><p>{p.description}</p><time dateTime={p.date}>{formatDate(p.date)}</time></a></li>)}
    </ul>}
  </main>;
}
