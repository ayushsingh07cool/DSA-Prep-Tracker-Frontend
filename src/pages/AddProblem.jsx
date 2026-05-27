import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProblemForm from '../components/problems/ProblemForm';
import { problemsApi } from '../api';
import toast from 'react-hot-toast';

export default function AddProblem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await problemsApi.create(formData);
      toast.success('Problem added!');
      navigate(`/problems/${res.data._id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="text-sm text-slate-500 hover:text-slate-300 mb-4 flex items-center gap-1 transition-colors">
          ← Back
        </button>
        <h1 className="text-2xl font-display font-bold text-slate-100">Add Problem</h1>
        <p className="text-sm text-slate-500 mt-1">Track a new DSA problem</p>
      </div>

      <div className="card p-6">
        <ProblemForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
