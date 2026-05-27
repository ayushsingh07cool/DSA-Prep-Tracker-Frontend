import { useState } from 'react';
import { useRevisionDue } from '../hooks/useProblems';
import RevisionCard from '../components/revision/RevisionCard';
import Spinner from '../components/common/Spinner';

const TABS = [
  { key: 'due3', label: '3 Days', color: 'text-yellow-400', desc: 'Not revised in 3+ days' },
  { key: 'due7', label: '7 Days', color: 'text-orange-400', desc: 'Not revised in 7+ days' },
  { key: 'due30', label: '30 Days', color: 'text-red-400', desc: 'Not revised in 30+ days' },
];

export default function RevisionQueue() {
  const { revisionData, loading, refetch } = useRevisionDue();
  const [tab, setTab] = useState('due3');

  const current = revisionData[tab] || [];
  const tabInfo = TABS.find((t) => t.key === tab);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-100">Revision Queue</h1>
        <p className="text-sm text-slate-500 mt-1">Problems you should revisit to solidify your understanding</p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-3 gap-4">
        {TABS.map(({ key, label, color, desc }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`card p-4 text-left transition-all duration-200 hover:border-surface-500 ${
              tab === key ? 'border-surface-500 bg-surface-700/50' : ''
            }`}
          >
            <div className={`text-2xl font-display font-bold ${color}`}>
              {revisionData[key]?.length ?? 0}
            </div>
            <div className="text-xs text-slate-400 mt-1">{desc}</div>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="card p-1 inline-flex rounded-xl">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              tab === key ? 'bg-surface-600 text-slate-100' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {label}
            <span className="ml-2 text-xs font-display opacity-70">
              ({revisionData[key]?.length ?? 0})
            </span>
          </button>
        ))}
      </div>

      {/* Problem list */}
      {loading ? (
        <Spinner />
      ) : current.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-4xl mb-3">✓</div>
          <p className="text-slate-400 text-sm font-medium">All caught up!</p>
          <p className="text-xs text-slate-500 mt-1">No problems need revision in this window</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {current.map((problem) => (
            <RevisionCard key={problem._id} problem={problem} onRefresh={refetch} />
          ))}
        </div>
      )}

      {/* Tips */}
      <div className="card p-4 border-l-2 border-accent-cyan">
        <p className="text-xs text-slate-400 leading-relaxed">
          <span className="text-accent-cyan font-semibold">💡 Spaced Repetition Tip:</span> Problems appear here based on when you last revised them.
          Regular revision (every 3–7 days) builds long-term retention. Mark problems as revised after each review session.
        </p>
      </div>
    </div>
  );
}
