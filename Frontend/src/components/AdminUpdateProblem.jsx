import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { CircleX } from 'lucide-react';
import axiosClient from '../utils/axios';
import { toFormValues } from '../utils/problemForm';
import PageHeader from './PageHeader';
import ProblemForm from './ProblemForm';
import EmptyState from './EmptyState';

function AdminUpdateProblem() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    axiosClient.get(`/userProblem/fetch/${problemId}`)
      .then(({ data }) => { if (!cancelled) setValues(toFormValues(data)); })
      .catch((err) => {
        console.error('Error fetching problem: ', err);
        if (!cancelled) setError(err.response?.data?.message || 'Failed to load this problem');
      });
    return () => { cancelled = true; };
  }, [problemId]);

  const handleUpdate = async (formData) => {
    const { data } = await axiosClient.put(`/userProblem/update/${problemId}`, formData);
    navigate('/admin', { state: { flash: data.message || 'Problem updated successfully' } });
  };

  return (
    <>
      <PageHeader backTo="/admin/update" backLabel="All problems" title="Edit problem" description={values?.title || 'Update the statement, test cases or code.'} />
      {error ? (
        <EmptyState icon={CircleX} title="Couldn't load this problem" text={error} action={<Link to="/admin/update" className="btn btn-sm">Back to list</Link>} />
      ) : values ? (
        <ProblemForm defaultValues={values} onSubmit={handleUpdate} submitLabel="Save changes" submittingLabel="Verifying & saving…" />
      ) : (
        <div className="space-y-6">
          {[0, 1, 2].map((i) => <div key={i} className="skeleton h-48 w-full" />)}
        </div>
      )}
    </>
  );
}

export default AdminUpdateProblem;
