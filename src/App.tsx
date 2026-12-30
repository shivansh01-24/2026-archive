import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Code2,
  Cpu,
  Github,
  Linkedin,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ARCHIVE_ENTRIES,
  GOALS_2027,
  PROFILE,
  STATS_BASELINE,
  TIMELINE_2026,
  type ArchiveCategory,
} from './data/archive';
import { ReflectionLab } from './components/ReflectionLab';

const CATEGORIES: ArchiveCategory[] = [
  'All',
  'Extensions',
  'AI & OSS',
  'Full-Stack',
  'Hardware & 3D',
  'Milestones',
];

interface LiveGitHub {
  public_repos: number;
  followers: number;
}

const STORAGE_KEY = 'shivansh-2027-goals-v1';

export default function App() {
  const [category, setCategory] = useState<ArchiveCategory>('All');
  const [liveStats, setLiveStats] = useState<LiveGitHub | null>(null);
  const [doneGoals, setDoneGoals] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/shivansh01-24')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: LiveGitHub | null) => {
        if (active && data && typeof data.public_repos === 'number') {
          setLiveStats({ public_repos: data.public_repos, followers: data.followers ?? 0 });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doneGoals));
    } catch {}
  }, [doneGoals]);

  const filtered = useMemo(
    () =>
      category === 'All'
        ? ARCHIVE_ENTRIES
        : ARCHIVE_ENTRIES.filter((entry) => entry.category === category),
    [category],
  );

  const toggleGoal = (id: string) =>
    setDoneGoals((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0e0f11]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase">
            2026 / Archive
          </a>
          <nav className="flex items-center gap-5 text-xs text-[#c7bfb2]">
            <a href="#timeline" className="transition hover:text-amber-300">
              Timeline
            </a>
            <a href="#archive" className="transition hover:text-amber-300">
              Projects &amp; PRs
            </a>
            <a href="#google-ai" className="transition hover:text-amber-300">
              Google AI
            </a>
            <a href="#goals-2027" className="transition hover:text-amber-300">
              2027
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-16 px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        {/* Hero */}
        <section className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              DEV New Year Challenge · Time Capsule
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#f8f4ec] sm:text-6xl">
              {PROFILE.name}
              <span className="block italic text-amber-300">2026 in Review.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c9c1b4] sm:text-lg">
              {PROFILE.tagline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#f3efe6] px-4 py-2.5 text-sm font-semibold text-[#0e0f11] transition hover:bg-amber-200"
              >
                <Github className="h-4 w-4" />@{PROFILE.handle}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#f3efe6] transition hover:border-amber-400/40"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="font-mono text-xs text-[#9c9588]">{PROFILE.role}</span>
            </div>
          </div>

          <aside className="archive-card rounded-2xl p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9c9588]">
              Live GitHub Snapshot
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="font-display text-3xl font-semibold text-amber-300">
                  {liveStats ? liveStats.public_repos : '30+'}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#b4ab9c]">Public Repos</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#f3efe6]">
                  {liveStats ? liveStats.followers : '4'}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#b4ab9c]">Followers</p>
              </div>
            </div>
            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#9c9588]">
              {liveStats
                ? 'Synced live from api.github.com'
                : 'Showing verified Dec 30, 2026 archive snapshot'}
            </p>
          </aside>
        </section>

        {/* Stats Strip */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS_BASELINE.map((stat) => (
            <div key={stat.label} className="archive-card rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9c9588]">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-[#f8f4ec]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#b7ae9f]">{stat.note}</p>
            </div>
          ))}
        </section>

        {/* Timeline */}
        <section id="timeline" className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400/90">
                Arc of the Year
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#f8f4ec]">
                Four Chapters of 2026
              </h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_2026.map((item, idx) => (
              <div key={item.phase} className="archive-card rounded-2xl p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-amber-300/90">
                  <span>0{idx + 1}</span>
                  <span>{item.window}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#f3efe6]">
                  {item.phase}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#bdb4a6]">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Filterable Archive Grid */}
        <section id="archive" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400/90">
                Artifact Index
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#f8f4ec]">
                Projects, PRs &amp; Milestones
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    category === cat
                      ? 'bg-[#f3efe6] text-[#0e0f11]'
                      : 'border border-white/15 bg-white/5 text-[#ccc4b7] hover:border-amber-400/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => {
              const Icon =
                entry.kind === 'Award' || entry.kind === 'Cert'
                  ? Trophy
                  : entry.category === 'Hardware & 3D'
                    ? Cpu
                    : Code2;
              return (
                <article
                  key={entry.id}
                  className="archive-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300/90">
                        <Icon className="h-3.5 w-3.5" />
                        {entry.kind}
                      </span>
                      <span className="font-mono text-[11px] text-[#9c9588]">{entry.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#f8f4ec]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#bdb4a6]">{entry.summary}</p>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#d5cdc0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono text-[11px] text-amber-200/85">
                        {entry.highlight ?? entry.category}
                      </span>
                      {entry.url && (
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#f3efe6] hover:text-amber-300"
                        >
                          Open <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Google AI Reflection Lab */}
        <ReflectionLab />

        {/* 2027 Goals Capsule */}
        <section id="goals-2027" className="space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400/90">
              Looking Forward
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#f8f4ec]">
              2027 Goals Capsule
            </h2>
            <p className="mt-2 text-sm text-[#b7ae9f]">
              Click any goal to mark progress (saved locally in your browser).
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {GOALS_2027.map((goal) => {
              const checked = !!doneGoals[goal.id];
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => toggleGoal(goal.id)}
                  className="archive-card flex items-start gap-3.5 rounded-2xl p-5 text-left"
                >
                  {checked ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#7d766b]" />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-medium ${checked ? 'text-[#9c9588] line-through' : 'text-[#f3efe6]'}`}
                      >
                        {goal.title}
                      </span>
                      <span className="font-mono text-[10px] text-amber-300/90">{goal.target}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#b4ab9c]">{goal.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 font-mono text-xs text-[#9c9588] sm:px-8">
          <span>Shivansh Srivastava · 2026 Archive · MIT License</span>
          <span>Built for the DEV New Year Challenge (closing Jan 17, 2027)</span>
        </div>
      </footer>
    </div>
  );
}
