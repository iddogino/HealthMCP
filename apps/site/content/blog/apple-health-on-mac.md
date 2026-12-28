---
title: Apple Health on Mac: 6 Ways to View Your Data (2026)
description: There is no Apple Health app for Mac. Here are six ways to see your Health data on one: iPhone Mirroring, widgets, export, Mac apps, iPad and AI.
date: 2026-12-28
cluster: watch-data
author: Iddo Gino
image: /blog/img/apple-health-on-mac.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: MacBook Air on a wooden table with an iPhone beside it, the two devices you need to view Apple Health data on a Mac
---

There is no Apple Health app for Mac. As of December 2026, macOS 27 still ships without one, and iCloud.com doesn't show Health data either. To look at Apple Health on a Mac today, open the iPhone's Health app through **iPhone Mirroring**. If you want the numbers themselves, **export** them from your phone or use a third-party app that syncs them over.

Which of those you want depends on the job. Checking last night's sleep is a ten-second task. Charting five years of resting heart rate isn't. Here are six routes, what each one needs, and where each falls short.

## Is there an Apple Health app for Mac?

No. Apple's [iCloud guide](https://support.apple.com/guide/icloud/overview-of-apps-and-features-that-use-icloud-mm203ae070a2/icloud) lists Apple's apps that use iCloud and the devices each one is available on. The Health entry reads "Available on iPhone and iPad." Photos, Notes, Reminders and Calendar all include the Mac. Health doesn't.

The big Health redesign didn't change that. Apple [released it on December 14, 2026](https://www.apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available/) with iOS 27.3 and iPadOS 27.3, adding Insights and Longevity tabs on devices that support Apple Intelligence. The announcement covers iPhone and iPad and never mentions a Mac version.

### Why can't a Mac app just read Health?

Because the data isn't there. Apple's developer documentation says iPhone, Apple Watch, Vision Pro and iPads on iPadOS 17 or later each have their own HealthKit store, the on-device database behind the Health app. The Mac has the HealthKit *framework*, so shared code compiles, but [Macs "don't have a copy of the HealthKit store"](https://developer.apple.com/documentation/healthkit/about-the-healthkit-framework) and apps running there "can't read or write HealthKit data."

That one detail explains the rest of this page. Any Mac app that shows your Apple Health data got it from your iPhone or iPad first, by sync or by file. If an app claims to read Health directly on the Mac, be suspicious. (Our [Apple Health API guide](/blog/apple-health-api) goes deeper on how HealthKit works.)

## The six options compared

| Route | Good for | How fresh | Cost | Main catch |
|---|---|---|---|---|
| iPhone Mirroring | A quick look | Live | Free | Not available in the EU |
| iPhone widgets on the Mac | One or two numbers at a glance | Updates when the widget does | Free | Only what the widget shows |
| Export + CSV | Spreadsheets, your own charts | Snapshot | Free | Manual, and the file can be huge |
| Mac apps that sync | Browsing on a big screen | After each sync | Usually paid | You're trusting another developer |
| Health on iPad | Bigger charts, no setup | Syncs through iCloud | Free if you own one | It isn't your Mac |
| AI assistant over MCP | Asking questions | After each sync | Varies | Some setup |

## 1. Open the Health app with iPhone Mirroring

This is the closest thing to Apple Health on a Mac. It's the real app, running on your phone, in a window on your desktop.

[Apple's requirements](https://support.apple.com/en-us/120421):

- A Mac with Apple silicon or the T2 Security Chip, on macOS Sequoia 15 or later
- An iPhone on iOS 18 or later, with a passcode set
- The same Apple Account on both, with two-factor authentication
- Wi-Fi and Bluetooth on for both devices, and the iPhone locked and nearby
- A Mac that isn't sharing its internet connection or using AirPlay or Sidecar

Then:

1. Open **iPhone Mirroring** from the Dock, Applications or Spotlight.
2. Enter your iPhone passcode on the phone if you're asked to.
3. Click **Health** on the mirrored Home Screen. Can't find it? Press Command-3 to open Spotlight and type "Health."
4. Click where you'd normally tap. Scroll with the trackpad, and hold Shift while scrolling to swipe sideways.

Want it bigger? Press Command and the plus sign. On macOS 27 you can also drag a corner of the window. Apple says some of its apps, such as Mail and Calendar, show more information when you widen the window. It doesn't name Health as one of them, so expect a phone-shaped layout.

Two limits to know about. Mirroring stops as soon as you unlock the iPhone. And Apple says the feature is "currently unavailable in the European Union." If that's you, [AirPlay](https://support.apple.com/en-us/120421) will show the iPhone's screen on the Mac, but you'll still do all the tapping on the phone.

## 2. Put a health widget on your Mac desktop

If all you want is today's step count, you don't need the whole app. Macs can show widgets from apps that are only installed on your iPhone.

1. On the Mac, open **System Settings > Desktop & Dock**.
2. Under Widgets, turn on **Use iPhone widgets**.
3. Control-click the wallpaper and choose **Edit Widgets**.
4. Find a health or fitness app's widget in the gallery and click it to add it.

[Apple's requirements](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac) are iOS 17 or later, the same Apple Account on both devices, and an iPhone that's nearby or on the same Wi-Fi network. Third-party apps count too, so any step or sleep app whose widget you already like on your phone is worth trying here. For steps from Apple itself, look at the Fitness app's medium Activity widget. One developer who [went through the options](https://healthstats.app/blog/iphone-step-counter-widget/) on iOS 27.2 found no steps widget in Health.

Don't expect history or drill-down. Click one of these widgets and you may just be told to open the app on your iPhone.

## 3. Export your Health data and open it on the Mac

This is Apple's official way to get your actual data onto a computer. macOS has no export command of its own, so you start in the iPhone's Health app:

1. Open **Health** on your iPhone.
2. Tap **Summary**, then your picture or initials. On an iPhone with Apple Intelligence running iOS 27.3 or later, your profile has moved: tap **Browse** first.
3. Tap **Export All Health Data**.
4. Choose **AirDrop** and pick your Mac.

(Sources: Apple's [export instructions](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/ios) and its [guide to the redesigned app](https://support.apple.com/en-us/104997).)

You'll get a zip file. Double-click it on the Mac and you'll find `export.xml`, which holds nearly everything. It's not pleasant to read. It can also be enormous after a few years with an Apple Watch. [One user's](https://www.johngoldin.com/blog/apple-health-export/2022-07-notes-apple-health-export/) reached 1.7 GB, so don't double-click the XML and hope for the best.

Turn it into CSV first. Our free [Apple Health export to CSV converter](/tools/apple-health-export-to-csv) runs in the browser on your Mac, uploads nothing, and gives you one file per data type. Most of them open fine in Numbers or Excel. Years of heart rate readings can blow past the limit of roughly a million rows in either app, so filter that one by date first.

Before you trust a total, check two things:

- **Duplicate sources.** Your iPhone and Apple Watch both log steps. The Health app [ranks the sources and lets the top one win](https://support.apple.com/en-us/108779). A raw export doesn't do that for you, so filter to one source before you add anything up.
- **Age.** An export stops at the moment you made it. Next month's chart needs a new one.

There's more on file contents, sleep records and failed exports in our [guide to exporting Apple Health data](/blog/export-apple-health-data).

## 4. Use a Mac app that syncs from your iPhone

Several developers have built the Mac app Apple hasn't. They all work in roughly the same way: an iPhone app reads Health with your permission, then passes the data to a companion on the Mac. The differences are in the route it takes and what you see at the other end.

These three publish clear documentation. We haven't tested them, and the details below come from the developers' own pages, checked on December 28, 2026. Prices are for the US.

| App | How data reaches the Mac | What you get | Price |
|---|---|---|---|
| [Health Auto Export](https://help.healthyapps.dev/en/health-auto-export/sync-to-mac/) | Through your iCloud | Charts, browsing and export for metrics and workouts, plus a local MCP server | [Premium](https://help.healthyapps.dev/en/health-auto-export/purchases/pricing/): $6.99 a year or $24.99 once, after a 7-day free trial |
| [HealthWright](https://www.blazing-pepper.com/apps/healthwright/) | Directly over your Wi-Fi, or from an export file | Charts by day, month or year, sleep stages, CSV export | [$9.99 once](https://apps.apple.com/us/app/healthwright/id6807873981) |
| [HealthDock](https://gethealthdock.com/en/apple-health-on-mac/) | Bluetooth and local Wi-Fi | A folder of plain JSON and Markdown files, plus a local MCP server | Mac app free; iPhone app $9.99 a year or $24.99 once, after a 7-day free trial |

A few details could rule one out. All three need macOS 14 or later, and HealthWright's listing also asks for an M1 chip or newer. HealthDock says it isn't available in the EU. Health Auto Export says its sync only runs while your iPhone is unlocked, and warns that loading years of history takes a long time if you leave it to the automatic sync.

Whichever you pick, read its privacy label and grant only the categories you need. You can change your mind later in the Health app: open your profile, then tap **Apps** under Privacy.

## 5. Use the Health app on an iPad

It's not a Mac, but if a bigger screen is the point, it may be all you need. The Health app [came to iPad with iPadOS 17](https://www.apple.com/newsroom/2023/06/apple-provides-powerful-insights-into-new-areas-of-health/), with a layout designed for the larger display.

With iCloud sync on, your iPhone and iPad show the same Health data. To check, go to **Settings > [your name] > iCloud** on each device, tap **See All** next to Saved to iCloud, then tap **Health**. The iPad has [the same export command](https://support.apple.com/guide/ipad/share-your-health-data-ipade9e6b160/ipados) too, so you can AirDrop the file to your Mac from there.

## 6. Ask an AI assistant on your Mac about it

Sometimes you don't want a chart. You want to know whether your sleep got worse after you changed jobs. An AI assistant can answer that sort of question if it can get to the data.

The simple version is to convert your export to CSV and share one file, say sleep or resting heart rate, with the assistant you already use. Bear in mind that you're then sending health data to that company, under its terms.

The other version is a local [MCP](https://modelcontextprotocol.io/docs/getting-started/intro) server, a small program on your Mac that lets an AI app look up your data when it needs it. Two of the apps above include one. We make another, [Health MCP](/connect), so weigh this part accordingly. It's a free iPhone app that encrypts your Health data on the phone with a key only you hold, then syncs the encrypted copy. A small client on your Mac decrypts it for Claude Desktop, Claude Code or Codex CLI. What the assistant looks up still goes to its AI provider.

It isn't a viewer. There's no dashboard, you'll need iOS 18 and Node.js 22 or later, and setup involves a few Terminal commands. If you'd like charts to click through, choose something from section 4. If questions are the goal, start with our guide to [connecting Apple Health to Claude](/blog/connect-apple-health-to-claude) or read about [using AI to analyze your Health data](/blog/apple-health-ai).

## What doesn't work (or isn't worth it)

- **Signing in to iCloud.com.** Health isn't among the apps there. Health data synced to iCloud is [end-to-end encrypted](https://support.apple.com/guide/security/protecting-access-to-users-health-data-sec88be9900f/web) if you have two-factor authentication and iOS 12 or later.
- **Digging through a Finder backup.** [Encrypted iPhone backups](https://support.apple.com/en-us/108353) do include Health data, but Finder can't show you what's inside. Third-party tools can decrypt a backup with its password and pull out the Health database. That's far more work than an export.
- **Hunting for a hidden database on the Mac.** As covered above, there isn't one.

## Keep the Mac copy safe

On the iPhone, Health data is protected by your passcode. An export sitting in Downloads has no such protection. It's an ordinary file that any app or person with access to that folder can open, and it can include the GPS routes of your workouts.

Turn on [FileVault](https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac) if it's off, so nobody can read the disk without your login password. It won't stop apps you've already given access to that folder, though. Keep exports out of shared or synced folders, and delete them once you have what you need. You can always make another.

## FAQ

### Can I download the Apple Health app from the Mac App Store?

No. Apple doesn't offer one there. Apps with "Health" in the name are made by other developers.

### Does Apple Health sync to my Mac through iCloud?

No. iCloud syncs Health between iPhone and iPad. Turning it on doesn't put any Health data on your Mac.

### Can I see my Apple Watch data on a Mac?

Yes, by the same routes. Apple Watch data goes to the Health app on your iPhone, so mirroring, exports and syncing apps all include it.

### How do I view Apple Health data on a Windows PC?

iPhone Mirroring is Mac-only, but the export works anywhere. Save the zip to a cloud drive or send it by cable, then convert it to CSV in your browser.

### Will Apple release a Health app for Mac?

Apple hasn't announced one. We'll update this page if that changes.

## Which one should you use?

Start with iPhone Mirroring if you're outside the EU. It's free, setup is short, and it covers most quick checks. For analysis, export once and convert to CSV before paying for anything. Move to a syncing app when you're tired of repeating the export.

*Hero photo: "Late 2010 MacBook Air" by Alejandro Escamilla, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Late_2010_MacBook_Air.jpg), CC0, cropped.*
