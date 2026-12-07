'use client';
import { useRef, useState } from 'react';
import { Download, FileUp, Loader2 } from 'lucide-react';
import { buildZip, convertHealthExport, type OutFile, type Progress } from '@/lib/health-export';

const fmtBytes = (n: number) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : n < 1073741824 ? `${(n / 1048576).toFixed(1)} MB` : `${(n / 1073741824).toFixed(2)} GB`;
const fmtNum = (n: number) => n.toLocaleString('en-US');

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export default function Converter() {
  const [status, setStatus] = useState<'idle' | 'working' | 'done' | 'error'>('idle');
  const [progress, setProgress] = useState<Progress | null>(null);
  const [files, setFiles] = useState<OutFile[]>([]);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [drag, setDrag] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);

  async function run(file: File) {
    abort.current?.abort();
    const ctl = new AbortController(); abort.current = ctl;
    setStatus('working'); setFiles([]); setError(''); setFileName(file.name); setProgress({ bytesRead: 0, totalBytes: file.size, records: 0 });
    try {
      const out = await convertHealthExport(file, setProgress, ctl.signal);
      if (ctl.signal.aborted) return;
      setFiles(out); setStatus('done');
    } catch (e) {
      if ((e as Error).name === 'AbortError') { setStatus('idle'); return; }
      setError((e as Error).message || 'Something went wrong reading this file.'); setStatus('error');
    }
  }

  const pct = progress && progress.totalBytes ? Math.min(100, Math.round((progress.bytesRead / progress.totalBytes) * 100)) : 0;
  const totalRows = files.reduce((n, f) => n + f.rows, 0);

  return <div className="converter">
    <div
      className={`dropzone${drag ? ' dropzone-active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) void run(f); }}
    >
      <FileUp size={28} aria-hidden />
      <p><strong>Drop export.zip or export.xml here</strong></p>
      <p className="dropzone-sub">The file is read by your browser. It is never uploaded.</p>
      <button type="button" className="cta" onClick={() => input.current?.click()} disabled={status === 'working'}>Choose file</button>
      <input ref={input} type="file" accept=".zip,.xml,application/zip,text/xml,application/xml" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void run(f); e.target.value = ''; }} />
    </div>

    <div role="status" aria-live="polite">
      {status === 'working' && progress && <div className="converter-progress">
        <p><Loader2 size={16} className="spin" aria-hidden /> Reading {fileName}: {pct}% · {fmtNum(progress.records)} records</p>
        <div className="bar"><span style={{ width: `${pct}%` }} /></div>
        <button type="button" className="text-link" onClick={() => abort.current?.abort()}>Cancel</button>
      </div>}
      {status === 'error' && <p className="converter-error">{error}</p>}
    </div>

    {status === 'done' && <div className="converter-results">
      <div className="converter-summary">
        <p><strong>{fmtNum(totalRows)} rows</strong> in {files.length} CSV files from {fileName}.</p>
        <button type="button" className="cta" onClick={() => { try { save(buildZip(files), 'apple-health-csv.zip'); } catch (e) { setError((e as Error).message); setStatus('error'); } }}><Download size={16} aria-hidden /> Download all (ZIP)</button>
      </div>
      <table>
        <thead><tr><th>File</th><th>Rows</th><th>Size</th><th><span className="sr-only">Download</span></th></tr></thead>
        <tbody>{files.map((f) => <tr key={f.name}>
          <td><code>{f.name}</code></td><td>{fmtNum(f.rows)}</td><td>{fmtBytes(f.size)}</td>
          <td><button type="button" className="text-link" onClick={() => save(f.blob, f.name)} aria-label={`Download ${f.name}`}>Download</button></td>
        </tr>)}</tbody>
      </table>
    </div>}
  </div>;
}
