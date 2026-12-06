export type Faq = { q: string; a: string; link?: { href: string; label: string } };

export const faqs: Faq[] = [
  { q: 'Which AI assistants work with Health MCP?', a: 'Any MCP client that can run a local stdio MCP server on your computer, such as Codex CLI, Claude Code, or Claude Desktop (see the per-assistant setup in step 2). Assistants whose connector settings accept only a remote MCP URL cannot run the trusted client, so they cannot use this connection.', link: { href: '/blog/connect-apple-health-to-claude', label: 'Setting up Claude Desktop or Claude Code' } },
  { q: 'What do I need on my computer?', a: 'Node.js 22 or newer, a directory you control for the exported client, and an MCP client that supports local stdio servers. The client bundle includes its own dependencies, so there is nothing else to install.' },
  { q: 'Is Health MCP free?', a: 'Yes. Health MCP is free on the App Store and requires an iPhone running iOS 18 or later.' },
  { q: 'Can the Health MCP service see my health data?', a: 'No. Each file is encrypted with AES-256-GCM on your iPhone before upload, and your private key is never sent to the service. A separate catalog shows which kinds of data exist and their date coverage, but measurements stay inside the encrypted files.', link: { href: '/privacy', label: 'Read the privacy details' } },
  { q: 'Where should I keep my private key?', a: 'In your password manager. Pipe it into the client’s key command, or set HEALTHMCP_KEY privately in the client’s environment. The client stores credentials under ~/.config/healthmcp with owner-only permissions. Never paste the key into chat, a website, or MCP tool arguments.' },
  { q: 'Does Health MCP change anything in Apple Health?', a: 'No. Health MCP only reads the Apple Health types you allow. It never writes to Apple Health, and removing a Health MCP account does not delete anything from it.' },
  { q: 'Why is my first sync so slow?', a: 'The first sync backfills your readable Health history, and years of heart, movement, or workout data take a while to encrypt and upload. Keep the app open with a network connection. If you pause, reopening the app resumes from saved work.', link: { href: '/support', label: 'More sync troubleshooting' } },
  { q: 'Why is some of my data missing?', a: 'Check Apple Health → Sharing → Apps and Services → Health MCP and review read access, then sync again. Optional groups such as nutrition, reproductive health, and GPS routes are off by default and are enabled in Health MCP Settings.' },
  { q: 'My pairing code does not work. What now?', a: 'Pairing codes expire after ten minutes. Get a fresh code from the client’s authorization page, enter all six digits in the Agents tab, and keep the original authorization browser open until the connection finishes.' },
  { q: 'How fresh is the data my assistant sees?', a: 'An assistant can request a sync up to once every 15 minutes, but iOS decides when background work runs. Opening the app helps. Ask your assistant to check the last completed sync timestamp before relying on recent numbers.' },
  { q: 'How do I disconnect an assistant or delete my data?', a: 'Revoke a connection in the Agents tab. Rotating your key in Settings revokes all connections and rebuilds the encrypted cache. To remove everything, use Settings → Delete account & encrypted cache; deleting the app alone does not delete the cloud copy. Data an assistant already downloaded cannot be recalled.' },
  { q: 'What happens if I lose my key or get a new iPhone?', a: 'Keys are tied to your iPhone and do not migrate through backups, and the beta has no cloud account recovery. Set up a new account on the new device and it rebuilds from Apple Health.' },
];

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};
