import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProblemForm from '../components/problems/ProblemForm';
import Spinner from '../components/common/Spinner';
import { useProblem } from '../hooks/useProblems';
import { problemsApi } from '../api';
import toast from 'react-hot-toast';

export default function EditProblem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { problem, loading } = useProblem(id);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      await problemsApi.update(id, formData);
      toast.success('Problem updated!');
      navigate(`/problems/${id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner size="lg" />;
  if (!problem) return <div className="text-slate-500 text-center p-8">Problem not found</div>;

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="text-sm text-slate-500 hover:text-slate-300 mb-4 flex items-center gap-1 transition-colors">
          ← Back
        </button>
        <h1 className="text-2xl font-display font-bold text-slate-100">Edit Problem</h1>
        <p className="text-sm text-slate-400 mt-1 font-mono">{problem.title}</p>
      </div>

      <div className="card p-6">
        <ProblemForm initial={problem} onSubmit={handleSubmit} loading={saving} />
      </div>
    </div>
  );
}
