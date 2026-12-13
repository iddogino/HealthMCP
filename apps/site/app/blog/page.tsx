import type { Metadata } from 'next';
import { SITE, ogImages, pageJsonLd, pageMeta } from '@/lib/seo';
import { formatDate, posts } from '@/lib/posts';
import pageDates from '@/lib/page-dates.json';


const title = 'Apple Health AI Guides: Claude, ChatGPT and MCP';
const description = 'Guides to connecting Apple Health to Claude, ChatGPT and other AI assistants over MCP, plus what happens to your health data: privacy, HIPAA, encryption.';
export const metadata: Metadata = pageMeta('/blog', title, description, ogImages.blog);
const base = pageJsonLd('/blog', 'Blog', description, 'Blog');
const dateModified = [pageDates['/blog'], ...posts.map((p) => p.updated ?? p.date)].sort().at(-1);
const jsonLd = { ...base, '@graph': [{ ...base['@graph'][0], name: 'Apple Health AI Guides', dateModified, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date, dateModified: p.updated ?? p.date })) }, ...base['@graph'].slice(1)] };

export default function Blog() {
  return <main className="guide wrap blog-index">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <p className="eyebrow">THE HEALTH MCP BLOG</p>
    <h1>Apple Health + AI guides.</h1>
    <p className="lead">How to bring Apple Health into your AI assistant without giving up control of your data.</p>
    <p className="blog-intro">Step-by-step guides to connecting Apple Health to <a href="/blog/connect-apple-health-to-claude">Claude</a>, <a href="/blog/connect-apple-health-to-chatgpt">ChatGPT</a> and other assistants that speak MCP, a <a href="/blog/best-apple-health-mcp-servers">comparison of Apple Health MCP servers</a>, and plain answers on privacy, HIPAA and encryption. Assistant features change often, so every guide is checked against the vendors’ own documentation and dated. Ready to set up Health MCP? Follow the <a href="/connect">connection guide</a>.</p>
    {posts.length === 0 ? <p>The first guides are on their way.</p> : <ul className="post-list">
      {posts.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}`}><h2>{p.title}</h2><p>{p.description}</p><time dateTime={p.date}>{formatDate(p.date)}</time></a></li>)}
    </ul>}
  </main>;
}
