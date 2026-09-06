import { useState,useEffect } from 'react'
import axiosClient from '../utils/axios'
import { NavLink } from 'react-router'

function AdminVideo () {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get('/userProblem/fetchAll');
      setProblems(data);
    } catch (err) {
      setError('Failed to fetch problems');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this video ?')) return;
    setDeleting(true);
    try {
      const response = await axiosClient.delete(`/videoSolution/delete/${id}`);
      alert(`${response.data.message}`);
      setDeleting(false);
    }
    catch (err) {
      setDeleting(false);
      setError(err.response?.data?.error || 'Failed to delete video');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  if (loading || deleting) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-error shadow-lg my-4">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Upload Video Solutions</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th className="w-1/12">#</th>
              <th className="w-4/12">Tittle</th>
              <th className="w-2/12">Difficulty</th>
              <th className="w-3/12">Topic</th>
              <th className="w-2/12">Actions</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem, index) => (
              <tr key={problem._id}>
                <td>{index + 1}</td>
                <td>{problem.tittle}</td>
                <td>
                  <span className={`badge ${
                    problem.difficulty === 'easy' 
                      ? 'badge-success' 
                      : problem.difficulty === 'medium' 
                        ? 'badge-warning' 
                        : 'badge-error'
                  }`}>
                    {problem.difficulty}
                  </span>
                </td>
                <td>
                  <span className="badge badge-outline">
                    {problem.topic}
                  </span>
                </td>
                <td>
                  <div className="flex space-x-2 gap-1">
                    <NavLink 
                      className="btn btn-sm btn-success"
                      to={`/admin/video/upload/${problem._id}`}
                    >
                      Upload
                    </NavLink>
                    <button 
                      onClick={() => handleDelete(problem._id)}
                      className="btn btn-sm btn-error"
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
  )
}

export default AdminVideo