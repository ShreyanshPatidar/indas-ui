// The filter panel's date rules, which types cannot check. Run: node src/components/datagrid/utils/date-conditions.selfcheck.mjs
import assert from 'node:assert/strict'
import { build } from 'esbuild'

const src = new URL('../../../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const out = await build({ entryPoints: [`${src}components/datagrid/utils/date-conditions.ts`], bundle: true, write: false, format: 'esm', alias: { '@': src.replace(/\/$/, '') } })
const { evaluateDateCondition: is, isDateText } = await import(`data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`)

const now = new Date(2026, 0, 3) // 3 Jan 2026: the ranges below cross a year end
const day = (y, m, d) => new Date(y, m - 1, d)
assert(is('2026-01-05', 'equals', day(2026, 1, 5)), 'the same day, whatever the timezone')
assert(is('2026-01-05T18:30:00', 'equals', day(2026, 1, 5)), 'a time of day is ignored')
assert(!is('2026-01-05', 'before', day(2026, 1, 5)) && is('2025-12-31', 'before', day(2026, 1, 1)))
assert(is('2026-01-02', 'after', day(2026, 1, 1)) && !is(null, 'after', day(2026, 1, 1)), 'a blank is not after')
assert(is('2026-01-05', 'between', { from: day(2026, 1, 5), to: day(2026, 1, 5) }), 'both ends count')
assert(is('2026-01-05', 'between', { from: day(2026, 1, 1) }), 'an open end')
assert(is('2025-12-28', 'last_7_days', null, now) && !is('2025-12-27', 'last_7_days', null, now), 'today and the six before')
assert(!is('2026-01-04', 'last_7_days', null, now), 'tomorrow is not in the last 7 days')
assert(is('2025-12-05', 'last_30_days', null, now) && !is('2025-12-04', 'last_30_days', null, now))
assert(is('31/01/2026', 'this_month', null, now) && !is('2025-01-03', 'this_month', null, now))
assert(is(null, 'not_equals', day(2026, 1, 5)) && !is('2026-01-05', 'not_equals', day(2026, 1, 5)))
for (const text of ['Party 1', 'INV-12', '297', '2026-13-45']) assert(!isDateText(text), `${text} is not a date`)
for (const text of ['2026-02-14', '2026-02-14T00:00:00Z', '14/02/2026', '14 Feb 2026']) assert(isDateText(text), `${text} is a date`)
console.log('date conditions ok')
