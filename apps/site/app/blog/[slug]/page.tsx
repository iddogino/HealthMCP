import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { APP_STORE_URL, breadcrumbNode, ogImages, orgNode, pageMeta, personNode } from '@/lib/seo';
import { formatDate, getPost, posts, relatedPosts, renderMarkdown } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta(`/blog/${post.slug}`, post.title, post.description, ogImages.blog);
  const images = post.image ? [{ url: post.image, alt: post.imageAlt ?? post.title, width: post.imageWidth, height: post.imageHeight }] : meta.openGraph?.images;
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date, modifiedTime: post.updated ?? post.date, authors: [post.author], images }, twitter: { ...meta.twitter, images: post.image ? [post.image] : meta.twitter?.images } };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `https://healthmcp.cc/blog/${post.slug}`;
  const related = relatedPosts(post);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, dateModified: post.updated ?? post.date, author: post.author === personNode.name ? personNode : { '@type': 'Person', name: post.author }, publisher: { '@id': 'https://healthmcp.cc/#org' }, mainEntityOfPage: url, url, image: post.image ? new URL(post.image, 'https://healthmcp.cc').href : `https://healthmcp.cc${ogImages.blog.url}` },
      breadcrumbNode([{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]),
      orgNode,
    ],
  };
  return <main className="guide wrap article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/blog">Blog</a></nav>
    <h1>{post.title}</h1>
    <p className="article-meta">By {post.author === personNode.name ? <a href="/about">{post.author}</a> : post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time>{post.updated && post.updated !== post.date ? <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></> : null}</p>
    {post.image ? <img className="article-hero" src={post.image} alt={post.imageAlt ?? ''} width={post.imageWidth} height={post.imageHeight} fetchPriority="high" /> : null}
    <div className="article-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
    <aside className="article-cta"><strong>Bring Apple Health to your assistant, privately.</strong><p>Health MCP encrypts your data on your iPhone with a key only you hold. Free on the App Store.</p><a className="cta" href={APP_STORE_URL}>Get Health MCP</a> <a className="text-link" href="/connect">Setup guide</a></aside>
    {related.length > 0 ? <nav className="related-guides" aria-labelledby="related-guides-title"><h2 id="related-guides-title">Related guides</h2><ul>{related.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}`}>{p.title}</a><p>{p.description}</p></li>)}</ul></nav> : null}
  </main>;
}
