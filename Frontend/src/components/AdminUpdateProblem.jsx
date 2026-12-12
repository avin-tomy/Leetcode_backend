import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axiosClient from '../utils/axios';
import { useNavigate, useParams } from 'react-router';
import { useEffect } from 'react';

const problemSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  topic: z.enum(['array', 'linkedList', 'graph', 'dp']),
  visibleTestCases: z.array(
    z.object({
      input: z.string().min(1, 'Input is required'),
      output: z.string().min(1, 'Output is required'),
      explanation: z.string().optional() // backend stores '' when omitted
    })
  ).min(1, 'At least one visible test case required'),
  hiddenTestCases: z.array(
    z.object({
      input: z.string().min(1, 'Input is required'),
      output: z.string().min(1, 'Output is required')
    })
  ).min(1, 'At least one hidden test case required'),
  initialCode: z.array(
    z.object({
      language: z.enum(['cpp', 'java', 'javascript']),
      templateCode: z.string().min(1, 'Initial code is required')
    })
  ).length(3, 'All three languages required'),
  referenceSolution: z.array(
    z.object({
      language: z.enum(['cpp', 'java', 'javascript']),
      completeCode: z.string().min(1, 'Complete code is required')
    })
  ).length(3, 'All three languages required')
});

const normalizeCodeBlocks = (items, key) => {
  const byLang = Object.fromEntries((items || []).map((i) => [i.language, i[key] || '']));
  return ['cpp', 'java', 'javascript'].map((language) => ({ language, [key]: byLang[language] || '' }));
};

function AdminUpdateProblem() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const { register, reset, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      difficulty: 'easy',
      topic: 'array',
      visibleTestCases: [{ input: '', output: '', explanation: '' }],
      hiddenTestCases: [{ input: '', output: '' }],
      initialCode: [
        { language: 'cpp', templateCode: '' },
        { language: 'java', templateCode: '' },
        { language: 'javascript', templateCode: '' }
      ],
      referenceSolution: [
        { language: 'cpp', completeCode: '' },
        { language: 'java', completeCode: '' },
        { language: 'javascript', completeCode: '' }
      ]
    }
  });

  const { fields: visibleFields, append: appendVisible, remove: removeVisible } = useFieldArray({ control, name: 'visibleTestCases' });
  const { fields: hiddenFields, append: appendHidden, remove: removeHidden } = useFieldArray({ control, name: 'hiddenTestCases' });

  const onSubmit = async (formData) => {
    try {
      const { data } = await axiosClient.put(`/userProblem/update/${problemId}`, formData);
      alert(data.message);
      if (!data.error) navigate('/admin');
    } catch (err) {
      alert(`Error: ${err.response?.data?.message || err.message}`);
    }
  };

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const response = await axiosClient.get(`/userProblem/fetch/${problemId}`);
        const problem = response.data;
        reset({
          title: problem.title || '',
          difficulty: problem.difficulty || 'easy',
          description: problem.description || '',
          topic: problem.topic || 'array',
          visibleTestCases: (problem.visibleTestCases && problem.visibleTestCases.length ? problem.visibleTestCases : [{ input: '', output: '', explanation: '' }]),
          hiddenTestCases: (problem.hiddenTestCases && problem.hiddenTestCases.length ? problem.hiddenTestCases : [{ input: '', output: '' }]),
          initialCode: normalizeCodeBlocks(problem.initialCode, 'templateCode'),
          referenceSolution: normalizeCodeBlocks(problem.referenceSolution, 'completeCode')
        });
      } catch (err) {
        console.error('Error fetching problem: ', err);
        alert('Failed to load problem for editing');
      }
    };
    fetchProblem();
  }, [problemId, reset]);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Update Problem</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="card bg-base-100 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
          <div className="space-y-4">
            <div className="form-control">
              <label className="label"><span className="label-text">Title</span></label>
              <input {...register('title')} className={`input input-bordered ${errors.title && 'input-error'}`} />
              {errors.title && <span className="text-error">{errors.title.message}</span>}
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Description</span></label>
              <textarea {...register('description')} className={`textarea textarea-bordered h-32 ${errors.description && 'textarea-error'}`} />
              {errors.description && <span className="text-error">{errors.description.message}</span>}
            </div>

            <div className="flex gap-4">
              <div className="form-control w-1/2">
                <label className="label"><span className="label-text">Difficulty</span></label>
                <select {...register('difficulty')} className={`select select-bordered ${errors.difficulty && 'select-error'}`}>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="form-control w-1/2">
                <label className="label"><span className="label-text">Topic</span></label>
                <select {...register('topic')} className={`select select-bordered ${errors.topic && 'select-error'}`}>
                  <option value="array">Array</option>
                  <option value="linkedList">Linked List</option>
                  <option value="graph">Graph</option>
                  <option value="dp">DP</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Test Cases</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Visible Test Cases</h3>
              <button type="button" onClick={() => appendVisible({ input: '', output: '', explanation: '' })} className="btn btn-sm btn-primary">
                Add Visible Case
              </button>
            </div>

            {visibleFields.map((field, index) => (
              <div key={field.id} className="border p-4 rounded-lg space-y-2">
                <div className="flex justify-end">
                  <button type="button" onClick={() => removeVisible(index)} className="btn btn-xs btn-error" disabled={visibleFields.length === 1}>Remove</button>
                </div>
                <input {...register(`visibleTestCases.${index}.input`)} placeholder="Input" className="input input-bordered w-full" />
                <input {...register(`visibleTestCases.${index}.output`)} placeholder="Output" className="input input-bordered w-full" />
                <textarea {...register(`visibleTestCases.${index}.explanation`)} placeholder="Explanation" className="textarea textarea-bordered w-full" />
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Hidden Test Cases</h3>
              <button type="button" onClick={() => appendHidden({ input: '', output: '' })} className="btn btn-sm btn-primary">
                Add Hidden Case
              </button>
            </div>

            {hiddenFields.map((field, index) => (
              <div key={field.id} className="border p-4 rounded-lg space-y-2">
                <div className="flex justify-end">
                  <button type="button" onClick={() => removeHidden(index)} className="btn btn-xs btn-error" disabled={hiddenFields.length === 1}>Remove</button>
                </div>
                <input {...register(`hiddenTestCases.${index}.input`)} placeholder="Input" className="input input-bordered w-full" />
                <input {...register(`hiddenTestCases.${index}.output`)} placeholder="Output" className="input input-bordered w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="card bg-base-100 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Code Templates</h2>
          <div className="space-y-6">
            {[0, 1, 2].map((index) => (
              <div key={index} className="space-y-2">
                <h3 className="font-medium">{index === 0 ? 'C++' : index === 1 ? 'Java' : 'JavaScript'}</h3>

                <div className="form-control">
                  <label className="label"><span className="label-text">Initial Code</span></label>
                  <pre className="bg-base-300 p-4 rounded-lg">
                    <textarea {...register(`initialCode.${index}.templateCode`)} className="w-full bg-transparent font-mono" rows={6} />
                  </pre>
                </div>

                <div className="form-control">
                  <label className="label"><span className="label-text">Reference Solution</span></label>
                  <pre className="bg-base-300 p-4 rounded-lg">
                    <textarea {...register(`referenceSolution.${index}.completeCode`)} className="w-full bg-transparent font-mono" rows={6} />
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className={`btn btn-primary w-full ${isSubmitting ? 'loading' : ''}`} disabled={isSubmitting}>
          Update Problem
        </button>
      </form>
    </div>
  );
}

export default AdminUpdateProblem;
