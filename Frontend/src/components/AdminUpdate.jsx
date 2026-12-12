import { Link } from 'react-router';
import { Pencil } from 'lucide-react';
import { useProblems } from '../utils/useProblems';
import PageHeader from './PageHeader';
import AdminProblemTable from './AdminProblemTable';

function AdminUpdate() {
  const { problems, loading, error } = useProblems();
  return (
    <>
      <PageHeader backTo="/admin" backLabel="Admin panel" title="Edit problems" description="Choose a problem to update." />
      <AdminProblemTable
        problems={problems}
        loading={loading}
        error={error}
        renderActions={(p) => (
          <Link to={`/admin/update/${p._id}`} className="btn btn-primary btn-soft btn-sm"><Pencil size={14} /> Edit</Link>
        )}
      />
    </>
  );
}

export default AdminUpdate;
