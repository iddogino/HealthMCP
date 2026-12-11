import type { Metadata } from 'next';
import { APP_STORE_URL, SITE, breadcrumbNode, orgNode, pageMeta, personNode } from '@/lib/seo';
import { LastUpdated } from '@/lib/last-updated';
import pageDates from '@/lib/page-dates.json';
const title='About Health MCP: Who Builds It and Why';
const description='Health MCP is a free, open-source iPhone app by Iddo Gino that brings Apple Health to AI assistants over MCP, encrypted on your phone with a key only you hold.';
export const metadata:Metadata=pageMeta('/about',title,description);
const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'AboutPage','@id':`${SITE}/about#page`,url:`${SITE}/about`,name:title,description,dateModified:pageDates['/about'],about:{'@id':`${SITE}/#org`},mainEntity:{'@id':personNode['@id']},publisher:{'@id':`${SITE}/#org`}},breadcrumbNode([{name:'About',path:'/about'}]),orgNode,personNode]};
export default function About(){return <main className="guide wrap"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><p className="eyebrow">ABOUT HEALTH MCP</p><h1>Your health data, your assistant, your key.</h1><LastUpdated path="/about"/>
<p className="lead">Health MCP is a free iPhone app that brings your Apple Health data to an AI assistant you choose, over the Model Context Protocol (MCP). It is built and operated by Iddo Gino, and its source code is public on GitHub under the MIT license.</p>
<h2>What Health MCP does</h2>
<p>The app reads only the Apple Health types you allow, encrypts each file on your iPhone, and uploads the ciphertext to an encrypted cache. When an assistant you have approved asks for data, a local client on your own computer downloads those files and decrypts them with your key. That lets you ask questions about your sleep, workouts, heart rate or steps in a tool like Claude or Codex without handing your raw health history to a server that can read it.</p>
<p>The <a href="/connect">connection guide</a> covers setup for each supported assistant, and the <a href="/blog">blog</a> has longer walkthroughs.</p>
<h2>Why it is end-to-end encrypted</h2>
<p>Health MCP starts from one rule: the service that stores your data should not be able to read it. Each file is compressed and encrypted with AES-256-GCM on the phone. The key is generated on your iPhone and kept in its Keychain, and it is never sent to the Health MCP service. Decryption happens only where you put the key.</p>
<p>That design has real trade-offs, and we would rather state them plainly:</p>
<ul>
<li><strong>A lost key cannot be recovered.</strong> The service never has it, and the beta has no cloud account recovery. Keep a secure copy.</li>
<li><strong>Some metadata is not encrypted.</strong> A small catalog lists which kinds of data exist and their date ranges and counts, so assistants can find what to request. Measurements and workout routes stay inside the encrypted files.</li>
<li><strong>It needs a local client.</strong> Because decryption happens on your computer, the assistant has to support local (stdio) MCP servers. Assistants that only connect to remote MCP servers cannot use it today.</li>
<li><strong>Whoever gets your key can read your data.</strong> Once you give an assistant your key and file access, that assistant’s privacy terms apply to what it reads.</li>
</ul>
<p>The <a href="/privacy">privacy page</a> lists exactly what is stored, where, and how to delete it.</p>
<h2>Open source</h2>
<p>The whole project lives in one public repository, <a href="https://github.com/iddogino/HealthMCP">iddogino/HealthMCP</a>: the SwiftUI iPhone app, the Cloudflare Worker that stores encrypted files and handles pairing, the local MCP client, the shared decryption helpers for Node and Python, and this website. Cross-language tests compile the app’s Swift encryption code and decrypt its output in Node and Python, so you can check the claims on this page against the code.</p>
<h2>Who builds it</h2>
<p>Health MCP is built by <a href="https://iddogino.com">Iddo Gino</a>, who is also the founder and CEO of RapidAPI according to his <a href="https://github.com/iddogino">GitHub profile</a>. He publishes the app on the <a href={APP_STORE_URL}>App Store</a> and operates the V1 beta service. Health MCP has no advertising and no analytics SDKs, and it does not sell health data.</p>
<h2>Quick facts</h2>
<ul>
<li>App name: Health MCP: Private Sync</li>
<li>Price: free</li>
<li>Requires: iPhone with iOS 18 or later</li>
<li>On the App Store since: September 15, 2026</li>
<li>Developer: Iddo Gino</li>
<li>License: MIT (open source)</li>
<li>Infrastructure: Cloudflare Workers, D1, KV and R2</li>
</ul>
<h2>Contact</h2>
<p>For help with the app, email <a href="mailto:support@healthmcp.cc">support@healthmcp.cc</a> or see the <a href="/support">support page</a>. For privacy questions or deletion requests, email <a href="mailto:privacy@healthmcp.cc">privacy@healthmcp.cc</a>. Never include your private key or health measurements in an email.</p>
<a className="cta" href="/connect">Connect your assistant ↗</a></main>}
