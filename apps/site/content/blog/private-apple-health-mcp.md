---
title: Private Apple Health MCP: Hosted vs Local vs E2EE
description: What a private Apple Health MCP protects and what it can't: hosted, local and end-to-end encrypted setups compared by threat model, plus a vendor checklist.
date: 2026-12-03
cluster: privacy, assistants
updated: 2026-12-10
author: Iddo Gino
image: /blog/img/private-apple-health-mcp.webp
imageWidth: 1600
imageHeight: 897
imageAlt: Smartphone showing a padlock on a circuit board, illustrating end-to-end encrypted Apple Health data
---

Call it a **private Apple Health MCP** when an AI assistant can query your Apple Health data and nobody in the middle can read it, the app vendor included. Three architectures get you there, to different degrees: a hosted server, a fully local server, or an end-to-end encrypted (E2EE) relay. They protect different things. And one caveat covers all three. Once the AI model reads a value, the AI provider processes it under its own terms. MCP architecture protects the pipe and the storage. Your conversation with the model is a separate matter.

Below I walk through the three architectures by threat model, in plain language. There's no product-by-product comparison here because we already wrote that one: see [the best Apple Health MCP servers](/blog/best-apple-health-mcp-servers). Disclosure: we make Health MCP, one of the E2EE options, and I'll point out its tradeoffs too.

## Why Apple Health needs a bridge at all

HealthKit data stays on the device. Apple says so directly: ["The user's device stores all HealthKit data locally,"](https://developer.apple.com/documentation/healthkit/protecting-user-privacy) and the store is encrypted while the phone is locked. There's no Apple cloud API for your personal Health data. So getting it to an AI assistant means one of two things. Either an iPhone app reads HealthKit (with per-type permission) and ships the data somewhere, or you export it by hand.

The [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro) is the standard way to pass that data to an assistant. The spec defines [two standard transports](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports). With **stdio**, the client launches a local MCP server as a subprocess on your computer. With **Streamable HTTP**, the client talks to a server at a URL, usually a remote one. Keep that split in mind. It keeps coming up.

## Private Apple Health MCP architectures, by threat model

### 1. Hosted relay or cloud server (the vendor can read it)

Your iPhone app uploads data to the vendor's server. That server answers MCP requests at a remote URL, typically behind an OAuth or token login. It's the most convenient setup by far: it works in remote-only clients and you install nothing on a computer.

**Who can read your data:** the vendor, its subprocessors (cloud host, database, logging), anyone who breaches any of them, and anyone who can compel the vendor through legal process. Some hosted services encrypt at rest but decrypt in server memory to answer queries. That genuinely helps if someone steals a disk. It doesn't help against the vendor. Your privacy here rests on policy, not architecture.

### 2. Fully local (export parsers and on-device or Mac-side servers)

You export your data (Health app, profile picture, **Export All Health Data**), copy the zip to your computer, and point a local stdio server at it. Nothing leaves your machines except what the assistant reads. Take the open-source [vpetersson/apple-health-mcp-server](https://github.com/vpetersson/apple-health-mcp-server). It imports the export into a local DuckDB database. Its default transport is Streamable HTTP on localhost, and stdio is one flag away:

```bash
apple-health-mcp import --export-dir /path/to/apple_health_export
apple-health-mcp serve --transport stdio
```

**Who can read your data:** you, plus anything else running on your computer under your user's permissions. **Costs:** the export is a snapshot. It goes stale until you export again. Exports can hit [several gigabytes](https://github.com/vpetersson/apple-health-mcp-server). And getting the file from iPhone to computer (AirDrop, cable, cloud drive) is a transport step you have to secure on your own.

### 3. End-to-end encrypted relay (the server holds ciphertext)

Here the iPhone app encrypts your data before upload. The server stores ciphertext it can't open. A client on your computer holds the key, pulls down the ciphertext and decrypts it locally. Live sync, without handing the vendor plaintext.

**Who can read your data:** whoever has the key. That's you and the local client you approved. **What leaks anyway: metadata.** An E2EE server still needs enough information to route and serve files. Depending on the design, that might mean account identifiers, file sizes, timestamps and IP addresses. It might also mean a catalog of which data types exist and how far back they go. "We can't see your heart rate" and "we can't see that you have heart rate data from 2019 onward" are different claims. Check the privacy page for the exact list.

### The comparison in one table

| | Hosted relay | Fully local | E2EE relay + local client |
|---|---|---|---|
| Vendor can read values | Yes | No vendor involved | No (ciphertext only) |
| Where decryption happens | Vendor server | Your computer | Your computer |
| Metadata exposure | Everything | None to a vendor | Catalog, sizes, timing |
| Freshness | Live | Manual re-export | Live (subject to iOS background limits) |
| Works in remote-only clients | Usually | No | Usually not |
| Main risk | Vendor breach, policy change | Stale data, local malware | Metadata, key loss |

## The caveat that applies to all three: the model sees what it reads

Vendor pages tend to skip this part. When a tool returns your resting heart rate to Claude or ChatGPT, that number becomes part of a conversation Anthropic or OpenAI processes under their terms. The Momentum team says it plainly: ["True privacy depends on where the connected LLM is running."](https://www.themomentum.ai/blog/apple-health-mcp-server-by-momentum) Syncky's FAQ says the same: ["encryption in transit does not prevent your selected model from receiving tool output."](https://syncky.app/faq)

So what does a private Apple Health MCP actually buy you? It narrows *who else* sees your data: the bridge vendor, its cloud, attackers on that cloud. The model provider still sees whatever you ask about. Closing that gap means running a local model, which comes with its own quality and hardware tradeoffs.

## Is it safe to connect Apple Health to AI?

Depends which risks you care about. Here's what matters.

**First-party options rely on policy.** OpenAI says Apple Health data connected to [Health in ChatGPT](https://openai.com/index/health-in-chatgpt/) is "not used to train our foundation models or target ads." Anthropic says of Claude's integration, ["We do not use users' health data to train models."](https://www.anthropic.com/news/healthcare-life-sciences) Both launched for US users only, and Anthropic's personal health connectors launched for Pro and Max subscribers. These are promises. Promises change.

**HIPAA probably doesn't apply.** It covers healthcare providers, health plans and their business associates. Consumer apps you pick yourself generally aren't covered entities. Per HHS guidance, once health information reaches an app the patient directed it to, and that app is neither a covered entity nor a business associate, [it is no longer subject to HIPAA's protections](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html). Other rules may kick in instead, like the FTC's [Health Breach Notification Rule](https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule) and state consumer health data laws. (We go through how this plays out for OpenAI's product in [is ChatGPT Health HIPAA compliant?](/blog/is-chatgpt-health-hipaa-compliant)) General information, not legal advice.

**Accuracy is its own risk.** In a widely reported Washington Post test, ChatGPT graded the same Apple Watch data anywhere from F to B ([9to5Mac](https://9to5mac.com/2026/01/26/apple-watch-user-gave-chatgpt-health-his-data-with-troubling-results/)), and cardiologist Eric Topol called the analysis "baseless" ([MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)). No privacy architecture fixes bad interpretation.

## MCP server security basics for health data

### Local stdio is not a sandbox

Local feels safe. The official MCP docs push back on that. A stdio server is an ordinary process with your account's access to files, environment variables and the network, and ["the stdio transport is not a sandbox."](https://modelcontextprotocol.io/docs/draft/tutorials/security/local-server-security) Install local servers from publishers you can verify, prefer open source, and pin versions when you can.

### Prompt injection and tool poisoning

All the MCP servers in a client share the model's context. That's the problem. A malicious or compromised server can hide instructions in its tool descriptions. Invariant Labs used this to get an agent to read SSH keys and [exfiltrate them through tool parameters](https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks). Simon Willison documented a similar [exfiltration attack through a WhatsApp MCP](https://simonwillison.net/2025/Apr/9/mcp-prompt-injection/). The [OWASP MCP Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html) adds rug pulls, tool shadowing and over-broad permissions to the list (its advice: least privilege and narrowly scoped, per-server credentials). For health data, in practice:

- Keep unknown servers out of the client session where your health connector lives.
- Never paste a decryption key into chat or a tool argument. An injected instruction could grab it.
- Actually read tool-approval prompts. Don't auto-approve everything.

### Read-only, least privilege, revocation, rotation

- **Read-only vs write:** If a connector can write to Apple Health, misuse can corrupt your records. Only want analysis? Go read-only.
- **Least-privilege data types:** Share heart rate and sleep if that's what you ask about. Leave reproductive health, GPS routes and ECGs off unless you need them.
- **Revocation:** Make sure you can cut off a single client. And know that revoking never pulls back data an assistant already downloaded or quoted in a chat.
- **Key rotation:** In an E2EE system, rotating the key should kill old connections, so a leaked key stops working.

## Questions to ask any Apple Health MCP app

1. Can the vendor read my health values? Yes, no, or "only in memory"?
2. Who holds the decryption key, and is it ever sent to the server?
3. Where does decryption run: their server, my computer, or my phone?
4. What metadata is stored unencrypted (data types, date ranges, sizes, IPs, timestamps)?
5. Is access read-only, or can it write to Apple Health?
6. Which data types are shared by default, and are sensitive ones opt-in?
7. Can I revoke one client without revoking all of them? What does revoking leave behind?
8. Can I rotate the key and delete my account and server-side data?
9. Is the client and server code open source, and does the local client run code sent by the server?
10. Does it include analytics or advertising SDKs?
11. Which MCP clients actually work: local stdio, remote URL, or both?

## How Health MCP approaches it (and its tradeoffs)

Health MCP is ours. It's a free iOS app plus an E2EE relay, so architecture 3. Here's what its [privacy page](/privacy) and [connect guide](/connect) say:

- Every file gets compressed and encrypted with **AES-256-GCM on the iPhone**. The key derives from your randomly generated private key (new keys carry 130 bits of random entropy). That private key never goes to the service, and the service can't recover it.
- The service stores encrypted files plus operational metadata: a random account identifier, the device's public signing key, an optional push token, **available series names, first and last dates, total sample counts**, file sizes, sync timestamps and approved connections. That unencrypted catalog shows which kinds of data you have and roughly how far they reach. No measurements in it.
- You approve new connections in the iPhone app. Access is **read-only**, so nothing ever gets written to Apple Health. You can revoke a connection, rotate the key (this revokes every connection and rebuilds the encrypted cache) or delete your account and encrypted cache. Revocation can't erase data an assistant already downloaded.
- The exported local client decrypts on your computer. It doesn't execute code or instructions sent by the remote MCP service. No advertising or analytics SDKs in the app.
- Source is MIT-licensed at [github.com/iddogino/HealthMCP](https://github.com/iddogino/HealthMCP).

The big tradeoff: it connects through a local stdio "trusted client" that needs **Node.js 22+**, and **clients that accept only a remote MCP URL can't use it**. Per the connect guide, setup runs on your computer once you've exported the client from the app (Settings, Export trusted client):

```bash
# Pair: enter the code shown in your browser in the app's Agents tab, then approve
node /absolute/path/healthmcp-client.mjs connect

# Store the key: pipe it in from your password manager (reads stdin, never a command-line argument)
node /absolute/path/healthmcp-client.mjs key

# Verify the connection and local decryption
node /absolute/path/healthmcp-client.mjs check

# Register as a local stdio MCP server (Codex CLI example from the docs)
codex mcp add health-private -- node /absolute/path/healthmcp-client.mjs
```

Using Claude? See [how to connect Apple Health to Claude](/blog/connect-apple-health-to-claude).

## FAQ

**What is an Apple Health MCP server?**
It's an MCP server that exposes your Apple Health data as tools an AI assistant can call. It runs locally over stdio or remotely at a URL.

**Is a local MCP server more secure than a remote one?**
Not automatically. Going local takes the vendor out of the data path, but the server runs with your user's permissions. Look at the whole data path, not just where the server lives.

**If I use a private Apple Health MCP, does the AI company still see my data?**
Yes. It sees whatever the assistant reads, unless you run a local model.

**Does HIPAA protect health data I share with an AI chatbot?**
Generally no, for consumer apps you pick yourself. See the [HHS guidance](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html).

**What happens after I revoke access?**
Future requests get blocked. Anything already downloaded, or sitting in past chats, stays put.

*Hero image: [Smartphone security concept image](https://www.flickr.com/photos/201415780@N07/53990780222) by NinjaOne via Flickr, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).*
