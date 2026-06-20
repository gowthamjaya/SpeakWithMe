import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Sparkles, Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';
import { navItems } from '../../data/navItems';

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-app-bg text-white">
      <Sidebar />

      {/* Mobile slide-in nav */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="w-72 bg-app-sidebar border-r border-app-border h-full overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                  <Sparkles size={18} className="text-white" />
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  SpeakUp AI
                </span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="text-app-muted">
                <X size={20} />
              </button>
            </div>
            <nav className="px-3 space-y-1 pb-6">
              {navItems.map(({ path, label, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                        : 'text-app-muted hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      <div className="flex-1 min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b border-app-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              SpeakUp AI
            </span>
          </div>
          <button onClick={() => setMobileOpen(true)} className="text-app-muted">
            <Menu size={22} />
          </button>
        </div>

        <main className="p-5 lg:p-8 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
