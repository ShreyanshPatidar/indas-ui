# indas-ui

React components for business apps: a DataGrid with filters, grouping, export and print, dashboards,
charts, KPI cards, forms, dialogs and page layout, in light and dark and six colour themes.

[Docs and live examples](https://shreyanshpatidar.github.io/indas-ui) ·
[GitHub](https://github.com/ShreyanshPatidar/indas-ui) ·
[Releases](https://github.com/ShreyanshPatidar/indas-ui/releases)

## Install

```bash
npm install indas-ui lucide-react
```

You need React 18 or later and Tailwind CSS 3 or 4. It works in Next.js as it is, and in Vite with one
plugin.

### 1. Styles

Tailwind 4, in your global stylesheet (the `@source` path is relative to that file):

```css
@import "tailwindcss";
@import "indas-ui/tokens.css";
@config "indas-ui/tailwind-preset";
@source "../node_modules/indas-ui/dist";
```

Tailwind 3: import `indas-ui/tokens.css` once in your app, then:

```js
// tailwind.config.js
module.exports = {
  presets: [require('indas-ui/tailwind-preset')],
  content: ['./src/**/*.{ts,tsx}', './node_modules/indas-ui/dist/**/*.{js,cjs}'],
}
```

### 2. Theme

```html
<html class="theme-default light">
```

Themes are `default`, `red`, `green`, `purple`, `orange` and `black`, each `light` or `dark`. To let
people switch, wrap the app in `ThemeProvider` and call `useTheme()`, both from `indas-ui/providers`.

### 3. Providers

Buttons and inputs work on their own. The grid, dialogs, messages and layout read these:

```tsx
'use client'
import type { ReactNode } from 'react'
import {
  DeviceProvider, GlobalAlertProvider, LanguageProvider, SearchPreferencesProvider, SessionAdapterProvider,
} from 'indas-ui/providers'

const signOut = async () => {
  // your own sign-out
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionAdapterProvider user={{ name: 'Asha' }} signOut={signOut}>
      <DeviceProvider>
        <LanguageProvider>
          <GlobalAlertProvider>
            <SearchPreferencesProvider>{children}</SearchPreferencesProvider>
          </GlobalAlertProvider>
        </LanguageProvider>
      </DeviceProvider>
    </SessionAdapterProvider>
  )
}
```

### Vite

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import indas from 'indas-ui/vite'

export default defineConfig({ plugins: [react(), indas()] })
```

It stands in for the Next.js pieces some components use, so you don't install `next`. Links then load
the page; to use your own router, pass `indas({ navigation, link })` the full paths of two small modules
of your own: one exporting `useRouter` and `usePathname`, one whose default export is a link component.

## Use

```tsx
import { DataGrid } from 'indas-ui/datagrid/grid'
import { Button } from 'indas-ui/ui'

type Order = { id: number; party: string; amount: number }

const columns = [
  { accessorKey: 'party', header: 'Party' },
  { accessorKey: 'amount', header: 'Amount' },
]

export function Orders({ rows }: { rows: Order[] }) {
  return (
    <>
      <Button variant="primary">New order</Button>
      <DataGrid title="Orders" columns={columns} data={rows} getRowId={(row: Order) => String(row.id)} />
    </>
  )
}
```

Keep `columns` outside the component, or in `useMemo`.

| Import from | What is there |
|---|---|
| `indas-ui/ui` | Button, Input, Textarea, Card, Tabs, Badge, Modal, Tooltip, Skeleton |
| `indas-ui/datagrid/grid` | DataGrid |
| `indas-ui/forms` | Dropdown, DatePicker, DateTimePicker, FileAttachment |
| `indas-ui/modals` | StandardModal and ready-made dialogs |
| `indas-ui/dashboard`, `/charts`, `/kpi` | FilterBar, charts, KPI cards |
| `indas-ui/layout` | AppShell, Page, SidePanel |
| `indas-ui/chat` | Message list and input for an AI chat |
| `indas-ui/providers` | Theme, language, alerts, session |

These smaller entries keep your bundle small; plain `indas-ui` reaches everything.

## Without React

Five components also ship as HTML tags, React included, for Vue, Angular, Svelte, plain HTML or
server-rendered pages:

```html
<html class="theme-default light">
<link rel="stylesheet" href="https://unpkg.com/indas-ui/dist/web-components/indas-ui.css">
<script type="module" src="https://unpkg.com/indas-ui/dist/web-components/indas-ui.js"></script>

<indas-button variant="primary">Save</indas-button>
<indas-data-grid id="grid" title="Orders"></indas-data-grid>
<script type="module">
  const grid = document.getElementById('grid')
  grid.columns = [{ key: 'date', header: 'Date' }, { key: 'amount', header: 'Amount' }]
  grid.data = [{ date: '2026-12-01', amount: 1200 }]
</script>
```

The tags are `indas-button`, `indas-badge`, `indas-input`, `indas-card` and `indas-data-grid`.

For the look alone: `indas-ui/tokens.css`, `indas-ui/tailwind-preset`, `indas-ui/tokens.json` for any
language, and `indas-ui/tokens.dart` for Flutter.

## License

MIT
