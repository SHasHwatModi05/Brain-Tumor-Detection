import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  Brain,
  Home,
  Upload,
  BarChart3,
  BookOpen,
  Menu,
  X,
  FlaskConical,
  ChevronRight,
  Activity,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { path: '/', label: 'Overview', icon: Home, exact: true },
  { path: '/analyze', label: 'MRI Analysis', icon: Upload, exact: false },
  { path: '/results', label: 'Results', icon: FlaskConical, exact: false },
  { path: '/evaluation', label: 'Evaluation', icon: BarChart3, exact: false },
  { path: '/methodology', label: 'Methodology', icon: BookOpen, exact: false },
]

function NavItem({ path, label, icon: Icon, exact }: (typeof NAV_ITEMS)[0]) {
  return (
    <NavLink
      to={path}
      end={exact}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-teal-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={cn(
              'w-4 h-4 flex-shrink-0 transition-colors',
              isActive ? 'text-white' : 'text-slate-400 group-hover:text-teal-600',
            )}
          />
          <span>{label}</span>
          {isActive ? (
            <ChevronRight className="w-3.5 h-3.5 ml-auto text-teal-200" />
          ) : (
            <span className="w-1.5 h-1.5 rounded-full ml-auto opacity-0 group-hover:opacity-100 bg-slate-300 transition-opacity" />
          )}
        </>
      )}
    </NavLink>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-white border-r border-slate-200 py-6 px-3 fixed top-0 left-0 z-30 select-none shadow-xs">
      {/* Clinical Workstation Logo */}
      <div className="flex items-center gap-3 px-3 mb-8">
        <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-slate-900 leading-tight">NeuroScan XAI</p>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
          </div>
          <p className="text-[11px] text-teal-700 font-mono mt-0.5 font-medium">Clinical Console</p>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex flex-col gap-1.5 flex-1">
        <p className="px-3 text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
          Console Navigation
        </p>
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.path} {...item} />
        ))}
      </nav>

      {/* College & Project Footer */}
      <div className="mt-auto px-3 pt-4 border-t border-slate-100 space-y-1">
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-teal-700 font-semibold">
          <Activity className="w-3 h-3 text-teal-600" />
          <span>REVIEW 2 PROTOTYPE</span>
        </div>
        <p className="text-xs text-slate-600 leading-tight">
          Galgotias College of Eng. &amp; Tech.
        </p>
        <p className="text-[11px] text-slate-400 font-mono">B.Tech CSE-AI · 2026–27</p>
      </div>
    </aside>
  )
}

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      {/* Mobile Top Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-teal-600 rounded-lg flex items-center justify-center shadow-sm">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sm text-slate-900">NeuroScan XAI</span>
          <span className="text-[10px] font-mono text-teal-700 bg-teal-50 border border-teal-200 px-1.5 py-0.5 rounded font-semibold">
            PACS
          </span>
        </div>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-xs" onClick={() => setOpen(false)}>
          <nav
            className="absolute top-14 left-0 w-72 bg-white border-r border-slate-200 min-h-screen p-4 flex flex-col gap-1.5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="px-3 text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
              Console Navigation
            </p>
            {NAV_ITEMS.map((item) => (
              <div key={item.path} onClick={() => setOpen(false)}>
                <NavItem {...item} />
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
        {description && <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-3 flex-shrink-0">{children}</div>}
    </div>
  )
}
