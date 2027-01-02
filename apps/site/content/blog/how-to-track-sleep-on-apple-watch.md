---
title: How to Track Sleep on Apple Watch (and Read Your Stages)
description: Set up sleep tracking on Apple Watch, then read core, deep and REM, Sleep Score, Vitals and sleep apnea alerts. Includes accuracy data and fixes.
date: 2026-12-16
updated: 2026-12-25
cluster: watch-data
author: Iddo Gino
image: /blog/img/how-to-track-sleep-on-apple-watch.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Black Apple Watch with a stainless steel link band on a wrist, showing an analog watch face
---

To track sleep on Apple Watch, open the Health app on your iPhone, tap **Browse**, tap **Sleep**, then tap **Get Started** under Set Up Sleep. Set a sleep goal and a bedtime, turn on **Track Sleep with Apple Watch**, and wear the watch to bed with at least 30% battery. In the morning, the Sleep app on the watch shows your Sleep Score and how long you spent awake and in REM, Core and Deep sleep. There's no extra app or subscription.

Setup is the easy part. The harder part is reading the numbers without overreacting, so most of this guide covers what each chart means, how accurate the stages are, and what to do when a night goes missing.

## What you need

Apple's [sleep tracking support page](https://support.apple.com/en-us/108906) lists four requirements:

- An iPhone on the latest version of iOS.
- An Apple Watch on the latest version of watchOS.
- At least 30% charge when you go to bed.
- At least one hour of wear while you sleep.

watchOS 27 runs on Series 9 and later, Ultra 2 and later, and SE 3. Older watches that stop at watchOS 26 (Series 6 to 8, SE 2 and the original Ultra) still track sleep stages and get Sleep Score. Sleep isn't available on watches set up through Apple Watch For Your Kids.

## How to set up sleep tracking on Apple Watch

### Step 1: Set up Sleep in the Health app

1. Open **Health** on your iPhone.
2. Tap **Browse**, then **Sleep**.
3. Tap **Get Started** under Set Up Sleep, then **Next**.
4. Follow the prompts for:
   - **Sleep Goal**: how many hours you want to spend asleep.
   - **Bedtime and Wake Up**: your schedule, plus an optional alarm.
   - **Sleep Focus**: simplifies your Lock Screen and silences notifications at bedtime.
   - **Track Sleep with Apple Watch**: turn this on.

The watch option only appears if the watch was already paired. If you paired it later, open the **Watch** app on your iPhone, tap **My Watch**, tap **Sleep**, and turn on sleep tracking there.

### Step 2: Check the settings on the watch

On the watch, open **Settings**, then **Sleep**. Per [Apple's watchOS guide](https://support.apple.com/guide/watch/track-your-sleep-crpxel1lvun9/watchos), you'll find:

- **Turn On at Wind Down**: starts Sleep Focus at your wind down time.
- **Sleep Screen**: simplifies the watch display and iPhone Lock Screen to reduce distractions.
- **Sleep Tracking**: the switch that actually writes sleep data to Health.
- **Charging Reminders**: nudges you to charge before wind down and tells you when the watch is full.

### Step 3: Wear it properly

If the band is loose, the accelerometer picks up too much movement, Apple warns. Snug but comfortable is the goal.

### Do you need a sleep schedule?

Not strictly. Since watchOS 11 (2024), Apple Watch also tracks sleep outside your schedule, naps included. Per Apple's [sleep stages white paper](https://www.apple.com/health/pdf/Estimating_Sleep_Stages_from_Apple_Watch_Oct_2025.pdf), sessions of one to three hours are saved as asleep or awake, and full stages only past three hours. A schedule still gives you wind down, reminders and an alarm, and Vitals wants Sleep Focus on.

## Where to see your sleep data

**On the watch.** Open the **Sleep** app and turn the Digital Crown. You'll see your Sleep Score, time in each stage, time asleep and sleep duration for the last 14 days.

**On the iPhone.** Open **Health**, tap **Browse**, then **Sleep**. The chart defaults to the day view. Tap **W**, **M** or **6M** for a week, a month or six months. Under **Show More Sleep Data** you get three views:

- **Stages**: time and percentage awake and in REM, Core and Deep.
- **Amounts**: time asleep against your sleep goal.
- **Comparisons**: heart rate and respiratory rate lined up against your sleep. On Apple Watch Series 8 or later, or any Apple Watch Ultra, you can also compare overnight vitals and wrist temperature.

## How to read Apple Watch sleep stages

Every 30 seconds, the watch labels your sleep as one of four states. Here's how those map to the stages a sleep lab uses, per Apple's white paper:

| Apple Watch label | Clinical stage | What it is |
|---|---|---|
| Awake | Wake | Periods awake during the tracked sleep session |
| REM | REM | Rapid eye movement sleep |
| Core | N1 + N2 | The bulk of the night. Other trackers call this "light" sleep |
| Deep | N3 | Slow-wave sleep |

Apple chose "Core" over "light" on purpose: N2 often makes up more than half of a night and is a normal, important part of sleep. A mostly-Core night isn't a bad night.

For scale: in Apple's validation group, measured in a sleep lab, about 66% of sleep was Core, 21% REM and 13% Deep on average. That's one study group, not a target.

Some Awake time is normal too. Apple's paper notes that brief awakenings are common and often go unnoticed.

### How the watch tells stages apart

The watch has no brain-wave sensor. Apple's white paper describes the stage classifier as working from the accelerometer, which catches body movement and the tiny wrist motions caused by breathing. The 2025 retrain for watchOS 26 is still accelerometer-based, per the paper, though the Sleep app's App Store listing also mentions the heart rate sensor.

## What your Sleep Score means

Sleep Score arrived with watchOS 26 in 2025. Each morning you get a number from 0 to 100 for the previous night. Apple's [Sleep Score guide](https://support.apple.com/guide/watch/view-your-sleep-score-apded441a669/watchos) breaks it into three parts:

| Component | Max points | What it measures |
|---|---|---|
| Duration | 50 | How long you slept |
| Bedtime consistency | 30 | When you fell asleep, compared with the last 13 nights |
| Interruptions | 20 | How often you woke up and how long you stayed awake |

The total maps to a label: **Very Low** (0 to 40), **Low** (41 to 60), **OK** (61 to 80), **High** (81 to 95) and **Very High** (96 and up). Tap the info button in the Sleep app for your breakdown.

Apple's published breakdown has no separate points for stages. Half the score is duration and almost a third is going to bed at a consistent time, which suits a wrist tracker whose stage estimates are its least reliable output. Our [sleep score guide](/blog/apple-watch-sleep-score) covers why it can look high after a bad night, how the ranges changed, and what to do when it's missing.

You can choose which score ranges trigger a morning notification in the Watch app under **Sleep > Sleep Score Notifications**. If you only want to hear about bad nights, switch off High and Very High.

How much sleep should the duration part push you toward? The American Academy of Sleep Medicine and Sleep Research Society [consensus statement](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/) says adults should sleep 7 or more hours a night on a regular basis.

## Other overnight data worth turning on

### Vitals

The Vitals app learns your typical overnight range for heart rate, respiratory rate, wrist temperature, blood oxygen and sleep duration. If several metrics fall outside that range on the same night, you get a notification in the morning with possible causes like illness, alcohol, medication or elevation. Per [Apple](https://support.apple.com/en-us/120142), it needs Track Sleep with Apple Watch and Sleep Focus turned on, plus 7 nights of wear to set your baseline. On Series 12 and Ultra 4, [heart rate variability](/blog/apple-watch-hrv) replaces sleep duration, and there's a daytime view for resting heart rate and HRV.

Model notes: wrist temperature needs Series 8 or later or an Ultra. Blood oxygen isn't available on Apple Watch SE, or in Vitals on U.S. watches bought on or after January 18, 2024 with part numbers ending in LW/A or LS/A.

### Sleep apnea notifications

The watch can use its accelerometer to look for breathing disturbances each night and rate them "Elevated" or "Not Elevated." If they're elevated often enough across a 30-day window, you get a notification about possible sleep apnea, along with a PDF you can bring to a doctor. The FDA [cleared the feature](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240929.pdf) in September 2024 for adults 18 and over who haven't been diagnosed with sleep apnea. The clearance also says the feature isn't meant to diagnose sleep apnea, and that **not** getting a notification doesn't mean you don't have it.

Per [Apple's support page](https://support.apple.com/en-us/120031), you need a Series 9 or later, Ultra 2 or later, or SE 3, plus at least 10 nights of wear in a 30-day period. To turn it on, open **Health**, tap **Browse**, then **Heart and Lungs**, and tap **Set Up** under Sleep Apnea Notifications. Availability varies by country.

### Readiness (Series 12 and Ultra 4)

The newest watches add a [Readiness](https://support.apple.com/guide/watch/readiness-flx4gnzby346/watchos) score that combines recent activity, vitals and your Sleep Score. It needs at least 7 nights of sleep data to build a baseline. On older watches, Sleep Score and Vitals cover most of the same ground.

## How accurate is Apple Watch sleep tracking?

Short answer: very good at detecting sleep, less good at noticing when you're awake, decent at stages, and weakest on deep sleep.

**Apple's own numbers.** Apple tested its 2022 algorithm on 299 nights from 166 people who also wore polysomnography (PSG) sensors, the sleep-lab standard. The watch correctly labeled a median 97.9% of sleep epochs as sleep, but only 75% of awake epochs as awake. The most common stage error was deep sleep labeled as Core: 38% of true Deep epochs ended up as Core, and only 62% were labeled Deep.

The 2025 update for watchOS 26 targeted that "quiet wake" problem. On the same validation set, correct Wake labels rose from 70% to 79%, specificity rose to 78.9%, sensitivity dipped slightly to 96.8%, and overall agreement (kappa) went from 0.63 to 0.68. In a separate group of patients undergoing clinical sleep studies, kappa for the new model was 0.66.

**Oura-funded study, 2024.** A [2024 study in *Sensors*](https://www.mdpi.com/1424-8220/24/20/6532) ran one night of PSG on healthy adults wearing an Apple Watch Series 8, an Oura Ring and a Fitbit (the watch recorded usable data for 29 of the 35). The Apple Watch caught 97% of sleep but underestimated deep sleep by 43 minutes and overestimated light sleep by 45. All three devices were close to PSG on total sleep. Oura funded the study, it used the pre-2025 algorithm, and it was one night with healthy sleepers, so treat it as one data point.

**Six wearables compared, 2025.** A Belgian team tested six wrist devices against PSG in [*Sleep Advances*](https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/) (Schyvens et al.), with 62 adults who each wore two to four of them for a night. The Apple Watch Series 8 agreed best with the lab, though "best" was still only moderate:

| Device | Agreement with PSG (kappa) | Awake time correctly spotted |
|---|---|---|
| Apple Watch Series 8 | 0.53 | 52% |
| Fitbit Sense | 0.42 | 49% |
| Fitbit Charge 5 | 0.41 | 48% |
| WHOOP 4.0 | 0.37 | 40% |
| Withings ScanWatch | 0.22 | 31% |
| Garmin Vivosmart 4 | 0.21 | 29% |

A kappa of 1 is perfect agreement, and trained human scorers reach about 0.75 with each other. The watch overestimated total sleep by about 20 minutes and undercounted deep sleep by 25, catching only 51% of true deep sleep. WHOOP caught 70% of it but overcounted deep sleep overall. (See [WHOOP vs Apple Watch](/blog/whoop-vs-apple-watch) for how the two compare across three studies.) The caveats: only 20 Apple Watch nights were usable (another 15 were missing or incomplete), most participants were men, and more than half had some degree of sleep apnea, which tended to lower agreement. The paper also came out before the watchOS 26 retrain.

**All brands pooled, 2026.** A meta-analysis published December 17 in the [*Journal of Sleep Research*](https://doi.org/10.1111/jsr.70546) (Choe et al.) combined 20 studies of consumer wearables, not only Apple Watch. The devices picked up about 57% of true deep sleep and 62% of true REM. They rarely made the opposite mistake: about 90% of the time that wasn't deep sleep was correctly labeled as something else, and the same goes for REM. The authors advise caution in reading one night's stages for an individual. For heart rate, steps, calories and the rest, see [how accurate Apple Watch is by metric](/apple-watch-accuracy).

What this means in practice:

- **Trust duration and timing most.** Those are what the watch does best, and they make up most of the Sleep Score.
- **Read Deep as a trend, not a nightly grade.** A low Deep number on one night is weak evidence. A month-long drop is more interesting.
- **Expect slightly too little Awake.** Quiet wake gets labeled as sleep, so a night you remember as rough may look better on the chart.
- **It's not a diagnosis.** Apple says its sleep stages aren't meant for clinical use. If you're worried about your sleep, talk to a doctor.

## Troubleshooting: no sleep data, missing stages, battery

**No data at all.** Check that Sleep Tracking is on (watch: **Settings > Sleep**), that the watch had at least 30% charge, and that you wore it for at least an hour asleep. Turn on Charging Reminders. If the battery dies overnight, nothing gets recorded.

**Asleep, but no stages.** Sessions shorter than three hours, like most naps, only get asleep or awake labels.

**Duplicate or odd nights.** If a third-party sleep app or another wearable also writes sleep to Health, sources can overlap. In Health, open **Browse > Sleep**, scroll to **Data Sources & Access**, tap **Edit** and drag your preferred source to the top. Per [Apple](https://support.apple.com/en-us/108779), the top source wins when several write the same data type. Newly added apps go to the top automatically.

**Battery anxiety.** Top up while you get ready for bed. Apple rates Series 12 and Ultra 4 for up to 10 hours of sleep tracking from a five-minute fast charge.

## Going further: export your sleep data and ask an AI about it

The Health app shows one night or a six-month bar chart well. It can't answer "do I sleep worse after late workouts?" For that, you need the raw data somewhere you can query it.

The simplest route is an export. Our [export guide](/blog/export-apple-health-data) shows how to pull sleep out, and our free [Apple Health export to CSV converter](/tools/apple-health-export-to-csv) runs in your browser and gives you a `SleepAnalysis.csv` without uploading anything. Each row is one stage segment, so you'll want to group by night before you chart anything.

Then ask an assistant a specific question:

- "Using this sleep data, show my average time asleep per week for the last 3 months. Group sessions by the date I woke up and count only one source per night."
- "Compare my sleep on nights before workdays vs weekends: time asleep, bedtime and number of awake segments."
- "My deep sleep looks low. Given that Apple Watch tends to under-count deep sleep, is there a real trend over the last 60 nights, or is it noise?"

A good answer to the last one mentions the measurement limits above instead of declaring something wrong. For more prompts and pitfalls, see [Apple Health AI: how to analyze your data](/blog/apple-health-ai). If you use Claude or ChatGPT, our setup guides for [Claude](/blog/connect-apple-health-to-claude) and [ChatGPT](/blog/connect-apple-health-to-chatgpt) cover the native health integrations and where they're available.

### Where Health MCP fits (our app)

Disclosure: we make Health MCP. It's a free iOS app (iOS 18+) that syncs Apple Health, sleep stages included, to a local MCP server on your computer. The data is encrypted on your iPhone with a key only you hold. It works with local MCP clients like Claude Desktop, Claude Code and Codex CLI, not with ChatGPT on the web or mobile. Setup steps are on [/connect](/connect), and the [privacy page](/privacy) explains what we can and can't see. Keep in mind that whatever your assistant reads still goes to your model provider.

## FAQ

### Why is my deep sleep so low on Apple Watch?

It may not be. In Apple's validation data, the 2022 algorithm labeled 38% of true deep sleep as Core, a 2024 Oura-funded study found the watch under-counted deep sleep by 43 minutes, and a 2025 six-device study put the gap at 25. Watch the trend over weeks, not one night.

### What's a good Sleep Score?

Apple labels 81 to 95 as High and 96 or more as Very High. Since half the score is duration and 30 points are bedtime consistency, the most reliable ways to raise it are sleeping longer and going to bed at a steadier time.

### Can Apple Watch detect sleep apnea?

It can notify you of signs of possible moderate to severe sleep apnea on Series 9 or later, Ultra 2 or later, and SE 3. It's FDA-cleared as a notification feature for adults without a diagnosis. It doesn't diagnose sleep apnea, and no notification doesn't rule it out.

*Hero photo: "Black Apple Watch on my wrist" by Jonathan Cutrer, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Black_Apple_Watch_on_my_wrist_-jcutrer_(35908678402).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped.*
