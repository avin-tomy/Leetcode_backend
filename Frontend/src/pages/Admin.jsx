import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, CircleCheck, Film, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useProblems } from '../utils/useProblems';
import { DIFFICULTIES, DIFFICULTY_LABEL, DIFFICULTY_TEXT } from '../utils/problemMeta';
import PageHeader from '../components/PageHeader';

const ACTIONS = [
  { to: '/admin/create', title: 'Create problem', description: 'Add a new problem with test cases and reference solutions.', icon: Plus, tone: 'bg-success/10 text-success' },
  { to: '/admin/update', title: 'Edit problems', description: 'Update statements, test cases and starter code.', icon: Pencil, tone: 'bg-info/10 text-info' },
  { to: '/admin/delete', title: 'Delete problems', description: 'Remove problems along with their submissions.', icon: Trash2, tone: 'bg-error/10 text-error' },
  { to: '/admin/video', title: 'Video solutions', description: 'Upload or remove editorial videos for problems.', icon: Film, tone: 'bg-secondary/10 text-secondary' },
];

function Admin() {
  const location = useLocation();
  // Set by the create/edit pages after a successful save.
  const [flash, setFlash] = useState(location.state?.flash || null);
  const { problems, loading } = useProblems();

  const stats = [
    { label: 'Total problems', value: problems.length, tone: 'text-base-content' },
    ...DIFFICULTIES.map((d) => ({ label: DIFFICULTY_LABEL[d], value: problems.filter((p) => p.difficulty === d).length, tone: DIFFICULTY_TEXT[d] })),
  ];

  return (
    <>
      <PageHeader title="Admin panel" description="Manage the problems, test cases and editorials on CodeLab." />

      {flash && (
        <div role="status" className="alert alert-success alert-soft mb-6">
          <CircleCheck size={18} />
          <span>{flash}</span>
          <button type="button" className="btn btn-ghost btn-xs btn-circle" onClick={() => setFlash(null)} aria-label="Dismiss"><X size={14} /></button>
        </div>
      )}

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-box border border-base-300 bg-base-100 p-5">
            <div className="text-sm text-base-content/60">{s.label}</div>
            {loading
              ? <div className="skeleton mt-2 h-8 w-12" />
              : <div className={`mt-1 text-3xl font-bold tabular-nums ${s.tone}`}>{s.value}</div>}
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {ACTIONS.map(({ to, title, description, icon: Icon, tone }) => (
          <Link key={to} to={to} className="group flex items-start gap-4 rounded-box border border-base-300 bg-base-100 p-6 transition-colors hover:border-primary/50">
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}><Icon size={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-sm text-base-content/60">{description}</span>
            </span>
            <ArrowRight size={18} className="mt-1 text-base-content/30 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        ))}
      </div>
    </>
  );
}

export default Admin;
