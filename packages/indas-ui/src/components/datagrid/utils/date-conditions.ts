import { parseDate } from '@/components/forms/date-picker/shared-utils'

/**
 * Whether text is a date rather than something Date.parse merely accepts: it reads "Party 1" and
 * "INV-12" as dates in 2001, which gave name and invoice columns the date operators.
 */
export function isDateText(text: string): boolean {
  const s = text.trim()
  return (/^\d{4}-\d{2}-\d{2}([T ]|$)/.test(s) || /^\d{1,2}[/-]\d{1,2}[/-]\d{4}\b/.test(s) || /^\d{1,2}\s+[a-z]{3,9},?\s+\d{4}\b/i.test(s)) && parseDate(s) !== null
}

/**
 * The date a cell holds, read one way for showing and filtering. "2026-03-05" is that day here:
 * `new Date` makes it midnight in London, which showed as 4 March anywhere west of it.
 */
export function cellDate(value: unknown): Date | null {
  if (value === null || value === undefined || value === '') return null
  if (typeof value === 'string' && /^\s*\d{4}-\d{2}-\d{2}\s*$/.test(value)) return parseDate(value)
  const date = new Date(value as string | number | Date)
  if (!isNaN(date.getTime())) return date
  return typeof value === 'string' ? parseDate(value) : null
}

/** The day a value falls on here, as a number that compares; null when it holds no date. */
function dayOf(value: unknown): number | null {
  const date = cellDate(value)
  if (!date) return null
  return date.getFullYear() * 10000 + date.getMonth() * 100 + date.getDate()
}

/** One date condition of the grid's filter panel. Whole days: a time of day in the cell is ignored. */
export function evaluateDateCondition(cellValue: unknown, operator: string, value: any, now = new Date()): boolean {
  const cell = dayOf(cellValue)
  if (operator === 'not_equals') return cell !== dayOf(value)
  if (cell === null) return false
  const today = dayOf(now)
  const daysAgo = (n: number) => dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - n))
  switch (operator) {
    case 'equals': return cell === dayOf(value)
    case 'before': return cell < dayOf(value)
    case 'after': return cell > dayOf(value)
    case 'between': {
      const from = dayOf(value?.from), to = dayOf(value?.to)
      return (from === null || cell >= from) && (to === null || cell <= to)
    }
    // Today counts as one of the days, as in the date picker's own "Last 7 Days".
    case 'last_7_days': return cell >= daysAgo(6) && cell <= today
    case 'last_30_days': return cell >= daysAgo(29) && cell <= today
    case 'this_month': return Math.floor(cell / 100) === Math.floor(today / 100)
    case 'this_year': return Math.floor(cell / 10000) === now.getFullYear()
    default: return true
  }
}
