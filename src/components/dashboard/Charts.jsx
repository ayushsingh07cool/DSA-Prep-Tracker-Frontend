import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const chartDefaults = {
  plugins: {
    legend: {
      labels: { color: '#94a3b8', font: { family: 'DM Sans', size: 12 } },
    },
  },
};

export function DifficultyChart({ data }) {
  if (!data) return null;
  const chartData = {
    labels: ['Easy', 'Medium', 'Hard'],
    datasets: [{
      data: [data.Easy, data.Medium, data.Hard],
      backgroundColor: ['rgba(34,197,94,0.8)', 'rgba(234,179,8,0.8)', 'rgba(239,68,68,0.8)'],
      borderColor: ['rgba(34,197,94,1)', 'rgba(234,179,8,1)', 'rgba(239,68,68,1)'],
      borderWidth: 1,
    }],
  };

  return (
    <div className="card p-5">
      <h3 className="text-sm font-display text-slate-400 uppercase tracking-wider mb-4">Difficulty Breakdown</h3>
      <div className="flex justify-center" style={{ height: 200 }}>
        <Doughnut data={chartData} options={{ ...chartDefaults, maintainAspectRatio: false, cutout: '65%' }} />
      </div>
    </div>
  );
}

export function StatusChart({ solved, revised, notStarted }) {
  const chartData = {
    labels: ['Solved', 'Revised', 'Not Started'],
    datasets: [{
      data: [solved, revised, notStarted],
      backgroundColor: ['rgba(0,229,255,0.8)', 'rgba(168,85,247,0.8)', 'rgba(100,116,139,0.8)'],
      borderWidth: 1,
      borderColor: ['rgba(0,229,255,1)', 'rgba(168,85,247,1)', 'rgba(100,116,139,1)'],
    }],
  };

  return (
    <div className="card p-5">
      <h3 className="text-sm font-display text-slate-400 uppercase tracking-wider mb-4">Status Overview</h3>
      <div className="flex justify-center" style={{ height: 200 }}>
        <Doughnut data={chartData} options={{ ...chartDefaults, maintainAspectRatio: false, cutout: '65%' }} />
      </div>
    </div>
  );
}

export function TopicsChart({ topics }) {
  if (!topics || topics.length === 0) return null;
  const chartData = {
    labels: topics.map((t) => t.topic),
    datasets: [{
      label: 'Problems',
      data: topics.map((t) => t.count),
      backgroundColor: 'rgba(0,229,255,0.3)',
      borderColor: 'rgba(0,229,255,0.8)',
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  return (
    <div className="card p-5">
      <h3 className="text-sm font-display text-slate-400 uppercase tracking-wider mb-4">Top Topics</h3>
      <div style={{ height: 220 }}>
        <Bar
          data={chartData}
          options={{
            ...chartDefaults,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
              x: {
                ticks: { color: '#64748b', font: { size: 11 } },
                grid: { color: 'rgba(255,255,255,0.05)' },
              },
              y: {
                ticks: { color: '#94a3b8', font: { size: 11 } },
                grid: { display: false },
              },
            },
          }}
        />
      </div>
    </div>
  );
}
