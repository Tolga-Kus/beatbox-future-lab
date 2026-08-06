import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, differenceInSeconds, differenceInMinutes, differenceInHours, differenceInDays } from 'date-fns'
import { de } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return format(new Date(date), 'dd. MMMM yyyy', { locale: de })
}

export function formatDateTime(date: string | Date) {
  return format(new Date(date), 'dd.MM.yyyy, HH:mm', { locale: de })
}

export function timeAgo(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: de })
}

/** Returns { days, hours, minutes, seconds } until target date */
export function getCountdown(target: Date) {
  const now = new Date()
  const totalSeconds = Math.max(0, differenceInSeconds(target, now))
  const days    = differenceInDays(target, now)
  const hours   = differenceInHours(target, now) % 24
  const minutes = differenceInMinutes(target, now) % 60
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds, totalSeconds }
}

/** Next Friday at 17:00 from now */
export function getNextFriday(): Date {
  const now = new Date()
  const day = now.getDay() // 0=Sun 5=Fri
  const daysUntilFriday = (5 - day + 7) % 7 || 7
  const next = new Date(now)
  next.setDate(now.getDate() + daysUntilFriday)
  next.setHours(17, 0, 0, 0)
  return next
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }[c] ?? c))
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function truncate(text: string, length: number) {
  if (text.length <= length) return text
  return text.slice(0, length).trimEnd() + '…'
}

export function pluralize(count: number, singular: string, plural: string) {
  return count === 1 ? singular : plural
}
