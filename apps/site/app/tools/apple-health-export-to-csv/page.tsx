import type { Metadata } from 'next';
import { pageJsonLd, pageMeta, SITE } from '@/lib/seo';
import { LastUpdated } from '@/lib/last-updated';
import Converter from './converter';

const PATH = '/tools/apple-health-export-to-csv';
const TITLE = 'Apple Health Export to CSV Converter (Free)';
const DESC = 'Convert your Apple Health export.zip or export.xml to CSV files in your browser. Free, no sign-up, and your health data is never uploaded.';

export const metadata: Metadata = pageMeta(PATH, TITLE, DESC);

const faqs = [
  { q: 'Is my health data uploaded anywhere?', a: 'No. The converter runs as JavaScript in your browser tab. It reads the file from your disk, builds the CSV files in memory, and hands them back as downloads. You can load the page, turn off Wi-Fi, and it still works.' },
  { q: 'Which file should I choose?', a: 'Either the export.zip that the Health app creates, or the export.xml inside it. Choosing the ZIP saves you a step. Ignore export_cda.xml; it holds the same data in a clinical document format.' },
  { q: 'How long does it take?', a: 'It depends on how much history you have. A few years of Apple Watch data is often a few hundred megabytes of XML and takes under a minute on a recent laptop. Very large exports (several gigabytes) work best in desktop Chrome, Edge, or Firefox.' },
  { q: 'Why are the dates in my local time with an offset?', a: 'Apple writes every timestamp with the UTC offset of the device at the time, for example 2026-03-01 07:12:44 -0800. The converter keeps that value exactly as Apple wrote it so nothing is shifted by mistake.' },
  { q: 'Can I open the files in Excel or Google Sheets?', a: 'Yes. Each file is a standard comma-separated CSV with a UTF-8 byte order mark, so Excel shows device names and units with accents or curly quotes correctly. Heart rate and step files can have millions of rows; Excel stops at about 1,048,576 rows per sheet, so filter by date first or use a tool like Python, R, or Numbers for the biggest files.' },
  { q: 'What about workout routes and ECGs?', a: 'GPS routes are separate GPX files in the export’s workout-routes folder, and ECG recordings are CSV files in the electrocardiograms folder. They are already in open formats, so this tool leaves them alone.' },
];

const jsonLd = pageJsonLd(PATH, TITLE, DESC);
const appLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Apple Health Export to CSV Converter', url: `${SITE}${PATH}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any (runs in the browser)', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': `${SITE}/#org` } };
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

export default function Page() {
  return <main className="guide wrap">
    <p className="eyebrow">FREE TOOL</p>
    <h1>Apple Health export to CSV.</h1>
    <LastUpdated path={PATH} />
    <p className="lead">Turn the Health app’s export into one clean CSV per data type: steps, heart rate, sleep, workouts and the rest. It all happens in your browser, so your data never leaves your computer.</p>
    <Converter />

    <section>
      <h2>How to export your Apple Health data</h2>
      <ol>
        <li>On your iPhone, open the Health app.</li>
        <li>Tap your profile picture or initials in the top-right corner.</li>
        <li>Scroll down and tap <strong>Export All Health Data</strong>, then confirm with <strong>Export</strong>. A large history can take several minutes.</li>
        <li>Send the resulting <code>export.zip</code> to your computer with AirDrop, Files, or iCloud Drive.</li>
        <li>Drop it on the converter above.</li>
      </ol>
    </section>

    <section>
      <h2>What you get</h2>
      <p>Apple stores everything in a single <code>export.xml</code> file, which spreadsheets can’t open in any useful way. The converter splits it into separate files:</p>
      <ul>
        <li><strong>One CSV per record type</strong>, such as <code>StepCount.csv</code>, <code>HeartRate.csv</code> and <code>SleepAnalysis.csv</code>. Columns: type, sourceName, sourceVersion, device, unit, creationDate, startDate, endDate, value.</li>
        <li><strong>Workouts.csv</strong>, with one row per workout: activity type, duration, start and end time, plus distance, energy and heart rate statistics when your export includes them.</li>
        <li><strong>ActivitySummary.csv</strong>, with one row per day of Move, Exercise and Stand ring totals and goals.</li>
      </ul>
      <p className="note">Steps and distance are often recorded by both your iPhone and your Apple Watch. Adding up the raw rows double-counts them. Filter by <code>sourceName</code> to one device, or compare against the daily totals the Health app shows.</p>
    </section>

    <section>
      <h2>Skip the export: ask your AI assistant directly</h2>
      <p>A CSV is a snapshot. If you want to ask questions about your health data with Claude, ChatGPT’s Codex or another AI assistant, <a href="/connect">Health MCP</a> keeps an encrypted, always-current copy that your assistant can read over MCP, with a key only you hold. It’s free on the App Store. See <a href="/blog/connect-apple-health-to-claude">how to connect Apple Health to Claude</a> or <a href="/blog/connect-apple-health-to-chatgpt">to ChatGPT</a>.</p>
    </section>

    <section id="faq">
      <h2>Frequently asked questions</h2>
      {faqs.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
  </main>;
}
