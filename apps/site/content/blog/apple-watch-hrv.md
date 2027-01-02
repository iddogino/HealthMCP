---
title: Apple Watch HRV: What It Measures and How to Read It
description: Apple Watch measures HRV as SDNN from short readings while you're still. What that means, typical values, how accurate it is, and how to read the trend.
date: 2026-12-23
cluster: watch-data
author: Iddo Gino
image: /blog/img/apple-watch-hrv.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Apple Watch in a light aluminum case with a sport band on a wrist, its screen showing a small progress indicator
---

Yes, Apple Watch measures heart rate variability (HRV), and it does it on its own. Every few hours, when you're sitting or lying still, the optical sensor records about a minute of heartbeats and saves the variation between them as **SDNN**, in milliseconds. You'll find the readings in the Health app under **Browse → Heart → Heart Rate Variability**. Apple Watch Series 12 and Ultra 4 add a separate Recovery HRV, sampled far more often and calculated differently.

The catch: a single reading tells you very little. It swings with time of day, posture, breathing and last night's choices, and one independent study found individual readings off by about 20 ms on average versus a chest strap. The trend over weeks is the useful part. Below: what the watch computes, why it doesn't match WHOOP or Oura, typical values, accuracy, and how to read it without overreacting.

## What HRV is

Your heart doesn't beat like a metronome. At 60 beats per minute, one gap might be 0.95 seconds and the next 1.08. HRV measures that variation.

The variation comes largely from your autonomic nervous system. The "rest and digest" (parasympathetic) side slows the heart and lets the gaps vary more from beat to beat, especially as you breathe in and out. The "fight or flight" (sympathetic) side speeds the heart and makes the rhythm steadier. So, compared against your own baseline, higher HRV generally goes with rest and recovery, and lower HRV with stress, illness, poor sleep or hard training. Apple puts it the same way in its [Series 12 announcement](https://www.apple.com/newsroom/2026/09/introducing-apple-watch-series-12-with-the-all-new-health-sensing-system/): higher variability is "generally associated with better overall recovery," and lower variability is "an indicator of stress."

HRV also drops with age and varies a lot between healthy people, which is why comparing your number with a friend's says almost nothing.

## SDNN vs RMSSD: why your Apple number doesn't match WHOOP or Oura

There are many ways to turn a list of beat-to-beat gaps into one number. Two are common in wearables:

- **SDNN** is the standard deviation of all the normal beat-to-beat intervals in the recording. It picks up both fast, breath-to-breath changes and slower drifts in heart rate. This is what Apple uses: HealthKit's [heartRateVariabilitySDNN](https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn) type is defined as "the standard deviation of the inter-beat (RR) intervals between normal heartbeats," recorded automatically on Apple Watch. Apple's [technical paper](https://www.apple.com/health/pdf/Heart_Rate_Calorimetry_Activity_on_Apple_Watch_November_2024.pdf) adds that the watch tries to reject extra (ectopic) beats before calculating it.
- **RMSSD** is the root mean square of the differences between successive beats. It mostly reflects the fast, parasympathetic part. WHOOP [calculates RMSSD](https://www.whoop.com/us/en/thelocker/heart-rate-variability-hrv/) during your deepest sleep, and Oura's app reports RMSSD from five-minute samples taken overnight.

Because they measure different things, often at different times of day, the two numbers aren't interchangeable. A 45 ms SDNN on your Apple Watch and a 70 ms RMSSD on a WHOOP strap can both be normal for the same person. WHOOP's own [Apple Health help page](https://support.whoop.com/s/article/Apple-Health-Integration?language=en_US) gives this as the reason it doesn't write HRV into Apple Health at all.

**The Series 12 exception.** iOS 27 added a separate [RMSSD type](https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilityrmssd) to HealthKit, and Apple told DC Rainmaker in his [Ultra 4 review](https://www.dcrainmaker.com/2026/09/apple-watch-ultra-4-in-depth-review.html) that Recovery HRV and the HRV shown in Vitals use RMSSD, averaged across your sleep for the nightly value. The long-standing Heart Rate Variability readings stay SDNN. So on a Series 12 or Ultra 4 you have two HRV numbers on different scales. Don't compare Recovery HRV with your older SDNN history.

The length of the recording matters too. Apple's readings are short: in the Apple Heart and Movement Study, each Apple Watch HRV value was SDNN computed over a **1-minute recording** ([Truslow et al., npj Cardiovascular Health, 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13463038/)). The HRV norms you see in cardiology papers usually come from 24-hour ECG recordings, and short-term values correlate poorly with those, so don't hold a one-minute wrist reading up against a 24-hour table.

## When Apple Watch measures HRV

According to Apple's [technical paper on heart rate](https://www.apple.com/health/pdf/Heart_Rate_Calorimetry_Activity_on_Apple_Watch_November_2024.pdf), a "tachogram" algorithm records the time between heartbeats while you're still, in the background and during a **Breathe** session in the Mindfulness app. HRV readings, irregular rhythm notifications and AFib History are all built on these recordings. In practice:

- **On most Apple Watch models**, Apple says the watch tries for a background reading every four hours by default, every two hours if irregular rhythm notifications are on, and every 15 minutes if AFib History is on. It only records when you're still enough, so you won't get one while walking around, and sleep is a common time for them.
- **On Series 12 and Ultra 4**, the new sensor hardware measures HRV "up to 24 times more often," per Apple. These models show two variants. **Recovery HRV** (RMSSD, per Apple's comments to reviewers) is meant for day-to-day signals of stress and recovery. **Overall HRV** is meant for broader health trends. Per Apple's [support page](https://support.apple.com/en-us/120277), HRV is still sampled only while you're still, so your count depends on how active you are.
- **On demand:** a Breathe session in the Mindfulness app (1 to 5 minutes) usually adds a reading. It runs high, as explained below.

There's no dedicated HRV switch. Background readings need the watch on your wrist with Heart Rate and Wrist Detection on, and they stop while Low Power Mode is on.

## Where to find your HRV

**On iPhone:** open the **Health** app, tap **Browse**, then **Heart**, then **Heart Rate Variability**. On an iPhone with Apple Intelligence running iOS 27.3 or later, the category is called **Heart and Lungs**. Use the D, W, M, 6M and Y tabs to change the range, and tap **Show All Data** to see every individual reading with its timestamp. Tap **Add to Pinned** to keep it in your Pinned list.

**On Series 12 and Ultra 4:**

- **Heart Rate app:** turn the Digital Crown to reach Recovery HRV.
- **Vitals app:** HRV joins the overnight vitals (it takes the place of sleep duration, and it's the RMSSD-based recovery value, so it isn't on the same scale as your SDNN readings), and there's a new daytime view with resting heart rate and HRV. Per [Apple](https://support.apple.com/en-us/120142), the Vitals app needs sleep tracking with Sleep Focus on and 7 nights of wear to learn your typical range. If several metrics fall outside it on the same night, you get a notification in the morning.
- **Readiness:** the new 0 to 10 readiness score uses your vitals, sleep score, recent activity and training load, and gives a recommendation such as Recover or Go for it.

## What's a normal HRV on Apple Watch?

Apple doesn't publish a target range. It frames HRV against your own baseline, and so should you. But it helps to know roughly what Apple Watch readings look like across a large group, and the Apple Heart and Movement Study gives us that. In the analysis by [Truslow et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC13463038/), covering more than 80,000 participants (about 55,000 for the Breathe-session row; median age about 38, two-thirds male):

| Reading context | Median SDNN | Middle half of people |
|---|---|---|
| Awake, random times of day | 34.9 ms | 26.8 to 45.4 ms |
| Awake, evening | 32.7 ms | 25.2 to 42.6 ms |
| Asleep | 46.1 ms | 35.0 to 60.4 ms |
| During a Breathe session | 58.0 ms | 39.1 to 83.9 ms |

Three things stand out:

1. **Sleep readings run about 11 ms higher than waking ones** for the same person, on average. If most of your readings come from the night, your average will look higher than someone whose readings are mostly from the daytime.
2. **Evening readings are the lowest** of the day, by a couple of milliseconds on average.
3. **Breathe-session readings are much higher.** Slow, paced breathing increases the beat-to-beat swing, so these aren't comparable to passive readings. In the same study they were also more informative about cardiometabolic conditions, a hint that a controlled, repeatable measurement carries more signal than random background ones.

These are population figures from one study cohort, not healthy targets. Plenty of fit, healthy people sit well below the middle of that range, and a number in the bottom quarter isn't a diagnosis of anything.

## How accurate is Apple Watch HRV?

Short answer: the watch times heartbeats well at rest, but the HRV number built from those beats has a meaningful error for any single reading. Good for trends, weak for absolute values.

| Study | Watch | Reference | What it found |
|---|---|---|---|
| [Hernando et al., Sensors 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6111985/) | Early model (watchOS 4.2, via the Breathe app) | Polar H7 chest strap, 20 adults | Beat-to-beat intervals agreed very well (reliability above 0.9). Gaps in the recordings lowered frequency-domain measures but not time-domain ones like SDNN. HRV still picked up mild mental stress. |
| [O'Grady et al., Sensors 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11478500/) | Series 9 and Ultra 2 | Polar H10 + Kubios, 39 adults, 316 five-minute morning readings over 7 to 14 days | Average difference of 8.3 ms (reported as underestimation), mean absolute error 20.5 ms, or about 29%. It missed the ±10 ms equivalence margin. Resting heart rate was accurate (error about 3.7 bpm). |
| [Sensors 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12031371/) | Series 6 | 3-lead lab ECG, 78 healthy adults aged 20 to 50 and 70 to 75 | Near-perfect agreement for beat intervals and heart rate at rest (1.15% error). Only moderate agreement for the HRV measures, even at rest, and worse while talking or after walking. |

A large [2026 living meta-analysis of Apple Watch accuracy](https://pmc.ncbi.nlm.nih.gov/articles/PMC12823594/) in npj Digital Medicine found only one HRV study that met its criteria (the 2024 one above), which says a lot about how thin the evidence still is. None of these tested the new Series 12 sensor. Apple's claim of "the most accurate heart rate sensing in a wearable" for Series 12 is about heart rate, and Apple hasn't published HRV accuracy figures for it.

What does a 20 ms average error mean for you? If your reading this morning is 42 ms and yesterday's was 55 ms, that difference is within what measurement error alone can produce. If your weekly average has slid from 50 to 38 over a month, that's a pattern worth noticing.

## Why your HRV jumps around

Even with perfect measurement, HRV is a jumpy number. Things that move it:

- **Context.** Time of day, posture and breathing, as the table above shows.
- **Alcohol and poor sleep.** These commonly show up as a lower reading the next night or morning.
- **Illness.** A drop in HRV with a rising resting heart rate is a common pattern at the start of a cold or fever.
- **Hard training.** A tough session can lower HRV for a day or two.
- **Stress.** Mental stress lowers HRV. The 2018 study picked it up with a mild lab stressor.
- **Medications and heart rhythm.** Drugs that affect heart rate, such as beta blockers, change HRV. Frequent extra beats or an irregular rhythm can distort it.
- **Fit and motion.** A loose band or arm movement adds noise.

## How to get more consistent readings

You don't need more readings. You need readings you can compare:

1. **Pick one context and stick to it.** For example, a 1-minute Breathe session each morning, sitting or lying down, before coffee, with the watch snug and your arm still. Compare those readings only with each other.
2. **Breathe the same way every time.** If you follow the Breathe animation one day and breathe normally the next, you've changed the measurement. The default Breathe rate (7 breaths a minute) is slower than normal resting breathing and will raise the number, so whichever you choose, keep it.
3. **Or rely on sleep readings.** On Series 12 and Ultra 4, the overnight HRV in Vitals is already measured in a consistent state and compared against your baseline, which does most of this work for you.

## How to read your HRV trend

- **Use a 7-day average**, not single readings. In the Health app, the W and M views help. For a proper rolling average you'll need to export or use a tool.
- **Compare it with your own longer baseline**, for example your average over the last 30 to 60 days. A week well below your baseline means more than any one day.
- **Read it next to resting heart rate and sleep.** Lower HRV plus higher resting heart rate plus worse sleep, together, is a much stronger signal than HRV on its own.
- **Look for causes before conclusions.** Travel, a cold, a heavy training week, late nights and alcohol are common causes of a dip.

HRV on Apple Watch isn't a medical test, and Apple says Vitals measurements aren't intended for medical use. If you have symptoms such as chest pain, fainting, palpitations or shortness of breath, see a doctor regardless of what your HRV says. And if your watch shows irregular rhythm notifications, follow those up, since they're a separate, cleared feature.

## Ask AI about your HRV

The Health app shows the line, not what moved it. Putting HRV next to your other data helps. Questions worth asking an AI assistant that can see your data:

- "Plot my HRV (SDNN) for the last 6 months as a 7-day rolling average, and mark weeks more than 15% below my 60-day baseline."
- "Split my HRV readings into sleep and daytime readings. How do the two trends compare?"
- "On nights after I logged a workout over 60 minutes, what was my HRV the next morning compared with other nights?"
- "Did my HRV and resting heart rate change in the week before I got sick in November?"

To get the raw readings out, Apple's full export includes them as `HKQuantityTypeIdentifierHeartRateVariabilitySDNN` records in `export.xml`. Our [export guide](/blog/export-apple-health-data) walks through it, and the free [CSV converter](/tools/apple-health-export-to-csv) turns the file into spreadsheets in your browser. The other route is to give an assistant live access to your data. Our guide to [using AI to analyze Apple Health data](/blog/apple-health-ai) compares the options. Whichever you pick, ask the model to compute with code rather than eyeballing, and tell it these are 1-minute SDNN readings from a wrist sensor.

Disclosure: we make [Health MCP](/connect), a free iPhone app that syncs Apple Health to AI assistants such as Claude Desktop and Claude Code over MCP. It syncs HRV (SDNN) readings along with resting heart rate, sleep and workouts, end-to-end encrypted with a key only you hold ([how the encryption works](/privacy)). It's one option among several, compared in our [Apple Health MCP roundup](/blog/best-apple-health-mcp-servers).

## FAQ

### Does Apple Watch measure HRV automatically?

Yes. It records HRV in the background when you're still, a few times a day on most models and much more often on Series 12 and Ultra 4. There's nothing to switch on.

### How do I measure HRV on Apple Watch on demand?

Start a Breathe session in the Mindfulness app. It usually records a reading, which shows up in the Health app. Expect it to read higher than background readings because of the slow breathing.

### Why is my Apple Watch HRV so low?

Apple's one-minute SDNN readings aren't on the same scale as other wearables' overnight RMSSD or the 24-hour figures in medical papers. Across more than 80,000 Apple Watch wearers, the median awake reading was about 35 ms. A real drop from your own normal often traces back to sleep, alcohol, illness, stress or hard training.

### Why does my Apple Watch HRV differ from my WHOOP or Oura?

Different formula and different time of day: short SDNN readings across the day versus RMSSD during sleep (explained in the SDNN vs RMSSD section above). Series 12 Recovery HRV is reportedly RMSSD too, but each company filters and averages differently. Our [WHOOP vs Apple Watch comparison](/blog/whoop-vs-apple-watch) covers the accuracy studies for both.

### What's a good HRV for my age?

Apple doesn't publish one. HRV generally declines with age, and the spread between healthy people of the same age is wide. Your own trend tells you more than any age table, most of which use different measurement methods anyway.

### Is Recovery HRV different from regular HRV?

On Series 12 and Ultra 4, yes. Apple shows Recovery HRV for day-to-day stress and recovery signals, and overall HRV for broader health trends. Apple's own pages don't give the formulas, but Apple told DC Rainmaker that Recovery HRV (and the HRV in Vitals) is RMSSD averaged across sleep, while the older HRV stays SDNN. Treat them as separate metrics with separate baselines.

For more on what your watch measures and how far to trust it, see our [summary of accuracy studies by metric](/apple-watch-accuracy) and our guides to [sleep tracking](/blog/how-to-track-sleep-on-apple-watch), [VO2 max](/blog/apple-watch-vo2-max) and [calorie accuracy](/blog/how-accurate-is-apple-watch-calorie-tracking).

*Hero photo: "Apple Watch" by whity, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apple_Watch_(53423681672).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped.*
