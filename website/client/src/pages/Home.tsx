import { useMemo, useState } from "react";
import {
  Check,
  ClipboardPaste,
  Download,
  FileText,
  Fingerprint,
  LockKeyhole,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

type RoomKey = "reading" | "session" | "deconstruction";
type Result = Record<string, unknown>;

const SAMPLE = `ASSISTANT: I reviewed the folder. It contains evidence that the House ran on specific inputs, but not proof that every registered Python ran.

USER: I want the work to move forward instead of becoming another audit.

ASSISTANT: The wrapper chain is separate from the historical room sources. The source hash remains unchanged.

USER: Then put the actual work in the webpage so I can use the system without depending on another AI.`;

const SESSION_TERMS: Record<string, string[]> = {
  pulse: ["pulse", "pressure", "charge", "grief", "urgency", "friction"],
  velocity: ["velocity", "movement", "momentum", "direction", "transfer", "forward"],
  presence: ["presence", "attention", "grounding", "stability", "observable"],
  thermodynamics: ["thermodynamic", "thermodynamics", "heat", "cold", "energy", "friction"],
  symbolic: ["numerology", "pythagorean", "chaldean", "pendulum", "polarity", "light", "dark", "octave", "shadow", "astrology", "natal"],
};

const SHA256 = async (value: string) => {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const paragraphs = (text: string) => text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);

const readingAnalysis = (text: string, hash: string): Result => {
  const paras = paragraphs(text);
  const tokens = paras.map((part) => part.toLowerCase().match(/[a-z0-9']+/g) ?? []);
  const shifts: Array<{ from: number; to: number; overlap: number }> = [];
  for (let index = 1; index < tokens.length; index += 1) {
    const left = new Set(tokens[index - 1]);
    const right = new Set(tokens[index]);
    const union = new Set([...left, ...right]);
    const intersection = [...left].filter((token) => right.has(token)).length;
    const overlap = union.size ? intersection / union.size : 1;
    if (overlap < 0.08) shifts.push({ from: index - 1, to: index, overlap: Number(overlap.toFixed(3)) });
  }
  const counts: Record<string, number> = {};
  tokens.flat().forEach((token) => {
    if (token.length >= 5) counts[token] = (counts[token] ?? 0) + 1;
  });
  const anchors = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12);
  return {
    room: "Reading Room",
    function: "Sustain attention and preserve sequence before interpretation.",
    source_sha256: hash,
    source_preserved: true,
    paragraph_count: paras.length,
    topic_shift_flags: shifts,
    recurring_anchors: anchors,
  };
};

const sessionAnalysis = (text: string, hash: string): Result => {
  const low = text.toLowerCase();
  const signals = Object.fromEntries(
    Object.entries(SESSION_TERMS)
      .map(([name, terms]) => [name, terms.filter((term) => low.includes(term))])
      .filter(([, hits]) => (hits as string[]).length > 0),
  );
  const hasDate = /\b(?:0?[1-9]|1[0-2])[/. -](?:0?[1-9]|[12]\d|3[01])[/. -](?:19|20)\d{2}\b/.test(text);
  const hasPlace = /\b(?:birthplace|born in|place of birth|mesa|payson|prescott|phoenix|arizona)\b/i.test(text);
  const hasTime = /\b(?:birth time|time of birth|\d{1,2}:\d{2}\s*(?:am|pm|a\.?m\.?|p\.?m\.?))\b/i.test(text);
  return {
    room: "Session Room",
    function: "Run bounded symbolic/self-architecture session lenses while keeping interpretation separate from fact.",
    source_sha256: hash,
    source_preserved: true,
    pattern_signals: signals,
    astrology: {
      status: hasDate && hasPlace && hasTime ? "ready_for_natal_chart" : "defer_missing_data",
      date: hasDate,
      place: hasPlace,
      time: hasTime,
      missing: [!hasDate && "date", !hasPlace && "place", !hasTime && "time"].filter(Boolean),
    },
    boundary: "Symbolic interpretation does not establish provenance, causation, diagnosis, or external fact.",
  };
};

const deconstructionAnalysis = (text: string, hash: string): Result => {
  const lines = text.split(/\r?\n/);
  const rows = lines.map((line, index) => {
    const match = line.match(/^\s*(USER|ASSISTANT|ATTACHMENT|SYSTEM|DATE|TIME PREPARED):\s*(.*)$/i);
    return {
      line_index: index,
      speaker: match?.[1]?.toUpperCase() ?? null,
      text: match?.[2] ?? line,
      certainty_terms: (line.match(/\b(?:verified|confirmed|unconfirmed|unknown|exact|historical|source|evidence|not proof)\b/gi) ?? []).map((term) => term.toLowerCase()),
    };
  });
  return {
    room: "Deconstruction Room",
    function: "Protect actor, voice, source, motive, and certainty from convenient merging.",
    source_sha256: hash,
    source_preserved: true,
    attribution_rows: rows,
    labeled_rows: rows.filter((row) => row.speaker).length,
    unlabeled_rows: rows.filter((row) => !row.speaker && row.text.trim()).length,
  };
};

const downloadJson = (name: string, value: unknown) => {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
};

export default function Home() {
  const [source, setSource] = useState("");
  const [hash, setHash] = useState("");
  const [activeRoom, setActiveRoom] = useState<RoomKey>("reading");
  const [results, setResults] = useState<Partial<Record<RoomKey, Result>>>({});
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState("No source has been processed.");

  const stats = useMemo(() => ({
    chars: source.length,
    words: source.trim() ? source.trim().split(/\s+/).length : 0,
    paragraphs: paragraphs(source).length,
  }), [source]);

  const analyze = async (rooms: RoomKey[] = [activeRoom]) => {
    if (!source.trim()) {
      setNotice("Paste or load a transcript first. Nothing was changed.");
      return;
    }
    setRunning(true);
    const nextHash = await SHA256(source);
    const next = { ...results };
    rooms.forEach((room) => {
      next[room] = room === "reading" ? readingAnalysis(source, nextHash) : room === "session" ? sessionAnalysis(source, nextHash) : deconstructionAnalysis(source, nextHash);
    });
    setHash(nextHash);
    setResults(next);
    setNotice(`Derived ${rooms.length} ${rooms.length === 1 ? "record" : "records"} locally. Source preserved.`);
    setRunning(false);
  };

  const loadFile = async (file?: File) => {
    if (!file) return;
    setSource(await file.text());
    setResults({});
    setHash("");
    setNotice(`Loaded ${file.name}. It has not been analyzed yet.`);
  };

  const current = results[activeRoom];

  return (
    <main className="rmhh-shell">
      <header className="rmhh-header">
        <div className="brand-lockup"><div className="brand-mark">R·M·H·H</div><div><p className="eyebrow">Reverend Matthew Homeless Homie</p><h1>Deterministic Workbench</h1></div></div>
        <div className="ai-boundary"><ShieldCheck size={16} /> No AI runtime · No LLM · No opaque router</div>
      </header>

      <section className="hero-grid">
        <div className="hero-copy"><p className="eyebrow copper">SOURCE BEFORE INTERPRETATION</p><h2>Read the whole thing<br /><em>before deciding what it is.</em></h2><p className="hero-lede">A clean webpage boundary for the House: explicit input, reproducible analysis, visible hashes, and derived records you can inspect without handing the work to another AI.</p><div className="hero-status"><span className="status-dot" /> Browser-local analysis ready <span className="separator">/</span> Drive remains archive-only</div></div>
        <div className="hero-card"><div className="card-kicker"><Fingerprint size={15} /> OPERATING CONTRACT</div><div className="contract-row"><span>Reads</span><strong>one transcript</strong></div><div className="contract-row"><span>Derives</span><strong>three room records</strong></div><div className="contract-row"><span>Changes</span><strong>nothing in the source</strong></div><div className="contract-row"><span>Calls</span><strong>no external model</strong></div></div>
      </section>

      <section className="workbench-grid">
        <aside className="source-rail">
          <div className="section-label"><span>01</span> SOURCE INPUT</div>
          <div className="source-actions"><label className="file-button"><FileText size={16} /> Load text<input type="file" accept=".txt,.md,.json,.csv" onChange={(event) => loadFile(event.target.files?.[0])} /></label><button className="ghost-button" onClick={() => { setSource(SAMPLE); setResults({}); setHash(""); setNotice("Sample loaded. It has not been analyzed yet."); }}><ClipboardPaste size={16} /> Sample</button></div>
          <textarea value={source} onChange={(event) => { setSource(event.target.value); setResults({}); setHash(""); setNotice("Source edited. Run an analysis to create a new derived record."); }} placeholder="Paste a conversation transcript here..." aria-label="Transcript source" />
          <div className="source-metrics"><div><span>Characters</span><strong>{stats.chars.toLocaleString()}</strong></div><div><span>Words</span><strong>{stats.words.toLocaleString()}</strong></div><div><span>Paragraphs</span><strong>{stats.paragraphs.toLocaleString()}</strong></div></div>
          <div className="source-integrity"><LockKeyhole size={16} /><div><strong>Protected source</strong><p>Text stays in this browser tab. Analysis creates separate JSON records.</p></div></div>
        </aside>

        <section className="analysis-canvas">
          <div className="section-label"><span>02</span> ROOM ANALYSIS</div>
          <div className="room-tabs">{([['reading','Reading'],['session','Session'],['deconstruction','Deconstruction']] as const).map(([key,label]) => <button key={key} className={`room-tab ${activeRoom === key ? "active" : ""}`} onClick={() => setActiveRoom(key)}><span className="tab-index">0{key === "reading" ? 1 : key === "session" ? 2 : 3}</span>{label}<span className={`tab-state ${results[key] ? "done" : ""}`}>{results[key] ? <Check size={13} /> : "—"}</span></button>)}</div>
          <div className="analysis-toolbar"><button className="primary-button" onClick={() => analyze([activeRoom])} disabled={running}><Play size={16} /> {running ? "Deriving…" : `Run ${activeRoom}`}</button><button className="secondary-button" onClick={() => analyze(["reading", "session", "deconstruction"])} disabled={running}><Waves size={16} /> Run all three</button><button className="reset-button" onClick={() => { setResults({}); setHash(""); setNotice("Derived records cleared. Source remains in place."); }}><RotateCcw size={15} /> Clear outputs</button></div>
          <div className="notice-line"><span className="status-dot" />{notice}</div>
          <div className="result-panel">{current ? <><div className="result-head"><div><p className="eyebrow">DERIVED RECORD</p><h3>{String(current.room)}</h3></div><button className="icon-button" title="Download JSON" onClick={() => downloadJson(`rmhh-${activeRoom}-analysis.json`, current)}><Download size={17} /></button></div><div className="hash-line"><Fingerprint size={14} /> input hash <code>{String(current.source_sha256)}</code></div><pre>{JSON.stringify(current, null, 2)}</pre></> : <div className="empty-state"><Sparkles size={22} /><h3>No derived record yet</h3><p>Select a room and run it, or run all three. The workbench will show exactly what was derived.</p></div>}</div>
        </section>
      </section>

      <footer className="rmhh-footer"><div><span className="footer-mark">RMHH / 01</span><span>Local deterministic workbench</span></div><div><span>Source is not output.</span><span>Interpretation is not fact.</span><span>AI is not required.</span></div>{hash && <code>{hash.slice(0, 16)}…</code>}</footer>
    </main>
  );
}
