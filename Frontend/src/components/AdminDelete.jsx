import { useState } from 'react';
import { CircleCheck, CircleX, Trash2 } from 'lucide-react';
import axiosClient from '../utils/axios';
import { useProblems } from '../utils/useProblems';
import PageHeader from './PageHeader';
import AdminProblemTable from './AdminProblemTable';
import ConfirmDialog from './ConfirmDialog';

function AdminDelete() {
  const { problems, setProblems, loading, error } = useProblems();
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null); // { type: 'success' | 'error', text }

  const confirmDelete = async () => {
    setBusy(true);
    try {
      await axiosClient.delete(`/userProblem/delete/${target._id}`);
      setProblems((prev) => prev.filter((p) => p._id !== target._id));
      setNotice({ type: 'success', text: `"${target.title}" was deleted.` });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: err.response?.data?.message || 'Failed to delete problem' });
    } finally {
      setBusy(false);
      setTarget(null);
    }
  };

  return (
    <>
      <PageHeader backTo="/admin" backLabel="Admin panel" title="Delete problems" description="Deleting a problem also removes its submissions and video solution." />
      {notice && (
        <div role="alert" className={`alert alert-soft mb-4 ${notice.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {notice.type === 'success' ? <CircleCheck size={18} /> : <CircleX size={18} />}
          <span>{notice.text}</span>
          <button type="button" className="btn btn-ghost btn-xs" onClick={() => setNotice(null)}>Dismiss</button>
        </div>
      )}
      <AdminProblemTable
        problems={problems}
        loading={loading}
        error={error}
        renderActions={(p) => (
          <button type="button" className="btn btn-error btn-soft btn-sm" onClick={() => setTarget(p)}><Trash2 size={14} /> Delete</button>
        )}
      />
      <ConfirmDialog
        open={Boolean(target)}
        title="Delete this problem?"
        message={`"${target?.title}" and all of its submissions will be permanently deleted. This can't be undone.`}
        confirmLabel="Delete problem"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}

export default AdminDelete;
