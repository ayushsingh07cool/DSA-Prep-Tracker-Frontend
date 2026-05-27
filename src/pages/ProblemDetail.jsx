import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useProblem } from '../hooks/useProblems';
import Spinner from '../components/common/Spinner';
import ConfirmModal from '../components/common/ConfirmModal';
import { getDifficultyClass, getStatusClass, formatDate } from '../utils/constants';
import { problemsApi } from '../api';
import toast from 'react-hot-toast';

export default function ProblemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { problem, loading, error } = useProblem(id);
  const [showDelete, setShowDelete] = useState(false);
  const [notesMode, setNotesMode] = useState('preview'); // 'preview' | 'raw'

  const handleDelete = async () => {
    try {
      await problemsApi.delete(id);
      toast.success('Problem deleted');
      navigate('/problems');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRevise = async () => {
    try {
      await problemsApi.markRevised(id);
      toast.success('Marked as revised!');
      navigate(0); // refresh
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleFavorite = async () => {
    try {
      await problemsApi.toggleFavorite(id);
      navigate(0);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Spinner size="lg" />;
  if (error || !problem) return <div className="text-slate-500 text-center p-8">Problem not found</div>;

  return (
    <div className="max-w-3xl animate-fade-in">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="text-sm text-slate-500 hover:text-slate-300 mb-5 flex items-center gap-1 transition-colors">
        ← Back to Problems
      </button>

      {/* Header card */}
      <div className="card p-6 mb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={getDifficultyClass(problem.difficulty)}>{problem.difficulty}</span>
              <span className={getStatusClass(problem.status)}>{problem.status}</span>
              <span className="text-xs text-slate-500 bg-surface-700 px-2 py-0.5 rounded">{problem.platform}</span>
              {problem.favorite && <span className="text-yellow-400">★</span>}
            </div>
            <h1 className="text-xl font-display font-bold text-slate-100">{problem.title}</h1>
            {problem.link && (
              <a href={problem.link} target="_blank" rel="noopener noreferrer"
                className="text-xs text-accent-cyan hover:text-cyan-300 mt-1 inline-block transition-colors">
                🔗 Open Problem ↗
              </a>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={handleFavorite} className={`text-xl transition-colors ${problem.favorite ? 'text-yellow-400 hover:text-yellow-600' : 'text-slate-600 hover:text-yellow-400'}`}>
              ★
            </button>
            <button onClick={handleRevise} className="btn-secondary text-xs">↺ Revise</button>
            <button onClick={() => navigate(`/problems/${id}/edit`)} className="btn-secondary text-xs">✎ Edit</button>
            <button onClick={() => setShowDelete(true)} className="btn-danger text-xs">✕</button>
          </div>
        </div>

        {/* Description */}
        {problem.description && (
          <p className="text-sm text-slate-400 mt-4 leading-relaxed">{problem.description}</p>
        )}

        {/* Topics */}
        {problem.topics?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {problem.topics.map((t) => (
              <span key={t} className="text-xs bg-surface-600 text-slate-300 px-2 py-1 rounded-lg border border-surface-500">{t}</span>
            ))}
          </div>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {[
          { label: 'Date Added', val: formatDate(problem.createdAt) },
          { label: 'Last Solved', val: formatDate(problem.lastSolvedDate) },
          { label: 'Last Revised', val: formatDate(problem.lastRevisedDate) },
        ].map(({ label, val }) => (
          <div key={label} className="card p-4">
            <div className="text-xs text-slate-500 font-display uppercase tracking-wider mb-1">{label}</div>
            <div className="text-sm font-medium text-slate-300">{val}</div>
          </div>
        ))}
      </div>

      {/* Notes */}
      {problem.notes && (
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-display text-slate-400 uppercase tracking-wider">Notes</h2>
            <div className="flex rounded-lg overflow-hidden border border-surface-600">
              {['preview', 'raw'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setNotesMode(mode)}
                  className={`px-3 py-1 text-xs font-medium capitalize transition-all ${
                    notesMode === mode ? 'bg-surface-600 text-slate-200' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {notesMode === 'preview' ? (
            <div className="prose prose-invert prose-sm max-w-none
              prose-headings:font-display prose-headings:text-accent-cyan
              prose-code:bg-surface-700 prose-code:text-cyan-300 prose-code:px-1 prose-code:rounded
              prose-pre:bg-surface-700 prose-pre:border prose-pre:border-surface-600
              prose-a:text-accent-cyan prose-strong:text-slate-200">
              <ReactMarkdown>{problem.notes}</ReactMarkdown>
            </div>
          ) : (
            <pre className="text-xs text-slate-400 font-display whitespace-pre-wrap leading-relaxed">
              {problem.notes}
            </pre>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={showDelete}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        title="Delete Problem"
        message={`Delete "${problem.title}"? This cannot be undone.`}
      />
    </div>
  );
}
