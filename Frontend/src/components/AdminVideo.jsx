import { useState } from 'react';
import { Link } from 'react-router';
import { CircleCheck, CircleX, Trash2, Upload } from 'lucide-react';
import axiosClient from '../utils/axios';
import { useProblems } from '../utils/useProblems';
import PageHeader from './PageHeader';
import AdminProblemTable from './AdminProblemTable';
import ConfirmDialog from './ConfirmDialog';

function AdminVideo() {
  const { problems, loading, error } = useProblems();
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const confirmDelete = async () => {
    setBusy(true);
    try {
      const { data } = await axiosClient.delete(`/videoSolution/delete/${target._id}`);
      setNotice({ type: 'success', text: data.message || 'Video deleted successfully' });
    } catch (err) {
      console.error(err);
      const status = err.response?.status;
      setNotice({
        type: 'error',
        text: status === 404 ? `"${target.title}" doesn't have a video solution.` : err.response?.data?.error || err.response?.data?.message || 'Failed to delete video',
      });
    } finally {
      setBusy(false);
      setTarget(null);
    }
  };

  return (
    <>
      <PageHeader backTo="/admin" backLabel="Admin panel" title="Video solutions" description="Upload an editorial video for a problem. Uploading again replaces the existing video." />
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
          <>
            <Link to={`/admin/video/upload/${p._id}`} className="btn btn-primary btn-soft btn-sm"><Upload size={14} /> Upload</Link>
            <button type="button" className="btn btn-ghost btn-sm text-error" onClick={() => setTarget(p)} aria-label={`Delete video for ${p.title}`}>
              <Trash2 size={14} />
            </button>
          </>
        )}
      />
      <ConfirmDialog
        open={Boolean(target)}
        title="Delete this video?"
        message={`The video solution for "${target?.title}" will be removed from the problem and from Cloudinary.`}
        confirmLabel="Delete video"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}

export default AdminVideo;
