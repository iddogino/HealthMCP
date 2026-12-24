---
title: Claude Health Beta: Requirements, Limits, Alternatives
description: Claude's health beta reads Apple Health on iPhone for US Pro, Max and Ultra users. What it can and can't see, how your data is handled, and what else works.
date: 2026-12-24
cluster: assistants
author: Iddo Gino
image: /blog/img/claude-health-beta.webp
imageAlt: Black Apple Watch showing its app grid, one source of the Apple Health data the Claude health beta can read
imageWidth: 1600
imageHeight: 1000
---

Claude's health beta lets the Claude phone app read your Apple Health data (or Health Connect data on Android) and answer questions about it. To use it you need to be in the US and paying for Pro, Max or Ultra. It has been in beta since January 2026, and as of December 24, 2026 [Anthropic's help page](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps) still lists the same restrictions.

This page covers who gets the beta, what it can't see, what happens to your data, and what to use if you're shut out. If you just want setup steps, go to [how to connect Apple Health to Claude](/blog/connect-apple-health-to-claude).

## What "Claude Health" actually refers to

You won't find a product with that name in the app. People use it for three separate things:

1. **Phone health data.** Claude for iOS reads Apple Health, and Claude for Android reads Health Connect. This is the beta most people mean, and the one this article is about.
2. **Medical record and lab connectors.** [HealthEx](https://academy.claude.com/tutorials/using-the-healthex-connector-in-claude) pulls records from your providers, [Function](https://academy.claude.com/tutorials/using-the-function-connector-in-claude) shares lab results with its members, and [athenahealth](https://claude.com/marketplace/plugins/athenahealth) joined the directory as a beta in September 2026.
3. **Claude for Healthcare.** These are Anthropic's tools for hospitals, insurers and health tech companies. They have nothing to do with your watch.

Anthropic [announced all of this except athenahealth](https://www.anthropic.com/news/healthcare-life-sciences) in one post on January 11, 2026, which explains some of the confusion.

## Claude health beta requirements

| | iPhone | Android |
|---|---|---|
| **Region** | US only | US only |
| **Plan** | Pro, Max or Ultra | Pro, Max or Ultra |
| **Data source** | Apple Health | Health Connect |
| **System version** | iOS 18.0 or later (the app's minimum) | Android 14 or later |
| **Access** | Read-only | Read-only |

The Android column comes from Anthropic's [Android help page](https://support.claude.com/en/articles/11869629-use-claude-with-android-apps). The iOS minimum is from its [install page](https://support.claude.com/en/articles/9266462-install-claude-for-ios).

The cheapest way in is Pro: [$20 a month, or $200 for a year paid up front](https://claude.com/pricing), before tax. Team and Enterprise aren't on the list of eligible plans, so a work account won't get you there.

Anthropic doesn't explain how it decides you're in the US, and it doesn't describe any workaround for people who aren't. We wouldn't buy a subscription on the hope that a VPN will do it.

## What Claude can read, and what isn't on the list

Anthropic names six categories for Apple Health:

- **Activity:** steps, distance, flights climbed, active calories, exercise minutes, move and stand hours
- **Workouts:** type, duration, distance, heart rate, calories burned
- **Vitals:** heart rate, resting heart rate, heart rate variability, blood pressure, respiratory rate, blood oxygen
- **Body measurements:** weight, height, BMI, body fat percentage
- **Sleep:** total time, stages, time in bed, efficiency
- **Nutrition:** calories, macronutrients, water, and micronutrients if you track them

That handles most everyday questions. What's missing is more interesting. The list doesn't mention VO2 max (Apple calls it Cardio Fitness), blood glucose, ECG recordings, wrist temperature, medications or cycle tracking.

Missing from the list doesn't prove Claude can't read something. When a Washington Post columnist tried the feature in January, Claude [graded his VO2 max data](https://www.washingtonpost.com/technology/2026/01/26/chatgpt-health-apple/). So check rather than assume. The iOS permission sheet shows every data type Claude asks for, and Anthropic itself suggests asking about one specific type to see whether it's covered.

## The limits that matter in daily use

**It lives on your phone.** Anthropic documents the feature for the iOS and Android apps only. The help pages say nothing about reading Apple Health from claude.ai in a browser, Claude Desktop or Claude Code.

**The Apple Watch app isn't documented to read health data.** Claude got an [Apple Watch app](https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch) on December 1, 2026. According to the iOS help page, Claude on the watch can read your location, calendar and reminders. Health data isn't mentioned. (Readings your watch saves to Apple Health still show up in the iPhone app.)

**It answers when asked.** Claude reads health data "only when you ask a question that requires this information and have granted permission." Don't expect it to message you because your resting heart rate crept up this week.

**It can't log anything.** Claude "cannot write or modify entries in Apple Health." You can't tell it to record a meal or correct a workout.

**It doesn't remember health details by default.** Claude's general memory is on by default, but it skips sensitive topics such as health unless you switch that on. That's a good privacy default. It also means you may have to repeat context, like an injury, or ask Claude to search your past chats.

**It needs history.** If you started wearing a watch last week, there's no trend to find yet. Some data types also require an Apple Watch or another compatible device.

## How far can you trust the answers?

Charts and narrow questions are a safer use than verdicts, but spot-check the numbers against the Health app.

In that Washington Post test, Geoffrey Fowler asked for a grade on his cardiac health. Claude gave him a C. His own doctor considered him at very low risk of a heart attack. Asked again, Claude's grade moved between a C and a B-, and Anthropic told him chatbots have inherent variation in their outputs. ChatGPT did worse on the same request, swinging between an F and a B. Cardiologist Eric Topol called ChatGPT's analysis "baseless" and said heart rate variability shouldn't be a main driver. Fowler wrote that Claude leaned on some of the same analysis and wasn't critical enough of the watch's VO2 max estimate.

That was January, and models have changed since. The underlying problem hasn't: a letter grade squeezes uncertain estimates into something that looks certain. Our guides to [Apple Watch VO2 max](/blog/apple-watch-vo2-max) and [HRV](/blog/apple-watch-hrv) cover how large those errors get.

Narrow questions are easier to check. For example:

- "Chart my average resting heart rate by week for the last 12 weeks, and tell me which weeks have fewer than five days of data."
- "Compare my total sleep on workout days and rest days this month. Give me the number of nights in each group."
- "List three questions about my blood pressure readings to bring to my doctor. Don't interpret them."

Anthropic's own wording is blunt: "We are not a medical device and cannot provide medical guidance."

## What happens to your health data

Apple Health data is stored on your iPhone. When Claude reads some of it to answer you, that data becomes part of a conversation with Anthropic. Four rules apply after that.

**Training.** Anthropic says "we do not use users' health data to train models." Note where that sentence sits, though: in a post about connected health integrations. Health details you type or paste into an ordinary chat are a different matter. Anthropic's [training page](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training) lists no health exception, so assume they follow your general setting. To turn it off, open **Settings > Privacy** and switch off **Help Improve our AI models**.

**Memory.** Health is one of the sensitive topics Claude [doesn't store by default](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context). The switch is called **Include sensitive topics in memory**. If you turn it on and change your mind, choose "Reset sensitive topics" to delete what was saved. "Pause" keeps it.

**Retention.** Tool use is kept in your chat history, so the numbers Claude pulled stay in that chat. Revoking Health access on your iPhone stops future reads but doesn't erase old conversations. Delete the chat and Anthropic says it's gone from its back-end systems [within 30 days](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data). Exceptions run longer: up to 2 years for chats flagged under its usage policy, and up to 5 years for chats you sent feedback on or, in de-identified form, chats you allowed for model training.

**Legal cover.** HIPAA generally binds healthcare providers, insurers and their contractors, and a consumer Claude account is none of those. Anthropic's HIPAA-ready products are sold to organizations. Anthropic's general privacy policy applies instead, plus a supplemental [Consumer Health Data Privacy Policy](https://assets.claude.com/bdb1201dde22bdd221adaf4ad2d7615ca796f01a.pdf) aimed at residents of Washington and states with similar laws. The supplement allows use of health data "in an aggregated form, to help us develop, test and improve our services." We covered the same question for OpenAI in [Is ChatGPT Health HIPAA compliant?](/blog/is-chatgpt-health-hipaa-compliant)

To cut off access, go to **Settings > Apps > Health > Data Access & Devices > Claude** on your iPhone. (Anthropic's page leaves out "Apps", which is where recent iOS versions keep Health settings.)

## Claude isn't asking for Health access? Check these first

1. **Plan and region.** Free, Team and Enterprise accounts aren't eligible, and neither is anyone outside the US.
2. **App version.** Update Claude from the App Store, then restart it.
3. **The question.** Be specific. "Show my step count for the past 14 days" gives Claude a clear reason to request access. "Am I healthy?" doesn't.
4. **Permissions.** Look at the Data Access & Devices screen above. If you declined a data type the first time, turn it on there.
5. **The data itself.** Open the Health app and confirm the metric has recent entries.

## Alternatives if the beta doesn't fit

Pick based on what's blocking you.

| What's in your way | Try | The catch |
|---|---|---|
| You don't want to pay | Health in ChatGPT, which includes Free accounts | US only |
| You're outside the US | An Apple Health export, a local MCP server or a hosted connector | More setup, or another company handling your data |
| You want Claude on your computer | A local MCP server or a hosted connector | Local takes some configuration; hosted means trusting the vendor |
| You need data that isn't on Anthropic's list | An export, or an MCP server that supports it | Check the server's data types first |
| You want one answer, once | An Apple Health export | It's out of date the next day |

### Health in ChatGPT

OpenAI's version is [open to eligible Free, Go, Plus and Pro users in the US](https://help.openai.com/en/articles/20001036-health-in-chatgpt) and works on web and iOS, with Android and desktop still rolling out. Connecting Apple Health requires an iPhone. It's the obvious pick if the subscription is your only obstacle. See [our ChatGPT setup guide](/blog/connect-apple-health-to-chatgpt), or [what to do if ChatGPT Health isn't available in your country](/blog/chatgpt-health-not-available).

### A manual export

The Health app can export everything it holds as a ZIP file, in any country, at no cost. The XML inside is often too large to upload whole, so trim it first. Our free [Apple Health export to CSV converter](/tools/apple-health-export-to-csv) runs in your browser, and the [export guide](/blog/export-apple-health-data) explains what each file contains.

### A local MCP server

MCP is the open standard Claude uses to reach outside tools. A local server runs on your computer and works with [Claude Desktop and Claude Code](https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors), not with Claude on the web or your phone. Claude Desktop supports this on the Free plan too. Claude Code needs a paid plan or an Anthropic Console account.

Some servers read an export file. Others sync from an iPhone app.

Ours is one of the syncing kind, so weigh this accordingly. [Health MCP](/connect) is a free iPhone app (iOS 18 or later) that isn't limited to the US by Claude's beta rules. It encrypts your records on the phone with a key only you hold, and a small client on your computer decrypts them for Claude. It covers several types missing from Anthropic's list, including VO2 max, blood glucose and wrist temperature, with ECG as an opt-in. The trade-offs: you need Node.js 22 or later and a few terminal commands, and it won't work inside Claude's phone app. Whatever Claude reads through it still goes to Anthropic, as with any other route.

### A hosted connector

If you want your data in Claude on the web or on your phone, and the beta isn't open to you, you'll need a hosted service. You install the vendor's app, it syncs to the vendor's server, and Claude connects to that server by URL. It's less work than a local setup. In most cases it also means the vendor can read your data, so check its privacy policy first. Our [comparison of Apple Health MCP servers](/blog/best-apple-health-mcp-servers) covers both hosted and local options.

## So, is the beta worth using?

If you're in the US and already pay for Claude, yes. It costs nothing extra, takes about a minute to try, and you can limit it to a few data types. Start with sleep and activity, and add more once you've seen how it handles them.

Paying $20 a month only for this is harder to justify while ChatGPT offers something similar on its free plan. And if you're outside the US, don't wait around. Anthropic hasn't published a date for wider availability on any page we checked, and an export will get you answers today.

## FAQ

### Is Claude's health feature free?

No. It requires Pro, Max or Ultra. There's no separate charge on top of the subscription.

### Is Claude Health available in the UK, Canada or the EU?

Not as of December 24, 2026. Both the iOS and Android versions are limited to users in the US.

### Can Claude read my medical records?

Yes, through separate connectors such as HealthEx, which is also US-only and needs a paid plan. HealthEx setup includes an identity check with a government ID and takes about 15 minutes. Apple Health access doesn't require any of that.

### Does Claude work with Oura, WHOOP or Garmin?

Through the health beta, only indirectly. Claude reads what those apps write to Apple Health or Health Connect, and proprietary scores often stay in the brand's own app. Separately, some third-party connectors in Claude's marketplace, such as [athletedata](https://claude.com/marketplace/plugins/athletedata), link to Garmin, WHOOP and Oura directly. Those route your data through another company.

### Can Claude diagnose a problem from my Apple Watch data?

No, and you shouldn't ask it to. Use it to organize readings and prepare questions. For symptoms that worry you, contact a clinician or emergency services.

*Hero photo: "Apple Watch" by Tim Reckmann, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apple_Watch_(38811762052).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped.*
