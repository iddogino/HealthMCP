import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found', description: 'This page does not exist. Find the Health MCP setup guide, blog and support here.' };

export default function NotFound() {
  return <main className="guide wrap">
    <p className="eyebrow">404</p>
    <h1>Page not found.</h1>
    <p className="lead">The page you were looking for doesn’t exist or has moved.</p>
    <ul>
      <li><a href="/">Health MCP home</a></li>
      <li><a href="/connect">Connect Apple Health to your AI assistant</a></li>
      <li><a href="/blog">Guides on the blog</a></li>
      <li><a href="/support">Support</a></li>
    </ul>
  </main>;
}
