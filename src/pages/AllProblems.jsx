import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProblems } from '../hooks/useProblems';
import ProblemRow from '../components/problems/ProblemRow';
import FiltersBar from '../components/problems/FiltersBar';
import ConfirmModal from '../components/common/ConfirmModal';
import Spinner from '../components/common/Spinner';
import { problemsApi } from '../api';
import { exportToJSON, importFromJSON } from '../utils/constants';
import toast from 'react-hot-toast';

export default function AllProblems() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [deleteId, setDeleteId] = useState(null);
  const { problems, loading, error, refetch } = useProblems(filters);

  const handleDelete = async () => {
    try {
      await problemsApi.delete(deleteId);
      toast.success('Problem deleted');
      setDeleteId(null);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleExport = () => {
    exportToJSON(problems);
    toast.success(`Exported ${problems.length} problems`);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importFromJSON(file);
      let count = 0;
      for (const p of imported) {
        const { _id, __v, createdAt, updatedAt, ...clean } = p;
        await problemsApi.create(clean);
        count++;
      }
      toast.success(`Imported ${count} problems!`);
      refetch();
    } catch (err) {
      toast.error('Import failed: ' + err.message);
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-100">All Problems</h1>
          <p className="text-sm text-slate-500 mt-1">{problems.length} problem{problems.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleExport} className="btn-secondary text-xs">⬇ Export</button>
          <label className="btn-secondary text-xs cursor-pointer">
            ⬆ Import
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
          <button onClick={() => navigate('/add')} className="btn-primary">+ Add Problem</button>
        </div>
      </div>

      {/* Filters */}
      <FiltersBar filters={filters} onChange={setFilters} />

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <Spinner />
        ) : error ? (
          <div className="p-8 text-center text-red-400 text-sm">{error}</div>
        ) : problems.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-4xl mb-3">◈</div>
            <p className="text-slate-400 text-sm">No problems found</p>
            <button onClick={() => navigate('/add')} className="btn-primary mt-4">Add Your First Problem</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-600">
                  <th className="py-3 pl-4 w-8" />
                  <th className="py-3 px-3 text-left text-xs font-display text-slate-500 uppercase tracking-wider">Problem</th>
                  <th className="py-3 px-3 text-left text-xs font-display text-slate-500 uppercase tracking-wider hidden md:table-cell">Difficulty</th>
                  <th className="py-3 px-3 text-left text-xs font-display text-slate-500 uppercase tracking-wider hidden lg:table-cell">Platform</th>
                  <th className="py-3 px-3 text-left text-xs font-display text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="py-3 px-3 text-left text-xs font-display text-slate-500 uppercase tracking-wider hidden xl:table-cell">Last Revised</th>
                  <th className="py-3 px-3 w-24" />
                </tr>
              </thead>
              <tbody>
                {problems.map((p) => (
                  <ProblemRow
                    key={p._id}
                    problem={p}
                    onDelete={setDeleteId}
                    onRefresh={refetch}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
