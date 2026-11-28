import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'success' | 'warning' | 'danger' | 'info' | 'demo'
  className?: string
}

const variantClasses: Record<string, string> = {
  default: 'bg-slate-100 text-slate-700 border-slate-200',
  outline: 'bg-transparent text-slate-700 border-slate-300',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger:  'bg-rose-50 text-rose-700 border-rose-200',
  info:    'bg-teal-50 text-teal-800 border-teal-200',
  demo:    'bg-violet-50 text-violet-700 border-violet-200',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <Badge variant="demo" className={cn('uppercase tracking-wide', className)}>
      ⚗ Demo Mode — Sample Data
    </Badge>
  )
}
