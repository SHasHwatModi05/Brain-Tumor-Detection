import { motion } from 'framer-motion'
import { AlertTriangle, TrendingUp } from 'lucide-react'
import { DemoBadge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { cn, getTumorColorClass } from '@/lib/utils'
import type { PredictionResult } from '@/types'
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'

interface PredictionSummaryProps {
  result: PredictionResult
}

const CLASS_COLORS: Record<string, string> = {
  glioma:     '#e11d48',
  meningioma: '#d97706',
  pituitary:  '#7c3aed',
  notumor:    '#059669',
}

export function PredictionSummary({ result }: PredictionSummaryProps) {
  const colorClass = getTumorColorClass(result.predictedClass)
  const color = CLASS_COLORS[result.predictedClass] ?? '#0d9488'

  const radialData = [
    {
      name: 'Confidence',
      value: result.confidence * 100,
      fill: color,
    },
  ]

  return (
    <div className="space-y-4">
      {/* Demo warning */}
      <div className="flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-xl px-4 py-3">
        <AlertTriangle className="w-4 h-4 text-violet-600 flex-shrink-0" />
        <p className="text-xs text-violet-700">
          <strong>Demo Mode:</strong> The values below are sample data for demonstration purposes only. Connect a trained model to see real predictions.
        </p>
        <DemoBadge className="ml-auto flex-shrink-0" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Predicted class */}
        <Card className={cn('border-2', colorClass)}>
          <div className="flex items-start gap-3">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', colorClass)}>
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Predicted Class</p>
              <p className="text-2xl font-bold text-slate-900 mt-0.5">{result.predictedLabel}</p>
              <p className="text-xs text-slate-400 mt-1">Top-1 classification result</p>
            </div>
          </div>
        </Card>

        {/* Confidence gauge */}
        <Card>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Confidence Score</p>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  innerRadius="70%"
                  outerRadius="100%"
                  data={radialData}
                  startAngle={90}
                  endAngle={-270}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar
                    background={{ fill: '#f1f5f9' }}
                    dataKey="value"
                    cornerRadius={6}
                    fill={color}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <p className="text-3xl font-bold" style={{ color }}>{(result.confidence * 100).toFixed(1)}%</p>
              <p className="text-xs text-slate-400 mt-0.5">Model confidence</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Probability breakdown */}
      <Card>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Class Probability Breakdown</p>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={result.probabilities.map(p => ({
                name: p.displayName,
                value: p.percentage,
                key: p.label,
              }))}
              layout="vertical"
              margin={{ top: 0, right: 20, bottom: 0, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis
                type="number"
                domain={[0, 100]}
                tickFormatter={v => `${v}%`}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={110}
                tick={{ fontSize: 12, fill: '#475569' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(v) => [`${Number(v ?? 0).toFixed(1)}%`, 'Probability']}
                contentStyle={{ border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {result.probabilities.map((p) => (
                  <Cell key={p.label} fill={CLASS_COLORS[p.label] ?? '#2563eb'} opacity={p.label === result.predictedClass ? 1 : 0.4} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Motion confidence bars */}
      <Card>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Visual Breakdown</p>
        <div className="space-y-3">
          {result.probabilities.map((p) => (
            <div key={p.label}>
              <div className="flex justify-between mb-1">
                <span className={cn('text-sm font-medium', p.label === result.predictedClass ? 'font-bold' : 'text-slate-600')}>
                  {p.displayName}
                  {p.label === result.predictedClass && <span className="ml-2 text-xs font-normal text-slate-400">(predicted)</span>}
                </span>
                <span className="text-sm font-semibold text-slate-700">{p.percentage.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.percentage}%` }}
                  transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: CLASS_COLORS[p.label] ?? '#2563eb', opacity: p.label === result.predictedClass ? 1 : 0.4 }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
