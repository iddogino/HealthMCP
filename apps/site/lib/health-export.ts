// Client-side Apple Health export.xml → CSV conversion. Nothing here touches the network.

export type OutFile = { name: string; rows: number; size: number; crc: number; blob: Blob };
export type Progress = { bytesRead: number; totalBytes: number; records: number };

const RECORD_COLS = ['type', 'sourceName', 'sourceVersion', 'device', 'unit', 'creationDate', 'startDate', 'endDate', 'value'];
const WORKOUT_COLS = ['workoutActivityType', 'duration', 'durationUnit', 'totalDistance', 'totalDistanceUnit', 'totalEnergyBurned', 'totalEnergyBurnedUnit', 'sourceName', 'sourceVersion', 'device', 'creationDate', 'startDate', 'endDate'];
const BOM = '﻿';
const FLUSH_BYTES = 1 << 20;

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(crc: number, data: Uint8Array) {
  let c = ~crc;
  for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return ~c >>> 0;
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
function unescapeXml(s: string) {
  return s.indexOf('&') < 0 ? s : s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENTITIES[e] ?? m);
}
function parseAttrs(s: string) {
  const out: Record<string, string> = {};
  const re = /([\w:.-]+)\s*=\s*"([^"]*)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) out[m[1]] = unescapeXml(m[2]);
  return out;
}
function csvCell(v: string | undefined) {
  if (v == null) return '';
  return /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
export function shortType(t: string) {
  return t.replace(/^HK(Quantity|Category|Correlation|DataType|Workout)?TypeIdentifier/, '').replace(/^HKDataType/, '') || t;
}
function safeName(s: string) {
  return s.replace(/[^\w.-]+/g, '_').slice(0, 80) || 'Unknown';
}

class CsvSink {
  rows = 0; size = 0; crc = 0;
  private parts: Uint8Array<ArrayBuffer>[] = [];
  private pending: string[] = [];
  private pendingLen = 0;
  name: string;
  constructor(name: string, header: string[]) { this.name = name; this.push(BOM + header.join(',') + '\r\n', false); }
  push(line: string, isRow = true) {
    if (isRow) this.rows++;
    this.pending.push(line);
    this.pendingLen += line.length;
    if (this.pendingLen >= FLUSH_BYTES) this.flush();
  }
  private flush() {
    if (!this.pending.length) return;
    const bytes = new TextEncoder().encode(this.pending.join(''));
    this.crc = crc32(this.crc, bytes);
    this.size += bytes.length;
    this.parts.push(bytes);
    this.pending = []; this.pendingLen = 0;
  }
  finish(): OutFile {
    this.flush();
    return { name: this.name, rows: this.rows, size: this.size, crc: this.crc, blob: new Blob(this.parts, { type: 'text/csv' }) };
  }
}

export class HealthExportConverter {
  private sinks = new Map<string, CsvSink>();
  private workouts: Record<string, string>[] = [];
  private workoutCols = new Set(WORKOUT_COLS);
  private activity: Record<string, string>[] = [];
  private activityCols = new Set<string>();
  private current: Record<string, string> | null = null;
  private buf = '';
  records = 0;
  sawHealthData = false;

  feed(text: string) {
    this.buf += text;
    const re = /<(\/?)(Record|Workout|WorkoutStatistics|ActivitySummary|HealthData)\b([^>]*)>/g;
    let m: RegExpExecArray | null;
    let end = 0;
    while ((m = re.exec(this.buf))) {
      end = re.lastIndex;
      const [, closing, tag, rest] = m;
      if (tag === 'HealthData') { this.sawHealthData = true; continue; }
      if (closing) { if (tag === 'Workout' && this.current) { this.workouts.push(this.current); this.current = null; } continue; }
      const selfClosing = rest.endsWith('/');
      const a = parseAttrs(rest);
      if (tag === 'Record') this.record(a);
      else if (tag === 'Workout') {
        if (this.current) this.workouts.push(this.current);
        this.current = a;
        if (selfClosing) { this.workouts.push(a); this.current = null; }
      } else if (tag === 'WorkoutStatistics' && this.current && a.type) {
        const t = shortType(a.type);
        for (const k of ['sum', 'average', 'minimum', 'maximum'] as const) if (a[k]) {
          const col = `${t}_${k}${a.unit ? ` (${a.unit})` : ''}`;
          this.current[col] = a[k];
          this.workoutCols.add(col);
        }
      } else if (tag === 'ActivitySummary') {
        Object.keys(a).forEach((k) => this.activityCols.add(k));
        this.activity.push(a);
      }
    }
    let keepFrom = Math.max(end, this.buf.lastIndexOf('<'));
    if (keepFrom > end && this.buf.indexOf('>', keepFrom) >= 0) keepFrom = this.buf.length;
    if (end === 0 && keepFrom < 0) keepFrom = this.buf.length;
    this.buf = this.buf.slice(keepFrom);
  }

  private record(a: Record<string, string>) {
    const type = a.type ?? 'Unknown';
    let sink = this.sinks.get(type);
    if (!sink) { sink = new CsvSink(`${safeName(shortType(type))}.csv`, RECORD_COLS); this.sinks.set(type, sink); }
    sink.push(RECORD_COLS.map((c) => csvCell(c === 'type' ? shortType(type) : a[c])).join(',') + '\r\n');
    this.records++;
  }

  finish(): OutFile[] {
    if (this.current) { this.workouts.push(this.current); this.current = null; }
    const files = [...this.sinks.values()].map((s) => s.finish());
    const table = (name: string, cols: string[], rows: Record<string, string>[]) => {
      const sink = new CsvSink(name, cols);
      for (const r of rows) sink.push(cols.map((c) => csvCell(c === 'workoutActivityType' ? r[c]?.replace(/^HKWorkoutActivityType/, '') : r[c])).join(',') + '\r\n');
      return sink.finish();
    };
    if (this.workouts.length) files.push(table('Workouts.csv', [...this.workoutCols], this.workouts));
    if (this.activity.length) files.push(table('ActivitySummary.csv', [...this.activityCols], this.activity));
    const seen = new Set<string>();
    for (const f of files) { let n = f.name, i = 2; while (seen.has(n.toLowerCase())) n = f.name.replace(/\.csv$/, `_${i++}.csv`); f.name = n; seen.add(n.toLowerCase()); }
    return files.sort((x, y) => y.rows - x.rows);
  }
}

// Locate export.xml inside export.zip via the central directory (handles zip64 and data descriptors).
async function zipEntry(file: Blob): Promise<{ raw: Blob; deflate: boolean }> {
  const tailLen = Math.min(file.size, 65557 + 20);
  const tail = new DataView(await file.slice(file.size - tailLen).arrayBuffer());
  let eocd = -1;
  for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('This file does not look like a ZIP archive.');
  let cdCount = tail.getUint16(eocd + 10, true);
  let cdSize = tail.getUint32(eocd + 12, true);
  let cdOffset = tail.getUint32(eocd + 16, true);
  if (cdOffset === 0xffffffff || cdCount === 0xffff) {
    const loc = eocd - 20;
    if (loc < 0 || tail.getUint32(loc, true) !== 0x07064b50) throw new Error('Unsupported ZIP64 archive.');
    const z64Off = Number(tail.getBigUint64(loc + 8, true));
    const z64 = new DataView(await file.slice(z64Off, z64Off + 56).arrayBuffer());
    cdCount = Number(z64.getBigUint64(32, true));
    cdSize = Number(z64.getBigUint64(40, true));
    cdOffset = Number(z64.getBigUint64(48, true));
  }
  const cd = new DataView(await file.slice(cdOffset, cdOffset + cdSize).arrayBuffer());
  const dec = new TextDecoder();
  let p = 0;
  for (let n = 0; n < cdCount && p + 46 <= cd.byteLength; n++) {
    if (cd.getUint32(p, true) !== 0x02014b50) break;
    const method = cd.getUint16(p + 10, true);
    let csize = cd.getUint32(p + 20, true);
    let usize = cd.getUint32(p + 24, true);
    const nameLen = cd.getUint16(p + 28, true), extraLen = cd.getUint16(p + 30, true), commentLen = cd.getUint16(p + 32, true);
    let localOff = cd.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(cd.buffer, cd.byteOffset + p + 46, nameLen));
    let e = p + 46 + nameLen;
    const eEnd = e + extraLen;
    while (e + 4 <= eEnd) {
      const id = cd.getUint16(e, true), len = cd.getUint16(e + 2, true);
      if (id === 1) {
        let q = e + 4;
        if (usize === 0xffffffff) { usize = Number(cd.getBigUint64(q, true)); q += 8; }
        if (csize === 0xffffffff) { csize = Number(cd.getBigUint64(q, true)); q += 8; }
        if (localOff === 0xffffffff) { localOff = Number(cd.getBigUint64(q, true)); }
      }
      e += 4 + len;
    }
    p = eEnd + commentLen;
    if (!/(^|\/)export\.xml$/i.test(name)) continue;
    const lh = new DataView(await file.slice(localOff, localOff + 30).arrayBuffer());
    if (lh.getUint32(0, true) !== 0x04034b50) throw new Error('The ZIP archive looks damaged.');
    const dataStart = localOff + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
    if (method !== 0 && method !== 8) throw new Error('Unsupported ZIP compression. Unzip the file and choose export.xml instead.');
    if (method === 8 && typeof DecompressionStream === 'undefined') throw new Error('This browser cannot unzip files. Unzip the export and choose export.xml instead.');
    return { raw: file.slice(dataStart, dataStart + csize), deflate: method === 8 };
  }
  throw new Error('No export.xml found in this ZIP. Choose the export.zip from the Health app, or the export.xml inside it.');
}

export async function convertHealthExport(file: File, onProgress: (p: Progress) => void, signal?: AbortSignal): Promise<OutFile[]> {
  const isZip = /\.zip$/i.test(file.name) || file.type.includes('zip');
  const conv = new HealthExportConverter();
  const entry = isZip ? await zipEntry(file) : { raw: file as Blob, deflate: false };
  const totalBytes = entry.raw.size;
  let bytesRead = 0;
  let source = (entry.raw.stream() as ReadableStream<Uint8Array>).pipeThrough(new TransformStream<Uint8Array, Uint8Array>({ transform(chunk, ctl) { bytesRead += chunk.length; ctl.enqueue(chunk); } }));
  if (entry.deflate) source = source.pipeThrough(new DecompressionStream('deflate-raw') as unknown as ReadableWritablePair<Uint8Array, Uint8Array>);
  const reader = source.getReader();
  const decoder = new TextDecoder('utf-8');
  let last = 0;
  for (;;) {
    if (signal?.aborted) { await reader.cancel(); throw new DOMException('Cancelled', 'AbortError'); }
    const { value, done } = await reader.read();
    if (done) break;
    conv.feed(decoder.decode(value, { stream: true }));
    const now = performance.now();
    if (now - last > 120) { last = now; onProgress({ bytesRead, totalBytes, records: conv.records }); await new Promise((r) => setTimeout(r, 0)); }
  }
  conv.feed(decoder.decode());
  if (!conv.sawHealthData && conv.records === 0) throw new Error('This does not look like an Apple Health export. Choose export.zip or export.xml from the Health app.');
  onProgress({ bytesRead, totalBytes, records: conv.records });
  return conv.finish();
}

// Minimal stored (uncompressed) ZIP writer; CRCs are already computed while the CSVs were built.
export function buildZip(files: OutFile[]): Blob {
  const enc = new TextEncoder();
  const parts: BlobPart[] = [];
  const central: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  const d = new Date();
  const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const f of files) {
    const name = enc.encode(f.name);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
    lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, f.crc, true);
    lh.setUint32(18, f.size, true); lh.setUint32(22, f.size, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    parts.push(lh.buffer, name, f.blob);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
    ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, f.crc, true);
    ch.setUint32(20, f.size, true); ch.setUint32(24, f.size, true); ch.setUint16(28, name.length, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + f.size;
  }
  if (offset > 0xfffffff0) throw new Error('The CSV files are too large for one ZIP. Download them one at a time instead.');
  const cdSize = central.reduce((n, c) => n + c.length, 0);
  const eocd = new DataView(new ArrayBuffer(22));
  eocd.setUint32(0, 0x06054b50, true); eocd.setUint16(8, files.length, true); eocd.setUint16(10, files.length, true);
  eocd.setUint32(12, cdSize, true); eocd.setUint32(16, offset, true);
  return new Blob([...parts, ...central, eocd.buffer], { type: 'application/zip' });
}
