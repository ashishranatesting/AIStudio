import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num) {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`
  return num.toString()
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

export const LIFECYCLE_COLORS = {
  Production: 'status-production',
  Beta: 'status-beta',
  Experimental: 'status-experimental',
  Deprecated: 'status-deprecated',
  Preview: 'status-preview',
}

export const CATEGORY_ICONS = {
  Engineering: '⚙️',
  QA: '🧪',
  IAM: '🔐',
  Security: '🛡️',
  Support: '🎧',
  Data: '📊',
  Operations: '🔧',
  Productivity: '⚡',
}

export const CATEGORY_COLORS = {
  Engineering: 'from-blue-500/20 to-blue-600/10 border-blue-500/20',
  QA: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/20',
  IAM: 'from-amber-500/20 to-amber-600/10 border-amber-500/20',
  Security: 'from-red-500/20 to-red-600/10 border-red-500/20',
  Support: 'from-purple-500/20 to-purple-600/10 border-purple-500/20',
  Data: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/20',
  Operations: 'from-orange-500/20 to-orange-600/10 border-orange-500/20',
  Productivity: 'from-indigo-500/20 to-indigo-600/10 border-indigo-500/20',
}
