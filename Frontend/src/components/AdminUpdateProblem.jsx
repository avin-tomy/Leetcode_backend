import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axiosClient from '../utils/axios';
import { useNavigate,useParams } from 'react-router';
import { useEffect } from 'react';

const problemSchema = z.object({
  tittle: z.string().min(1, 'Tittle is required'),
  description: z.string().min(1, 'Description is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  topic: z.enum(['array', 'linkedList', 'graph', 'dp']),
  visibleTestCases: z.array(
    z.object({
      input: z.string().min(1, 'Input is required'),
      output: z.string().min(1, 'Output is required'),
      explanation: z.string().min(1, 'Explanation is required')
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
      language: z.enum(['cpp','javascript']),
      templateCode: z.string().min(1, 'Initial code is required')
    })
  ).length(2, 'All two languages required'),
  referenceSolution: z.array(
    z.object({
      language: z.enum(['cpp','javascript']),
      completeCode: z.string().min(1, 'Complete code is required')
    })
  ).length(2, 'All two languages required')
});

function AdminUpdateProblem(){

    const { problemId } = useParams();
    const navigate = useNavigate();
    const { register,reset,control,handleSubmit,formState: { errors } } = useForm({
        resolver: zodResolver(problemSchema),
        defaultValues: {
            initialCode: [
                { language: 'cpp', templateCode: '' },
                { language: 'javascript', templateCode: '' }
            ],
            referenceSolution: [
                { language: 'cpp', completeCode: '' },
                { language: 'javascript', completeCode: '' }
            ]
        }
    });

    const { fields: visibleFields, append: appendVisible, remove: removeVisible } = useFieldArray({ control, name: 'visibleTestCases' });
    const { fields: hiddenFields, append: appendHidden, remove: removeHidden } = useFieldArray({ control, name: 'hiddenTestCases' });

    const onSubmit = async (formData) => {
    try {
        const { data } = await axiosClient.put(`/userProblem/update/${problemId}`, formData);
        if(data.error){
            alert(data.message);
        }
        else{
            alert(data.message);
            navigate('/');
        }
    }
    catch (err) {
        alert(`Error: ${err.response?.data?.message || err.message}`);
    }
    };

    useEffect(()=>{
        const fetchProblem = async () => {
            try {       
                const response = await axiosClient.get(`/userProblem/fetch/${problemId}`);
                const problem = response.data;
                reset({
                    tittle: problem.tittle,
                    difficulty: problem.difficulty,
                    description: problem.description,
                    topic: problem.topic,
                    visibleTestCases: problem.visibleTestCases,
                    hiddenTestCases: problem.hiddenTestCases,
                    initialCode: problem.initialCode,
                    referenceSolution: problem.referenceSolution
                })
            } catch (err) {
                console.error('Error fetching problem: ',err);
            }
        };
        fetchProblem();
    },[problemId, reset])

    return (
        <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Update Problem</h1>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">
                <div className="form-control">
                <label className="label">
                    <span className="label-text">Tittle</span>
                </label>
                <input
                    {...register('tittle')}
                    className={`input input-bordered ${errors.tittle && 'input-error'}`}
                />
                {errors.tittle && (
                    <span className="text-error">{errors.tittle.message}</span>
                )}
                </div>

                <div className="form-control">
                <label className="label">
                    <span className="label-text">Description</span>
                </label>
                <textarea
                    {...register('description')}
                    className={`textarea textarea-bordered h-32 ${errors.description && 'textarea-error'}`}
                />
                {errors.description && (
                    <span className="text-error">{errors.description.message}</span>
                )}
                </div>

                <div className="flex gap-4">
                <div className="form-control w-1/2">
                    <label className="label">
                    <span className="label-text">Difficulty</span>
                    </label>
                    <select
                    {...register('difficulty')}
                    className={`select select-bordered ${errors.difficulty && 'select-error'}`}
                    >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                    </select>
                </div>

                <div className="form-control w-1/2">
                    <label className="label">
                    <span className="label-text">Topic</span>
                    </label>
                    <select
                    {...register('topic')}
                    className={`select select-bordered ${errors.topic && 'select-error'}`}
                    >
                    <option value="array">Array</option>
                    <option value="linkedList">Linked List</option>
                    <option value="graph">Graph</option>
                    <option value="dp">DP</option>
                    </select>
                </div>
                </div>
            </div>
            </div>

            {/* Test Cases */}
            <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Test Cases</h2>
            
            {/* Visible Test Cases */}
            <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                <h3 className="font-medium">Visible Test Cases</h3>
                <button
                    type="button"
                    onClick={() => appendVisible({ input: '', output: '', explanation: '' })}
                    className="btn btn-sm btn-primary"
                >
                    Add Visible Case
                </button>
                </div>
                
                {visibleFields.map((field, index) => (
                <div key={field.id} className="border p-4 rounded-lg space-y-2">
                    <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => removeVisible(index)}
                        className="btn btn-xs btn-error"
                    >
                        Remove
                    </button>
                    </div>
                    
                    <input
                    {...register(`visibleTestCases.${index}.input`)}
                    placeholder="Input"
                    className="input input-bordered w-full"
                    />
                    
                    <input
                    {...register(`visibleTestCases.${index}.output`)}
                    placeholder="Output"
                    className="input input-bordered w-full"
                    />
                    
                    <textarea
                    {...register(`visibleTestCases.${index}.explanation`)}
                    placeholder="Explanation"
                    className="textarea textarea-bordered w-full"
                    />
                </div>
                ))}
            </div>

            {/* Hidden Test Cases */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                <h3 className="font-medium">Hidden Test Cases</h3>
                <button
                    type="button"
                    onClick={() => appendHidden({ input: '', output: '' })}
                    className="btn btn-sm btn-primary"
                >
                    Add Hidden Case
                </button>
                </div>
                
                {hiddenFields.map((field, index) => (
                <div key={field.id} className="border p-4 rounded-lg space-y-2">
                    <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => removeHidden(index)}
                        className="btn btn-xs btn-error"
                    >
                        Remove
                    </button>
                    </div>
                    
                    <input
                    {...register(`hiddenTestCases.${index}.input`)}
                    placeholder="Input"
                    className="input input-bordered w-full"
                    />
                    
                    <input
                    {...register(`hiddenTestCases.${index}.output`)}
                    placeholder="Output"
                    className="input input-bordered w-full"
                    />
                </div>
                ))}
            </div>
            </div>

            {/* Code Templates */}
            <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Code Templates</h2>
            
            <div className="space-y-6">
                {[0, 1].map((index) => (
                <div key={index} className="space-y-2">
                    <h3 className="font-medium">
                    {index === 0 ? 'Cpp' : 'JavaScript'}
                    </h3>
                    
                    <div className="form-control">
                    <label className="label">
                        <span className="label-text">Initial Code</span>
                    </label>
                    <pre className="bg-base-300 p-4 rounded-lg">
                        <textarea
                        {...register(`initialCode.${index}.templateCode`)}
                        className="w-full bg-transparent font-mono"
                        rows={6}
                        />
                    </pre>
                    </div>
                    
                    <div className="form-control">
                    <label className="label">
                        <span className="label-text">Reference Solution</span>
                    </label>
                    <pre className="bg-base-300 p-4 rounded-lg">
                        <textarea
                        {...register(`referenceSolution.${index}.completeCode`)}
                        className="w-full bg-transparent font-mono"
                        rows={6}
                        />
                    </pre>
                    </div>
                </div>
                ))}
            </div>
            </div>

            <button type="submit" className="btn btn-primary w-full">
            Update Problem
            </button>
        </form>
        </div>
    )
}

export default AdminUpdateProblem;