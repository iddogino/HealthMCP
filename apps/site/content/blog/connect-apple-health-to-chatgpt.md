---
title: How to Connect Apple Health to ChatGPT (2026)
description: ChatGPT Apple Health guide: set up Health in ChatGPT (US only), the export upload route, and the local MCP route via Codex. Privacy terms and fixes included.
date: 2026-12-07
cluster: assistants
updated: 2027-01-01
author: Iddo Gino
image: /blog/img/connect-apple-health-to-chatgpt.webp
imageWidth: 1600
imageHeight: 947
imageAlt: iPhone showing the ChatGPT app in front of a laptop, the two places you can connect Apple Health to ChatGPT
---

If you're in the US and have an iPhone, you connect Apple Health to ChatGPT from the ChatGPT iPhone app. Open **Health**, tap **Get started**, pick **Apple Health**, then choose which data categories to share. OpenAI calls this built-in integration "Health in ChatGPT." It's on the Free, Go, Plus and Pro plans, so you don't have to pay. Outside the US? Or you just don't want your health data sitting on OpenAI's servers? You've got two other routes: upload an Apple Health export, or run a local MCP server through OpenAI's Codex. We cover all three below, limits included.

Disclosure: we make [Health MCP](/connect), an Apple Health MCP app, and it shows up in route 3. We'll say plainly where it works with OpenAI's tools and where it doesn't.

## ChatGPT Apple Health in 30 seconds

| | Health in ChatGPT (native) | Upload an export | Codex + local MCP |
|---|---|---|---|
| Where | US only; adults and eligible teens | Anywhere ChatGPT is available | Anywhere Codex is available |
| Plans | Free, Go, Plus, Pro | Any plan with file uploads | Codex is included across ChatGPT plans |
| Connect from | ChatGPT iPhone app | Any device | Your computer (Codex CLI, IDE or desktop app) |
| Freshness | Ongoing sync | One-time snapshot | Ongoing, on request |
| Where the data sits | OpenAI's servers, with "additional encryption protections" | OpenAI, as an ordinary chat file | Depends on the server; with Health MCP, encrypted with a key you hold |
| Medical records | Supported US providers, One Medical, labs (Quest, Labcorp, Function Health) | Only what you upload | No |
| Works in ChatGPT chat | Yes | Yes | Not on web or iPhone; Codex hosts only |

Most US iPhone owners should just use the native feature. It's the easiest. The rest of this guide is about why you might not.

## Option 1: Health in ChatGPT (the native integration)

### What it is and how it changed

OpenAI announced [ChatGPT Health](https://openai.com/index/introducing-chatgpt-health/) on January 7, 2026. At first it was a waitlisted, walled-off space with its own memories. Then on July 23, 2026, OpenAI [relaunched it as Health in ChatGPT](https://openai.com/index/health-in-chatgpt/) for logged-in US users aged 18 and over, and health data became usable in any chat instead of only inside a separate space. Why the change? OpenAI said "more than 70% of health-related conversations took place outside the dedicated health experience." The [November 19, 2026 release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) added Android (via Health Connect), the desktop app, dots and sites. Those are rolling out gradually. On December 9, OpenAI added lab results from Labcorp and Quest Diagnostics.

The July launch was 18 and over, but that has changed. OpenAI's [parent resources page](https://chatgpt.com/parent-resources/safety-protections/) now says "eligible teens in the U.S. can connect Apple Health and supported medical records in Health." It's on by default for them, and a linked parent or guardian can turn it off.

The [Help Center](https://help.openai.com/en/articles/20001036-health-in-chatgpt) says Health is "available to eligible, logged-in ChatGPT Free, Go, Plus, and Pro users in the U.S." and that "Connecting Apple Health requires an iPhone." On platforms, OpenAI's own pages disagree a bit. The [product page](https://chatgpt.com/health/) still says "web and iOS." The Help Center lists web, iOS, Android and the desktop app, noting that Android and desktop are still rolling out. Doesn't really matter for Apple Health. You connect it from the iPhone app, and after the sync you can use the data anywhere in ChatGPT.

### Step by step: connect Apple Health to ChatGPT

These steps come from [OpenAI's Help Center](https://help.openai.com/en/articles/20001036-health-in-chatgpt):

1. Update the ChatGPT app on your iPhone and sign in.
2. Open **Health** from the sidebar. Not there? Check the **Explore** menu.
3. Tap **Connect Health** or **Get started**.
4. Choose **Apple Health** and work through the permission steps. Here's where you pick which categories ChatGPT can read.
5. Wait for the sync. OpenAI says it "may take a few minutes or longer for large histories."
6. If you want, add your conditions, medications and family history to your Health profile.

Adding Apple Health later works too: **Health > Accounts > Add account**, pick Apple Health, choose your categories.

OpenAI mentions sleep, activity, workouts and vital signs like heart rate. It doesn't publish a full list of the data types it reads, though. WHOOP, Oura, Garmin, Strava and similar apps only reach ChatGPT through whatever they write into Apple Health, and "some proprietary scores may not transfer." Writing back isn't possible either. ChatGPT can't put anything into Apple Health.

### Using it

Just ask. If ChatGPT doesn't pick up your data, put **@Health** in the message. A few of OpenAI's own example prompts from the [product page](https://chatgpt.com/health/):

```text
@Health What sleep patterns stand out recently?
@Health Create a realistic weekly fitness plan based on my health data.
@Health What stands out in my heart health trends?
```

For a full-year recap (best month, workouts by type, ring streaks), try the prompts in our [Apple Watch year in review guide](/blog/apple-watch-year-in-review). For sleep, HRV, training load and doctor-visit prompts that work with any assistant, see [how to analyze Apple Health data with AI](/blog/apple-health-ai).

Permissions live in **Settings > Plugins > Health**. Here's a wrinkle. The July launch post said ChatGPT asks before using your data by default. The current Help Center says Health follows your global plugin permission setting, which defaults to "Allow low-risk actions." So go look at the setting yourself. Don't assume either default.

### Disconnecting

Go to **Health > Accounts**, tap **•••** next to Apple Health, then **Manage > Disconnect**. Per OpenAI, synced data "is deleted from OpenAI's systems within 30 days." Anything already in your conversation history sticks around until you delete those chats. You can also cut access on the iPhone under **Settings > Apps > Health > Data Access & Devices > ChatGPT**.

## Option 2: Upload an Apple Health export

Not eligible for Health, or only need a one-off analysis? Use this. Follow [Apple's steps](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/ios) to export: open the Health app, tap **Summary**, tap your picture or initials, tap **Export All Health Data**, and pick how to share the file. On an iPhone with Apple Intelligence running iOS 27.3 or later, [your profile is under **Browse**](https://support.apple.com/en-us/104997), so tap that instead of Summary. You'll get `export.zip`, and inside it `export.xml`.

The problem? `export.xml` is often enormous. A few years of history can hit hundreds of megabytes, and iPhone and Apple Watch records overlap. Big files can bump into ChatGPT's upload and context limits. Even when they fit, a model has a hard time reading them reliably. What helps:

- Unzip first and check the file size before you upload.
- Upload one data type, not the whole archive. Our [Apple Health export guide](/blog/export-apple-health-data) shows how to split it into per-type CSVs.
- Ask about one metric and one time window at a time.
- Make ChatGPT show its working (say, "write code to sum steps per day") so you can check the totals.

```text
This is my Apple Health export.xml. Using code, extract daily step counts
for the last 90 days, de-duplicate overlapping iPhone and Apple Watch
records, and show a weekly average table. State any assumptions.
```

Keep in mind an upload is a snapshot. It never updates. ChatGPT treats it as an ordinary chat file, so it doesn't get the separate protections that Health-synced data gets.

## Option 3: MCP, and what ChatGPT can actually run

With the Model Context Protocol (MCP), an assistant can call tools on another system. Can you use an Apple Health MCP server? Depends on which OpenAI product you're in. We checked OpenAI's docs as of December 2026.

**ChatGPT web and mobile: remote servers only.** OpenAI's [MCP docs](https://learn.chatgpt.com/docs/extend/mcp) say "ChatGPT web uses remote MCP tools through plugins" and that it "doesn't read local Codex configuration files." You add custom servers by public HTTPS URL or through a Secure MCP Tunnel ([OpenAI's guide](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)), and that guide lists custom MCP connections for Business and Enterprise/Edu workspaces. Launching a local stdio server on your own machine isn't an option here.

**ChatGPT desktop app: local servers through its Codex side.** This one surprised us. OpenAI's docs say "the ChatGPT desktop app, Codex CLI, and IDE extension support MCP servers and share MCP configuration for the same Codex host." They list **STDIO servers** (local processes started by a command) as supported, and the desktop app has **Settings > MCP servers > Add server**, where you choose STDIO and enter a command. So a server you add with `codex mcp add` should show up there too, and vice versa. We haven't tested Health MCP in the desktop app yet, so we don't claim it works there; the Codex CLI path below is the one we document.

**Codex CLI and IDE extension: local stdio supported, and this is what we document.** OpenAI's [Codex plan article](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) says "Codex is included across ChatGPT plans, including Free and Go," and you sign in with your ChatGPT account. Usage limits differ by plan. On an Intel-based Mac? OpenAI [ends official support](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) for the Codex CLI, the IDE extension and the ChatGPT desktop app there on January 15, 2027, though existing installs won't be disabled. One gotcha: OpenAI's July post said Health in ChatGPT "is not yet available in Codex," so your Health-synced data won't follow you there.

### Setting up Health MCP with Codex CLI

[Health MCP](/connect) is a free iPhone app (iOS 18+). It reads Apple Health and never writes to it. You pick which data types it shares, each file gets encrypted on the phone, and you keep the key. A "trusted client" on your computer decrypts everything locally. Full walkthrough at [/connect#codex-cli](/connect#codex-cli). The short version:

1. In the iPhone app, pick your data types, save the private key in your password manager, and kick off the first sync.
2. Export the trusted client from the app's **Settings**, move the ZIP to your computer, and extract it. You'll need Node.js 22 or newer.
3. Run the client's `connect` command (its README has details) and type the pairing code into the app's **Agents** tab.
4. Register it with Codex:

```bash
codex mcp add health-private -- node /absolute/path/healthmcp-client.mjs
```

Prefer editing config by hand? Put this in `~/.codex/config.toml`, following the [format OpenAI documents](https://learn.chatgpt.com/docs/extend/mcp):

```toml
[mcp_servers.health-private]
command = "node"
args = ["/absolute/path/healthmcp-client.mjs"]
```

`codex mcp list` should show it. Then try:

```text
Use health-private to read my daily summaries for the last week. Check
freshness and follow pagination. Show only the findings I request.
```

An assistant can ask for a fresh sync at most once every 15 minutes, and iOS decides when it actually happens. You can revoke access whenever you like from the **Agents** tab. The relay stores ciphertext plus the operational metadata listed on our [privacy page](/privacy). After the client hands records to Codex, OpenAI's data handling applies to them, same as anything else you put in a chat.

So, plainly: Health MCP does **not** work inside ChatGPT chat on the web or the iPhone app. Want chat first with a local server? The Claude desktop app supports that; see our [Claude guide](/blog/connect-apple-health-to-claude). And for the bigger picture, there's our [comparison of Apple Health MCP servers](/blog/best-apple-health-mcp-servers).

## Privacy: what OpenAI actually says

We'll quote OpenAI directly. Not legal advice.

- **Training and ads.** The [July post](https://openai.com/index/health-in-chatgpt/) says connected Apple Health information "and conversations that use it, are not used to train our foundation models or target ads, regardless of the model-training setting you choose." The current [Help Center](https://help.openai.com/en/articles/20001036-health-in-chatgpt) is narrower: your model improvement settings "determine whether conversations that reference your connected Health data... can be used to improve our models." Care about this? Turn off **Improve the model for everyone** in **Settings > Data controls**.
- **Encryption.** "Information connected in Health receives additional encryption protections." OpenAI doesn't call this end-to-end or user-held-key encryption.
- **Memories.** Synced data doesn't create memories directly. Health conversations can, though. Use Temporary Chat or switch memory off to avoid it.
- **HIPAA.** Health in ChatGPT "is not intended for clinical or covered-entity use and does not offer a Business Associate Agreement," and it "is not intended for diagnosis or treatment." Details are in the [Health Privacy Notice](https://openai.com/policies/health-privacy-policy/), and we unpack what that means in [is ChatGPT Health HIPAA compliant?](/blog/is-chatgpt-health-hipaa-compliant)

Anything coming from plugins, MCP tools or uploaded files counts as ordinary chat content, without Health's separate protections. For what a local, encrypted setup does and doesn't protect, read [our private Apple Health MCP explainer](/blog/private-apple-health-mcp).

Then there's accuracy. A February 2026 [Nature Medicine study](https://www.nature.com/articles/s41591-026-04297-7) of the original ChatGPT Health found it under-triaged 52% of gold-standard emergency scenarios. It did correctly triage classic emergencies like stroke and anaphylaxis. Use any assistant to prep questions for your clinician. Not as a replacement for one.

## Troubleshooting

- **Health isn't in the sidebar.** Look in Explore or the ••• menu, update the app, and make sure you're in the US. On a teen account, a linked parent may have turned Health off.
- **Connected, but no data.** On the iPhone, open **Settings > Apps > Health > Data Access & Devices > ChatGPT** and turn on read access for the categories you want. Then check sync status in ChatGPT at **Health > ••• > Apple Health**.
- **Wearable data is missing.** Confirm the wearable's app writes to Apple Health. Proprietary scores may never show up.
- **ChatGPT ignores your data.** Add @Health to the message and check **Settings > Plugins > Health**.
- **Codex doesn't see health-private.** Run `codex mcp list`, make sure the path is absolute, and check that `node --version` says 22 or newer.
- **Pairing fails.** Codes expire after ten minutes. Grab a new one and enter all six digits in the Agents tab.

## FAQ

### Is ChatGPT Health available outside the US?

No. As of January 1, 2027, OpenAI's Help Center lists Health as US-only. The January waitlist version left out the EEA, Switzerland and the UK, and we haven't seen OpenAI announce dates for anywhere else. Outside the US, upload an export or use Codex with a local MCP server. Our guide to [what to do when ChatGPT Health isn't available in your country](/blog/chatgpt-health-not-available) covers the country-by-country picture, the old waitlist and why we'd skip a VPN.

### Is ChatGPT Health free?

Yes. In the US it comes with the Free, Go, Plus and Pro plans.

### Can the ChatGPT Mac app read Apple Health?

Not directly. Connecting Apple Health happens in the iPhone app. After the sync, you can use Health in the desktop app (still rolling out). Separately, the desktop app can run local MCP servers through its shared Codex configuration, but we haven't tested Health MCP there.

### Does ChatGPT Health work on Android or Mac?

On Android, Health hooks into Google Health Connect, not Apple Health. On Mac you can use data that's already synced. You can't connect Apple Health from it.

### Does ChatGPT use my Apple Health data for training?

OpenAI says synced Health data isn't used to train foundation models or target ads. Its pages differ on conversations that reference that data, so turn off "Improve the model for everyone" to be safe.

### Can ChatGPT write to Apple Health?

No. OpenAI says ChatGPT cannot "write information to Apple Health."

### Does Health MCP work in the ChatGPT app?

No. ChatGPT web and mobile only connect to remote MCP servers (a URL or tunnel). Health MCP uses a local stdio client, and we document it for Codex CLI, Claude Code and Claude Desktop.

*Hero photo: [Smartphone with ChatGPT app and laptop](https://commons.wikimedia.org/wiki/File:Smartphone_with_ChatGPT_app_and_laptop_%2852917381683%29.jpg) by Jernej Furman, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).*
