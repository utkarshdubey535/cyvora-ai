import {
  Shield,
  LayoutDashboard,
  Radar,
  BrainCircuit,
  Fingerprint,
  Network,
  Cloud,
  Globe,
  FileText,
  ScrollText,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/' },
  { name: 'Threat Detection', icon: Radar, path: '/threats' },
  { name: 'AI Investigator', icon: BrainCircuit, path: '/investigator' },
  { name: 'Incidents', icon: Fingerprint, path: '/incidents' },
  { name: 'Attack Graph', icon: Network, path: '/attack-graph' },
  { name: 'Cloud Security', icon: Cloud, path: '/cloud' },
  { name: 'Threat Intelligence', icon: Globe, path: '/intelligence' },
  { name: 'Security Logs', icon: ScrollText, path: '/logs' },
  { name: 'Reports', icon: FileText, path: '/reports' },
  { name: 'Settings', icon: Settings, path: '/settings' }
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`sticky top-0 h-screen shrink-0 bg-[#0c111c]
      border-r border-slate-800 flex flex-col transition-all duration-300
      ${collapsed ? 'w-20' : 'w-64'}`}
    >
      <div className="h-20 flex items-center gap-3 px-5 border-b border-slate-800">

        <Shield size={34} className="text-cyan-400 shrink-0" />

        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold tracking-wider">
              CYVORA <span className="text-cyan-400">AI</span>
            </h1>

            <p className="text-[10px] text-slate-500 tracking-widest">
              SECURITY PLATFORM
            </p>
          </div>
        )}

      </div>

      <div className="flex-1 overflow-y-auto p-3">

        {!collapsed && (
          <p className="text-xs text-slate-500 px-3 mb-4 mt-3">
            WORKSPACE
          </p>
        )}

        <nav className="space-y-2">

          {menuItems.map(({ name, icon: Icon, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              title={name}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg
                transition-all duration-200
                ${isActive
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon size={21} className="shrink-0" />

              {!collapsed && (
                <span className="text-sm">{name}</span>
              )}

            </NavLink>
          ))}

        </nav>

      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-4 border-t border-slate-800
        flex items-center justify-center text-slate-400
        hover:text-cyan-400"
      >
        {collapsed ? <ChevronRight /> : <ChevronLeft />}
      </button>

      {!collapsed && (
        <div className="p-4 border-t border-slate-800">
          <p className="text-xs text-cyan-400">
            ● Local Workspace
          </p>
          <p className="text-xs text-slate-600 mt-1">
            CYVORA AI v0.1.0
          </p>
        </div>
      )}

    </aside>
  )
}