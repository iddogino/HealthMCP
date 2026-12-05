import pageDates from './page-dates.json';

const dates: Record<string, string> = pageDates;

export function LastUpdated({ path }: { path: string }) {
  const iso = dates[path];
  if (!iso) return null;
  const label = new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  return <p className="article-meta">Last updated <time dateTime={iso}>{label}</time></p>;
}
