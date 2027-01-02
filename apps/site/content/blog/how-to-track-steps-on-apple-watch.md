---
title: How to Track Steps on Apple Watch (and How Accurate It Is)
description: Apple Watch counts steps automatically. Where to find them, how to put steps on your watch face, how accurate studies say they are, and why totals differ.
date: 2026-12-29
cluster: watch-data
author: Iddo Gino
image: /blog/img/how-to-track-steps-on-apple-watch.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Person adjusting an Apple Watch with a white sport band on their wrist, with large blue digits showing the time
---

Yes, Apple Watch tracks steps. It counts them automatically whenever you wear it, with nothing to switch on. To see today's total, open the **Activity** app on the watch and turn the Digital Crown until you're past the rings. On your iPhone, the same number is in the Fitness app under **Step Count** and in the Health app under **Steps**.

It's also a decent counter. A 2025 meta-analysis of Apple Watch research (56 studies, with 51 step comparisons) put the average step error at about 8%. The big misses come from specific situations: pushing a stroller, using a walker, or walking very slowly.

Below: every place to find your steps, how to get them on your watch face (this changed in September 2026), what the accuracy studies found, and why your watch and phone disagree.

## How to see your steps on Apple Watch

1. Press the Digital Crown and open the **Activity** app (the three rings).
2. Turn the Digital Crown to scroll past Move, Exercise and Stand.
3. Keep going until you reach your total steps, total distance and flights climbed.

That's the whole procedure, and it's the same one in [Apple's user guide](https://support.apple.com/guide/watch/track-daily-activity-apd3bf6d85a6/watchos). Steps sit low on the screen because no ring measures them. Move counts active calories, Exercise counts brisk minutes, and Stand counts hours in which you got up and moved. You can walk 9,000 slow steps and still have an open Exercise ring.

That total is for today. To see steps for a specific earlier date, use your iPhone.

## How to put steps on your watch face

This depends on which watch you own.

**Apple Watch Series 12 and Ultra 4** have a built-in Steps complication that updates in real time. Apple says the S11 chip is what makes it possible on both [Series 12](https://www.apple.com/newsroom/2026/09/introducing-apple-watch-series-12-with-the-all-new-health-sensing-system/) and [Ultra 4](https://www.apple.com/newsroom/2026/09/apple-unveils-apple-watch-ultra-4/). To add it:

1. Touch and hold the watch face, then tap **Edit**.
2. Swipe left to the last screen, where the complications are.
3. Tap a slot, then turn the Digital Crown to the Activity options and choose the steps one. [Tom's Guide](https://www.tomsguide.com/wellness/smartwatches/how-to-add-apples-new-dynamic-step-count-widget-to-your-apple-watch), which added it through the Face Gallery in the iPhone's Watch app, found it under Activity as **Daily Steps** on the Siri Modular face.
4. Press the Digital Crown to save.

If you don't see it, try another face or a different slot. You can also add a step count widget to the Smart Stack on these two models, [according to Lifehacker](https://au.lifehacker.com/apple/120123/10-hacks-every-watchos-27-user-should-know).

**Every older model**, including Series 11 and Ultra 3, has no Apple-made steps complication, even on watchOS 27. You'll need a third-party app that offers one, such as Pedometer++. The closest built-in shortcut is the Activity complication: tap it, then scroll down to your steps.

## How to see steps on your iPhone

**In the Fitness app:** open Fitness, tap **Summary**, then tap **Step Count** for your step history. To see one particular day, tap the Activity rings, tap the calendar and pick a date. If the Step Count card is missing, scroll down, tap **Edit Summary** and add it ([Apple's guide](https://support.apple.com/guide/iphone/see-your-activity-summary-iph4c34a8a95/ios)).

**In the Health app:** open Health, tap **Browse**, then **Activity**, then **Steps**. On an iPhone with Apple Intelligence running iOS 27.3 or later, the category is called **Movement** instead. This is the best view for history, since you can switch to weekly, monthly and yearly charts. Scroll down and tap **Add to Pinned** to keep it within reach.

Your iPhone counts steps by itself too, using its own motion sensors, so you'll have step data from any day you carried the phone, watch or no watch.

## How does Apple Watch count steps?

It reads the motion of your wrist. An accelerometer picks up acceleration in three directions, and Apple's [2024 white paper](https://www.apple.com/health/pdf/Heart_Rate_Calorimetry_Activity_on_Apple_Watch_November_2024.pdf) names it as the sensor behind "motion-based features such as steps." A low-power motion coprocessor runs the counting all day so the main chip can sleep.

GPS isn't what counts your steps. It helps with something related, though: the watch uses outdoor walks and runs to learn your stride length, which it then uses to estimate **distance** when GPS is weak or unavailable.

That design explains most of what goes wrong. The watch never sees your feet. If your legs are moving and your wrist isn't, it has much less to work with.

## How accurate are Apple Watch steps?

Good in ordinary walking, weaker at the edges. Here's what the published research shows.

| Study | Watch | How it was tested | Result |
|---|---|---|---|
| [Choe & Kang, Physiol Meas](https://iopscience.iop.org/article/10.1088/1361-6579/adca82) (2025) | Many models | Meta-analysis of 56 studies of calories, heart rate and steps; 51 step comparisons | Average error [8.17%](https://olemiss.edu/news/2025/06/apple-watch-accuracy-study/index.html); bias of 1.83 steps per minute too few |
| [Veerabhadrappa et al., J Gen Intern Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC5975150/) (2018) | Not specified | 71 adults on a treadmill, counted from video | Average error within 3.4% at each of four speeds from 1.9 to 5.2 mph |
| [Hong et al., Sensors](https://pmc.ncbi.nlm.nih.gov/articles/PMC11281039/) (2024) | Series 6 | 36 adults, 24 hours of normal life, against a thigh sensor | Average error 6.4% |
| [Miwa et al., PLOS One](https://pmc.ncbi.nlm.nih.gov/articles/PMC12928483/) (2026) | Series 6 | 21 office workers, 3 weeks, against a hip sensor | Daily mean 2.1% higher (7,788 vs 7,626 steps) |
| [Spartano et al., Framingham Heart Study](https://pmc.ncbi.nlm.nih.gov/articles/PMC11306942/) (2024) | Original Apple Watch | 523 adults at home, against a hip sensor | 499 fewer steps per day on average; only 30% of days within 15% |
| [Özel et al., PeerJ](https://pmc.ncbi.nlm.nih.gov/articles/PMC13091583/) (2026) | Series 8 | 42 adults aged 51 to 80, hand-counted | +1.9% walking normally; 36.4% too few with a rolling walker |

Two patterns stand out.

**Averages look better than individual days.** In the PLOS One study the watch and the hip sensor were almost level over three weeks. In the Framingham data the averages were only 499 steps apart, yet single days could differ by thousands. Part of that is wear time, since people didn't always have both devices on for the same hours, and it was the first-generation watch. But even in hours when both were worn, only 27% of the counts were within 15% of each other. It's a good reason to trust your monthly average more than Tuesday's total.

**The evidence is thinner than it looks for new watches.** Every study in the table that names a single model used Series 8 or older. A stricter [2026 review in npj Digital Medicine](https://www.nature.com/articles/s41746-025-02238-1) accepted only three step studies, all on the earliest models, and rated step accuracy "moderate."

### Is the Series 12 more accurate?

Apple says so. It rebuilt the pedometer model for Series 12 and Ultra 4 and calls the result the most accurate step tracking of any smartwatch. The support for that is a footnote: a 1,000-step test, run by Apple and checked against video, compared with what Apple calls "industry-leading smartwatches" on sale as of July 2026. It doesn't name them. Apple didn't publish error figures in the announcement, and we haven't found an independent validation yet. It may well be better. For now it's a manufacturer's claim.

## When Apple Watch miscounts your steps

**It counts too few when your hand is still.**

- **Strollers and shopping carts.** A small [2023 conference abstract](https://digitalcommons.wku.edu/ijesab/vol16/iss1/327) (12 people) tested six wrist devices, including Apple Watch Series 3 and 6. Every one undercounted with a shopping cart, by about 24% to 94%. A [2020 study](https://doi.org/10.1123/jmpb.2019-0055) that included Series 4 also found the biggest errors when hands were fixed to something touching the floor. Holding groceries or a doll mattered much less.
- **Walkers and crutches.** The PeerJ study found 36.4% of steps missed with a rolling walker and 9.5% with a forearm crutch. If you're tracking recovery after surgery, don't read a low count on a walker as low activity. A waist-worn pedometer stayed within about 5% in the same walking-aid tests, but it did worse than the watch at 1 mph, missing 44.8% of steps. (The volunteers could all walk unaided, so real patients may differ.)
- **Very slow walking.** At 1 mph on a treadmill, the same study found 16.3% of steps missed. At 2 mph the average error was close to zero, and at 3 mph it was about 7% too few.

**It can count extra when your hands are busy.** Some wrist trackers log steps while you fold laundry, as [a 2016 study](https://pubmed.ncbi.nlm.nih.gov/27183123/) of Fitbit, Garmin and Jawbone bands showed. We haven't found a good published figure for Apple Watch, and the npj review points out that none of the step studies it included tested seated arm movements.

## How to get a more accurate step count

- **Let your watch arm swing.** Apple gives [the same advice](https://support.apple.com/en-us/105002) for earning Exercise credit: hold the leash in your other hand.
- **With a stroller or cart, free the watch hand** when it's safe. Starting an Outdoor Walk workout lets the watch use heart rate and GPS for Exercise credit. Apple doesn't say it fixes the step count.
- **Keep your iPhone in your pocket** when you push something. It can catch steps your wrist misses. If your watch ranks higher in Health's source list, though, Health may still use the watch's lower count for that stretch.
- **Wear the watch all day,** snug, on top of your wrist. Steps you take while it's charging only count if your phone is on you.
- **Calibrate for distance.** A 20-minute outdoor walk at your normal pace teaches the watch your stride ([how to do it](https://support.apple.com/en-us/105048)). Apple lists distance, pace and calories as what improves, not steps.
- **Test it.** Count 200 steps in your head on a normal walk and compare. It takes two minutes and tells you more about your wrist than any study.

## Why your iPhone and Apple Watch show different steps

They're two separate counters. The watch counts when it's on your wrist and the phone counts when it's on you, so any gap in either one makes the totals drift apart.

Phones usually come out lower, because people put them down. In a [2019 study](https://mhealth.jmir.org/2019/1/e10418/) of 54 iPhone owners, the phone recorded 12% fewer steps than a waist pedometer. The gap was about 900 steps a day for people who almost always carried their phone and about 3,000 for those who seldom did, though only four people were in that last group.

**Does Apple Health count steps twice?** Not by design. When two sources cover the same data, Health uses a priority order instead of adding them up. The default, from [Apple's support page](https://support.apple.com/en-us/108779):

1. Data you enter by hand
2. Data from your iPhone, iPad and Apple Watch
3. Data from apps and Bluetooth devices

There's a catch: a newly added app or device goes to the **top** of the list automatically. So a step app you installed last week can outrank your watch. If your totals suddenly changed, check here first:

1. Open Health and go to **Browse > Activity > Steps** (or **Movement > Steps**).
2. Scroll down and tap **Data Sources & Access**.
3. Tap **Edit**, then drag your Apple Watch to the top.
4. Untick any third-party source you don't want counted, then tap **Done**.

## Apple Watch not counting steps? Check these

1. **Fitness Tracking is off.** In Health, tap your profile (on iOS 27.3 with Apple Intelligence it's under Browse), then **Devices**, your watch, **Privacy Settings**, and turn on **Fitness Tracking**.
2. **Wheelchair mode is on.** With that setting, Apple counts pushes instead of steps. In the Watch app, go to **Health > Health Details > Edit > Wheelchair**.
3. **Another source has priority.** See the section above.
4. **The watch hasn't synced.** If the watch shows more steps than the phone, bring them close together and give it a few minutes.

## How many steps should you aim for?

10,000 is a round number, not a threshold. A [2025 meta-analysis in The Lancet Public Health](https://www.thelancet.com/journals/lanpub/article/PIIS2468-2667(25)00164-1/fulltext) found that 7,000 steps a day was associated with a 47% lower risk of death from any cause than 2,000 steps. For several outcomes the curve began to flatten somewhere around 5,000 to 7,000. These are observational studies, so they show a link and can't prove the steps caused it.

An 8% error doesn't change much at that scale. At the average error, a true 7,000 would read as about 6,440 or 7,560. Single days can miss by more, so judge yourself on your weekly or monthly average.

## Ask better questions of your step data

Daily totals get more useful next to everything else your watch records. A few to try:

- "What's my average step count by day of the week over the last six months?"
- "Do I sleep longer on days I walk more than 8,000 steps?"
- "When did my monthly average change, and did my resting heart rate move with it?"

The Health app won't answer those directly. You can [export your data](/blog/export-apple-health-data) and work in a spreadsheet, with one warning: the raw file contains overlapping iPhone and Apple Watch records, so adding up every row **will** double count. Filter to one source first. Or you can [use an AI assistant](/blog/apple-health-ai), and ask it for daily totals rather than sums of raw samples.

Disclosure: we make [Health MCP](/connect), a free iPhone app that syncs Apple Health data, including daily steps, to AI assistants such as Claude Desktop and Claude Code. It's end-to-end encrypted with a key only you hold ([how that works](/privacy)).

## FAQ

### Does Apple Watch count steps without an iPhone?

Yes. The watch counts with its own sensors and syncs to your phone later.

### Can I set a step goal on Apple Watch?

Not as a ring. The ring goals cover Move, Exercise and Stand. For a daily step target with progress, use a third-party step app.

### Does Apple Watch count treadmill steps?

Yes, as long as your arm swings. If you hold the handrails, expect it to undercount, for the same reason it does with a stroller.

### Are Apple Health steps accurate?

As accurate as the source behind them. Studies put Apple Watch's average error at roughly 6 to 8%, but a single day can be off by much more. With only an iPhone, the count is fine while you're carrying it and misses everything you walk without it.

### Is Apple Watch more accurate than Fitbit for steps?

In the 2026 PLOS One study, Apple Watch Series 6 read 2% above a hip sensor and Fitbit Sense read 18% above it. That's one study, with about 20 people per device and 2020 hardware, so don't treat it as a ranking of current models.

For the watch's other numbers, see our [Apple Watch accuracy overview](/apple-watch-accuracy) and our guides to [calorie accuracy](/blog/how-accurate-is-apple-watch-calorie-tracking), [VO2 max](/blog/apple-watch-vo2-max) and [sleep tracking](/blog/how-to-track-sleep-on-apple-watch).

*Hero photo: "Smart watch" by energepic.com, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Smart_watch.jpg), CC0, cropped.*
