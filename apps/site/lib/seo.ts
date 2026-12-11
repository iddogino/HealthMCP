import type { Metadata } from 'next';
import pageDates from './page-dates.json';

export const APP_STORE_URL = 'https://apps.apple.com/app/health-mcp-private-sync/id6809625249';

const ogImage = { url: '/og.png', width: 1200, height: 630, alt: 'Health MCP — Your health. Your context. Your key.' };

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Health MCP', url: path, title: `${title} — Health MCP`, description, images: [ogImage] },
    twitter: { card: 'summary_large_image', title: `${title} — Health MCP`, description, images: [ogImage.url] },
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
