---
title: How Accurate Is Apple Watch Calorie Tracking? The Research
description: Studies put Apple Watch calorie error at about 28% on average, far worse than heart rate. What that means, active vs total calories, and how to improve it.
date: 2026-12-17
updated: 2026-12-26
cluster: watch-data
author: Iddo Gino
image: /blog/img/how-accurate-is-apple-watch-calorie-tracking.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Close-up of an Apple Watch Series 8 in midnight aluminum with a black sport band, showing an analog watch face with complications
---

Apple Watch calorie numbers are estimates, and fairly rough ones. A 2025 meta-analysis of 56 validation studies found an average error of about 28% for energy expenditure, compared with about 4% for heart rate. In a well-known Stanford study, none of seven wrist devices got calorie error below 20%, even though the authors rated the Apple Watch's overall error the lowest. A 2026 cycling test of a Series 8 found 36%. So the numbers are good for spotting trends in your own activity. They aren't precise enough to count calories to the last hundred.

Below: what active, resting and total calories mean, how the watch estimates them, what the studies found, and the settings that make your numbers less wrong.

## Active, resting and total calories: what each number means

| Number | What it counts | Where you see it |
|---|---|---|
| **Active Energy** (active calories) | Calories burned through movement and exercise, on top of what you'd burn at rest | Move ring, Fitness app, Health app |
| **Resting Energy** | Calories your body burns just to keep running: breathing, circulation, keeping you warm | Health app |
| **Total calories** | Active plus resting | Workout summaries, the Health app (add the two) |

The red Move ring tracks **active calories only**. Apple's [HealthKit documentation](https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/activeenergyburned) is explicit that active energy samples "should not include the resting energy burned during the sample's duration." That's why a Move goal of 500 looks small next to the 2,000-ish calories on a food label. The food label is about everything you burn in a day, and the Move ring covers only the part you earned by moving.

Workout summaries show both an active and a total figure; the total adds the resting calories you'd have burned anyway. If you're comparing your watch with a treadmill display or a different tracker, check which of the two the other device reports before deciding one of them is wrong.

To see both daily numbers, open the Health app, tap **Browse**, then **Activity** and look at **Active Energy** and **Resting Energy**. If your iPhone has the redesigned Health app (iOS 27.3 on an Apple Intelligence model), the category is called **Movement** instead of Activity. Resting energy is usually the larger of the two.

## How Apple Watch calculates calories burned

The watch can't measure calories directly. A lab does that by measuring how much oxygen you breathe in and how much carbon dioxide you breathe out (indirect calorimetry). Your watch has no idea about either, so it estimates.

According to [Apple](https://support.apple.com/en-us/105002), the inputs are:

- **Your personal information**: height, weight, sex and age. These drive the baseline, which is why outdated details throw everything off.
- **Motion** from the accelerometer, which is how the Activity app tracks everyday movement.
- **Heart rate**, plus **GPS** for outdoor workouts. Apple notes that the Workout app can use the accelerometer, the heart rate sensor and GPS, while everyday Activity tracking leans on arm motion.

Your cardio fitness level also comes into it, but Apple ties it to Exercise minutes (what counts as brisk for you), not to the calorie estimate.

Apple builds these models from its own lab data. In 2017 Jay Blahnik, then Apple's director of fitness for health technologies, [told Men's Health](https://www.menshealth.com/technology-gear/a18923364/inside-apples-secret-performance-lab/) that the lab had logged 33,000 sessions and more than 66,000 hours of data from over 10,000 participants over five years. On the day the reporter visited, many of the exercisers wore metabolic masks. That's a lot of data, but it still models people like you, not you.

If you have no Apple Watch, your iPhone still estimates active calories from its motion sensors, but [only while you carry it](https://support.apple.com/guide/iphone/see-your-activity-summary-iph4c34a8a95/ios). Expect it to miss anything you do while the phone isn't on you.

## What the research says about Apple Watch calorie accuracy

Five sources matter most, from the most quoted to the newest. All compare the watch's calorie estimates against lab reference measures, usually indirect calorimetry.

### Stanford, 2017: no device got under 20%

The most quoted study is from Euan Ashley's group at Stanford, published in the [Journal of Personalized Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC5491979/) (Shcherbina et al., 2017). Sixty volunteers tested seven wrist devices, up to four at a time and including the original Apple Watch, while they sat, walked, ran and cycled.

The headline: "No device achieved an error in EE below 20 percent." Heart rate was a different story. Most devices measured it well, and the authors rated the Apple Watch's overall error the lowest for both heart rate and calories. On calories alone, though, the Fitbit Surge had the lowest median error (27.4%), and the worst device was above 90%. Across devices, relative calorie error was lowest for walking and running (about 31 to 32%) and highest when sitting (about 52%). The authors also found that heart rate error was higher for men, for people with a higher BMI and for people with darker skin tones. Their conclusion was to use caution with calorie numbers in health programs.

### University of Mississippi, 2025: about 28% average error

A 2025 meta-analysis by Ju-Pil Choe and Minsoo Kang, published in [Physiological Measurement](https://iopscience.iop.org/article/10.1088/1361-6579/adca82), pooled 56 studies that tested the Apple Watch against reference tools. According to the [university's summary](https://egrove.olemiss.edu/umnews/7651/), the mean absolute percentage error was:

- **4.43%** for heart rate
- **8.17%** for step count (more in our [Apple Watch steps guide](/blog/how-to-track-steps-on-apple-watch))
- **27.96%** for energy expenditure

Every subgroup of the calorie data (by age, health status, watch series, intensity and activity type) exceeded the 10% threshold the authors used for acceptable accuracy. Heart rate never did. On average, the watch slightly overestimated calories, by about 0.3 calories a minute, but the individual readings scattered widely in both directions.

There was one hopeful note. Choe said newer models showed "a noticeable trend of gradual improvements over time," though not every update was a big leap. Kang's advice: "Think of it as a helpful guide, not a diagnostic tool."

### npj Digital Medicine, 2026: inconsistent and often large

The broadest review so far is a living systematic review by Rory Lambe and colleagues in [npj Digital Medicine](https://www.nature.com/articles/s41746-025-02238-1), covering 82 studies and 14 Apple Watch metrics. Calorie estimates were the weak spot. Eight studies (270 people) looked at energy expenditure, and all six that reported a percentage error found 20% or more in at least one condition. Across those studies, the error ranged from about 10% in a running test to more than 150% in a walking test. The review summed it up as error that "was inconsistent and frequently large."

One caveat cuts the other way: five of those eight studies tested a Series 2 or older, and most participants were young, active adults. Few published studies test the newest watches, so today's models may well do better than the evidence shows. Nobody has shown how much better.

### PLOS One, 2026: error grows with body fat

A July 2026 study in [PLOS One](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0353261) (Kostrna et al.) put four brands on the same people at the same time. Fifty-eight Hispanic adults, 23 years old on average, rode a recumbent bike for 10 minutes of alternating moderate and hard intervals, with 5 minutes of rest on each side. A portable metabolic analyzer measured what they really burned.

| Watch | Usable sessions | Average bias | Average error (absolute) | Median error (absolute) |
|---|---|---|---|---|
| Apple Watch Series 8 | 52 | +22 kcal | 36% | 27% |
| Fitbit Sense 2 | 44 | +3 kcal* | 32%* | 23%* |
| Samsung Galaxy Watch 5 | 50 | +57 kcal | 66% | 50% |
| Garmin Forerunner 955 | 51 | +69 kcal | 78% | 65% |

*\*After the authors removed seven implausible Fitbit readings. With those left in, Fitbit's average bias jumps to about 129 kcal, the largest of the four.*

The Apple Watch had the smallest bias of the three watches that clearly overestimated. It was still off by more than a third on average. The median is lower because the worst sessions pull the average up: in half of the Apple Watch sessions, the error was about 27% or less.

You may have seen this study reported as a 15 to 25% error. That range comes from a sentence in the paper describing the median errors, but it doesn't match the [authors' own results file](https://osf.io/e745u/), which puts the medians between 23% and 65%. We recalculated them from the raw data posted there and got the same numbers as the file, so those are the ones in the table.

The more useful finding is who gets the worst numbers. Error rose with body fat percentage on all four brands, though less steeply on the Apple Watch than on Garmin. Skin tone made no measurable difference, but the study covered only the middle of the scale (Fitzpatrick types III to V) and just four people with type V, so the authors urge caution on that point. This was also one short bike session, with the rest periods counted in, so don't assume the same percentages for a run or a full day.

### World Physiotherapy Congress, 2025: about 14% on a treadmill

A smaller study gives a kinder number. [Lambe and colleagues](https://world.physio/congress-proceeding/accuracy-apple-watch-measuring-vo2max-heart-rate-and-energy-expenditure) had 30 recreationally active adults do a maximal treadmill test. The watch's calorie error averaged about 14%, or 24.5 kcal. Individual results still spread widely: the study's 95% limits of agreement ran from about 53 kcal on one side of the lab value to 68 on the other. It's a conference abstract, not a full paper, and it doesn't name the watch model, so give it less weight than the studies above.

### What a 28% average error means in practice

An average error of 28% doesn't mean every reading is 28% off. Some will be close, others further out. As a rough illustration, if the true burn for a workout were 500 calories, a 28% miss would put the reading at about 360 or 640.

Don't assume the errors cancel out over a week, either. Studies found that error varies with the person and the activity, so your weekly total may be off in the same direction week after week.

That has an upside. Trends are more trustworthy than single numbers, as long as you keep the same watch, the same settings and similar activities. If your active calories climbed by a third over two months because you started walking to work, the change is likely real, even if the absolute number isn't.

## Why calories are so much harder than heart rate

Calories have a much larger average error than heart rate or steps in our [Apple Watch accuracy overview](/apple-watch-accuracy).

Heart rate is measured directly by the optical sensor. Calories are a prediction stacked on top of it, and each step adds error:

- **Heart rate rises for reasons that burn few extra calories**, like heat, stress or caffeine. The watch sees a faster pulse and has to guess why.
- **Fitness changes the relationship.** A fit person does the same work at a lower heart rate, and the model's correction relies on other estimates.
- **Wrist motion doesn't always match effort.** Cycling, pushing a stroller or lifting can mean lots of work with little arm swing. Apple's own tips mention the stroller case.
- **Body composition isn't among the inputs Apple lists.** Height, weight, sex and age don't say how much of you is muscle. In the 2026 PLOS One study, error climbed with body fat percentage on every brand tested.

## How to make Apple Watch calorie tracking more accurate

These won't remove the limits above, but each cuts an avoidable error.

### 1. Keep your height, weight, sex and age current

Start here. Apple says the watch uses this information to calculate how many calories you burn. If you've lost 10 kg since you set up the watch, both your resting and active numbers are likely too high.

To update it on iPhone, open the **Watch** app, tap **My Watch**, then **Health**, then **Health Details**, and tap **Edit**. You can also do it in the Health app: tap your profile picture (on iOS 27.3's redesigned Health app, tap **Browse**, then **Profile**), then **Health Details** and **Edit**.

### 2. Calibrate with an outdoor walk or run

[Apple's calibration steps](https://support.apple.com/en-us/105048) take about 20 minutes:

1. On your iPhone, go to **Settings > Privacy & Security > Location Services** and make sure it's on. Scroll down to **System Services** and turn on **Motion Calibration & Distance**.
2. Go somewhere flat and open with a clear view of the sky.
3. Start an **Outdoor Walk** or **Outdoor Run** in the Workout app and move at your normal pace for about 20 minutes. You can split this across several workouts.

If you walk or run at different speeds, calibrate for 20 minutes at each. Apple says calibration teaches the watch your stride and fitness level, and can improve the calorie numbers in both the Workout and Activity apps.

### 3. Start a workout for exercise, and pick the right type

During a workout, the watch can use heart rate and GPS as well as motion, which everyday tracking relies on. Apple also advises choosing the workout that best matches what you're doing, for example **Indoor Run** on a treadmill rather than Outdoor Run. If your workout isn't listed, tap **Add Workout** and pick the closest match.

### 4. Wear it snugly and keep Wrist Detection on

Apple says the sensors work only when the watch sits on the top of your wrist, and that it should fit snugly during workouts so the heart rate sensor stays close to your skin. Tighten the band for a workout and loosen it afterward. Also check that **Wrist Detection** is on (Watch app > **My Watch** > **Passcode**). Without it, the watch skips background heart rate readings. And if you turned off Heart Rate in the Watch app's **Privacy** settings, you get no heart rate at all.

### 5. Watch out for double counting

If another app or device also writes Active Energy to Apple Health (a gym app, a bike computer, a second wearable), the Health app uses your source priority list to decide which one counts when they overlap. New apps and devices go to the top of that list automatically. If your daily total looks too high, open **Active Energy** in the Health app, scroll to **Data Sources & Access**, tap **Edit** and move Apple Watch to the top. In an export, every sample carries its own source name, which our [export guide](/blog/export-apple-health-data) explains.

## Should you eat back the calories your watch says you burned?

Many food-tracking apps can add Apple Watch calories to your daily budget. Given the error rates above, treat that number as a rough guide:

- **Don't count the same calories twice.** If your food app already set your budget for an "active" lifestyle, adding Active Energy on top counts your daily movement twice.
- **Check it against your scale.** The most reliable way to calibrate any calorie estimate is your own weight trend over several weeks. If you're eating what your watch suggests and your weight isn't moving the way you expect, the estimate is off for you, and you can adjust.

If you're managing calories for a medical reason, talk to a doctor or dietitian rather than relying on a wearable's number.

## Use AI to sanity-check your calorie trends

The Health app shows a day or a simple chart well. It can't answer "is my active energy trending up, and does it match my weight?" An AI assistant can, once it has your data.

The simplest route is an export. Our [export guide](/blog/export-apple-health-data) walks through it, and our free [Apple Health export to CSV converter](/tools/apple-health-export-to-csv) runs in your browser and splits the export into files like `ActiveEnergyBurned.csv`, `BasalEnergyBurned.csv` (resting energy), `BodyMass.csv` and `Workouts.csv`, without uploading anything.

Then ask specific questions:

- "Using ActiveEnergyBurned.csv, show my average daily active calories per week for the last 6 months. Count only Apple Watch as the source, and flag weeks with missing days."
- "Put my weekly average active and resting energy next to my weekly average weight from BodyMass.csv. Does the trend in my weight match what the calorie numbers would suggest? Remember the watch's calorie estimates can be off by 20% or more."
- "From Workouts.csv, compare calories per minute by workout type. Which types look unusually high or low compared with the others?"

A good answer to the second prompt discusses measurement error instead of treating the numbers as exact. For more prompts and pitfalls, see [how to analyze Apple Health data with AI](/blog/apple-health-ai). If you also track sleep, our [Apple Watch sleep tracking guide](/blog/how-to-track-sleep-on-apple-watch) covers that side.

### Where Health MCP fits (our app)

Disclosure: we make Health MCP. It's a free iOS app (iOS 18+) that syncs Apple Health, including active and resting energy, workouts and weight, to a local MCP server on your computer, so you can skip the export step. The data is encrypted on your iPhone with a key only you hold. It works with local MCP clients like Claude Desktop, Claude Code and Codex CLI, not with ChatGPT on the web or mobile. Setup steps are on [/connect](/connect), and the [privacy page](/privacy) explains what we can and can't see. Keep in mind that whatever your assistant reads still goes to your model provider.

## FAQ

### Does Apple Watch overestimate or underestimate calories?

Both, depending on the person and the activity. The 2025 meta-analysis found a slight overestimate on average (about 0.3 calories a minute), but individual readings ranged widely above and below the true value.

### Does the Move ring include resting calories?

No. The Move ring counts active calories only. Resting calories appear separately in the Health app, and the total for a day is the two added together.

### What does total calories mean on Apple Watch?

Total calories is active calories plus resting calories for the same period. You'll see it in workout summaries. For a whole day, add Active Energy and Resting Energy in the Health app.

### Is Apple Watch more accurate than Fitbit or Garmin for calories?

In the 2017 Stanford study, the authors rated the Apple Watch's overall error the lowest of the seven devices, but the Fitbit Surge had the lowest median calorie error (27.4%), and no device got below 20%. In a 2026 cycling study, the Apple Watch Series 8 averaged 36% error, against 78% for a Garmin Forerunner 955 and 66% for a Samsung Galaxy Watch 5. A Fitbit Sense 2 came in at 32%, but only after seven implausible readings were thrown out. Both tests used watches that have since been replaced, and the newer one covered a single short bike ride, so neither settles which brand is best today.

*Hero photo: "Apple Watch Series 8 Midnight Aluminium Case" by Terminator216, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apple_Watch_Series_8_Midnight_Aluminium_Case.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped.*
