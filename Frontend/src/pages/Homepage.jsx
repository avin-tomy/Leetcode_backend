import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { ArrowRight, Circle, CircleCheck, Inbox, PartyPopper, Search, Trophy, X } from 'lucide-react';
import axiosClient from '../utils/axios';
import { useProblems } from '../utils/useProblems';
import {
  DIFFICULTIES, DIFFICULTY_LABEL, DIFFICULTY_PROGRESS, DIFFICULTY_TEXT, TOPICS, TOPIC_LABEL,
} from '../utils/problemMeta';
import AppNavbar from '../components/AppNavbar';
import EmptyState from '../components/EmptyState';
import SkeletonRows from '../components/SkeletonRows';
import { DifficultyBadge, DifficultyText, TopicBadge } from '../components/ProblemMeta';

const DEFAULT_FILTERS = { status: 'all', difficulty: 'all', topic: 'all' };

function Homepage() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { problems, loading, error } = useProblems();
  const [solvedIds, setSolvedIds] = useState(() => new Set());
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  useEffect(() => {
    let cancelled = false;
    axiosClient.get('/userProblem/fetchSolved')
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data)) setSolvedIds(new Set(data.map((p) => p._id)));
      })
      .catch((err) => console.error('Error fetching solved problems:', err));
    return () => { cancelled = true; };
  }, []);

  // The API returns newest first; number problems oldest-first like a classic problem set.
  const ordered = [...problems].reverse();
  const isSolved = (p) => solvedIds.has(p._id);
  const solvedCount = ordered.filter(isSolved).length;
  const percent = ordered.length ? Math.round((solvedCount / ordered.length) * 100) : 0;
  const nextProblem = ordered.find((p) => !isSolved(p));
  const breakdown = DIFFICULTIES.map((key) => {
    const ofDifficulty = ordered.filter((p) => p.difficulty === key);
    return { key, total: ofDifficulty.length, solved: ofDifficulty.filter(isSolved).length };
  });

  const q = query.trim().toLowerCase();
  const visible = ordered
    .map((p, i) => ({ ...p, number: i + 1 }))
    .filter((p) =>
      (filters.status === 'all' || (filters.status === 'solved') === isSolved(p))
      && (filters.difficulty === 'all' || p.difficulty === filters.difficulty)
      && (filters.topic === 'all' || p.topic === filters.topic)
      && (!q || p.title?.toLowerCase().includes(q)));
  const hasFilters = Boolean(q) || Object.keys(DEFAULT_FILTERS).some((k) => filters[k] !== DEFAULT_FILTERS[k]);
  const clearFilters = () => { setQuery(''); setFilters(DEFAULT_FILTERS); };
  const setFilter = (key) => (e) => setFilters((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="min-h-dvh">
      <AppNavbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {/* Hero + progress */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-box border border-base-300 bg-base-100 p-6 sm:p-8 lg:col-span-2">
            <div className="absolute -right-20 -top-24 size-72 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute -bottom-28 right-24 size-56 rounded-full bg-secondary/10 blur-3xl" />
            <div className="relative">
              <p className="text-sm font-medium text-primary">Welcome back</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">Hi, {user?.firstName}</h1>
              <p className="mt-2 max-w-lg text-base-content/65">
                {loading
                  ? 'Loading your problem set…'
                  : nextProblem
                    ? "Keep the momentum going. Here's your next unsolved problem."
                    : ordered.length
                      ? "You've solved every problem on CodeLab. Impressive work!"
                      : 'No problems have been published yet. Check back soon.'}
              </p>

              {nextProblem ? (
                <Link
                  to={`/problem/${nextProblem._id}`}
                  className="group mt-6 flex max-w-lg items-center gap-4 rounded-box border border-base-300 bg-base-200/60 p-4 transition-colors hover:border-primary/60"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-content">
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-base-content/55">Up next</span>
                    <span className="block truncate font-semibold">{nextProblem.title}</span>
                  </span>
                  <DifficultyBadge difficulty={nextProblem.difficulty} />
                </Link>
              ) : !loading && ordered.length > 0 && (
                <div className="mt-6 inline-flex items-center gap-2 rounded-box bg-success/10 px-4 py-3 text-success">
                  <PartyPopper size={18} /> <span className="font-medium">All {ordered.length} problems solved</span>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Your progress</h2>
              <Trophy size={18} className="text-accent" />
            </div>
            <div className="mt-5 flex items-center gap-6">
              <div className="relative shrink-0">
                {/* Track ring behind the progress arc */}
                <div className="absolute inset-0 rounded-full border-[0.5rem] border-base-300" aria-hidden="true" />
                <div
                  className="radial-progress text-primary"
                  style={{ '--value': percent, '--size': '6.5rem', '--thickness': '0.5rem' }}
                  role="progressbar"
                  aria-valuenow={percent}
                  aria-label={`${percent}% of problems solved`}
                >
                  <span className="text-center">
                    <span className="block text-2xl font-bold text-base-content">{solvedCount}</span>
                    <span className="block text-xs text-base-content/55">of {ordered.length}</span>
                  </span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                {breakdown.map(({ key, total, solved }) => (
                  <div key={key}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className={`font-medium ${DIFFICULTY_TEXT[key]}`}>{DIFFICULTY_LABEL[key]}</span>
                      <span className="tabular-nums text-base-content/55">{solved}/{total}</span>
                    </div>
                    <progress className={`progress h-1.5 ${DIFFICULTY_PROGRESS[key]}`} value={solved} max={total || 1} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Problem list */}
        <section className="rounded-box border border-base-300 bg-base-100">
          <div className="flex flex-col gap-3 border-b border-base-300 p-4 lg:flex-row lg:items-center">
            <label className="input input-sm w-full lg:w-72">
              <Search size={14} className="opacity-50" />
              <input type="search" placeholder="Search problems" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search problems" />
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <select className="select select-sm w-auto" value={filters.status} onChange={setFilter('status')} aria-label="Filter by status">
                <option value="all">All statuses</option>
                <option value="solved">Solved</option>
                <option value="unsolved">Unsolved</option>
              </select>
              <select className="select select-sm w-auto" value={filters.difficulty} onChange={setFilter('difficulty')} aria-label="Filter by difficulty">
                <option value="all">All difficulties</option>
                {DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}
              </select>
              <select className="select select-sm w-auto" value={filters.topic} onChange={setFilter('topic')} aria-label="Filter by topic">
                <option value="all">All topics</option>
                {TOPICS.map((t) => <option key={t} value={t}>{TOPIC_LABEL[t]}</option>)}
              </select>
              {hasFilters && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                  <X size={14} /> Clear
                </button>
              )}
            </div>
            <p className="text-sm text-base-content/55 lg:ml-auto">
              {loading ? ' ' : `${visible.length} of ${ordered.length} problems`}
            </p>
          </div>

          {error ? (
            <div className="p-6"><div role="alert" className="alert alert-error alert-soft">{error}</div></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-base-content/50">
                    <th className="w-16">Status</th>
                    <th>Title</th>
                    <th className="hidden md:table-cell">Topic</th>
                    <th className="w-28">Difficulty</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? <SkeletonRows rows={6} cols={4} /> : visible.map((p) => (
                    <tr
                      key={p._id}
                      className="cursor-pointer transition-colors hover:bg-base-200/70"
                      onClick={() => navigate(`/problem/${p._id}`)}
                    >
                      <td>
                        {isSolved(p)
                          ? <CircleCheck size={18} className="text-success" aria-label="Solved" />
                          : <Circle size={18} className="text-base-content/20" aria-label="Not solved" />}
                      </td>
                      <td>
                        <Link
                          to={`/problem/${p._id}`}
                          className="font-medium transition-colors hover:text-primary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="mr-2 tabular-nums text-base-content/40">{p.number}.</span>
                          {p.title}
                        </Link>
                      </td>
                      <td className="hidden md:table-cell"><TopicBadge topic={p.topic} /></td>
                      <td><DifficultyText difficulty={p.difficulty} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!loading && visible.length === 0 && (
                <EmptyState
                  icon={Inbox}
                  title={ordered.length ? 'No problems match your filters' : 'No problems yet'}
                  text={ordered.length ? 'Try a different search or clear the filters.' : 'Problems will show up here once an admin publishes them.'}
                  action={hasFilters && <button type="button" className="btn btn-sm" onClick={clearFilters}>Clear filters</button>}
                />
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Homepage;
