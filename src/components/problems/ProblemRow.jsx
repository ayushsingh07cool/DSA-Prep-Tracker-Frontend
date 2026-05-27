import { useNavigate } from 'react-router-dom';
import { getDifficultyClass, getStatusClass, formatDate } from '../../utils/constants';
import { problemsApi } from '../../api';
import toast from 'react-hot-toast';

export default function ProblemRow({ problem, onDelete, onRefresh }) {
  const navigate = useNavigate();

  const handleStatusChange = async (e) => {
    e.stopPropagation();
    try {
      await problemsApi.updateStatus(problem._id, e.target.value);
      toast.success('Status updated');
      onRefresh?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleFavorite = async (e) => {
    e.stopPropagation();
    try {
      await problemsApi.toggleFavorite(problem._id);
      onRefresh?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRevise = async (e) => {
    e.stopPropagation();
    try {
      await problemsApi.markRevised(problem._id);
      toast.success('Marked as revised!');
      onRefresh?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <tr
      onClick={() => navigate(`/problems/${problem._id}`)}
      className="border-b border-surface-700 hover:bg-surface-700/50 cursor-pointer transition-colors duration-150 group"
    >
      {/* Favorite */}
      <td className="py-3 pl-4 pr-2 w-8">
        <button
          onClick={handleFavorite}
          className={`text-lg transition-colors ${problem.favorite ? 'text-yellow-400' : 'text-slate-700 hover:text-yellow-600'}`}
        >
          ★
        </button>
      </td>

      {/* Title */}
      <td className="py-3 px-3">
        <div className="font-medium text-slate-200 group-hover:text-accent-cyan transition-colors text-sm">
          {problem.title}
        </div>
        {problem.topics?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {problem.topics.slice(0, 3).map((t) => (
              <span key={t} className="text-xs bg-surface-600 text-slate-400 px-1.5 py-0.5 rounded">{t}</span>
            ))}
            {problem.topics.length > 3 && (
              <span className="text-xs text-slate-600">+{problem.topics.length - 3}</span>
            )}
          </div>
        )}
      </td>

      {/* Difficulty */}
      <td className="py-3 px-3 hidden md:table-cell">
        <span className={getDifficultyClass(problem.difficulty)}>{problem.difficulty}</span>
      </td>

      {/* Platform */}
      <td className="py-3 px-3 hidden lg:table-cell">
        <span className="text-xs text-slate-400">{problem.platform}</span>
      </td>

      {/* Status */}
      <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
        <select
          value={problem.status}
          onChange={handleStatusChange}
          className={`text-xs font-medium rounded-full px-2 py-1 border-0 cursor-pointer bg-transparent outline-none
            ${problem.status === 'Solved' ? 'text-cyan-400' : problem.status === 'Revised' ? 'text-purple-400' : 'text-slate-400'}`}
        >
          <option value="Not Started">Not Started</option>
          <option value="Solved">Solved</option>
          <option value="Revised">Revised</option>
        </select>
      </td>

      {/* Last Revised */}
      <td className="py-3 px-3 hidden xl:table-cell">
        <span className="text-xs text-slate-500">{formatDate(problem.lastRevisedDate)}</span>
      </td>

      {/* Actions */}
      <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleRevise}
            title="Mark Revised"
            className="text-purple-400 hover:text-purple-300 text-xs px-2 py-1 rounded hover:bg-purple-400/10 transition-all"
          >
            ↺
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/problems/${problem._id}/edit`); }}
            className="text-slate-400 hover:text-slate-200 text-xs px-2 py-1 rounded hover:bg-surface-600 transition-all"
          >
            ✎
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(problem._id); }}
            className="text-red-400 hover:text-red-300 text-xs px-2 py-1 rounded hover:bg-red-400/10 transition-all"
          >
            ✕
          </button>
        </div>
      </td>
    </tr>
  );
}
