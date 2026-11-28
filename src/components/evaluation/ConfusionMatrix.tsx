import { cn } from '@/lib/utils'
import type { ConfusionMatrixData } from '@/types'

interface ConfusionMatrixProps {
  data: ConfusionMatrixData
}

function getCellIntensity(value: number, max: number): string {
  const ratio = value / max
  if (ratio > 0.8) return 'bg-teal-700 text-white'
  if (ratio > 0.6) return 'bg-teal-600 text-white'
  if (ratio > 0.4) return 'bg-teal-400 text-teal-950 font-bold'
  if (ratio > 0.2) return 'bg-teal-100 text-teal-800'
  if (ratio > 0.05) return 'bg-teal-50 text-teal-700'
  return 'bg-slate-50 text-slate-400'
}

export function ConfusionMatrix({ data }: ConfusionMatrixProps) {
  const { classes, matrix } = data
  const max = Math.max(...matrix.flat())

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr>
            <th className="p-2 text-left text-slate-400 font-medium">Actual ↓ / Predicted →</th>
            {classes.map(cls => (
              <th key={cls} className="p-2 text-center text-slate-600 font-semibold w-20">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-slate-300 text-xs">Pred.</span>
                  <span className="text-xs font-bold">{cls}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, i) => (
            <tr key={classes[i]}>
              <td className="p-2 font-semibold text-slate-600">
                <div className="flex flex-col">
                  <span className="text-slate-300 text-xs">Act.</span>
                  <span>{classes[i]}</span>
                </div>
              </td>
              {row.map((cell, j) => (
                <td key={j} className="p-1">
                  <div
                    className={cn(
                      'w-full h-12 rounded-lg flex flex-col items-center justify-center gap-0.5 font-bold transition-colors',
                      i === j
                        ? getCellIntensity(cell, max)
                        : cell > 0
                          ? 'bg-rose-50 text-rose-600 border border-rose-100'
                          : 'bg-slate-50 text-slate-300',
                    )}
                    title={`Actual: ${classes[i]}, Predicted: ${classes[j]}, Count: ${cell}`}
                  >
                    <span className="text-sm leading-none">{cell}</span>
                    {i === j && <span className="text-xs opacity-60">✓</span>}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-slate-400 mt-3 text-center">
        Diagonal cells (blue) = correct predictions · Off-diagonal cells (red) = misclassifications
      </p>
    </div>
  )
}
