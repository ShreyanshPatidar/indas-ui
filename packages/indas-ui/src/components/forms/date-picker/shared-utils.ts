// ============================================
// Shared Utility Functions for DatePicker Components
// ============================================

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const PERIOD_OPTIONS = ['Day', 'Week', 'Month', 'Quarter', 'Year']
export const TIME_OPTIONS = ['Last', 'This', 'Next']

/**
 * Reads a date a person typed or a value an app stored: "1 Oct 2026", "31/12/2026", "2026-12-31" or
 * anything Date understands. A date with no time is that day here: `new Date('2026-12-31')` is
 * midnight in London, which is 30 December anywhere west of it.
 */
export const parseDate = (str: string): Date | null => {
  if (!str) return null
  const text = str.trim()

  /** Null for a day that does not exist: 31/02 would otherwise roll over into March. */
  const day = (y: number, m: number, d: number) => {
    const date = new Date(y, m, d)
    return date.getMonth() === m && date.getDate() === d ? date : null
  }

  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  if (iso) return day(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]))

  const named = /(\d{1,2})\s+([a-zA-Z]{3}),?\s+(\d{4})/.exec(text)
  if (named) {
    const month = MONTHS.findIndex((m) => m.toLowerCase().startsWith(named[2].toLowerCase()))
    if (month !== -1) return day(Number(named[3]), month, Number(named[1]))
  }

  const numeric = /(\d{1,2})[/-](\d{1,2})[/-](\d{4})/.exec(text)
  if (numeric) return day(Number(numeric[3]), Number(numeric[2]) - 1, Number(numeric[1]))

  const date = new Date(text)
  return isNaN(date.getTime()) ? null : date
}

// Helper to get days in a month
export const getDaysInMonth = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

// Helper to get first day of month (0-6, where 0 is Sunday)
export const getFirstDayOfMonth = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
}
