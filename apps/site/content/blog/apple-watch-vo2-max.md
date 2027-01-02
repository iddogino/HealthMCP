---
title: Apple Watch VO2 Max: How Accurate Is Cardio Fitness?
description: How Apple Watch estimates VO2 max, what the validation studies found (it tends to read low), what skews it, and how to get a better Cardio Fitness reading.
date: 2026-12-22
cluster: watch-data
author: Iddo Gino
image: /blog/img/apple-watch-vo2-max.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Four Apple Watch Nike+ models with perforated sport bands, the running edition of the watch that estimates VO2 max on outdoor runs
---

Apple Watch estimates your VO2 max (Apple calls it Cardio Fitness) from how hard your heart works during outdoor walks, runs and hikes. It never measures oxygen. In Apple's own validation the estimate averaged 1.4 mL/kg/min above the reference, with individual errors spread by about ±4.7. Independent labs that tested people to exhaustion found something different: the watch read low, by about 6 mL/kg/min, with an average error of 13 to 16% and some people off by 15 points or more. Use it to follow your own trend over months, and treat the absolute number as a ballpark.

Below: what the watch actually measures, where to find it, what the studies found and why they disagree, what pushes the estimate off, the low cardio fitness notification, the new Step Test in iOS 27.3, and how to read your trend.

## What VO2 max is, and why Apple calls it Cardio Fitness

VO2 max is the most oxygen your body can take in and use per minute during hard exercise. It's written per kilogram of body weight, in mL/kg/min. A higher number means your heart, lungs and muscles can deliver and use more oxygen, which is why it's the standard measure of cardiorespiratory fitness.

It also predicts health outcomes. Apple's [white paper on the feature](https://www.apple.com/healthcare/docs/site/Using_Apple_Watch_to_Estimate_Cardio_Fitness_with_VO2_max.pdf) cites 30 years of research linking it to all-cause and cardiovascular mortality, and a study of over 500 men followed for 11 years (Laukkanen et al.) in which each 1 mL/kg/min improvement in VO2 max over those years went with a 9% lower risk of death. It's also one of the inputs to Health Age in the Health app's new Longevity tab.

The lab way to measure it is a cardiopulmonary exercise test (CPET). You run on a treadmill or ride a bike at rising intensity while wearing a mask that analyzes the air you breathe in and out. It's accurate, but it costs money, takes an appointment, and you have to work to exhaustion. Most estimates outside a lab, Apple's included, work from submaximal effort instead.

## How Apple Watch estimates VO2 max

The watch compares your heart rate with the work you're doing. If you hold a given pace on flat ground with a lower heart rate than someone else of your age, sex and size, your estimated VO2 max is higher. Per [Apple Support](https://support.apple.com/en-us/108790) and the white paper, it uses:

- **Sensors:** the optical heart rate sensor, plus GPS and motion data for speed, distance and slope.
- **Your Health Details:** age, sex, height, weight, and whether you take medications that limit heart rate (beta blockers or calcium channel blockers).
- **Qualifying workouts:** Outdoor Walk, Outdoor Run or Hiking in the Workout app. Indoor workouts, treadmill included, don't count. Wheelchair push workouts aren't supported.

The white paper lists the conditions for a reading: relatively flat ground (under 5% incline or decline), a good GPS and heart rate signal, and enough effort, roughly a rise of 30% of the range between your resting and maximum heart rate. You don't need to go all out. The estimate is a submaximal prediction, so it extrapolates from moderate effort to an assumed maximum.

A few more facts from Apple's pages:

- It needs **Apple Watch Series 3 or later**.
- The supported range is **14 to 65 mL/kg/min**. (The 2021 white paper said 14 to 60; the current support page says 65.)
- Your first estimate can take at least 24 hours of wear, then several qualifying workouts plus passive measurements. The white paper says the watch can also estimate during outdoor walking when no workout is running.
- Classifications are for people 18 and over, and not during a logged pregnancy.
- If Health decides your past estimates could be more accurate, Cardio Fitness shows **Update Your Data** with an Update button.

## Where to find your Cardio Fitness

1. Open the **Health** app on your iPhone and tap **Browse**.
2. Tap **Heart**, then **Cardio Fitness**. On an iPhone with Apple Intelligence running iOS 27.3 or later, the category is called **Heart and Lungs**.
3. Switch between D, W, M, 6M and Y to see averages.
4. Tap **Show All Cardio Fitness Levels** to see where you sit for your age and sex.

Apple sorts readings into four levels: **Low, Below Average, Above Average and High**. The info button shows the ranges for each age band by sex. Those comparisons are the most useful way to answer "is my VO2 max good?", because a fine number at 60 is a weak one at 25.

## How accurate is Apple Watch VO2 max?

Here's what the published studies found.

| Study | Watch | People | Reference test | Result |
|---|---|---|---|---|
| [Apple white paper](https://www.apple.com/healthcare/docs/site/Using_Apple_Watch_to_Estimate_Cardio_Fitness_with_VO2_max.pdf) (2021) | Series 4 | 221 in validation set, mean age 55 | Submaximal CPET, projected to max | Mean error 1.4 ± 4.7 mL/kg/min; test-retest ICC 0.86 |
| [Caserman et al., JMIR Biomed Eng](https://pmc.ncbi.nlm.nih.gov/articles/PMC11325102/) (2024) | Series 7 | 19, mean age 28 | Maximal cycle test (watch value after one outdoor session) | Read 4.5 lower on average (41.4 vs 45.9); MAPE 15.8%; ICC 0.47 |
| [MSSE conference abstract](https://doi.org/10.1249/01.mss.0001061156.42009.bb) (2024) | Owners' Apple Watches | 55 owners of various devices, mean age 23 | Maximal treadmill ramp | Apple devices read 9.7 ± 9.1 lower |
| [Lambe et al., PLOS One](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0323741) (2025) | Series 5 to Ultra 2 (mostly Series 9) | 30 tested (28 analyzed), mean age 32 | Maximal treadmill | Read 6.07 lower; MAPE 13.3%; mean absolute error 6.9 |
| [Lambe et al., Mayo Clin Proc Digit Health](https://pmc.ncbi.nlm.nih.gov/articles/PMC13141568/) (2026) | Series 10, watchOS 11 | 40 tested (35 analyzed), mean age 23 | Maximal treadmill | Read 6.25 lower; MAPE 13.2%; right fitness percentile band for 14% |

Two things explain the gap between Apple's figure and everyone else's.

**The reference.** Apple scored the watch against VO2 max *projected* from submaximal lab tests, the same kind of prediction the watch makes, while the independent studies pushed people to their real maximum and measured the gas. A watch that predicts like a submax test will agree with a submax test.

**The people.** Apple's validation group averaged 55 years old with a mean reference VO2 max around 30, and about 1 in 10 had coronary artery disease. The independent groups were young and fit: in the 2025 PLOS One study, 21 of 30 participants had superior or excellent fitness. The Series 7 study found the watch tended to underestimate people with excellent fitness and overestimate those with poor fitness (though its poor-fitness group was only 3 people). So the "reads low" result mostly describes fit, young adults, which is also who tends to care most about the number.

Both results can be true at once. For an average adult, Apple's estimate may land close. For a trained runner it probably reads several points low. And for any one person, the spread is wide: in the 2026 Series 10 study, the 95% limits of agreement ran from about 18 below to about 6 above the lab value. Only 5 of 35 people were put in the right fitness percentile band, though another 12 were one band off.

What the studies don't tell you is how well the watch tracks *change* within one person. Apple reports good test-retest reliability (ICC 0.86 over 28+ days), but the Series 10 authors note nobody has independently validated it yet. In Apple's data, a typical user's estimates varied by about 1.2 mL/kg/min (2.6 at the 90th percentile). So a 1 to 2 point move is within normal noise. Look for a change bigger than that, holding for weeks or months.

## What throws the estimate off

Apple's white paper is unusually candid about this. Estimates can be wrong when:

- **Your Health Details are wrong.** An incorrect age, sex or weight gives consistently off estimates. Check Health > your profile > Health Details.
- **A medication caps your heart rate and isn't recorded.** In Apple's validation, people on beta blockers or calcium channel blockers saw error drop from 11.8 to 1.6 mL/kg/min once the setting was on. Without it, the estimate runs high. (If you take a low or as-needed dose that doesn't really limit your max heart rate, Apple says you'll likely do better leaving it off.)
- **You're working harder than the watch can see.** A heavy backpack, carrying a child, walking on sand, pushing a stroller or using an assistive device can all push the estimate down or block it.
- **Something else is raising your heart rate.** Dehydration, caffeine, extreme heat or arriving at high altitude can cause underestimates.
- **Pregnancy.** Normal changes like a higher heart rate make the estimate unreliable, which is why classification pauses during a logged pregnancy.
- **Some heart and other conditions.** Chronotropic incompetence (a heart rate that doesn't rise enough with effort, common in heart failure and seen in some people with COPD or lupus) can cause overestimates. Arrhythmias, pacemakers, pain, peripheral arterial disease, or conditions that affect gait (such as MS or cerebral palsy) can also make the estimate less accurate.

## How to get a more accurate reading

- Do Outdoor Walk, Outdoor Run or Hiking workouts often, on flat routes, with GPS signal.
- Work hard enough to lift your heart rate well above resting. A brisk walk can be enough for less fit people; fitter people usually need a run or a hilly hike's flat stretches.
- Wear the watch all day, snug enough for a clean heart rate signal. Apple says all-day wear improves accuracy.
- Keep height, weight and medications current in Health Details.
- Skip the ruck or stroller when you care about the reading.
- Don't expect a reading every time. In Apple's data, about 4 in 5 outdoor walks, runs and hikes longer than 5.75 minutes produced an estimate.

## Low cardio fitness notifications

Apple Watch can notify you when your Cardio Fitness falls in the Low range for your age and sex. If it stays low, you get another notification every four months. To turn it on: open the **Apple Watch** app on iPhone, tap **My Watch > Apps > Heart**, then turn on **Cardio Fitness Notifications** ([Apple's guide](https://support.apple.com/guide/watch/monitor-your-heart-health-apde39f5426c/watchos)).

The thresholds come from the white paper. The notification is for ages 20 and up. For ages 20 to 59, "low" is the bottom fifth for your sex and age decade in the FRIEND registry of lab-measured fitness. From 60 up, it's a fixed 18 mL/kg/min for men and 15 for women, levels linked to the ability to live independently.

One of these notifications isn't a diagnosis. Given the error bars above, a borderline reading could be the watch. But a reading that stays low over months, especially with breathlessness or fatigue, is worth raising with a doctor, and the estimate is a reasonable reason to start that conversation.

## The new Step Test (iOS 27.3)

The redesigned Health app in iOS 27.3 adds a second way to estimate VO2 max: a guided **Step Test** in the new Longevity tab. Your iPhone camera watches you step while a heart rate source records your pulse. Per Apple Support ([cardio fitness](https://support.apple.com/en-us/108790), [Longevity tab](https://support.apple.com/en-us/149532)), you need:

- an iPhone that supports Apple Intelligence, on iOS 27.3 or later
- a heart rate source: Apple Watch on watchOS 27.2 or later, AirPods Pro 3, Powerbeats Pro or a third-party monitor
- to be 18 or older, in a region where Apple Intelligence is available

To run it: **Health > Longevity > Show All** next to Remaining Assessments, then **Test Your VO2 Max**. Apple says Step Test results may differ from your workout-based estimates. Apple's December 2026 validation summary for the new movement assessments doesn't report Step Test accuracy data, and as of this writing we haven't found an independent validation against lab VO2 max. So for now treat it as another estimate, not a better one. It's useful if you rarely work out outdoors.

## How to improve your VO2 max

The white paper's summary of the research is a good starting point:

- **Intensity matters most.** High-intensity interval training produced the biggest gains in studies, typically around 5 to 10% over 6 to 12 week programs.
- **Losses come faster than gains.** Stopping training has been linked to drops of up to 27% within 2 to 3 weeks.
- **Genes set much of the baseline.** An estimated 50 to 70% of the difference in VO2 max between people is genetic, and so is 20 to 60% of how much you respond to training.

Apple's own advice is short: increase the intensity and frequency of your cardio. If you're new to hard exercise or have a heart condition, check with a clinician before adding intervals.

A practical tip: because the watch only estimates from outdoor walks, runs and hikes, a cycling or swimming-heavy training block can make your Cardio Fitness go stale or drift, even if your fitness is improving.

## Track the trend, then ask questions of it

Single readings are noisy, so the value is in the trend. The Health app's 6M and Y views are a start, but they don't tell you *why* a number moved. That's where looking at Cardio Fitness next to everything else helps. Some questions worth asking:

- "Plot my VO2 max for the last 12 months with a 30-day rolling average. Where are the sustained changes?"
- "Did my VO2 max change after I started running three times a week in March?"
- "Compare my VO2 max trend with my resting heart rate and HRV over the same period." (Our [Apple Watch HRV guide](/blog/apple-watch-hrv) explains why HRV needs the same trend-first reading.)
- "Which workouts produced VO2 max readings, and were any done in heat or while carrying weight?"

You can get the raw values two ways. One is Apple's full export: VO2 max readings appear in `export.xml` as `HKQuantityTypeIdentifierVO2Max` records (our [export guide](/blog/export-apple-health-data) walks through it, and the free [CSV converter](/tools/apple-health-export-to-csv) turns it into spreadsheets). The other is to give an AI assistant live access. Our guide to [using AI to analyze Apple Health data](/blog/apple-health-ai) covers the options and their limits, and the same caveats apply here: ask the model to compute with code, and remind it the number is an estimate.

Disclosure: we make [Health MCP](/connect), a free iPhone app that syncs Apple Health to AI assistants such as Claude Desktop and Claude Code over MCP. It syncs VO2 max readings and low cardio fitness events along with heart rate, HRV and workouts, end-to-end encrypted with a key that only you hold ([how the encryption works](/privacy)). It's one option among several, compared in our [Apple Health MCP roundup](/blog/best-apple-health-mcp-servers).

## FAQ

### Why doesn't my Apple Watch show a VO2 max?

The usual causes: no Outdoor Walk, Outdoor Run or Hiking workouts yet, workouts done indoors or on a treadmill, too little effort, hilly routes, weak GPS, or less than a day of wear. It also needs a Series 3 or later.

### Does a treadmill run count?

No. Apple says indoor workouts, including those on gym equipment, don't count toward the estimate.

### Why did my VO2 max suddenly drop?

Check the conditions of the last few workouts first: heat, dehydration, caffeine, a recent move to altitude, a backpack, a stroller or soft ground like sand can pull single readings down. Look at the monthly trend before worrying about one value. A real decline can also follow a break from training.

### Is Apple Watch VO2 max accurate enough for training?

For following your own direction over months, mostly yes. For setting training zones from an absolute number, a lab test or a field test is more reliable. If you're fit, assume the watch reads somewhat low.

### Is Apple Watch more accurate than Garmin for VO2 max?

One conference abstract that tested 55 young adults' own watches found both brands read low: Apple by 9.7 and Garmin by 5.9 mL/kg/min on average. Different people wore each brand and the per-brand counts weren't reported, so it's not a verdict. Both are estimates.

### What does "Update Your Data" mean in Cardio Fitness?

The Health app offers it when it decides your earlier estimates could be more accurate. Tapping Update recalculates past values, and a notification shows how they changed.

For more on what your watch measures and how far to trust it, see our [summary of accuracy studies by metric](/apple-watch-accuracy) and our guides to [Apple Watch calorie accuracy](/blog/how-accurate-is-apple-watch-calorie-tracking) and [sleep tracking](/blog/how-to-track-sleep-on-apple-watch).

*Hero photo: "Apple Watch Nike+" by Maurizio Pesce, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apple_Watch_Nike%2B_(28956976313).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped.*
