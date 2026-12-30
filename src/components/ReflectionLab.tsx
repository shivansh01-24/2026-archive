import { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';

interface ReflectResponse {
  source: 'gemini' | 'local-fallback';
  model: string;
  text: string;
}

const PRESETS = [
  { id: 'recap', label: '2026 Builder Recap' },
  { id: 'learned', label: 'What I Learned' },
  { id: 'roadmap', label: 'Q1 2027 Focus' },
  { id: 'stack', label: 'Connect the Stack' },
] as const;

const CLIENT_FALLBACK: Record<string, string> = {
  recap:
    '2026 was the year Shivansh moved from building solo projects to shipping into the real world: publishing Chinh on the Chrome Web Store, winning 1st place at the Infosys College Hackathon, earning two Oracle OCI certs, building ESP-EMO, and closing December with live open-source PRs (including all-green CI on livekit/agents #9687) plus an MLH Fellowship application.',
  learned:
    'Across Manifest V3 extensions, WebSocket hardware dashboards, and real-time voice-agent PRs, the biggest lesson was reading codebases and contributor rules before touching a line — reproducing bugs cleanly and keeping fixes minimal beats rushing.',
  roadmap:
    'For Q1 2027, focus on conversion: finish livekit/agents #9687, shogo-ai #2532, and the WXT branches (#1674, #1281), track MLH Fellowship Spring A 2027, and land focused PRs before the LFX (Feb 3) and GSoC (Feb 18) milestones.',
  stack:
    'Everything in 2026 connects around real-time interactive software: Chrome MV3 + TypeScript/React on the client, WebSockets & ESP32 on hardware, Python/Node for AI agent infrastructure, and C++ DSA for fundamentals.',
};

export function ReflectionLab() {
  const [activeMode, setActiveMode] = useState<string>('recap');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReflectResponse>({
    source: 'local-fallback',
    model: 'archive-static',
    text: CLIENT_FALLBACK.recap,
  });

  async function runReflect(mode: string, prompt?: string) {
    setActiveMode(mode);
    setLoading(true);
    try {
      const res = await fetch('/api/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, prompt }),
      });
      if (!res.ok) throw new Error('fallback');
      const data = (await res.json()) as ReflectResponse;
      setResult(data);
    } catch {
      setResult({
        source: 'local-fallback',
        model: 'archive-static',
        text:
          CLIENT_FALLBACK[mode] ??
          'Set GEMINI_API_KEY in Vercel to generate live Gemini 2.5 Flash reflections over this 2026 archive.',
      });
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    void runReflect('custom', question.trim());
  }

  return (
    <section
      id="google-ai"
      className="archive-card rounded-2xl p-6 sm:p-8"
      aria-label="Google AI Archive Reflection"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400/90">
            Google AI · Gemini 2.5 Flash
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#f3efe6] sm:text-3xl">
            Ask the 2026 Archive
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] text-amber-200">
          <Sparkles className="h-3.5 w-3.5" />
          {result.source === 'gemini' ? 'Live · gemini-2.5-flash' : 'Archive Preview · Gemini Ready'}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => void runReflect(preset.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              activeMode === preset.id
                ? 'bg-amber-400 text-[#0e0f11]'
                : 'border border-white/15 bg-white/5 text-[#e6e0d4] hover:border-amber-400/40 hover:bg-white/10'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[96px] rounded-xl border border-white/10 bg-black/30 p-4 sm:p-5">
        {loading ? (
          <div className="flex items-center gap-2 font-mono text-xs text-amber-200/80">
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating reflection...
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-[#e8e2d6] sm:text-[15px]">{result.text}</p>
        )}
      </div>

      <form onSubmit={onSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something about my 2026 builds or 2027 goals..."
          maxLength={280}
          className="flex-1 rounded-xl border border-white/15 bg-black/35 px-4 py-2.5 text-sm text-[#f3efe6] placeholder:text-[#9c9588] focus:border-amber-400/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-[#0e0f11] transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          Ask
        </button>
      </form>
      <p className="mt-2.5 font-mono text-[11px] text-[#9c9588]">
        Powered by serverless <code className="text-amber-200/90">/api/reflect</code> using{' '}
        <code className="text-amber-200/90">GEMINI_API_KEY</code> with an offline fallback grounded in
        verified 2026 archive data.
      </p>
    </section>
  );
}
