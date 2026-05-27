import { DIFFICULTIES, STATUSES, PLATFORMS, TOPICS } from '../../utils/constants';

export default function FiltersBar({ filters, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const active = Object.values(filters).filter(Boolean).length;

  return (
    <div className="card p-4 space-y-3">
      {/* Search */}
      <input
        className="input"
        placeholder="🔍 Search by title..."
        value={filters.search || ''}
        onChange={(e) => handleChange('search', e.target.value)}
      />

      <div className="flex flex-wrap gap-3">
        {/* Difficulty */}
        <select
          value={filters.difficulty || ''}
          onChange={(e) => handleChange('difficulty', e.target.value)}
          className="input !w-auto text-xs"
        >
          <option value="">All Difficulties</option>
          {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
        </select>

        {/* Status */}
        <select
          value={filters.status || ''}
          onChange={(e) => handleChange('status', e.target.value)}
          className="input !w-auto text-xs"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>

        {/* Platform */}
        <select
          value={filters.platform || ''}
          onChange={(e) => handleChange('platform', e.target.value)}
          className="input !w-auto text-xs"
        >
          <option value="">All Platforms</option>
          {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
        </select>

        {/* Topic */}
        <select
          value={filters.topic || ''}
          onChange={(e) => handleChange('topic', e.target.value)}
          className="input !w-auto text-xs"
        >
          <option value="">All Topics</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>

        {/* Sort */}
        <select
          value={filters.sort || ''}
          onChange={(e) => handleChange('sort', e.target.value)}
          className="input !w-auto text-xs"
        >
          <option value="">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Title A–Z</option>
          <option value="difficulty">Difficulty</option>
        </select>

        {/* Favorites toggle */}
        <button
          onClick={() => handleChange('favorite', filters.favorite === 'true' ? '' : 'true')}
          className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
            filters.favorite === 'true'
              ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30'
              : 'bg-surface-700 text-slate-400 border-surface-600'
          }`}
        >
          ★ Favorites
        </button>

        {/* Clear */}
        {active > 0 && (
          <button
            onClick={() => onChange({})}
            className="text-xs text-red-400 hover:text-red-300 px-3 py-2 rounded-lg border border-red-500/20 hover:bg-red-500/10 transition-all"
          >
            Clear ({active})
          </button>
        )}
      </div>
    </div>
  );
}
