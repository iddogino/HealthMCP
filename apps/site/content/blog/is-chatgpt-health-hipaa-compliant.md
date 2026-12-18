---
title: Is ChatGPT Health HIPAA Compliant? What to Know (2026)
description: Is ChatGPT Health HIPAA compliant? No. Here's why HIPAA doesn't apply, what OpenAI promises instead, which ChatGPT plans offer a BAA, and settings to check.
date: 2026-12-10
cluster: privacy, assistants
author: Iddo Gino
image: /blog/img/is-chatgpt-health-hipaa-compliant.webp
imageWidth: 1600
imageHeight: 1067
imageAlt: Stethoscope lying in front of a laptop as a person types, illustrating health data privacy and HIPAA questions about ChatGPT Health
---

**Short answer: no.** Is ChatGPT Health HIPAA compliant? No, and OpenAI says as much. ChatGPT Health (renamed "Health in ChatGPT" in July 2026) is a consumer feature. OpenAI's [Help Center](https://help.openai.com/en/articles/20001036-health-in-chatgpt) spells it out: "Health in ChatGPT is not intended for clinical or covered-entity use and does not offer a Business Associate Agreement." That isn't a loophole. HIPAA governs healthcare organizations, not apps you decide to hand your own data to. The more useful question is what actually protects your health data once it's in ChatGPT. Below I cover that, the separate OpenAI products that *can* be used under HIPAA, and the settings to check before you connect anything.

*This article explains public documents as of December 10, 2026. It is not legal advice. OpenAI updates these pages often, so check the linked sources before relying on any detail.*

## What ChatGPT Health is (and when it changed)

On January 7, 2026, OpenAI [announced ChatGPT Health](https://openai.com/index/introducing-chatgpt-health/) as a separate space inside ChatGPT with its own memories. At first only a small waitlisted group of early users got in. Then on July 23, 2026 it came back as [Health in ChatGPT](https://openai.com/index/health-in-chatgpt/) and started rolling out to logged-in US users 18 and over on the Free, Go, Plus and Pro plans. It's still US-only (outside the US? See [ChatGPT Health not available in your country](/blog/chatgpt-health-not-available)).

You can connect:

- Apple Health (iPhone only) or Health Connect (Android only)
- Medical records from supported US provider portals (OpenAI named b.well as its records partner at the January launch)
- Lab results from providers such as Quest, Labcorp and Function Health
- One Medical

Oura, WHOOP, Garmin and other wearables get in indirectly, through Apple Health or Health Connect. The big July change: Health data isn't walled off anymore. According to OpenAI, among people with access, "more than 70% of health-related conversations took place outside the dedicated health experience," so connected data now works in any chat. For the setup steps, see [how to connect Apple Health to ChatGPT](/blog/connect-apple-health-to-chatgpt).

## Why HIPAA doesn't cover ChatGPT Health

HIPAA applies to **covered entities** (healthcare providers, health plans and healthcare clearinghouses) and their **business associates**. Business associates are vendors handling protected health information (PHI) on a covered entity's behalf under a Business Associate Agreement (BAA). The law follows whoever holds the data. Not the data itself.

So when you pull records out of your doctor's portal and send them to an app you chose, the copy in that app falls outside HIPAA. HHS says this plainly in its [guidance on health apps and APIs](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html): "Once health information is received from a covered entity, at the individual's direction, by an app that is neither a covered entity nor a business associate under HIPAA, the information is no longer subject to the protections of the HIPAA Rules."

The agency's [guidance on mobile apps](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/cell-phone-hipaa/index.html) goes further. Unless a covered entity or its business associate provides the app, HIPAA generally doesn't protect data "you've downloaded or entered into mobile apps for your personal use, regardless of where the information came from."

Nate Gross, OpenAI's head of health, told [The Verge](https://www.theverge.com/ai-artificial-intelligence/857640/openai-launches-chatgpt-health-connect-medical-records) the same thing at launch: "in the case of consumer products, HIPAA doesn't apply in this setting," adding that it "applies toward clinical or professional healthcare settings." Neither launch post mentions HIPAA or a BAA at all.

## What protects your data instead

So if HIPAA is out, what's in? Three layers. None of them as strong.

### OpenAI's own promises

Health data is governed by a supplemental [Health Privacy Notice](https://openai.com/policies/health-privacy-policy/) (updated November 19, 2026) plus the Help Center. Here's what OpenAI commits to:

- **Synced data isn't used for training or ads.** Records, Apple Health and Health Connect data are "not used to train our foundation models or target ads."
- **Conversations work differently.** Per the current Help Center, your model-improvement setting decides "whether conversations that reference your connected Health data, and content derived from that data, can be used to improve our models." That's narrower than the July launch post, which said conversations using connected data weren't used to train "regardless of the model-training setting you choose for ChatGPT." Care about this? Turn the setting off (checklist below).
- **No sale of data.** "We do not sell Personal Data of our users, including any Personal Data collected via Health in ChatGPT." Disclosure is still allowed to service providers, for legal compliance, and in business transactions.
- **Encryption, but not end-to-end.** "All chats in ChatGPT are encrypted by default at rest and in transit, and information connected in Health receives additional encryption protections." OpenAI never calls Health end-to-end encrypted (The Verge reported from the launch briefing that the encryption is "not end-to-end"). Its systems have to process your records to answer you.
- **Deletion on disconnect.** Remove a source and its synced data is deleted "from OpenAI's systems within 30 days." Anything already in your chat history sticks around until you delete those chats.

These are company policies. They aren't legal duties. Harvard Law's Glenn Cohen [put it](https://hls.harvard.edu/today/does-hipaa-protect-what-you-tell-chatgpt/) bluntly: you may be "at the mercy of whatever privacy rules Claude or ChatGPT has," and "those terms of service can and do change over time." The training wording above has already shifted once this year.

### State consumer health data laws

Per OpenAI's notice, some Health data may count as "Consumer Health Data" under **Washington's My Health My Data Act** and **Nevada's Consumer Health Data Privacy law**. Residents get rights over that data, though narrower ones than HIPAA gives. In California, [AB 1979](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1979) (signed September 30, 2026, effective January 1, 2027) will treat businesses offering consumer "health care chatbots" as health care providers under the state's Confidentiality of Medical Information Act. Does a specific product fit its definition? That depends on the bill text, so read it yourself rather than trusting secondary summaries.

### The FTC

Under the FTC's [Health Breach Notification Rule](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318), vendors of personal health records not covered by HIPAA have to notify people of breaches. The [2024 amendments](https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule) make clear that unauthorized disclosures count as breaches, not just hacks. Nobody has publicly decided whether ChatGPT Health is a personal health record vendor, so call this possible protection. Not guaranteed. HHS has an overview of [how HIPAA, the FTC Act and the Health Breach Notification Rule fit together](https://www.hhs.gov/hipaa/for-professionals/special-topics/hipaa-ftc-act/index.html).

## Is ChatGPT HIPAA compliant for clinicians and businesses?

Here "is there a HIPAA compliant ChatGPT" finally gets a yes. With conditions. OpenAI's [HIPAA eligible products page](https://help.openai.com/en/articles/20001069-hipaa-eligible-products-and-functionality) lists what its BAA can cover:

| Product | Who it's for | How you get the BAA |
|---|---|---|
| [ChatGPT for Healthcare](https://help.openai.com/en/articles/20001046-chatgpt-for-healthcare) | Hospitals and health systems | Through OpenAI sales, or purchase via AWS Marketplace where eligible |
| ChatGPT Enterprise with Regulated Workspace | Large organizations | Through OpenAI sales |
| [ChatGPT for Clinicians](https://help.openai.com/en/articles/20001202-chatgpt-for-clinicians) | Verified US MD/DO, NP, PA, pharmacists | Free, with an individual in-product BAA flow |
| ChatGPT FedRAMP | Government | Contact OpenAI |
| API with Modified Retention (incl. FedRAMP) | App builders | Self-serve in API Platform settings (requires an established API usage history), or baa@openai.com |

The "no" list is just as clear. OpenAI's [BAA](https://cdn.openai.com/osa/baa.pdf) (effective September 28, 2026) says "ChatGPT Free, Plus, Pro, or Business" are not eligible services and "may not be used to transmit or disclose PHI." The [BAA help page](https://help.openai.com/en/articles/8660679-getting-a-business-associate-agreement-for-the-openai-api) adds: "We do not offer a BAA for ChatGPT Business." Consumer ChatGPT simply has no HIPAA coverage. Switching off training or chat history won't fix that. An opt-out isn't a BAA.

[ChatGPT for Clinicians](https://openai.com/index/making-chatgpt-better-for-clinicians/) launched April 22, 2026, free for verified US clinicians with an NPI. OpenAI's warning: "Do not share PHI in ChatGPT for Clinicians unless a BAA is in place and you are authorized to sign a BAA for your account."

Even with a signed BAA, two caveats:

1. **Not every feature is covered.** OpenAI excludes features such as improved memory, internet access in Canvas and code blocks, browser use, network access and event-triggered scheduled tasks for Work in the cloud, and sharing workspace agents with agent-owned connections. Third-party services aren't covered either. And anything missing from the covered list isn't automatically included.
2. **A BAA isn't compliance.** From OpenAI's [BAA help page](https://help.openai.com/en/articles/8660679-getting-a-business-associate-agreement-for-the-openai-api): "Accepting a BAA and enabling HIPAA compliance support do not, by themselves, make your application HIPAA compliant."

Building on the API? You need a signed BAA and, per OpenAI's [HIPAA Guide](https://cdn.openai.com/osa/baa-hipaa-guide.pdf), Modified Retention turned on for the associated Org ID and project before any PHI goes in. Skip that and the default [abuse-monitoring logs](https://developers.openai.com/api/docs/guides/your-data) can hold prompts and responses for up to 30 days. The [healthcare model configuration docs](https://help.openai.com/en/articles/20001656-healthcare-model-configurations-in-the-openai-api) show a healthcare model ID in a Responses API request, plus a web search tool setting that keeps the healthcare search index while cutting live web access. Combined, a request looks like this (the model ID is OpenAI's example and is version-specific):

```json
{
  "model": "gpt-6.2-astra-healthcare",
  "input": "Summarize current guidance on ...",
  "tools": [
    { "type": "web_search", "external_web_access": false }
  ]
}
```

One more note from OpenAI: access to a healthcare model configuration "does not by itself authorize you to use protected health information (PHI)."

## How to tighten ChatGPT Health privacy settings

Plenty of people use Health in ChatGPT anyway, for prepping questions before a doctor visit or reading lab trends. If that's you, here's the checklist, with menu paths from OpenAI's [Help Center](https://help.openai.com/en/articles/20001036-health-in-chatgpt):

```text
1. Ask before Health data is used
   ChatGPT: Settings > Plugins > Health
   (default follows the global plugin setting, "Allow low-risk actions")

2. Stop Health conversations from training models
   ChatGPT: Settings > Data controls > Improve the model for everyone > Off

3. Keep Health out of memory
   ChatGPT: Settings > Personalization > turn memory off
   or use Temporary Chat for sensitive questions

4. Limit what Apple Health shares
   iPhone: Settings > Apps > Health > Data Access & Devices > ChatGPT
   (turn off categories you don't need)

5. Disconnect a source (synced data deleted within 30 days)
   Medical records: Health > Accounts > ••• > Remove account
   Apple Health / Health Connect: Health > Accounts > ••• > Manage > Disconnect

6. Delete what's left
   Delete the chats that used Health data, then review saved memories
   Export or delete everything: OpenAI Privacy Portal or dsar@openai.com
```

Some habits help as well. If a summary answers the question, share that instead of the whole record. Cohen points out that a model handed an entire medical record "has no way of knowing what to focus on." Be careful with the answers, too. OpenAI says Health is "not intended for diagnosis or treatment," and in a Washington Post test [reported by MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/), ChatGPT's cardiac health grade for the same Apple Watch data bounced between F and B when the question was asked again.

## Keeping the key yourself

With any cloud health feature, it comes down to who holds the key. "Encrypted at rest" means the provider encrypts your data and can also decrypt it. With end-to-end encryption and a key only you hold, the service in the middle can't read anything.

We built [Health MCP](/connect) around that idea. It's a free iPhone app that shares Apple Health data with AI assistants over MCP. The phone encrypts your data with AES-256-GCM before upload, our service never gets the key, and a trusted client on your computer decrypts locally. It works with local MCP clients like Claude Desktop, Claude Code and Codex CLI. It doesn't work with the ChatGPT web or phone apps.

Now the limits, honestly. Health MCP isn't HIPAA compliant, and it doesn't make any AI assistant compliant. Whatever data you let the assistant read goes to that provider, under its terms. What changes is the middle layer: there's no server copy anyone else can read, and you pick exactly which data types get shared. Our [privacy page](/privacy) has the details, and we compare architectures in [private Apple Health MCP: hosted vs local vs E2EE](/blog/private-apple-health-mcp) and our [Apple Health MCP server comparison](/blog/best-apple-health-mcp-servers). Rather skip AI connections entirely? The [Apple Health export to CSV tool](/tools/apple-health-export-to-csv) lets you pull out just the numbers you want to share.

## FAQ

### Is ChatGPT HIPAA compliant?

Not consumer ChatGPT (Free, Go, Plus, Pro), and not ChatGPT Business. OpenAI offers a BAA only for ChatGPT for Healthcare, Enterprise with Regulated Workspace, ChatGPT for Clinicians, ChatGPT FedRAMP and the API with Modified Retention.

### Is there a HIPAA compliant ChatGPT for doctors?

Yes. ChatGPT for Clinicians is free for verified US clinicians and comes with a self-serve BAA. Health systems use ChatGPT for Healthcare. No BAA? Then clinicians should stick to properly [de-identified data](https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html), and that takes more than deleting a name.

### Does ChatGPT Health use my medical records to train models?

Synced records, no. Conversations that reference them might be, depending on your "Improve the model for everyone" setting, per OpenAI's current Help Center and its November 19, 2026 privacy notice.

### Is ChatGPT Health end-to-end encrypted?

OpenAI doesn't claim that. It describes encryption at rest and in transit, plus "additional encryption protections" for Health data.

### Do I lose HIPAA protection if I connect my medical records?

The copy you send to ChatGPT does, per HHS. The original at your provider is still covered.

### How do I delete my health data from ChatGPT?

Disconnect each source under Health > Accounts (synced data gets deleted within 30 days). Then delete the chats and memories that used it, or ask for deletion through OpenAI's Privacy Portal.

*Hero photo: "Stethoscope and Laptop Computer" by Daniel Sone, National Cancer Institute, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stethoscope_and_Laptop_Computer_-_Nci-vol-9713-300.jpg), public domain.*
