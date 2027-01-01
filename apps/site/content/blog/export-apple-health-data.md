---
title: How to Export Apple Health Data (CSV, Excel, XML)
description: Export Apple Health data from iPhone step by step, see what is inside export.zip, convert it to CSV or Excel, pull out sleep data, and keep the file private.
date: 2026-12-14
updated: 2027-01-01
cluster: watch-data
author: Iddo Gino
image: /blog/img/export-apple-health-data.webp
imageWidth: 1600
imageHeight: 1000
imageAlt: Apple Watch resting on an iPhone, the devices whose Apple Health data you export as export.zip
---

To export Apple Health data, open the Health app on your iPhone, tap **Summary** (**Browse** in the redesigned iOS 27.3 app), tap your picture or initials, then tap **Export All Health Data** and pick where to send it. You'll get one file, `export.zip`, containing the Health data on the device in XML format. Not CSV. You can't choose a date range or a data type either. And it's a copy, so nothing gets deleted from your phone. Below: what's in the archive, how to get it into a spreadsheet, how to pull out sleep or heart rate data, and how to handle the file safely.

## How to export Apple Health data on iPhone

There's exactly one built-in export, and Apple documents it in the [iPhone User Guide](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/ios):

1. Open the **Health** app on your iPhone.
2. Tap **Summary**, then tap your picture or initials (top right). No Summary tab? On iPhones with Apple Intelligence, iOS 27.3 [moved your profile to **Browse**](https://support.apple.com/en-us/104997), so tap that instead.
3. Tap **Export All Health Data** (confirm with **Export** if asked), then pick a sharing method.

Apple's own description is a single line: "You can export all of your health and fitness data from Health in XML format, which is a common format for sharing data between apps." Per the [Health privacy page](https://www.apple.com/legal/privacy/data/en/health-app/), the export is "a copy of your Health app data available on your device." On iPad you'll find the same option in iPadOS 17 and later, the release that [brought the Health app to iPad](https://www.apple.com/newsroom/2023/06/apple-provides-powerful-insights-into-new-areas-of-health/) ([iPad guide](https://support.apple.com/guide/ipad/share-your-health-data-ipade9e6b160/ipados)). Those are the only devices Apple documents the export for. There's no Mac or iCloud.com version of it in Apple's guides.

### How long it takes and where to save it

Got a few years of Apple Watch history? Then building the export can take several minutes, sometimes longer. The advice from developers and guides is pretty consistent:

- Keep the screen on and Health in the foreground. People report exports stalling when the app goes to the background.
- Seeing "Could not export data"? The [apple-health-grafana README](https://github.com/k0rventen/apple-health-grafana/blob/main/README.md) suggests bumping Auto-Lock (Settings > Display & Brightness) and retrying.
- Save to **Files**, or **AirDrop** it to a Mac. Big exports can be too large for Mail or Messages.

Size is all over the place. A light user's export might be tiny. One user [documented](https://www.johngoldin.com/blog/apple-health-export/2022-07-notes-apple-health-export/) a 3.8 GB unzipped export, and `export.xml` alone was 1.7 GB. That's one person's numbers, sure. Still, if you've worn a Watch for years, plan for gigabytes.

## What's inside the Apple Health export

Apple doesn't publish a file list or schema for the archive. Everything here comes from developers who've poked at real exports, so call it community-verified. Unzip `export.zip` and you get an `apple_health_export/` folder:

| File or folder | What it holds |
|---|---|
| `export.xml` | Almost all your data: every `Record`, `Workout`, `ActivitySummary` and `Correlation` |
| `export_cda.xml` | A version in HL7 Clinical Document Architecture format, meant for medical record systems. Most people can ignore it. |
| `workout-routes/` | One GPX file per outdoor workout with GPS |
| `electrocardiograms/` | CSV files for Apple Watch ECG recordings, if you took any |
| `clinical-records/` | Files from connected providers, only if you linked Health Records |

([Taras Kaduk](https://taraskaduk.com/posts/2019-03-23-apple-health/) and [John Goldin](https://www.johngoldin.com/blog/apple-health-export/2022-07-notes-apple-health-export/) both list these folders from their own exports.)

Here's what a record in `export.xml` looks like (illustrative only; your types, sources and values will differ):

```xml
<Record type="HKQuantityTypeIdentifierDietaryWater" sourceName="Shortcuts" sourceVersion="754" unit="mL" creationDate="2019-01-23 21:16:36 -0500" startDate="2019-01-23 21:16:36 -0500" endDate="2019-01-23 21:16:36 -0500" value="300"/>
```

### Why the Apple Health export XML is awkward

- **Size.** Multi-GB files kill Excel, text editors, and any parser that loads the whole thing into memory. One forum user with a 2 GB file put it nicely: "Excel took a look at it and ran away" ([MacPowerUsers](https://talk.macpowerusers.com/t/parsing-apple-health-data/42516)).
- **Duplicates by design.** The file's own DTD says so: "Any Records that appear as children of a correlation also appear as top-level records in this document" ([schema transcription](https://github.com/gemmaro/healthkit-schema/blob/main/healthkit.rnc)). So blood pressure can get counted twice.
- **Many sources.** Your iPhone logs steps and distance. So does your Apple Watch. Every sample is its own row with its own `sourceName`.
- **Time zones.** Forensic researchers found the export writes every timestamp in the local time zone of wherever and whenever you export, not where the data was recorded ([DFRWS 2024 paper on Apple Health data provenance](https://doi.org/10.1016/j.fsidi.2024.301804)). If you travel, watch for this.
- **Parser errors.** Some exports ship with a malformed DTD block at the top of `export.xml`, and strict XML parsers then reject the entire file. The usual workaround: skip DTD validation and start reading at the `<HealthData>` root ([Health Unzipped troubleshooting](https://healthunzipped.com/apple-health-export-troubleshooting/)).

Exports can also come out incomplete. Maybe Health got interrupted mid-export, or the file got truncated in transfer. Quick sanity check: does the file end with the closing tag?

```bash
tail -c 100 apple_health_export/export.xml
# should end with </HealthData>
```

No closing tag? Run the export again.

## Export Apple Health data to Excel or CSV

Health has no CSV option. Every path to a spreadsheet means converting `export.xml` somehow.

### Option 1: Convert it in your browser

Drop `export.zip` or `export.xml` into our free [Apple Health export to CSV converter](/tools/apple-health-export-to-csv) and you get:

- **One CSV per record type**, like `StepCount.csv`, `HeartRate.csv` and `SleepAnalysis.csv`, with columns type, sourceName, sourceVersion, device, unit, creationDate, startDate, endDate and value.
- **Workouts.csv**, one row per workout.
- **ActivitySummary.csv**, one row per day of Move, Exercise and Stand ring totals.

All of it runs as JavaScript in your browser tab. Nothing gets uploaded. Before opening the files in Excel, two gotchas:

1. Excel caps out at **1,048,576 rows per sheet** ([Microsoft](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3)). Years of heart rate samples can blow past that. Filter by date first, or reach for Python, R or Numbers on the biggest files.
2. Steps and distance often get recorded by both iPhone and Apple Watch. Sum every row and you double-count ([how Health merges steps from both devices](/blog/how-to-track-steps-on-apple-watch)). Filter `sourceName` down to one device before totaling anything.

### Option 2: Open-source command-line tools

Comfortable in a terminal? These tools are documented in their READMEs.

[healthkit-to-sqlite](https://github.com/dogsheep/healthkit-to-sqlite) turns the zip into a SQLite database. Query it directly, or browse it with [Datasette](https://datasette.io/):

```bash
pip install healthkit-to-sqlite datasette
healthkit-to-sqlite export.zip healthkit.db
datasette healthkit.db
```

[krumjahn/applehealth](https://github.com/krumjahn/applehealth) converts locally to CSV or JSON. According to its README, the `convert` command makes no network requests and needs no third-party Python packages (Python 3.9+). The README also warns that PyPI installs may trail the latest release, so run it from a source checkout:

```bash
git clone https://github.com/krumjahn/applehealth.git && cd applehealth
./run convert ~/Downloads/export.zip --format both --out ./my-health-export
```

Want dashboards over time? [apple-health-grafana](https://github.com/k0rventen/apple-health-grafana/blob/main/README.md) loads the zip into InfluxDB and Grafana using Docker. Keep in mind it's a snapshot. No live sync.

### Option 3: An app that reads HealthKit directly

Third-party apps go through Apple's HealthKit API (our [Apple Health API guide](/blog/apple-health-api) covers how it works and the other ways to get data off the phone). You grant read permission per data type, and you can limit an app to a recent window of data instead of your full history ([Apple developer docs](https://developer.apple.com/documentation/healthkit/authorizing-access-to-health-data)). Several App Store export apps build on this to offer date and type filters plus CSV or JSON output, often behind paid tiers. Check current features and pricing in the App Store before buying. And read the privacy label.

## How to export sleep data from Apple Health

Short version: you can't export just sleep from the Health app. You export everything, then dig sleep out. (If you'd rather build a per-type shortcut, Shortcuts has a [Find Health Samples](https://support.apple.com/guide/shortcuts/intro-to-find-and-filter-actions-apd3c845e881/ios) action that [can return sleep phases since iOS 16.2](https://support.apple.com/en-us/101583).)

Sleep sits in `HKCategoryTypeIdentifierSleepAnalysis` records. Three things catch people out:

- **One row per stage segment, not per night.** Values cover in bed, core, deep, REM and awake. Sleep stages showed up with [watchOS 9](https://www.apple.com/newsroom/2022/06/watchos-9-delivers-new-ways-to-stay-connected-active-and-healthy/) in 2022, so older nights usually only have in bed and asleep. For what each stage means and how accurate the watch is, see [how to track sleep on Apple Watch](/blog/how-to-track-sleep-on-apple-watch).
- **The value is text.** One R user wiped out every sleep row by casting the value column to numbers ([John Goldin](https://www.johngoldin.com/blog/apple-health-export/2023-02-sleep-export/)).
- **Overlapping sources.** Watch, iPhone and third-party sleep apps can all write sleep. Pick one `sourceName` per night. Then decide whether a night belongs to the date you fell asleep or the date you woke up.

The converter's `SleepAnalysis.csv` gives you exactly those rows. Prefer a script? This one streams the file with Python's standard library, so memory stays flat:

```python
import csv, sys
import xml.etree.ElementTree as ET

src, out = sys.argv[1], sys.argv[2]
with open(out, "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["sourceName", "startDate", "endDate", "value"])
    for _, el in ET.iterparse(src, events=("end",)):
        if el.tag == "Record" and el.get("type") == "HKCategoryTypeIdentifierSleepAnalysis":
            w.writerow([el.get("sourceName"), el.get("startDate"),
                        el.get("endDate"), el.get("value")])
        el.clear()
```

```bash
python3 sleep_to_csv.py apple_health_export/export.xml sleep.csv
```

Parser blowing up near the top of the file? Probably that malformed DTD from earlier.

### Heart rate, steps and workouts

Same pattern, any type. Heart rate is `HKQuantityTypeIdentifierHeartRate`; steps are `HKQuantityTypeIdentifierStepCount`. Workouts are different: they're `Workout` elements, not `Record`s, which is why converters split them into their own file. Heart rate tends to be one of the biggest types, and it can come from several sources and features, so check `sourceName` before you average anything. For a friendlier look at a full year, see our [Apple Watch year in review guide](/blog/apple-watch-year-in-review).

## Health records and sharing with a doctor

Health Records stores clinical data downloaded straight from participating healthcare organizations. Apple says this data "does not traverse Apple's network" during download ([Apple support](https://support.apple.com/en-us/111755)). You'll only see it in your export if you connected a provider, and Apple doesn't document exactly how it shows up in the zip.

Your doctor almost certainly doesn't want a 2 GB XML file. Better options:

- **ECG PDFs.** Go to Browse > Heart > Electrocardiograms (ECG), tap a recording, then **Export a PDF for Your Doctor** ([Apple support](https://support.apple.com/en-us/120278)). One PDF per recording.
- **Share with Provider, if your Health app still offers it.** This feature sent selected Health data to participating US healthcare organizations. Apple has since taken down its FAQ, and the [iOS 27 sharing guide](https://support.apple.com/guide/iphone/share-your-health-data-iph5ede58c3d/27/ios/27) no longer has setup steps for doctors, though it still explains how to review or stop sharing with a provider. Look in the Health app's Sharing section, or ask your clinic whether it takes part.

## Keep your exported Apple Health data private

Inside the Health app, your data is encrypted on the device. With iOS 12+ and two-factor authentication, it's also end-to-end encrypted in iCloud ([Apple Platform Security](https://support.apple.com/guide/security/protecting-access-to-users-health-data-sec88be9900f/web)). Exporting throws all of that away. `export.zip` is a plain, unencrypted file with your health history and GPS routes of your workouts.

- Store it somewhere encrypted. Delete copies you don't need anymore.
- Don't upload it to converter sites you don't know. Use something that runs locally.
- Keep it out of git repos and shared folders.
- Uploading it to a chatbot creates a copy under that company's policy. AI companies typically aren't covered by HIPAA ([CDT](https://cdt.org/insights/ai-health-tools-pose-risks-for-user-privacy/)).

## When an export isn't the right tool

Exports are snapshots. By the next day yours is stale, and there's no scheduled export. So you redo the whole thing, and every time you end up with another unencrypted copy lying around.

If the real goal is asking an AI assistant about your data, a live connection works better. ChatGPT and Claude now have native Apple Health connectors in the US (we cover that in [our ChatGPT guide](/blog/connect-apple-health-to-chatgpt)). We make [Health MCP](/connect), a free iOS app, and it takes a different route. It keeps an always-current copy of your Apple Health data, encrypted on your iPhone with a key only you hold, and only decrypts it in a trusted client running on your own computer. Your AI assistant then reads it over MCP. That works with local MCP clients like Claude Desktop, Claude Code and Codex CLI. It needs iOS 18+ and Node 22+, and remote-only clients such as ChatGPT on web or mobile can't use it. Details live in our [privacy policy](/privacy), the [Claude setup guide](/blog/connect-apple-health-to-claude) and [why a private Apple Health MCP matters](/blog/private-apple-health-mcp).

## FAQ

### Can Apple Health export directly to CSV or Excel?

No. XML is the only built-in format. Convert `export.xml` with our [browser converter](/tools/apple-health-export-to-csv), a script, or a HealthKit export app.

### Can I export only a date range or one data type?

Not from the Health app. It's all or nothing. Filter afterward, use the Shortcuts Find Health Samples action, or grab an app that reads HealthKit per type.

### Can I export Apple Health data from a Mac or iCloud?

Apple only documents the export on iPhone (and iPad on iPadOS 17+). iCloud sync and encrypted computer backups do preserve Health data. They just aren't readable exports. For ways to see the data on a bigger screen, see [Apple Health on Mac](/blog/apple-health-on-mac).

### Why does my export say "Could not export data" or get stuck?

Keep Health in the foreground with the screen on, raise Auto-Lock, make sure you've got free storage, and try again. If `export.xml` doesn't end with `</HealthData>`, the export got cut off. Redo it.

### What is export_cda.xml?

It's your data again, in the HL7 Clinical Document Architecture format that medical systems use. For personal analysis, stick with `export.xml`. Once it's in CSV, our guide to [analyzing Apple Health data with AI](/blog/apple-health-ai) has prompts that avoid the usual double-counting and arithmetic mistakes.

### Does exporting share my data with anyone?

Exporting just creates a file. Nobody gets it until you send it somewhere. From that point on, it's unencrypted and subject to whatever rules apply where it lands.

*Hero photo: "iPhone 13 Pro and Apple Watch" by SimonWaldherr, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IPhone_13_Pro_and_Apple_Watch.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped.*
