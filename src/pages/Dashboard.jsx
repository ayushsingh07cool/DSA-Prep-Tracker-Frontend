import { useDashboardStats } from '../hooks/useProblems';
import StatCard from '../components/dashboard/StatCard';
import { DifficultyChart, StatusChart, TopicsChart } from '../components/dashboard/Charts';
import Spinner from '../components/common/Spinner';

export default function Dashboard() {
  const { stats, loading } = useDashboardStats();

  if (loading) return <Spinner size="lg" />;
  if (!stats) return <div className="text-slate-500 text-center p-8">No data available</div>;

  const solvedPct = stats.total ? Math.round((stats.solved / stats.total) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Track your DSA preparation progress</p>
      </div>

      {/* Progress bar */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-slate-400 font-medium">Overall Progress</span>
          <span className="text-sm font-display font-bold text-accent-cyan">{solvedPct}%</span>
        </div>
        <div className="h-2 bg-surface-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full transition-all duration-700"
            style={{ width: `${solvedPct}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-2">{stats.solved} of {stats.total} problems solved</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Problems" value={stats.total} icon="◈" color="cyan" />
        <StatCard label="Solved" value={stats.solved} icon="✓" color="green" sub={`${solvedPct}% completion`} />
        <StatCard label="Revised" value={stats.revised} icon="↺" color="purple" />
        <StatCard label="Favorites" value={stats.favorites} icon="★" color="orange" />
      </div>

      {/* Difficulty breakdown */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Easy" value={stats.difficulty.Easy} icon="◦" color="green" />
        <StatCard label="Medium" value={stats.difficulty.Medium} icon="◉" color="orange" />
        <StatCard label="Hard" value={stats.difficulty.Hard} icon="◈" color="red" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        <DifficultyChart data={stats.difficulty} />
        <StatusChart solved={stats.solved} revised={stats.revised} notStarted={stats.notStarted} />
        <div className="lg:col-span-2 xl:col-span-1">
          <TopicsChart topics={stats.topTopics} />
        </div>
      </div>

      {/* Platform breakdown */}
      {stats.platforms?.length > 0 && (
        <div className="card p-5">
          <h3 className="text-sm font-display text-slate-400 uppercase tracking-wider mb-4">Problems by Platform</h3>
          <div className="flex flex-wrap gap-3">
            {stats.platforms.map(({ platform, count }) => (
              <div key={platform} className="flex items-center gap-2 bg-surface-700 px-3 py-2 rounded-lg">
                <span className="text-sm font-medium text-slate-300">{platform}</span>
                <span className="text-xs font-display font-bold text-accent-cyan bg-cyan-500/10 px-2 py-0.5 rounded-full">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
