import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function getTumorColorClass(tumorClass: string): string {
  const map: Record<string, string> = {
    glioma: 'text-rose-600 bg-rose-50 border-rose-200',
    meningioma: 'text-amber-600 bg-amber-50 border-amber-200',
    pituitary: 'text-violet-600 bg-violet-50 border-violet-200',
    notumor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  }
  return map[tumorClass.toLowerCase().replace(/\s/g, '')] ?? 'text-slate-600 bg-slate-50 border-slate-200'
}
