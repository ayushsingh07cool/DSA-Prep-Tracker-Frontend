export default function StatCard({ label, value, icon, color = 'cyan', sub }) {
  const colorMap = {
    cyan: 'text-accent-cyan bg-cyan-500/10 border-cyan-500/20',
    green: 'text-green-400 bg-green-500/10 border-green-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    red: 'text-red-400 bg-red-500/10 border-red-500/20',
    slate: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
  };

  return (
    <div className="card p-5 hover:border-surface-500 transition-all duration-200 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-display mb-2">{label}</p>
          <p className="text-3xl font-display font-bold text-slate-100">{value ?? '—'}</p>
          {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg border ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
