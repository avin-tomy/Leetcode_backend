import { useNavigate } from 'react-router';
import axiosClient from '../utils/axios';
import { EMPTY_PROBLEM } from '../utils/problemForm';
import PageHeader from './PageHeader';
import ProblemForm from './ProblemForm';

function AdminCreateProblem() {
  const navigate = useNavigate();

  const handleCreate = async (formData) => {
    const { data } = await axiosClient.post('/userProblem/create', formData);
    navigate('/admin', { state: { flash: data.message || 'Problem created successfully' } });
  };

  return (
    <>
      <PageHeader backTo="/admin" backLabel="Admin panel" title="Create problem" description="Add a new problem to the platform." />
      <ProblemForm defaultValues={EMPTY_PROBLEM} onSubmit={handleCreate} submitLabel="Create problem" submittingLabel="Verifying & creating…" />
    </>
  );
}

export default AdminCreateProblem;
