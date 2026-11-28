import { Outlet } from 'react-router-dom'
import { Sidebar, MobileNav } from './Navigation'
import { Toaster } from 'sonner'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster position="top-right" richColors closeButton />
      <Sidebar />
      <MobileNav />
      <main className="lg:ml-60 pt-0 lg:pt-0 min-h-screen">
        <div className="pt-14 lg:pt-0">
          <Outlet />
        </div>
      </main>
      <footer className="lg:ml-60 border-t border-slate-200 bg-white px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            <span className="font-semibold text-slate-600">NeuroScan XAI</span> — Explainable Deep Learning for Brain Tumor Detection
          </p>
          <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
            ⚠ Academic Research Prototype — Not for clinical use
          </p>
        </div>
      </footer>
    </div>
  )
}
