import type { Metadata } from 'next';
import { APP_STORE_URL, SITE, breadcrumbNode, orgNode, pageMeta, personNode } from '@/lib/seo';
import { LastUpdated } from '@/lib/last-updated';
import pageDates from '@/lib/page-dates.json';

const PATH = '/apple-watch-accuracy';
const TITLE = 'How Accurate Is Apple Watch? What the Studies Show';
const DESC = 'Apple Watch accuracy by metric: heart rate, steps, calories, sleep, VO2 max and HRV, with the error each validation study found and a link to every source.';

export const metadata: Metadata = pageMeta(PATH, TITLE, DESC);

type Study = { name: string; href: string; watch: string; people: string; result: string };
type Metric = { id: string; name: string; error: string; use: string; intro: string; studies: Study[]; note: string; guide?: { href: string; label: string } };

const CHOE = { name: 'Choe & Kang, 2025', href: 'https://iopscience.iop.org/article/10.1088/1361-6579/adca82' };
const LAMBE_REVIEW = { name: 'Lambe et al., 2026', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12823594/' };

const metrics: Metric[] = [
  {
    id: 'heart-rate', name: 'Heart rate', error: 'About 4% on average', use: 'Resting heart rate and steady workouts',
    intro: 'This is the watch’s strongest number. Across pooled studies the average reading is within a beat of the reference, and most exercise studies put the error under 10%.',
    studies: [
      { ...LAMBE_REVIEW, watch: 'First model to Series 9 and Ultra 2', people: '22 studies pooled, 1,247 people', result: 'Read 0.27 bpm low on average; 95% of readings expected within about 7 bpm either way' },
      { ...CHOE, watch: 'Many models', people: '56 studies pooled across heart rate, steps and calories', result: 'Average error 4.43%' },
    ],
    note: 'In the 2026 review, agreement was best at rest and weaker during exercise with irregular movement and in people with an arrhythmia. The spread was narrower for watches with the newer sensor (Series 6 and later). For hard intervals or lifting, a chest strap is still the safer choice.',
  },
  {
    id: 'steps', name: 'Steps', error: 'About 8% on average', use: 'Weekly and monthly averages',
    intro: 'Step counts are close on normal walks. They fall apart when your arm isn’t swinging.',
    studies: [
      { ...CHOE, watch: 'Many models', people: '51 step comparisons', result: 'Average error 8.17%' },
      { name: 'Hong et al., 2024', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11281039/', watch: 'Series 6', people: '36 adults, 24 hours of normal life', result: 'Average error 6.4%' },
      { name: 'Özel et al., 2026', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13091583/', watch: 'Series 8', people: '42 adults aged 51 to 80', result: '1.9% too many walking normally; 36.4% too few with a rolling walker' },
    ],
    note: 'Strollers, shopping carts, walkers and very slow walking cause the biggest misses.',
    guide: { href: '/blog/how-to-track-steps-on-apple-watch', label: 'Apple Watch steps: where to find them and how accurate they are' },
  },
  {
    id: 'calories', name: 'Calories', error: 'About 28% on average', use: 'Comparing similar workouts over time',
    intro: 'Calories are a prediction built on top of heart rate and motion, and they have the largest average error of the pooled metrics here.',
    studies: [
      { ...CHOE, watch: 'Many models', people: '56 studies pooled across heart rate, steps and calories', result: 'Average error 27.96%' },
      { name: 'Kostrna et al., 2026', href: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0353261', watch: 'Series 8', people: '58 adults on an exercise bike (52 usable sessions)', result: 'Average error 36%, median 27%' },
      { ...LAMBE_REVIEW, watch: 'Mostly Series 2 or older', people: '8 studies, 270 people', result: 'Average error from about 10% (a running test) to more than 150% (a walking test)' },
    ],
    note: 'The error varies with the person and the activity, so it may not cancel out over a week. We recalculated the Kostrna averages and medians from the authors’ posted data.',
    guide: { href: '/blog/how-accurate-is-apple-watch-calorie-tracking', label: 'How accurate is Apple Watch calorie tracking?' },
  },
  {
    id: 'sleep', name: 'Sleep', error: 'Good at asleep vs awake, moderate on stages', use: 'Bedtimes and sleep time trends, not one night’s deep sleep',
    intro: 'The watch rarely misses sleep. It does miss time you spend lying awake, and several studies found that it undercounts deep sleep. Kappa measures agreement with a sleep lab: 0 is no better than chance and 1 is perfect.',
    studies: [
      { name: 'Topalidis et al., 2026', href: 'https://doi.org/10.1093/sleep/zsag327', watch: 'Series 9', people: '18 adults, up to 5 nights at home', result: '72% agreement on stages, kappa 0.56; total sleep 56 minutes too high, deep sleep 40 minutes too low' },
      { name: 'Schyvens et al., 2025', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/', watch: 'Series 8', people: '62 adults (20 usable Apple Watch nights)', result: 'Kappa 0.53, the best of six devices; total sleep about 20 minutes too high, deep sleep 25 minutes too low' },
      { name: 'Robbins et al., 2024', href: 'https://www.mdpi.com/1424-8220/24/20/6532', watch: 'Series 8', people: '35 healthy adults (29 with usable watch data)', result: 'Kappa 0.60; deep sleep 43 minutes too low, total sleep close to the lab' },
      { name: 'Lee et al., 2023', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10654909/', watch: 'Series 8', people: '26 people with sleep complaints', result: '56% agreement on stages, kappa 0.30' },
    ],
    note: 'Several of these have a stake in the result. Oura funded Robbins, and most of the Lee authors work for or hold stock in the maker of a sleep app in the same test. Two Topalidis authors have ties to the company behind the algorithm that scored best. All four studies used Apple’s sleep model from before its 2025 retraining, which Apple says improved how it spots quiet wakefulness.',
    guide: { href: '/blog/how-to-track-sleep-on-apple-watch', label: 'How to track sleep on Apple Watch and read the stages' },
  },
  {
    id: 'vo2-max', name: 'VO2 max', error: '13 to 16% in independent lab tests', use: 'Your own trend over months',
    intro: 'Apple calls it Cardio Fitness. It’s estimated from heart rate and pace outdoors, and independent studies of mostly young adults found that it reads low.',
    studies: [
      { name: 'Lambe et al., 2026', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13141568/', watch: 'Series 10', people: '40 adults tested, 35 analyzed', result: 'Read 6.25 mL/kg/min low; average error 13.2%' },
      { name: 'Lambe et al., 2025', href: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0323741', watch: 'Series 5 to Ultra 2', people: '30 adults tested, 28 analyzed', result: 'Read 6.07 mL/kg/min low; average error 13.3%' },
      { name: 'Caserman et al., 2024', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11325102/', watch: 'Series 7', people: '19 adults', result: 'Read 4.5 mL/kg/min low; average error 15.8%' },
      { name: 'Apple white paper, 2021', href: 'https://www.apple.com/healthcare/docs/site/Using_Apple_Watch_to_Estimate_Cardio_Fitness_with_VO2_max.pdf', watch: 'Series 4', people: '221 adults, average age 55', result: 'Read 1.4 mL/kg/min high, give or take 4.7' },
    ],
    note: 'Apple compared the watch with a projected maximum from a gentler test, in an older group. The independent teams pushed people to exhaustion and measured it directly.',
    guide: { href: '/blog/apple-watch-vo2-max', label: 'Apple Watch VO2 max: how accurate is Cardio Fitness?' },
  },
  {
    id: 'hrv', name: 'HRV', error: 'About 29% (20 ms) in one study', use: 'Weekly averages against your own baseline',
    intro: 'Heart rate variability has the thinnest evidence of the six. The 2026 review behind the heart rate figures found only one HRV study that met its criteria, the O’Grady study below.',
    studies: [
      { name: 'O’Grady et al., 2024', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11478500/', watch: 'Series 9 and Ultra 2', people: '39 adults, 316 morning readings', result: 'Read 8.3 ms low; average error 20.5 ms, or 29%' },
      { name: 'Bonneval et al., 2025', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12031371/', watch: 'Series 6', people: '78 healthy adults', result: 'Near-perfect for heart rate at rest, only moderate agreement for HRV' },
    ],
    note: 'A jump of 10 or 15 ms from one morning to the next can be measurement error alone.',
    guide: { href: '/blog/apple-watch-hrv', label: 'Apple Watch HRV: what it means and how to read it' },
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${SITE}${PATH}#page`, url: `${SITE}${PATH}`, name: TITLE, description: DESC, dateModified: pageDates[PATH], author: { '@id': personNode['@id'] }, publisher: { '@id': `${SITE}/#org` }, citation: [...new Set(metrics.flatMap((m) => m.studies.map((s) => s.href)))] },
    breadcrumbNode([{ name: 'Apple Watch accuracy', path: PATH }]),
    orgNode,
    personNode,
  ],
};

export default function AppleWatchAccuracy() {
  return <main className="guide wrap article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <p className="eyebrow">APPLE WATCH ACCURACY</p>
    <h1>How accurate is Apple Watch?</h1>
    <LastUpdated path={PATH} />
    <div className="article-body">
      <p>It depends on the number. Apple Watch is very good at heart rate (about 4% average error) and decent at steps (about 8%). Calories are a rough estimate (about 28%). Sleep stages, VO2 max and HRV are more useful as trends than as single readings.</p>
      <p>This page collects the published studies that tested the watch against lab or reference equipment, one metric at a time.</p>
      <table>
        <thead><tr><th>Metric</th><th>Typical error</th><th>What you can rely on it for</th></tr></thead>
        <tbody>{metrics.map((m) => <tr key={m.id}><td><a href={`#${m.id}`}>{m.name}</a></td><td>{m.error}</td><td>{m.use}</td></tr>)}</tbody>
      </table>
      <p>“Average error” here is the mean absolute percentage error: how far off a typical reading is, ignoring direction. The rows come from different studies, so use them as a guide to which numbers deserve more trust, not as an exact ranking.</p>
      {metrics.map((m) => <section key={m.id}>
        <h2 id={m.id}>{m.name}</h2>
        <p>{m.intro}</p>
        <table>
          <thead><tr><th>Study</th><th>Watch</th><th>Who was tested</th><th>What it found</th></tr></thead>
          <tbody>{m.studies.map((s) => <tr key={s.href}><td><a href={s.href}>{s.name}</a></td><td>{s.watch}</td><td>{s.people}</td><td>{s.result}</td></tr>)}</tbody>
        </table>
        <p>{m.note}</p>
        {m.guide ? <p>Full guide: <a href={m.guide.href}>{m.guide.label}</a>.</p> : null}
      </section>)}
      <h2 id="limits">What these studies can’t tell you</h2>
      <ul>
        <li><strong>None of them tested the newest watches.</strong> The most recent model in the tables that name one is the Series 10. Newer hardware and software may do better, but that hasn’t been shown independently in the studies listed here.</li>
        <li><strong>Many of the groups were small, young and healthy.</strong> Results may not carry over to older people or anyone with a heart condition.</li>
        <li><strong>An average hides the spread.</strong> A metric can be right on average and still be well off for you on a given day.</li>
      </ul>
      <p>None of this is medical advice. If a reading worries you, or you have symptoms, talk to a doctor.</p>
      <h2 id="method">How we chose the studies</h2>
      <p>We looked for peer-reviewed studies and meta-analyses that compared Apple Watch with a reference device, and added Apple’s own VO2 max validation because it is the main counterpoint. This is a selection, not a systematic review. For that, read the <a href={LAMBE_REVIEW.href}>living review in npj Digital Medicine</a>, which covers 82 studies. If we’ve missed a study or got a figure wrong, email <a href="mailto:support@healthmcp.cc">support@healthmcp.cc</a>.</p>
      <p>Comparing brands? See <a href="/blog/whoop-vs-apple-watch">WHOOP vs Apple Watch</a>. To check your own numbers, you can <a href="/blog/export-apple-health-data">export your Apple Health data</a> and turn it into spreadsheets with our free <a href="/tools/apple-health-export-to-csv">CSV converter</a>.</p>
    </div>
    <aside className="article-cta"><strong>Ask your AI assistant about your own trends.</strong><p>We make Health MCP, a free iPhone app that encrypts your Apple Health data with a key only you hold and syncs it to an assistant you choose.</p><a className="cta" href={APP_STORE_URL}>Get Health MCP</a> <a className="text-link" href="/connect">Setup guide</a></aside>
  </main>;
}
