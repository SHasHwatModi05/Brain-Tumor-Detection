import { cn } from '@/lib/utils'
import type { ModelMetrics } from '@/types'

interface MetricCardProps {
  label: string
  value: number
  description: string
  color?: string
  icon?: React.ReactNode
}

export function MetricCard({ label, value, description, color = '#0d9488', icon }: MetricCardProps) {
  const pct = (value * 100).toFixed(1)

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 card-shadow">
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
        {icon && <div className="text-slate-300">{icon}</div>}
      </div>
      <p className="text-3xl font-bold" style={{ color }}>{pct}%</p>
      <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <p className="text-xs text-slate-400 leading-relaxed mt-2">{description}</p>
    </div>
  )
}

interface MetricsGridProps {
  metrics: ModelMetrics
}

const METRIC_CONFIG: { key: keyof ModelMetrics; label: string; description: string; color: string }[] = [
  {
    key: 'accuracy',
    label: 'Accuracy',
    description: 'Overall fraction of correctly classified MRI scans across all four tumour categories.',
    color: '#0d9488',
  },
  {
    key: 'precision',
    label: 'Precision',
    description: 'Of all scans predicted as tumour class X, the fraction that were truly class X.',
    color: '#0d9488',
  },
  {
    key: 'recall',
    label: 'Recall (Sensitivity)',
    description: 'Of all true class X cases, the fraction the model correctly identified. Critical for clinical safety.',
    color: '#7c3aed',
  },
  {
    key: 'f1Score',
    label: 'F1 Score',
    description: 'Harmonic mean of precision and recall — balances both false positives and false negatives.',
    color: '#d97706',
  },
]

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {METRIC_CONFIG.map(cfg => (
        <MetricCard
          key={cfg.key}
          label={cfg.label}
          value={metrics[cfg.key]}
          description={cfg.description}
          color={cfg.color}
        />
      ))}
    </div>
  )
}

export function ClassMetricsTable({ classMetrics }: { classMetrics: { label: string; precision: number; recall: number; f1Score: number; support: number }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Class</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Precision</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Recall</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">F1-Score</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Support</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {classMetrics.map(cm => (
            <tr key={cm.label} className="hover:bg-slate-50 transition-colors">
              <td className="py-3 px-4 font-semibold text-slate-800">{cm.label}</td>
              <td className="py-3 px-4 text-right">
                <span className={cn('font-mono', cm.precision >= 0.9 ? 'text-emerald-600' : cm.precision >= 0.8 ? 'text-amber-600' : 'text-rose-600')}>
                  {(cm.precision * 100).toFixed(1)}%
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <span className={cn('font-mono', cm.recall >= 0.9 ? 'text-emerald-600' : cm.recall >= 0.8 ? 'text-amber-600' : 'text-rose-600')}>
                  {(cm.recall * 100).toFixed(1)}%
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <span className={cn('font-mono', cm.f1Score >= 0.9 ? 'text-emerald-600' : cm.f1Score >= 0.8 ? 'text-amber-600' : 'text-rose-600')}>
                  {(cm.f1Score * 100).toFixed(1)}%
                </span>
              </td>
              <td className="py-3 px-4 text-right font-mono text-slate-500">{cm.support}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
