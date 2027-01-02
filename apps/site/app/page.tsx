import { ArrowDown, ArrowUpRight, Check, HeartPulse, KeyRound, LockKeyhole, Smartphone } from 'lucide-react';

import type { Metadata } from 'next';
import { APP_STORE_URL, orgNode } from '@/lib/seo';
import { posts, type Post } from '@/lib/posts';

const FEATURED_GUIDES = ['connect-apple-health-to-claude', 'connect-apple-health-to-chatgpt', 'best-apple-health-mcp-servers'];
const homeGuides = [
  ...FEATURED_GUIDES.map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is Post => Boolean(p)),
  ...posts.filter((p) => !FEATURED_GUIDES.includes(p.slug)),
].slice(0, 3);

export const metadata:Metadata={alternates:{canonical:'/'}};

const jsonLd={'@context':'https://schema.org','@graph':[orgNode,{'@type':'WebSite','@id':'https://healthmcp.cc/#website','name':'Health MCP','url':'https://healthmcp.cc/','publisher':{'@id':'https://healthmcp.cc/#org'}},{'@type':'MobileApplication','name':'Health MCP: Private Sync','alternateName':'Health MCP','description':'Brings Apple Health data to the AI assistants you choose over the Model Context Protocol (MCP). Health files are encrypted on your iPhone with a private key that only you hold.','operatingSystem':'iOS 18.0 or later','applicationCategory':'HealthApplication','url':'https://healthmcp.cc/','installUrl':APP_STORE_URL,'image':'https://healthmcp.cc/ios-overview.png','offers':{'@type':'Offer','price':'0','priceCurrency':'USD'},'publisher':{'@id':'https://healthmcp.cc/#org'}}]};

export default function Home() {
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> PRIVATE HEALTH. PERSONAL AI.</p>
        <h1>Your health.<br />Your context.<br /><span>Your key.</span></h1>
        <p className="hero-description">Bring your Apple Health data to the AI tools you choose. Encrypted on your iPhone. Opened only with your private key.</p>
        <div className="hero-actions"><a className="app-store-badge" href="https://apps.apple.com/app/health-mcp-private-sync/id6809625249" aria-label="Download Health MCP on the App Store"><img src="/app-store-badge.svg" width="120" height="40" alt="Download on the App Store" /></a><a className="cta" href="/connect">Connect your assistant <ArrowUpRight size={18} /></a><a className="text-link" href="#how-it-works">How it works <ArrowDown size={16} /></a></div>
        <p className="availability">Free on the App Store · Requires iOS 18 or later</p>
      </div>
      <div className="hero-visual" aria-label="Health MCP iPhone app preview">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <figure className="phone"><img src="/ios-overview.webp" width="600" height="1304" fetchPriority="high" alt="Health MCP app showing a completed sync, encrypted cache, and sync history with illustrative data" /></figure>
        <div className="key-badge"><span className="key-badge-icon"><KeyRound size={22} /></span><div><strong>Only you hold the key.</strong><span>Health values stay encrypted in the cloud.</span></div></div>
        <p className="preview-note">Actual app. Illustrative sync data.</p>
      </div>
    </section>
    <div className="trust-strip"><div className="wrap"><span><Check size={16} /> Read-only Apple Health access</span><span><Check size={16} /> Encryption before upload</span><span><Check size={16} /> Revoke access anytime</span></div></div>
    <section id="how-it-works" className="how wrap">
      <div className="section-intro"><p className="eyebrow">A BRIDGE YOU CONTROL</p><h2>A little more connected.<br />A lot more yours.</h2><p>Your health history can give an assistant useful context. Health MCP lets you share it deliberately, with a key that the service never receives.</p></div>
      <div className="steps">
        {[{n:'01',icon:Smartphone,title:'Choose what to sync',body:'Connect Apple Health on your iPhone. Start your first backfill and follow its progress. Later syncs pick up what changed.'},{n:'02',icon:LockKeyhole,title:'Keep your key close',body:'Your phone encrypts every data file before it leaves. Save your private key somewhere safe. It cannot be recovered by the service.'},{n:'03',icon:HeartPulse,title:'Give your assistant context',body:'Pair a compatible MCP client, approve it on your phone, and configure your key in its private execution environment.'}].map(({n,icon:Icon,title,body})=><article key={n}><div className="step-top"><Icon size={25} strokeWidth={1.6}/><span>{n}</span></div><h3>{title}</h3><p>{body}</p></article>)}
      </div>
    </section>
    {posts.length>0&&<section id="guides" className="guides wrap"><div className="guides-head"><div><p className="eyebrow">GUIDES</p><h2>Set it up. Understand the tradeoffs.</h2></div><a className="text-link" href="/blog">All guides <ArrowUpRight size={16}/></a></div><ul className="guide-cards">{homeGuides.map((p)=><li key={p.slug}><a href={`/blog/${p.slug}`}><h3>{p.title}</h3><p>{p.description}</p><span>Read the guide <ArrowUpRight size={14}/></span></a></li>)}</ul><p className="guides-more">Making sense of Apple Watch data? See <a href="/apple-watch-accuracy">how accurate each metric is</a>, or read about <a href="/blog/how-to-track-sleep-on-apple-watch">sleep tracking and stages</a>, <a href="/blog/how-accurate-is-apple-watch-calorie-tracking">calorie accuracy</a>, <a href="/blog/apple-watch-vo2-max">VO2 max</a> and <a href="/blog/apple-watch-hrv">HRV</a>, or <a href="/blog/export-apple-health-data">export your Apple Health data</a>.</p></section>}
    <section className="privacy-band"><div className="wrap privacy-inner"><div><p className="eyebrow">THE CLOUD STORES. YOU UNLOCK.</p><h2>Your data has a home.<br />Your key stays with you.</h2></div><div><p>The service stores encrypted files and a small catalog of available data. Your chosen assistant decrypts files in its own execution environment. Share your key only with a client you trust.</p><a className="text-link" href="/privacy">Read the privacy details <ArrowUpRight size={16}/></a><p className="privacy-more">Weighing your options? <a href="/blog/private-apple-health-mcp">Hosted, local and end-to-end encrypted setups compared</a>.</p></div></div></section>
  </main>;
}
