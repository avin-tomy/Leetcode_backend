import { useState, useEffect } from 'react';
import axiosClient from '../utils/axios';
import { NavLink } from 'react-router';

function AdminVideo() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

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
    if (!window.confirm('Are you sure you want to delete this video?')) return;
    setDeletingId(id);
    try {
      const response = await axiosClient.delete(`/videoSolution/delete/${id}`);
      alert(response.data.message || 'Video deleted successfully');
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to delete video');
      console.error(err);
    } finally {
      setDeletingId(null);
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

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Upload Video Solutions</h1>
      </div>

      {error && (
        <div className="alert alert-error shadow-lg my-4">
          <div><span>{error}</span></div>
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
                  <div className="flex space-x-2 gap-1">
                    <NavLink className="btn btn-sm btn-success" to={`/admin/video/upload/${problem._id}`}>
                      Upload
                    </NavLink>
                    <button
                      onClick={() => handleDelete(problem._id)}
                      className={`btn btn-sm btn-error ${deletingId === problem._id ? 'loading' : ''}`}
                      disabled={deletingId === problem._id}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminVideo;
