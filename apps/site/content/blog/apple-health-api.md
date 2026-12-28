---
title: Is There an Apple Health API? How to Access HealthKit Data
description: Is there an Apple Health API? No web or REST API exists. Here's how HealthKit works and 5 practical ways to get your Apple Health data off the iPhone.
date: 2026-12-21
cluster: developer, watch-data
author: Iddo Gino
image: /blog/img/apple-health-api.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: MacBook screen showing lines of code, the kind of setup used to build an app that reads HealthKit
---

Short answer: there's no Apple Health API in the web sense. No REST endpoint. No OAuth flow, no webhook, no cloud API for health data. When people search for an "apple health api" they almost always mean **HealthKit**, Apple's on-device framework. A native app running on the user's own iPhone, Apple Watch, Vision Pro or iPad (iPadOS 17+) can read HealthKit data, and only after the user grants permission for each data type. Need the data somewhere else, like a server, a spreadsheet or an AI assistant? Then something on the phone has to read it and send it on.

Below I'll walk through how the HealthKit API works for developers. After that come the practical routes for getting Apple Health data off the phone without writing an app, and what each one means for privacy.

## Does Apple Health have an API?

Not under that name. Apple's documentation calls the framework [HealthKit](https://developer.apple.com/documentation/healthkit) and describes it as a way to "access and share health and fitness data while maintaining the user's privacy and control." The [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) mention the "HealthKit API" and the "Clinical Health Records API." Neither is a network service.

According to Apple's docs, ["the user's device stores all HealthKit data locally"](https://developer.apple.com/documentation/healthkit/protecting-user-privacy), and the device encrypts the store when the user locks it. Health data synced through iCloud is [end-to-end encrypted, and Apple doesn't have the keys](https://support.apple.com/en-us/102651) (this requires two-factor authentication on the Apple Account). You won't find a sentence from Apple saying "there is no web API." But every access path it documents runs through the on-device framework. There's no server-side alternative to call.

What that means in practice:

- **A website or PWA can't read Apple Health.** Safari has no HealthKit. Cross-platform tools like Capacitor or Expo only get access because they ship a native iOS app with the HealthKit entitlement.
- **Android has no access.** The closest thing there is Google's Health Connect.
- **Mac has no store.** Apple's [About the HealthKit framework](https://developer.apple.com/documentation/healthkit/about-the-healthkit-framework) page says the framework is available on macOS 13 and later and on iPadOS 16 and earlier, but those devices "don't have a copy of the HealthKit store," and `isHealthDataAvailable()` returns false.

## How the HealthKit API works (developer primer)

HealthKit [launched with the iOS 8 SDK](https://www.apple.com/newsroom/2014/06/02Apple-Releases-iOS-8-SDK-With-Over-4-000-New-APIs/) back in 2014. Apple calls it "a central repository for health and fitness data on iPhone and Apple Watch." Think of the Health app as the user-facing view of that repository. Your app is just another client, with whatever access the user hands it.

### The data model

[HealthKit only accepts a predefined list of data types and units](https://developer.apple.com/documentation/healthkit/about-the-healthkit-framework), so every app reads values the same way. The main pieces:

- **Characteristics** such as date of birth, blood type and biological sex. Read-only. The user edits them in the Health app.
- **Samples** (`HKSample`), each with a type, a start date and an end date: `HKQuantitySample` for numbers like steps or heart rate, `HKCategorySample` for enumerated values like sleep stages, `HKCorrelation` for composites like blood pressure and food, and `HKWorkout`.
- **Provenance**: every object carries a UUID and metadata, plus `HKSourceRevision` (which app or device saved it) and `HKDevice` (which hardware produced it).
- **Deletions** come back as `HKDeletedObject`. Anchored queries use these for sync.

### Query types

From Apple's [Reading data from HealthKit](https://developer.apple.com/documentation/healthkit/reading-data-from-healthkit):

| Query | What it does |
|---|---|
| Sample query | Returns samples that match a type and predicate |
| Anchored object query | Returns additions and deletions since your last anchor, which makes it the basis for sync |
| Statistics query | Sum, min, max or average over a range |
| Statistics collection query | The same statistics bucketed into fixed intervals, for charts and daily totals |
| Observer query | Long-running. Tells you something changed, and it's the only query that can register for background delivery |

iOS 15.4 added [Swift-concurrency descriptors](https://developer.apple.com/documentation/healthkit/running-queries-with-swift-concurrency) such as [`HKStatisticsCollectionQueryDescriptor`](https://developer.apple.com/documentation/healthkit/hkstatisticscollectionquerydescriptor) and `HKAnchoredObjectQueryDescriptor`.

### Setup and permissions

1. In Xcode, add the **HealthKit** capability. Only tick Clinical Health Records if you really read FHIR records, since [App Review may reject the app otherwise](https://developer.apple.com/documentation/healthkit/setting-up-healthkit).
2. Add the Info.plist usage strings `NSHealthShareUsageDescription` (read) and `NSHealthUpdateUsageDescription` (write). Skip them and, as [Apple warns](https://developer.apple.com/documentation/healthkit/protecting-user-privacy), the app "will crash when you request authorization."
3. Check `HKHealthStore.isHealthDataAvailable()` and create one long-lived `HKHealthStore`.
4. Request authorization for only the types you need.

Users grant read and write permission separately for each type. And read denial is hidden on purpose. In Apple's words, ["an app isn't aware when the user denies permission to read data. From the app's point of view, no data of that type exists."](https://developer.apple.com/documentation/healthkit/protecting-user-privacy) Users can also [limit an app to a recent window of history](https://developer.apple.com/documentation/healthkit/authorizing-access-to-health-data) rather than everything. To detect that boundary, Apple's reference lists [`getEarliestAuthorizedSampleDate(for:completion:)`](https://developer.apple.com/documentation/healthkit/hkhealthstore/getearliestauthorizedsampledate(for:completion:)) as iOS 27.0+. Anything older than the boundary is unknown. Don't treat it as missing.

### Minimal Swift example: request access and read daily steps

Here's the authorization call plus the statistics-collection descriptor, adapted from [Apple's own example](https://developer.apple.com/documentation/healthkit/hkstatisticscollectionquerydescriptor):

```swift
import HealthKit

let healthStore = HKHealthStore()
let stepType = HKQuantityType(.stepCount)

func dailySteps() async throws -> HKStatisticsCollection? {
    guard HKHealthStore.isHealthDataAvailable() else { return nil }

    // Ask for read access only; no write types needed.
    try await healthStore.requestAuthorization(toShare: [], read: [stepType])

    // Anchor the daily buckets at midnight, as Apple's example does.
    let calendar = Calendar(identifier: .gregorian)
    let today = calendar.startOfDay(for: Date())
    let endDate = calendar.date(byAdding: .day, value: 1, to: today)!
    let startDate = calendar.date(byAdding: .day, value: -7, to: endDate)!
    let thisWeek = HKQuery.predicateForSamples(withStart: startDate, end: endDate)

    let stepsThisWeek = HKSamplePredicate.quantitySample(type: stepType, predicate: thisWeek)
    let everyDay = DateComponents(day: 1)

    let sumOfStepsQuery = HKStatisticsCollectionQueryDescriptor(
        predicate: stepsThisWeek,
        options: .cumulativeSum,
        anchorDate: endDate,
        intervalComponents: everyDay)

    return try await sumOfStepsQuery.result(for: healthStore)
}
```

Pay attention to `.cumulativeSum`. iPhone and Apple Watch both record steps, and they overlap. Statistics queries merge data from multiple sources for you, so nothing gets double counted.

### Background delivery and its limits

Want to sync without the user opening your app? Register `HKObserverQuery` objects at launch and call [`enableBackgroundDelivery(for:frequency:withCompletion:)`](https://developer.apple.com/documentation/healthkit/hkhealthstore/enablebackgrounddelivery(for:frequency:withcompletion:)). A few catches:

- iOS 15+ and watchOS 8+ require the `com.apple.developer.healthkit.background-delivery` entitlement.
- Some types are capped at hourly updates. On iOS, `stepCount` is one.
- Correlation types like blood pressure don't support background delivery at all.
- While the phone is locked, the store is encrypted. Per [Apple Platform Security](https://support.apple.com/guide/security/sec88be9900f/web), access to the data is relinquished 10 minutes after the device locks. So queue uploads until the next unlock, and don't mistake locked-phone zeros for real data.

### App Store rules for health data

[Guideline 5.1.3](https://developer.apple.com/app-store/review/guidelines/) says apps may not use or disclose to third parties data gathered from sources including the HealthKit API and the Clinical Health Records API "for advertising, marketing, or other use-based data mining purposes other than improving health management, or for the purpose of health research, and then only with permission." Apps also "must not write false or inaccurate data into HealthKit" and "may not store personal health information in iCloud." On top of that, Apple's [HealthKit privacy page](https://developer.apple.com/documentation/healthkit/protecting-user-privacy) says you need a privacy policy and can't sell the data to "advertising platforms, data brokers, or information resellers." Sharing with a third party needs express permission, and that party must also provide a health or fitness service to the user.

## Apple Health data API routes that don't require writing an app

A lot of people typing "does apple health have an api" just want their own data in a script, a spreadsheet or a chatbot. These are the realistic options.

### 1. Export All Health Data (XML)

Open the Health app, tap your profile picture or initials, and choose **Export All Health Data** ([Apple's steps](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/ios)). You'll get an archive with a large `export.xml` inside. It's a one-off snapshot. No automation. But it's complete, and it never touches anyone's server unless you send it somewhere. Our [export walkthrough](/blog/export-apple-health-data) has the details, and the [Apple Health export to CSV tool](/tools/apple-health-export-to-csv) converts the XML into spreadsheets.

These files often run to hundreds of megabytes. Use a streaming parser:

```python
import xml.etree.ElementTree as ET
from collections import defaultdict

daily_steps = defaultdict(float)

for event, elem in ET.iterparse("export.xml", events=("end",)):
    if elem.tag == "Record" and elem.get("type") == "HKQuantityTypeIdentifierStepCount":
        day = elem.get("startDate")[:10]
        daily_steps[day] += float(elem.get("value"))
    elem.clear()  # free memory as we go

for day in sorted(daily_steps)[-7:]:
    print(day, int(daily_steps[day]))
```

One gotcha: this raw sum adds iPhone and Watch records together, so overlapping steps get counted twice. Filter on the `sourceName` attribute to keep a single source.

### 2. Shortcuts automations

The Shortcuts app ships with Health actions. [Find Health Samples](https://support.apple.com/guide/shortcuts/intro-to-find-and-filter-actions-apd3c845e881/ios), for example, pulls recent samples and passes them along to other actions, a web request included. For small, scheduled pulls it's a handy no-code option. Keep in mind that Shortcuts runs on the phone, so it hits the same locked-device encryption as any other app.

### 3. Third-party export and sync apps

Several iPhone apps read HealthKit and move the data on a schedule. Some push it straight to an HTTP endpoint you configure ([Syncky](https://syncky.app/apple-health-api) does this). Others sync to the vendor's service and give you a REST API to query, like [HealthAPI](https://healthapi.app/apple-health-api). Underneath, they're all the same thing: an iPhone app reads HealthKit and uploads what it finds. Before picking one, find out whether your data goes directly to your server or passes through the vendor's cloud.

### 4. Aggregator APIs for multi-wearable products

Building a product that needs Apple Health plus Garmin, Oura and others? Aggregators such as [Terra](https://tryterra.co/integrations/apple-health) or the open-source [Open Wearables](https://openwearables.io/blog/how-to-integrate-apple-health-api-into-your-backend) give you a single backend API. They still need a mobile SDK inside your iOS app to read HealthKit, though. An aggregator changes who runs the backend. The app on the device is still your job.

### 5. MCP servers for AI assistants

If the goal is asking an AI assistant about your health data, MCP servers expose that data as tools. Some read a static `export.xml`. Others sync from the phone. We compare them in [the best Apple Health MCP servers](/blog/best-apple-health-mcp-servers). For consumers, OpenAI's [Health in ChatGPT](https://help.openai.com/en/articles/20001036-health-in-chatgpt) and Claude's [iPhone Apple Health beta](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps) connect natively, but both are US-only for now (and Claude's needs a Pro, Max or Ultra plan). The bigger picture is in [Apple Health and AI](/blog/apple-health-ai).

### Comparison of routes

| Route | Who it's for | Real-time? | Needs coding? | Where data goes |
|---|---|---|---|---|
| Your own HealthKit app | Product builders | Near real-time (background delivery, rate-limited) | Yes (Swift) | Wherever your app sends it |
| Export All Health Data | Anyone, one-off analysis | No, manual snapshot | No (optional script) | Your files only |
| Shortcuts | Tinkerers | Scheduled, phone-unlocked | Light | Wherever the shortcut posts it |
| Export/sync apps | Individuals with a server or sheet | Periodic | No | Your endpoint or the vendor's cloud |
| Aggregator API | Multi-wearable products | Periodic | Yes (SDK + backend) | The aggregator's backend, then yours |
| MCP servers | AI assistant users | Varies by server | Minimal setup | Local files, a vendor cloud, or an encrypted relay |

## Privacy: where your data goes once it leaves the phone

Inside HealthKit, your data is encrypted on the device and end-to-end encrypted in iCloud. Move it off the phone and those protections stop applying. From then on, the route's own design decides who can read it. The usual patterns:

- **Plaintext to your own server.** Simple, and you're in control. It's also exactly as secure as your server.
- **Vendor cloud copy.** Convenient. The vendor can read the data, though, so read its privacy policy.
- **Self-hosted pipeline.** You keep control and take on the ops work.
- **Fully local.** An export file plus local tools. Nothing leaves your machine.
- **End-to-end encrypted relay.** The phone encrypts, a local client decrypts, and the server in between only ever stores ciphertext.

Health MCP is one open-source take on that last pattern. Its [iOS app](https://github.com/iddogino/HealthMCP) reads HealthKit read-only, encrypts each chunk on the phone with a key you hold, and uploads nothing but ciphertext. Decryption happens on your computer in a local "trusted client" (a stdio MCP server on Node 22+), which serves assistants like Claude Desktop. There are tradeoffs. It needs iOS 18+. Remote-only MCP clients and phone-only chat apps can't use it. Keeping the key safe is on you, and it isn't a developer REST API for multi-user products. Since the code is MIT-licensed, you can audit it yourself. The [privacy page](/privacy) explains the design, and [this deep dive](/blog/private-apple-health-mcp) goes through the threat model.

One more thing for US builders: health apps outside HIPAA can still fall under the [FTC Health Breach Notification Rule](https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0). Worth remembering if you build a sync service.

## FAQ

**Is the HealthKit API free?**
HealthKit itself costs nothing. Publishing on the App Store requires the [Apple Developer Program](https://developer.apple.com/programs/whats-included/), at 99 USD per membership year (local pricing may vary).

**Can a web app read Apple Health data?**
No. Only a native app on the device can read HealthKit. A web app needs a companion iOS app, or the user has to upload an export.

**Can my app tell if a user denied read access?**
No. A denied type looks identical to a type with no data.

**Does HealthKit work on Mac or iPad?**
iPad gets its own store starting with iPadOS 17. On Mac the framework compiles, but there's no store, so `isHealthDataAvailable()` returns false. Our guide to [viewing Apple Health data on a Mac](/blog/apple-health-on-mac) covers the workarounds.

**Can HealthKit read medical records?**
Yes. Apps can read FHIR clinical records from supported institutions via [Health Records](https://developer.apple.com/documentation/healthkit/accessing-health-records). It's read-only and needs its own capability and permission.

**Can I connect Apple Health to Claude?**
Yes. Use Claude's iPhone health beta (US only, paid plans) or an MCP server on desktop. See [how to connect Apple Health to Claude](/blog/connect-apple-health-to-claude).

If an encrypted bridge between your Apple Health data and a desktop AI assistant sounds like what you need, the [setup guide](/connect) takes a few minutes.

*Hero photo: "Lines of code" by Artem Sapegin, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lines_of_code_%28Unsplash%29.jpg) (originally Unsplash), [CC0](https://creativecommons.org/publicdomain/zero/1.0/), cropped.*
