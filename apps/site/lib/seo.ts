import type { Metadata } from 'next';
import pageDates from './page-dates.json';

export const APP_STORE_URL = 'https://apps.apple.com/app/health-mcp-private-sync/id6809625249';

type OgImage = { url: string; width: number; height: number; alt: string };

const ogImage: OgImage = { url: '/og.png', width: 1200, height: 630, alt: 'Health MCP — Your health. Your context. Your key.' };

export const ogImages = {
  connect: { url: '/og/connect.png', width: 1200, height: 630, alt: 'Connect Apple Health to your AI assistant in three steps: start on your iPhone, export your trusted client, save the key on your computer.' },
  blog: { url: '/og/blog.png', width: 1200, height: 630, alt: 'Health MCP guides: Apple Health + AI, privately.' },
} satisfies Record<string, OgImage>;

const TITLE_SUFFIX = ' — Health MCP';
const MAX_TITLE_LENGTH = 60;

export function pageMeta(path: string, title: string, description: string, image: OgImage = ogImage): Metadata {
  return {
    title: title.length + TITLE_SUFFIX.length > MAX_TITLE_LENGTH ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Health MCP', url: path, title: `${title}${TITLE_SUFFIX}`, description, images: [image] },
    twitter: { card: 'summary_large_image', title: `${title}${TITLE_SUFFIX}`, description, images: [image.url] },
  };
}

export const siteMeta = { ogImage };

export const SITE = 'https://healthmcp.cc';

export const orgNode = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Health MCP', url: `${SITE}/`, logo: `${SITE}/icon.svg`, email: 'privacy@healthmcp.cc', founder: { '@type': 'Person', '@id': `${SITE}/about#iddo-gino`, name: 'Iddo Gino', url: `${SITE}/about` }, sameAs: ['https://github.com/iddogino/HealthMCP', APP_STORE_URL] };

export const personNode = { '@type': 'Person', '@id': `${SITE}/about#iddo-gino`, name: 'Iddo Gino', url: `${SITE}/about`, sameAs: ['https://github.com/iddogino', 'https://iddogino.com'] };

export function breadcrumbNode(trail: { name: string; path: string }[]) {
  return { '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${SITE}${t.path}` })) };
}

const dates: Record<string, string> = pageDates;

export function pageJsonLd(path: string, name: string, description: string, type = 'WebPage') {
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': type, '@id': `${SITE}${path}#page`, url: `${SITE}${path}`, name, description, ...(dates[path] && { dateModified: dates[path] }), publisher: { '@id': `${SITE}/#org` } },
    breadcrumbNode([{ name, path }]),
    orgNode,
  ] };
}
