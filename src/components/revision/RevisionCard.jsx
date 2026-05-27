import { useNavigate } from 'react-router-dom';
import { getDifficultyClass, daysSince } from '../../utils/constants';
import { problemsApi } from '../../api';
import toast from 'react-hot-toast';

export default function RevisionCard({ problem, onRefresh }) {
  const navigate = useNavigate();
  const days = daysSince(problem.lastRevisedDate);

  const handleRevise = async (e) => {
    e.stopPropagation();
    try {
      await problemsApi.markRevised(problem._id);
      toast.success('✓ Marked as revised!');
      onRefresh?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div
      onClick={() => navigate(`/problems/${problem._id}`)}
      className="card p-4 cursor-pointer hover:border-surface-500 transition-all duration-200 hover:bg-surface-700/50 group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={getDifficultyClass(problem.difficulty)}>{problem.difficulty}</span>
            <span className="text-xs text-slate-500">{problem.platform}</span>
            {problem.favorite && <span className="text-yellow-400 text-xs">★</span>}
          </div>
          <p className="text-sm font-medium text-slate-200 group-hover:text-accent-cyan transition-colors truncate">
            {problem.title}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {problem.topics?.slice(0, 3).map((t) => (
              <span key={t} className="text-xs bg-surface-600 text-slate-400 px-1.5 py-0.5 rounded">{t}</span>
            ))}
          </div>
        </div>

        <div className="text-right shrink-0">
          {days !== null ? (
            <div className={`text-sm font-display font-bold ${days > 30 ? 'text-red-400' : days > 7 ? 'text-orange-400' : 'text-yellow-400'}`}>
              {days}d ago
            </div>
          ) : (
            <div className="text-xs text-slate-500">Never revised</div>
          )}
          <button
            onClick={handleRevise}
            className="mt-2 text-xs px-3 py-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg hover:bg-purple-500/20 transition-all"
          >
            ↺ Revise
          </button>
        </div>
      </div>
    </div>
  );
}
