import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Dashboard', icon: '⬡' },
  { to: '/problems', label: 'All Problems', icon: '◈' },
  { to: '/add', label: 'Add Problem', icon: '+' },
  { to: '/revision', label: 'Revision Queue', icon: '↺' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-surface-800 border-r border-surface-600 flex flex-col z-20">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-surface-600">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent-cyan rounded-lg flex items-center justify-center text-surface-900 font-display font-bold text-sm">
            D
          </div>
          <div>
            <div className="font-display font-bold text-accent-cyan text-sm tracking-wider">DSA PREP</div>
            <div className="text-xs text-slate-500">Master every problem</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20'
                  : 'text-slate-400 hover:bg-surface-700 hover:text-slate-200'
              }`
            }
          >
            <span className="font-display text-base w-5 text-center">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-surface-600">
        <div className="text-xs text-slate-600 font-display">v1.0.0 LOCAL</div>
      </div>
    </aside>
  );
}
