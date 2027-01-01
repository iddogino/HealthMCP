---
title: How to Connect Apple Health to Claude (3 Ways, 2026)
description: Connect Apple Health to Claude three ways: the native iPhone integration, a manual export, or a local MCP server for Claude Desktop and Claude Code.
date: 2026-12-01
cluster: assistants
updated: 2027-01-01
author: Iddo Gino
image: /blog/img/connect-apple-health-to-claude.webp
imageWidth: 1600
imageHeight: 1067
imageAlt: Apple Watch showing Move, Exercise and Stand activity rings, the kind of Apple Health data you can connect to Claude
---

There are three ways to get your Apple Health data into Claude. Anthropic now ships a built-in Apple Health integration in the Claude iPhone app, though it's in beta, US-only, and needs a Pro, Max or Ultra plan. You can also export your Health data and upload it to Claude yourself. Or you can run a local MCP (Model Context Protocol) server so Claude Desktop or Claude Code can query the data directly. Which one makes sense comes down to three things: where you live, what Claude plan you're paying for, and whether you'd rather work on your phone or your computer. Each route is below, step by step, followed by a side-by-side comparison.

## Why there's no simple "Apple Health API" for Claude

Health data lives on the device. That's by design. Apple's [HealthKit privacy documentation](https://developer.apple.com/documentation/healthkit/protecting-user-privacy) says "the user's device stores all HealthKit data locally," and users grant or deny permission per app, per data type. Claude has no cloud endpoint to call, because Apple doesn't offer one ([why there's no Apple Health web API](/blog/apple-health-api)). That leaves every Claude Apple Health integration needing one of two things: an iPhone app that reads HealthKit on your behalf, or a file you export yourself.

## Option 1: Claude's built-in Apple Health integration (iPhone)

On January 11, 2026, Anthropic [announced](https://www.anthropic.com/news/healthcare-life-sciences) its consumer health integrations. Apple Health and Android Health Connect showed up in beta that same week in the Claude mobile apps. The [release notes](https://support.claude.com/en/articles/12138966-release-notes) list the feature under January 12, 2026.

### Requirements

Here's what Anthropic's help article [Use Claude with iOS apps](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps) (updated October 30, 2026) says you need:

- **Beta**, and **US only**
- **Pro, Max or Ultra** plan. The January 2026 launch notes only listed Pro and Max. Ultra shows up in the current article.
- **Read-only**: "Claude can read health data but cannot write or modify entries in Apple Health."
- The Claude iOS app, which [supports iOS 18.0 and later](https://support.claude.com/en/articles/9266462-install-claude-for-ios)

Does it work on iPad? Anthropic doesn't say. Nothing suggests it reaches Claude Desktop or claude.ai on the web either. Think of it as an iPhone feature. For what the beta leaves out and how your data is handled, see [Claude's health beta: requirements, limits and alternatives](/blog/claude-health-beta).

### What Claude can read

Six categories, per Anthropic: activity (steps, distance, flights climbed, active calories, exercise minutes, move and stand hours), workouts, vitals (heart rate, resting heart rate, HRV, blood pressure, respiratory rate, blood oxygen), body measurements, sleep (stages included), and nutrition. Answers can come back with native iOS charts.

### How to turn it on

There's no setup screen. You just ask.

1. Open the Claude app on your iPhone and ask a health question, for example "How has my sleep been this month?"
2. Claude asks for access to your health data.
3. The standard iOS Health permission sheet opens. Choose exactly which data types to share.
4. Claude reads the data it needs and answers.

Want to change or revoke access later? Go to **Settings > Apps > Health > Data Access & Devices > Claude**.

### If the option doesn't appear

Start with the basics from Anthropic's [troubleshooting list](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps): make sure you're on an eligible plan and physically in the US, and check the permissions path above. Some data types need an Apple Watch or another compatible device. If you only started tracking a metric recently, there may not be enough history for trend analysis. And yes, the list also suggests updating the Claude app to the latest version and restarting it.

As for privacy, Anthropic [says](https://www.anthropic.com/news/healthcare-life-sciences) the integrations are "private by design" and that "we do not use users' health data to train models." The help article adds that, by default, Claude doesn't save health information to memory.

## Option 2: Export Apple Health data and upload it manually

You're just sharing a file here. So it works on any plan, in any country.

1. On your iPhone, open **Health**, tap **Summary**, tap your picture or initials (top right), then tap **Export All Health Data** ([Apple's instructions](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/ios)). On an iPhone with Apple Intelligence running iOS 27.3 or later, [your profile is under **Browse**](https://support.apple.com/en-us/104997), so tap that instead of Summary.
2. Wait while it builds `export.zip`. Inside you'll usually find `export.xml`, plus folders for electrocardiograms and workout routes if you have that data.
3. Get the file onto your computer and share it with Claude.

**Size is the problem.** A few years of Apple Watch data gets big quickly. One developer [found his 175 MB export too big](https://jesper.dev/i-uploaded-my-apple-health-data-to-claude) to upload. His fix was to have Claude write a parser script that pulled the last 12 months into a CSV, and he worked from that. Even if the file does fit, raw XML burns through most of the context window. You'll get better answers from a trimmed extract (one metric, one date range), or by asking Claude to help you summarize the data first. Our guide to [exporting Apple Health data](/blog/export-apple-health-data) covers what's inside the zip and how to split it into one CSV per data type.

Also, the export is a **snapshot**. Newer data means another export.

## Option 3: The Apple Health MCP route for Claude Desktop and Claude Code

Anthropic created [MCP](https://modelcontextprotocol.io/docs/getting-started/intro) as an open standard for hooking AI apps up to tools and data. Claude supports two flavors of it. For health data, the distinction matters a lot:

- **Remote custom connectors** take a URL, and Claude reaches them [from Anthropic's cloud](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). Every plan gets them, but Free users are capped at one.
- **Local servers** run as a program on your own computer. Anthropic says locally running connectors are [only available in Claude Desktop and Claude Code](https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors), not on the web or mobile.

With a local Apple Health MCP server, everything stays on your machine. Claude calls the server's tools. Only the results of those calls go back to the model.

### Where Claude Desktop keeps its MCP config

The [official MCP docs](https://modelcontextprotocol.io/docs/develop/connect-local-servers) say to open it from the app via **Settings > Developer > Edit Config**. On disk, it lives here:

| OS | Path |
|---|---|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |
| Linux | `~/.config/Claude/claude_desktop_config.json` |

Servers go under an `mcpServers` key. Paths must be absolute. Once you've edited the file, fully quit Claude Desktop and reopen it. Server not showing up? Check the logs (macOS: `~/Library/Logs/Claude/mcp*.log`; Windows: `%APPDATA%\Claude\logs`; Linux: `~/.config/Claude/logs`).

Claude Code uses this [documented syntax](https://code.claude.com/docs/en/mcp):

```bash
claude mcp add [options] <name> -- <command> [args...]
```

Everything before the `--` is Claude's own flags. Everything after it is the command that starts the server.

### Choosing a server

Apple Health MCP servers fall into two broad camps. (For a side-by-side of a dozen options, including hosted ones, see our [comparison of Apple Health MCP servers](/blog/best-apple-health-mcp-servers).)

**Export-based open-source servers** read the `export.zip` from Option 2. Take [smarzola/apple-health-mcp](https://github.com/smarzola/apple-health-mcp), which documents this Claude Desktop entry:

```json
{
  "mcpServers": {
    "apple-health": {
      "command": "uvx",
      "args": ["apple-health-mcp", "--input", "/absolute/path/to/export.zip"]
    }
  }
}
```

Big exports aren't a problem here the way they are with a raw upload. Claude queries the data rather than reading all of it. (That particular server loads the export into an in-memory SQLite database and exposes summary tools plus read-only SQL.) It's still a snapshot, though, so refreshing means re-exporting. One more thing from the [MCP docs](https://modelcontextprotocol.io/docs/develop/connect-local-servers): a local server "runs with your user account permissions." Read the code before pointing it at your health history. At minimum, read the README.

**Sync-based bridges** pair an iPhone app (which reads HealthKit and keeps syncing) with a local client that serves the data to Claude. There are several. Health MCP is one.

### Example: Health MCP

Disclosure: Health MCP is our app. It's free on the [App Store](https://apps.apple.com/app/health-mcp-private-sync/id6809625249) and needs iOS 18 or later. It reads Apple Health and never writes to it. You pick which data types to share. Every file gets encrypted with AES-256-GCM on your iPhone before upload, and the private key is never sent to the service ([encryption details](/privacy)). Decryption happens on your computer, in a local "trusted client."

The short version of setup (full walkthrough in the [connect guide](/connect)):

1. In the iPhone app, pick your data types, save your private key in a password manager, and let the first sync finish.
2. Go to **Settings > Export trusted client**, move the ZIP to your computer, and extract it. You'll need Node.js 22 or later.
3. Run the client's connect command. A browser page shows a pairing code. Enter it in the iPhone app's **Agents** tab, check the details, and approve:

```bash
node /absolute/path/healthmcp-client.mjs connect
```

4. Hand the client your key by piping it from your password manager (or set `HEALTHMCP_KEY` in the process environment), then verify:

```bash
# pipe the key from your password manager's CLI into the client
<your-password-manager-command> | node /absolute/path/healthmcp-client.mjs key
node /absolute/path/healthmcp-client.mjs check
```

5. Register it as a local stdio server. For Claude Desktop:

```json
{
  "mcpServers": {
    "health-private": {
      "command": "node",
      "args": ["/absolute/path/healthmcp-client.mjs"]
    }
  }
}
```

For Claude Code:

```bash
claude mcp add health-private -- node /absolute/path/healthmcp-client.mjs
```

Don't ever paste your key into a chat. Claude has no use for it. The local client does the decrypting.

A few limits worth knowing before you start. The client runs locally, so you can't use it through claude.ai web or mobile custom connectors (those only take a URL). An assistant can request a sync at most once every 15 minutes. iOS still decides when background work actually runs, though, so the newest readings may lag a bit. Depending on what you share, data covers heart rate, sleep, movement, body measurements, workouts and daily summaries. For totals like steps, ask for daily summaries instead of summing raw samples. iPhone and Watch samples can overlap. If something won't connect, check [support](/support) or the [FAQ](/connect#faq).

## Comparison: which route should you use?

| | Native iPhone integration | Manual export upload | Local MCP (export-based) | Local MCP (sync bridge, e.g. Health MCP) |
|---|---|---|---|---|
| **Data freshness** | Live from your phone | Snapshot | Snapshot, re-export to refresh | Ongoing sync, subject to iOS background limits |
| **Claude surfaces** | iPhone app | Any | Claude Desktop, Claude Code | Claude Desktop, Claude Code |
| **Plan / region** | Pro, Max, Ultra; US only | Any | Any in Claude Desktop; Claude Code needs a paid plan or Console account | Any in Claude Desktop; Claude Code needs a paid plan or Console account |
| **Privacy** | Shared with Anthropic under its health policy | Whole file goes to Anthropic | File stays local; query results go to Anthropic | Encrypted in transit and storage with your key; decrypted results go to Anthropic |
| **Setup effort** | Lowest | Low, but large files are awkward | Moderate (terminal, config file) | Moderate (iPhone app, Node 22+, config) |

No matter which route you take, whatever Claude reads ends up with Anthropic, under Anthropic's policies. Legal analysts like [Epstein Becker Green](https://www.ebglaw.com/health-law-advisor/health-care-without-the-hospital-chatgpt-health-and-claude-go-direct-to-consumers) point out that HIPAA usually doesn't cover direct-to-consumer AI health tools like these. Your protection comes from the company's own privacy commitments instead, along with consumer-protection rules (the FTC Act, for example) and state privacy laws. For a deeper look at who can read your data in hosted, local and end-to-end encrypted setups, see [Private Apple Health MCP: hosted vs local vs E2EE](/blog/private-apple-health-mcp).

## Example prompts to try

Any of the routes above can handle these:

- "Show me how my resting heart rate and HRV have changed over the past three months, and point out any weeks that stand out."
- "Compare my sleep duration and workout consistency this month versus last month. Use daily summaries."
- "Summarize my last 30 days of activity, sleep and heart rate into a short list of questions I could bring to my next doctor's appointment."

Anthropic's own example works well for testing workout data too: "Help me create a training plan for my upcoming half-marathon based on my recent running data."

Want a whole-year version? See [how to make your own Apple Watch year in review](/blog/apple-watch-year-in-review), with eight prompts for a "wrapped" style recap.

**A note on limits:** Claude isn't a doctor. Anthropic [says so itself](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps): "We are not a medical device and cannot provide medical guidance." In a Washington Post test [reported by MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/), ChatGPT graded a reporter's heart health an F from his Apple Watch data. His doctor dismissed the grade. Claude gave him a C, but it also didn't account for the limits of Apple Watch data. So use Claude to spot patterns and come up with questions. Leave the decisions to a clinician.

## FAQ

### Can Claude connect to Apple Health?

Yes. If you're in the US on a Pro, Max or Ultra plan, the Claude iPhone app can read Apple Health data with your permission. Anywhere else, use an export or an MCP server.

### Can I connect Apple Health to Claude on the free plan or outside the US?

Not with the native feature. Manual exports work on any plan, and so do local MCP servers in Claude Desktop. Claude Code needs a paid plan or an Anthropic Console account. ChatGPT's built-in Health is US-only too; see [your options when ChatGPT Health isn't available in your country](/blog/chatgpt-health-not-available).

### Does it work in Claude Desktop or claude.ai on the web?

The native integration doesn't. Claude Desktop and Claude Code can run local Apple Health MCP servers. claude.ai on the web only takes remote connectors with a URL.

### Can Claude write data to Apple Health?

No. The native integration is read-only. Health MCP is too.

### How do I revoke Claude's access?

On iPhone: Settings > Apps > Health > Data Access & Devices > Claude. For an MCP server, delete its entry from your config (or run `claude mcp remove <name>` in Claude Code) and restart.

### Does Anthropic train on my health data?

Anthropic says "we do not use users' health data to train models." Health details also stay out of memory by default, unless you turn on the setting to include sensitive topics.

## Getting started

In the US, on a paid plan, mostly on your phone? Try the native integration first. It takes about a minute. If you'd rather work in Claude Desktop or Claude Code, you're outside the US, or you want ongoing sync without readable data sitting in someone else's cloud, go with a local MCP bridge. Health MCP is one free option, and the [connect guide](/connect) walks through the full setup. Using OpenAI's tools instead? Our [guide to connecting Apple Health to ChatGPT](/blog/connect-apple-health-to-chatgpt) covers Health in ChatGPT, exports and the Codex route.

*Hero photo: [Apple Watch Sport, Activity Glance](https://www.flickr.com/photos/73322482@N00/16722196893) by Peter Parkes, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apple_Watch_Sport_%E2%80%93_Activity_Glance_(16722196893).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).*
