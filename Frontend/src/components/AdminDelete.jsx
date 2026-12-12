import { useState, useEffect } from 'react';
import axiosClient from '../utils/axios';

function AdminDelete() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // failed to load the list: nothing to show
  const [actionError, setActionError] = useState(null); // a single delete failed: keep the table

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get('/userProblem/fetchAll');
      setProblems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      setError('Failed to fetch problems');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this problem?')) return;

    setActionError(null);
    try {
      await axiosClient.delete(`/userProblem/delete/${id}`);
      setProblems((prev) => prev.filter((problem) => problem._id !== id));
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to delete problem');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error shadow-lg my-4">
        <div><span>{error}</span></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Delete Problems</h1>
      </div>

      {actionError && (
        <div role="alert" className="alert alert-error mb-4">
          <span>{actionError}</span>
          <button className="btn btn-sm btn-ghost" onClick={() => setActionError(null)}>Dismiss</button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th className="w-1/12">#</th>
              <th className="w-4/12">Title</th>
              <th className="w-2/12">Difficulty</th>
              <th className="w-3/12">Topic</th>
              <th className="w-2/12">Actions</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem, index) => (
              <tr key={problem._id}>
                <td>{index + 1}</td>
                <td>{problem.title}</td>
                <td>
                  <span className={`badge ${problem.difficulty === 'easy' ? 'badge-success' : problem.difficulty === 'medium' ? 'badge-warning' : 'badge-error'}`}>
                    {problem.difficulty}
                  </span>
                </td>
                <td><span className="badge badge-outline">{problem.topic}</span></td>
                <td>
                  <button onClick={() => handleDelete(problem._id)} className="btn btn-sm btn-error">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDelete;
