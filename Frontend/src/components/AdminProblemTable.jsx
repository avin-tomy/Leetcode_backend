import { useState } from 'react';
import { Inbox, Search } from 'lucide-react';
import { DifficultyBadge, TopicBadges } from './ProblemMeta';
import { topicsOf } from '../utils/problemMeta';
import EmptyState from './EmptyState';
import SkeletonRows from './SkeletonRows';

// Searchable problem table shared by the admin edit / delete / video pages.
function AdminProblemTable({ problems, loading, error, renderActions }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filtered = problems.filter((p) => !q || p.title?.toLowerCase().includes(q));

  return (
    <div className="rounded-box border border-base-300 bg-base-100">
      <div className="flex items-center gap-3 border-b border-base-300 p-4">
        <label className="input input-sm w-full sm:w-72">
          <Search size={14} className="opacity-50" />
          <input type="search" placeholder="Search by title" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search problems" />
        </label>
        {!loading && <span className="ml-auto hidden text-sm text-base-content/55 sm:block">{filtered.length} problems</span>}
      </div>

      {error ? (
        <div className="p-6"><div role="alert" className="alert alert-error alert-soft">{error}</div></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-base-content/50">
                <th className="w-12">#</th>
                <th>Title</th>
                <th className="hidden md:table-cell">Topics</th>
                <th className="w-28">Difficulty</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <SkeletonRows rows={5} cols={5} /> : filtered.map((p, i) => (
                <tr key={p._id} className="hover:bg-base-200/60">
                  <td className="tabular-nums text-base-content/40">{i + 1}</td>
                  <td className="font-medium">{p.title}</td>
                  <td className="hidden md:table-cell"><TopicBadges topics={topicsOf(p)} max={2} /></td>
                  <td><DifficultyBadge difficulty={p.difficulty} /></td>
                  <td><div className="flex justify-end gap-2">{renderActions(p)}</div></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && filtered.length === 0 && (
            <EmptyState icon={Inbox} title={problems.length ? 'No matching problems' : 'No problems yet'} text={problems.length ? 'Try a different search.' : 'Create a problem to get started.'} />
          )}
        </div>
      )}
    </div>
  );
}

export default AdminProblemTable;
