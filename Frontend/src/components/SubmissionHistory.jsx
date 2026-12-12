import { useEffect, useState } from 'react';
import { Clock, Cpu, History, X } from 'lucide-react';
import axiosClient from '../utils/axios';
import { LANG_LABELS, SUBMISSION_STATUS, formatMemory, formatRuntime, timeAgo } from '../utils/problemMeta';
import EmptyState from './EmptyState';
import CopyButton from './CopyButton';

const statusMeta = (status) => SUBMISSION_STATUS[status] || { label: status || 'Unknown', tone: 'text-base-content' };

function SubmissionHistory({ problemId, refreshKey }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const { data } = await axiosClient.get(`/userProblem/fetchSubmission/${problemId}`);
        if (cancelled) return;
        setSubmissions(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        setError(err.response?.data?.message || 'Failed to load your submissions');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [problemId, refreshKey]);

  if (loading) {
    return (
      <div className="space-y-2">
        {[0, 1, 2].map((i) => <div key={i} className="skeleton h-14 w-full" />)}
      </div>
    );
  }

  if (error) return <div role="alert" className="alert alert-error alert-soft text-sm">{error}</div>;

  if (submissions.length === 0) {
    return <EmptyState icon={History} title="No submissions yet" text="Your submissions for this problem will show up here." />;
  }

  const selectedMeta = selected && statusMeta(selected.status);

  return (
    <>
      <ul className="divide-y divide-base-300 overflow-hidden rounded-box border border-base-300">
        {submissions.map((sub) => {
          const meta = statusMeta(sub.status);
          return (
            <li key={sub._id}>
              <button
                type="button"
                className="flex w-full items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-base-200/70"
                onClick={() => setSelected(sub)}
              >
                <div className="min-w-0 flex-1">
                  <div className={`text-sm font-semibold ${meta.tone}`}>{meta.label}</div>
                  <div className="text-xs text-base-content/50" title={new Date(sub.createdAt).toLocaleString()}>
                    {timeAgo(sub.createdAt)}
                  </div>
                </div>
                <span className="badge badge-ghost badge-sm">{LANG_LABELS[sub.language] || sub.language}</span>
                <span className="hidden w-20 items-center gap-1 text-xs text-base-content/60 sm:flex"><Clock size={12} />{formatRuntime(sub.runtime)}</span>
                <span className="hidden w-20 items-center gap-1 text-xs text-base-content/60 sm:flex"><Cpu size={12} />{formatMemory(sub.memory)}</span>
                <span className="w-12 text-right text-xs tabular-nums text-base-content/60">{sub.testCasesPassed}/{sub.totalTestCases}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {selected && (
        <div className="modal modal-open" role="dialog" aria-modal="true" aria-labelledby="submission-title">
          <div className="modal-box max-w-4xl border border-base-300 p-0">
            <div className="flex items-start justify-between gap-4 border-b border-base-300 px-6 py-4">
              <div>
                <h3 id="submission-title" className={`text-lg font-semibold ${selectedMeta.tone}`}>{selectedMeta.label}</h3>
                <p className="text-xs text-base-content/55">{new Date(selected.createdAt).toLocaleString()}</p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm btn-circle" onClick={() => setSelected(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 px-6 py-5">
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-ghost">{LANG_LABELS[selected.language] || selected.language}</span>
                <span className="badge badge-ghost gap-1"><Clock size={12} />{formatRuntime(selected.runtime)}</span>
                <span className="badge badge-ghost gap-1"><Cpu size={12} />{formatMemory(selected.memory)}</span>
                <span className="badge badge-ghost">{selected.testCasesPassed}/{selected.totalTestCases} passed</span>
              </div>
              {selected.errorMessage && selected.errorMessage !== 'No error' && (
                <pre className="whitespace-pre-wrap break-words rounded-field bg-error/10 px-3 py-2 font-mono text-[13px] text-error">{selected.errorMessage}</pre>
              )}
              <div className="overflow-hidden rounded-box border border-base-300">
                <div className="flex items-center justify-between border-b border-base-300 bg-base-200/60 px-4 py-1.5">
                  <span className="text-xs font-medium text-base-content/60">Code</span>
                  <CopyButton text={selected.code} />
                </div>
                <pre className="scrollbar-thin max-h-[50vh] overflow-auto p-4 font-mono text-[13px] leading-relaxed"><code>{selected.code}</code></pre>
              </div>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setSelected(null)} />
        </div>
      )}
    </>
  );
}

export default SubmissionHistory;
