---
title: Best Apple Health MCP Servers (Honest Comparison, 2026)
description: Compare Apple Health MCP servers by architecture: local export parsers, hosted relays, and E2E-encrypted relays. See who can read your data, price, and clients.
date: 2026-12-02
cluster: privacy, assistants
updated: 2026-12-07
author: Iddo Gino
image: /blog/img/best-apple-health-mcp-servers.webp
imageWidth: 1024
imageHeight: 683
imageAlt: Apple Watch lying on top of an iPhone, the devices whose Apple Health data an MCP server exposes to AI assistants
---

Pick the Apple Health MCP server whose architecture matches your threat model and your AI client. Feature lists matter less. Want nothing to leave your computer? Run a local server that parses your Health export. Want Claude on the web or on your phone? You'll need a hosted server. Want continuous sync without the vendor being able to read your records? That's what an end-to-end encrypted relay is for. **Disclosure: we make Health MCP, one of the options below, so check every claim against the linked sources.**

Apple doesn't make an "Apple Health MCP." People use the name for any [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro) server that exposes your HealthKit data to an AI assistant as callable tools. I've grouped the options below by architecture, not feature count. The architecture is what decides who can see your data.

## Why every Apple Health MCP server needs a workaround

HealthKit keeps data on the device. Apple's [HealthKit documentation](https://developer.apple.com/documentation/healthkit) calls it "a central repository for health and fitness data on iPhone and Apple Watch," and apps can only read it with the user's permission. Apple documents no cloud API for reading someone's Health data. So every server has to get the data off the phone somehow, and there are three ways to do it:

1. **A manual export.** Open the Health app, tap your profile picture, then "Export All Health Data." Apple says you get [XML](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/ios).
2. **An iPhone app** with HealthKit permission that syncs your data to a server.
3. **A self-hosted pipeline** you run yourself.

Transport is the other detail that trips people up. MCP has [two transports](https://modelcontextprotocol.io/docs/learn/architecture): stdio for local processes, Streamable HTTP for remote servers. Remote-only clients (claude.ai custom connectors, ChatGPT on the web and mobile) can't launch a stdio process on your laptop. Simple as that.

## The four Apple Health MCP architectures

### 1. Export-file parsers (local, open source)

You export a snapshot, and these read it on your own machine. No vendor ever sees anything. The catch: your data is only as fresh as your last export.

- **[neiltron/apple-health-mcp](https://github.com/neiltron/apple-health-mcp/)** runs on Node 22+, is MIT licensed, and queries CSV files with DuckDB. It expects CSVs from the Simple Health Export CSV app. The README is blunt about it: "the native Apple Health `export.xml` format is not currently supported."
- **[vpetersson/apple-health-mcp-server](https://github.com/vpetersson/apple-health-mcp-server)** is written in Rust (MIT). It imports the native export, including XML, ECGs and GPX workout routes, into a persistent DuckDB file, then serves it over stdio or Streamable HTTP. Every tool is read-only.
- **[the-momentum/apple-health-mcp-server](https://github.com/the-momentum/apple-health-mcp-server)** is Python, MIT licensed, and imports XML exports. According to its README, the project "has evolved into Open Wearables."
- **[davidmosiah/apple-health-mcp](https://github.com/davidmosiah/apple-health-mcp)** reads `export.zip` or `export.xml` and ships `setup` and `doctor` commands. No ambiguity in the README either: "No live HealthKit access."

### 2. Hosted cloud servers (the vendor's server can read your data)

Here an iPhone app syncs HealthKit data up to the vendor, and the vendor hosts a remote MCP URL behind OAuth. For web and mobile clients, nothing is easier. You pay for that with privacy, though, because the vendor's server handles your records in readable form.

- **[HealthAPI](https://healthapi.app/apple-health-mcp)** hosts a remote server at `https://healthapi.app/mcp` (Streamable HTTP, OAuth) with nine read-only tools. You get 2 days free, then an optional 7-day trial if you subscribe. Pro costs $4.99 a month or $49.99 a year.
- **[telo](https://telo.health/guides/apple-health-mcp-servers)** lives at `https://telo.health/mcp`. Its own guide says the free tier covers the last 7 days, and Pro runs US$49 a year.
- **[freddy](https://freddy.coach)** pulls in Apple Health plus 100+ other sources and makes all of it available to any AI. Free covers one source and 7 days of history. Pro is $49 a year.
- **[Health to AI](https://healthtoai.app/apple-health-mcp/)** straddles this group and the next. Records get encrypted on the iPhone with AES-256-GCM and only ciphertext is stored. But queries are answered by "briefly decrypting the relevant data in server memory," so its server does handle decrypted data at query time. Each read is logged. It's [free on the App Store and needs iOS 17+](https://healthtoai.app/faq/).

### 3. End-to-end encrypted relays (the server only stores ciphertext)

Encryption happens on the iPhone. Decryption happens only on your own computer. The relay never has a key. Since decryption is local, these run as local servers or agent plugins.

- **[Vaultbeat](https://vaultbeat.app/mcp)** is an open-source local server you launch with `uvx`. Your private key never leaves your machine; it sits in the system keyring, or in an owner-only file on a headless box. It exposes 29 tools, 17 that read and analyze and 12 that write, so your AI can log data back to Vaultbeat. Pairing kicks off a 30-day free trial. Pricing is on the site.
- **[Health Sync](https://gethealthsync.app)** says it's end-to-end encrypted with "no readable health data on the relay." Instead of a hosted MCP URL, it connects through native plugins for Codex and Claude Code, and through skills for agents like OpenClaw. Pricing is on the site.
- **Health MCP** (ours) is free, MIT licensed, read-only, and needs iOS 18+. The iPhone encrypts your data file by file with AES-256-GCM, using a key derived from a private key only you hold. [New keys carry 130 bits of random entropy](/privacy) plus a typo-detection character. Our relay at `mcp.healthmcp.cc` stores your health files only as ciphertext, plus the operational metadata listed on our privacy page. You export a local "trusted client" (Node.js 22+) from the app, and it decrypts on your computer. Honest downside? Setup takes longer than pasting a hosted URL. And remote-only clients like claude.ai web connectors and ChatGPT can't run it.

### 4. Built-in integrations (not MCP)

No MCP here at all. They might still be all you need.

- **Claude for iPhone** has a [native Apple Health integration](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps). Beta, US only, Pro, Max or Ultra plans, read-only. It lives inside the iPhone app. Claude Desktop and Claude Code can't call it.
- **ChatGPT Health** connects Apple Health for [eligible US users](https://help.openai.com/en/articles/20001036-health-in-chatgpt), and "Connecting Apple Health requires an iPhone."

Neither company calls these MCP. Each works only inside its own app.

### Self-hosted platforms

**[Open Wearables](https://openwearables.io)** is open source ([MIT](https://github.com/the-momentum/open-wearables)) and you host it. It pulls Apple Health together with Garmin, Oura, Whoop and other sources inside your own cloud account. Good fit if you're a developer who wants to own the entire pipeline.

## Comparison table

| Product | Architecture | Who can read the data | Price | Clients | Open source | iOS app |
|---|---|---|---|---|---|---|
| neiltron/apple-health-mcp | Local CSV parser | Only you (plus your model provider) | Free | Local stdio | Yes (MIT) | None (export app) |
| vpetersson/apple-health-mcp-server | Local XML parser | Only you (plus model provider) | Free | Local stdio or localhost HTTP | Yes (MIT) | None (export) |
| HealthAPI | Hosted relay | Vendor server | 2 days free, then from $4.99/mo | Remote URL (OAuth) or API key | No | Yes |
| telo | Hosted relay | Vendor server | Free (7 days), Pro $49/yr | Remote URL (OAuth) | No | Yes |
| freddy | Hosted, multi-source | Vendor server | Free (1 source, 7 days), Pro $49/yr | Remote | No | Yes |
| Health to AI | Encrypted at rest, decrypts in server memory | Vendor server at query time | Free on App Store | Remote URL (OAuth) or API key | No | iOS 17+ |
| Vaultbeat | E2EE relay | Only your paired computer | 30-day trial, then see site | Local stdio (plus loopback HTTP) | Server yes | Yes |
| Health Sync | E2EE relay | Only your agent's machine | See site | Agent plugins and skills | See site | Yes |
| Health MCP | E2EE relay, user-held key | Only your computer | Free | Local stdio only | Yes (MIT) | iOS 18+ |
| Open Wearables | Self-hosted | You (your cloud) | Free; you pay hosting | Self-hosted | Yes (MIT) | SDK |

One rule applies to every row. Whatever the model reads goes to your model provider. neiltron's README puts it this way: query results "may be sent to that client's configured model provider." End-to-end encryption protects the relay hop. Your prompt is a different story.

## What Apple Health data MCP servers can typically read

Data types depend on the product and on which permissions you grant. Most cover:

- **Activity:** steps, distance, active and resting energy
- **Heart:** heart rate, resting heart rate, HRV, and sometimes ECG (vpetersson parses ECG files)
- **Sleep:** stages, bedtime and wake time
- **Workouts:** type, duration, calories, and sometimes GPX routes
- **Body and vitals:** weight, SpO2, respiratory rate, VO2 max

Three caveats worth knowing:

- Deny a HealthKit permission and that data just comes back empty. So "no data" doesn't necessarily mean you never recorded it.
- Your Apple Watch and iPhone can both log the same steps. Sum the raw samples and you'll get inflated totals. Daily summaries sidestep this.
- In a 30-person validation study, Apple Watch VO2 max estimates [underestimated lab values by about 6 mL/kg/min on average](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0323741). Don't let an AI treat that number as gospel.

## How to set one up

### A local export parser in Claude Code

With vpetersson's server, following its [README](https://github.com/vpetersson/apple-health-mcp-server):

```bash
brew tap vpetersson/apple-health https://github.com/vpetersson/apple-health-mcp-server
brew install vpetersson/apple-health/apple-health-mcp
apple-health-mcp import --export-dir /path/to/apple_health_export
claude mcp add apple-health -- apple-health-mcp serve --db /path/to/health.duckdb --transport stdio
```

### A CSV parser in Claude Desktop

Drop this into `claude_desktop_config.json` and fully restart Claude ([neiltron README](https://github.com/neiltron/apple-health-mcp/)):

```json
{
  "mcpServers": {
    "apple-health": {
      "command": "npx",
      "args": ["-y", "@neiltron/apple-health-mcp"],
      "env": { "HEALTH_DATA_DIR": "/path/to/your/unzipped/health-export" }
    }
  }
}
```

### A hosted server in Claude Code

From [HealthAPI's docs](https://healthapi.app/apple-health-mcp). Afterward, run `/mcp` to sign in:

```bash
claude mcp add --transport http healthapi https://healthapi.app/mcp
```

### An E2EE relay with a local trusted client

In Health MCP, you pick your data in the iPhone app and save your key to a password manager. Then export the trusted client from Settings, pair it, and register it as a local stdio server. For Codex CLI:

```bash
codex mcp add health-private -- node /absolute/path/healthmcp-client.mjs
```

Full steps live on [/connect](/connect). Using Claude Desktop or Claude Code? Our guide to [connecting Apple Health to Claude](/blog/connect-apple-health-to-claude) covers it.

Whatever you install, sanity-check it first. Ask: "List the metrics you can see and the date of the most recent record." Stale exports and missing permissions show up right away, before you start trusting the answers.

## How to choose

**By threat model**
- You don't want health data on anyone else's server: use an export parser.
- You want continuous sync but no readable data on the vendor's side: use an E2EE relay.
- You're fine with a vendor processing your data in exchange for convenience: use a hosted server. Read their privacy policy first.

For the longer version, including what metadata E2EE relays still expose and why the AI provider sees your data under every option, read our guide to [private Apple Health MCP setups](/blog/private-apple-health-mcp).

**By client**
- claude.ai web, Claude mobile, or ChatGPT web and mobile: you need a hosted remote URL with OAuth, or one of the built-in integrations if you're in the US.
- Claude Desktop, Claude Code, Codex CLI, or Cursor: every architecture works, local stdio included.

**By budget**
- Free: neiltron, vpetersson, the-momentum, Open Wearables (you pay hosting), Health MCP, and Health to AI's app.
- Free tiers that cap history or sources: telo and freddy.
- Trial, then paid: HealthAPI and Vaultbeat.

**Write access.** Want your AI to log data back? Vaultbeat has write tools. HealthAPI, Health to AI, vpetersson's server and Health MCP are read-only. For the rest, check the tool list before you connect. Read-only also limits the blast radius of prompt injection, which OWASP calls out as a [key MCP risk](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html).

## Where Health MCP fits

We built Health MCP for people who want continuous Apple Health sync with Claude Desktop, Claude Code or Codex, without the relay operator (us included) being able to read their records. Your iPhone encrypts the data with a key you hold. The relay holds your health files only as ciphertext. Decryption happens on your computer. It's free, and the code is MIT licensed. If you mostly use claude.ai on the web or ChatGPT, though, it's the wrong tool, and one of the hosted options above will serve you better. Our [privacy page](/privacy) spells out exactly what we store.

## FAQ

### Is an Apple Health MCP server safe?

Depends on the architecture. Local parsers and E2EE relays keep readable data away from vendors. Hosted servers don't. Either way, anything the AI reads goes to the model provider, and health data in consumer chatbots [generally isn't covered by HIPAA](https://hls.harvard.edu/today/does-hipaa-protect-what-you-tell-chatgpt/). Stick to read-only tools where you can, and revoke access you've stopped using.

### Does Apple offer an official MCP server?

No. Apple ships no Apple Health MCP server and documents no cloud Health API. Reports of MCP support code in the macOS Tahoe 26.1 beta came from [press coverage](https://9to5mac.com/2025/09/22/macos-tahoe-26-1-beta-1-mcp-integration/), not Apple.

### Can I use an Apple Health MCP server with ChatGPT?

Only through a hosted remote server ChatGPT can reach. HealthAPI, for one, [documents ChatGPT setup](https://healthapi.app/apple-health-mcp) on Plus, Pro, Business, Enterprise and Edu plans. Local stdio servers, Health MCP included, won't work in ChatGPT on the web or iPhone. OpenAI's Codex CLI does run them, and the ChatGPT desktop app shares Codex's MCP configuration, STDIO servers included. Separately, ChatGPT Health has its own built-in Apple Health connection in the US. Our [ChatGPT Apple Health guide](/blog/connect-apple-health-to-chatgpt) walks through all three routes.

### What are the free options?

The open-source export parsers, Open Wearables, Health MCP, and Health to AI's free app all cost nothing. telo and freddy offer limited free tiers. Curious about Health MCP's limits? See [our FAQ](/connect#faq).

*Hero photo: [ThoroughlyReviewed](https://thoroughlyreviewed.com) via [Flickr](https://www.flickr.com/photos/143842337@N03/30581814115), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).*
