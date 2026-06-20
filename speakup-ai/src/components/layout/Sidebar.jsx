import { NavLink } from 'react-router-dom';
import { Sparkles, Sun, LogOut } from 'lucide-react';
import { navItems } from '../../data/navItems';

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen bg-app-sidebar border-r border-app-border shrink-0">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
          <Sparkles size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
          SpeakUp AI
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-glow'
                  : 'text-app-muted hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-app-border p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center font-semibold text-white">
            G
          </div>
          <div>
            <p className="text-sm font-medium text-white">Gowtham</p>
            <p className="text-xs text-app-muted">0 points</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-app-muted hover:bg-white/5 hover:text-white transition-colors">
          <Sun size={16} /> Light Mode
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-app-muted hover:bg-white/5 hover:text-white transition-colors">
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
