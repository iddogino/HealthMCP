---
title: Apple Watch Sleep Score: What It Means, How It Works
description: How Apple Watch calculates your sleep score, what a good score is, the average (about 75), why it can look high after a bad night, and missing-score fixes.
date: 2026-12-30
cluster: watch-data
author: Iddo Gino
image: /blog/img/apple-watch-sleep-score.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Apple Watch with a blue sport band lying on a wooden table with its screen off
---

Your Apple Watch sleep score is a number from 0 to 100 that rates last night's sleep. It's the sum of three parts: how long you slept (up to 50 points), how closely your bedtime matched your last 13 nights (up to 30), and how much you were awake during the night (up to 20). A score of 81 to 95 counts as High, and 96 or above is Very High. The average in a large U.S. study was about 75.

Notice what isn't on that list. Deep and REM sleep have no points of their own, and neither does heart rate. That explains a lot of the "how did I get a 90 after *that* night?" confusion, and it's also the key to using the number well.

## Where to find your sleep score

**On the watch:** open the **Sleep** app. Your score is there after you wake up. Tap the info button for the breakdown.

**On the iPhone:** open **Health**, tap **Browse**, tap **Sleep**, then tap **Sleep Score**. The info icon there explains how it was calculated. This is also where you can look back over time.

You can also put the score on a watch face as a complication or see it in the Smart Stack, [according to Apple](https://www.apple.com/newsroom/2025/09/apple-debuts-apple-watch-series-11-featuring-groundbreaking-health-insights/). And since the 27.3 updates in December 2026, you can [ask Siri](https://www.apple.com/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/) for your average sleep score if your device supports Siri AI, which is still in beta, limited to certain languages and not available on iPhone or Apple Watch in the EU.

You don't need a new watch. Sleep score arrived with watchOS 26 in September 2025 and works on Apple Watch Series 6 or later, SE (2nd generation) or later, and every Ultra, paired with an iPhone 11 or later on iOS 26 or later. If you haven't set up tracking yet, start with our [sleep tracking guide](/blog/how-to-track-sleep-on-apple-watch).

## How is the Apple Watch sleep score calculated?

Apple publishes the three parts and their maximum points in its [user guide](https://support.apple.com/guide/watch/view-your-sleep-score-apded441a669/watchos):

| Part | Max points | What it looks at |
|---|---|---|
| Duration | 50 | Estimated time asleep |
| Bedtime consistency | 30 | When you fell asleep, compared with the last 13 nights |
| Interruptions | 20 | How often you woke up and how long you stayed awake |

Here's a real one. When [AppleInsider](https://appleinsider.com/articles/25/09/12/how-sleep-score-works-on-apple-watch-with-watchos-26) tried the feature in 2025, one night came out as 40 of 50 for duration, 30 of 30 for bedtime and 14 of 20 for interruptions. That adds up to 84.

### Duration: half the score

This is time asleep, not time in bed. Apple doesn't say how many hours earn the full 50. It does say the scoring is informed by guidance from the American Academy of Sleep Medicine, the National Sleep Foundation and the World Sleep Society. The first of those, together with the Sleep Research Society, [recommends](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/) 7 or more hours a night for adults.

### Bedtime: your own pattern, not your schedule

This part trips people up. Some guides say you earn it by going to bed at the time you set in the Health app. Apple's documentation says something else: it compares when you *fell asleep* with your last 13 nights.

So a steady 1 a.m. sleeper can do well here. Someone who usually drops off at 10:30 and stays up until 1 once will lose points, even if they sleep in the next morning.

### Interruptions: the smallest part

Up to 20 points, based on the number of times you woke and the time you spent awake. As you'll see below, spotting quiet wakefulness is a weak point for the watch.

### Do deep and REM sleep count?

Apple's own pages don't quite agree. The user guide and [support article](https://support.apple.com/en-us/108906) list only the three parts above, and those already add up to 100. But Apple's [Health page](https://www.apple.com/health/) names time spent in each sleep stage among the factors that sleep score "analyzes."

Outsiders who have tried to work out the formula disagree too. [One reviewer](https://the5krunner.com/2025/10/06/how-apple-watchs-sleep-score-is-calculated-all-you-need-to-know-to-improve-sleep-health/) says low deep and low REM each cost 5 points inside the duration part. [A GitHub user](https://gist.github.com/MulletBoy/5025c85c276bb70854879ea5e57153dd) who fitted a formula to 14 of their own nights saw no sign that stages mattered. Neither is confirmed by Apple.

The safe reading: if stages matter, they matter inside the 50 duration points, and Apple hasn't said how. Don't chase deep sleep minutes to raise your score.

## What is a good sleep score on Apple Watch?

| Label | Score today | Score before watchOS 26.2 |
|---|---|---|
| Very High (was "Excellent") | 96 to 100 | 90 to 100 |
| High | 81 to 95 | 70 to 89 |
| OK | 61 to 80 | 50 to 69 |
| Low | 41 to 60 | 30 to 49 |
| Very Low | 0 to 40 | 0 to 29 |

Apple [raised the cutoffs](https://9to5mac.com/2025/12/12/watchos-26-2-available-now-for-apple-watch-heres-whats-new/) in December 2025 with watchOS 26.2. The three parts stayed the same. Plenty of articles and screenshots still show the old ones, so a 75 that was "High" in October 2025 is "OK" today.

By Apple's labels, anything from 81 up is good. The typical score is lower.

### What's the average Apple Watch sleep score?

About 74.7, which is in the OK band. That comes from the [Apple Health Study](https://applehealthstudy.bwh.harvard.edu/sleep-health-insights-2026/), run by Brigham and Women's Hospital with Apple, which in October 2026 reported on more than 52,000 U.S. participants and 13 million nights. Vermont came top of the state averages at 77.0. These are volunteers who chose to join a health study, so they may not match Apple Watch owners as a whole.

### Can you compare it with Oura, Fitbit or Garmin?

Not really. All of them score out of 100, but each uses its own recipe. A [Stuff reviewer](https://www.stuff.tv/features/your-apple-watchs-sleep-scores-are-higher-than-other-fitness-trackers-heres-why-thats-not-a-problem/) comparing several trackers reported seven-day averages of 93 on Apple Watch, 88 on both Oura and Ultrahuman, and 85 on Eight Sleep in August 2026. One person's week proves nothing about the devices in general, but it shows why an Apple 90 and an Oura 90 aren't the same grade.

## Why is my sleep score high when I slept badly?

Two reasons. The first is the recipe. Go to sleep at your usual time and stay asleep for a normal number of hours, and you've banked most of the 80 points that come from duration and bedtime. Stress, alcohol, a fever or a racing heart don't enter the published formula. The separate **Vitals** app can show whether your overnight heart rate, breathing rate or wrist temperature (Series 8 or later, or Ultra) was outside your usual range, once you've worn the watch for 7 nights with Sleep Focus on. It [isn't meant for medical use](https://support.apple.com/en-us/120142), so if you feel unwell, go by your symptoms.

The second is measurement. Your watch often can't tell that you're lying still but awake.

A study [published on December 24, 2026](https://doi.org/10.1093/sleep/zsag327) in the journal *SLEEP* shows how much that matters. Researchers in Austria had 18 young adults sleep at home for up to five nights with lab-style sleep sensors attached, wearing consumer trackers at the same time, including an Apple Watch Series 9. Compared with the sensors, the watch:

- correctly flagged only about 44% of the time people were awake,
- overestimated total sleep by 56 minutes a night on average,
- recorded about 40 minutes of deep sleep a night when the true average was 80.

Read that second line again next to the scoring table. Duration is worth half the score, and in this study the watch tended to credit people with more sleep than they got. Missed awakenings could protect interruption points too, though on average the watch undercounted time awake after falling asleep by only a few minutes here.

Other research found a smaller gap. A [2025 lab study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/) put the Series 8's overestimate at about 20 minutes a night.

Some caveats. The watches ran watchOS 10.5, before Apple [retrained its sleep model](https://www.apple.com/health/pdf/Estimating_Sleep_Stages_from_Apple_Watch_Oct_2025.pdf) in 2025 to catch more quiet wakefulness, so current software may do better. The group was small. Two of the five nights were deliberately altered (one cut short and interrupted, one extended), and errors in totals like sleep time grew on nights with more wakefulness. And two of the authors, including the lead author, have ties to the company behind the algorithm that scored best, according to the [preprint's disclosures](https://www.researchsquare.com/article/rs-8419739/v1). None of this makes the score useless, but it does mean a rough night can look better on your wrist than it felt.

## Why is my sleep score low after eight hours?

Check the bedtime part first, since it has nothing to do with how long you slept. Open the breakdown and see which of the three lost points:

- **Bedtime is low:** you fell asleep well off your recent pattern. Late nights, shift changes and weekends all do this.
- **Interruptions are low:** the watch saw several awakenings or a long one. If you don't remember any, check the fit, because a loose band can register extra movement.
- **Duration is low:** time in bed isn't time asleep. Eight hours in bed can easily be under seven asleep.

One late night can knock your bedtime points without meaning you're in worse shape. If you slept in to make up for a short week, that isn't a failure either. The National Sleep Foundation's [expert panel](https://pubmed.ncbi.nlm.nih.gov/37684151/) says regular sleep times matter for health, but also that weekend catch-up sleep may help when you've been short during the week.

## How to improve your sleep score

There are only three levers, so start with the one costing you most.

1. **Fall asleep at about the same time.** This is worth up to 30 points and doesn't require extra hours, only regular ones. Wind Down reminders in the Health app can help.
2. **Sleep longer.** If your average is under seven hours, this is where the most points are.
3. **Cut what wakes you.** Look at noise, light, room temperature and late drinks before you worry about the number itself.

There's decent reason to care about the first one beyond the score. In [a study of 60,977 middle-aged and older UK adults](https://academic.oup.com/sleep/article/47/1/zsad253/7280269), sleep regularity predicted the risk of death better than sleep duration did. It's an association, not proof that moving your bedtime changes your risk, and it used a different regularity measure from Apple's.

What not to do: lie still to avoid "interruptions," or turn down a nap you need because of a number. The score is there to serve your sleep.

## Sleep score not showing? Check these

1. **Software:** the watch needs watchOS 26 or later and the iPhone iOS 26 or later.
2. **Tracking:** on the watch, open **Settings > Sleep** and make sure **Sleep Tracking** is on.
3. **Battery:** charge to at least 30% before bed. If the watch dies overnight, it stops recording.
4. **Wear time:** Apple asks for at least one hour of wear while you sleep.
5. **Where you're looking:** the stages chart and the score are separate views. In Health, tap **Browse**, then **Sleep**, then **Sleep Score**.

Apple doesn't explain how naps or split sleep affect the score. It describes the score as based on the previous night's sleep, so don't count on an afternoon nap to raise it.

## Can you export your sleep score, or let an AI read it?

Not directly. We checked Apple's [developer documentation](https://developer.apple.com/documentation/healthkit/data-types) on December 30, 2026, and HealthKit, the system apps use to read Health data, has no sleep score type. Third-party apps can't read Apple's number, which is why their own sleep scores differ from it.

What they *can* read is the raw material: every asleep, awake, Core, Deep and REM segment with its start and end time. That's enough to look at the same three things yourself. You can [export your Health data](/blog/export-apple-health-data) or [connect an AI assistant](/blog/apple-health-ai), then ask:

- "For the last 60 nights, list when I fell asleep, how long I slept and how long I was awake. Use one source per night."
- "How far was each night's sleep onset from the average of the 13 nights before it? Which weekdays are worst?"
- "Which changed more over the past three months: my sleep duration or my bedtime consistency?"

If an assistant offers to calculate your "Apple sleep score," treat the result as a guess. Apple hasn't published the full formula.

Disclosure: we make [Health MCP](/connect), a free iPhone app that syncs Apple Health data, including sleep stages, to AI assistants such as Claude Desktop and Claude Code. It can't see Apple's sleep score either. Your data is end-to-end encrypted with a key only you hold ([how that works](/privacy)). Whatever your assistant reads still goes to its model provider.

## Sleep score vs Readiness

Readiness is a separate 0 to 10 score on Apple Watch Series 12 and Ultra 4. It combines your recent activity, your vitals and your sleep score to suggest how hard to push today. [Apple says](https://support.apple.com/en-us/128112) a low sleep score can pull Readiness down, and a high or improving one can raise it. If you have an older watch, you still get sleep score and Vitals, just not the combined number.

## FAQ

### Is the Apple Watch sleep score accurate?

The points are simple arithmetic; the inputs are estimates. Your watch is good at noticing sleep and weaker at noticing when you're awake, so scores can run high after restless nights. We found no published study that tests Apple's score itself against how people slept or felt.

### Is 80 a good sleep score on Apple Watch?

It's the top of "OK," one point below "High," and above the 74.7 average in the Apple Health Study. If 80 is normal for you and you feel rested, there's nothing to fix.

### Does Apple Watch give a sleep score without a sleep schedule?

Apple doesn't list a schedule as a requirement. You need Track Sleep with Apple Watch turned on and enough wear time. The bedtime part uses when you actually fell asleep, not the schedule you set.

### Can a sleep score detect sleep apnea?

No. Apple Watch has a separate sleep apnea notification feature, and neither it nor a high score rules the condition out. If you snore heavily, stop breathing in your sleep or feel exhausted despite enough hours in bed, talk to a doctor whatever the score says.

For the watch's other numbers, see our guides to [sleep stages](/blog/how-to-track-sleep-on-apple-watch), [HRV](/blog/apple-watch-hrv) and [VO2 max](/blog/apple-watch-vo2-max).

*Hero photo: "Apple Smartwatch Switched Off" by [Forth With Life](https://www.forthwithlife.co.uk), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apple_Smartwatch_Switched_Off_(36013570584).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped.*
