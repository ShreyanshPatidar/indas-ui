'use client'

import React, { createContext } from 'react'
import type { ThemeContextValue, ThemeProviderProps } from '@/lib/theme/types'
import { useThemeState } from '@/hooks/useTheme'
import { THEME_CONFIG } from '@/lib/theme/types'

// Create the theme context
export const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Theme Provider Component
 *
 * Provides theme context to the entire application.
 * Should be placed at the root of your app, typically in layout.tsx
 *
 * @example
 * ```tsx
 * <ThemeProvider defaultTheme={{ variant: 'blue', mode: 'light' }}>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  children,
  defaultTheme = { variant: 'default', mode: 'light' },
  storageKey = THEME_CONFIG.storageKey,
  enableSystem = true,
  attribute = THEME_CONFIG.attribute,
  defaultMode = 'light'
}: ThemeProviderProps) {
  const themeState = useThemeState(defaultTheme, storageKey, enableSystem)

  // The context is there from the first render, so useTheme() works in it, and the children mount
  // once. The first paint takes its theme from the class on <html>: write it there or use ThemeScript.
  return <ThemeContext.Provider value={themeState}>{children}</ThemeContext.Provider>
}

/**
 * Theme Script Component
 *
 * Injects a script to prevent flash of incorrect theme on page load.
 * Should be placed in the <head> of your document, typically in layout.tsx
 *
 * @example
 * ```tsx
 * <html>
 *   <head>
 *     <ThemeScript />
 *   </head>
 *   <body>...</body>
 * </html>
 * ```
 */
export function ThemeScript({
  storageKey = THEME_CONFIG.storageKey,
  defaultTheme = 'default',
  defaultMode = 'light'
}: {
  storageKey?: string
  defaultTheme?: string
  defaultMode?: string
}) {
  // JSON.stringify quotes the values; "<" is escaped so none can close the script tag.
  const literal = (value: string) => JSON.stringify(value).replace(/</g, '\\u003c')
  const script = `
    (function() {
      var variant = ${literal(defaultTheme)}, mode = ${literal(defaultMode)};
      // The theme the reader saved, so the page does not flash the default first
      try {
        var saved = JSON.parse(localStorage.getItem(${literal(storageKey)}));
        if (saved && saved.variant && (saved.mode === 'light' || saved.mode === 'dark')) {
          variant = saved.variant;
          mode = saved.mode;
        }
      } catch (e) {}
      var html = document.documentElement;
      Array.from(html.classList).forEach(function(name) {
        if (name.startsWith('theme-') || name === 'light' || name === 'dark') html.classList.remove(name);
      });
      html.classList.add('theme-' + variant, mode);
    })()
  `

  // suppressHydrationWarning: this inline head script is a known target for
  // browser extensions (e.g. ad/popup blockers) that overwrite its content or
  // src before React hydrates, producing a false-positive hydration mismatch.
  // The script itself is identical server/client; suppressing the warning here
  // is the React-recommended fix for unavoidable head-script tampering.
  return <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: script }} />
}

/**
 * Higher-Order Component for theme-aware components
 *
 * @example
 * ```tsx
 * const ThemedButton = withTheme(({ theme, ...props }) => (
 *   <button className={theme.isDark ? 'dark-button' : 'light-button'} {...props} />
 * ))
 * ```
 */
export function withTheme<P extends object>(
  Component: React.ComponentType<P & { theme: ThemeContextValue }>
): React.ComponentType<P> {
  return function ThemedComponent(props: P) {
    return (
      <ThemeContext.Consumer>
        {(theme) => {
          if (!theme) {
            throw new Error('withTheme must be used within a ThemeProvider')
          }
          return <Component {...props} theme={theme} />
        }}
      </ThemeContext.Consumer>
    )
  }
}

/**
 * Theme Debug Component
 *
 * Displays current theme information for development purposes.
 * Only renders in development mode.
 *
 * @example
 * ```tsx
 * <ThemeDebug />
 * ```
 */
export function ThemeDebug() {
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <ThemeContext.Consumer>
      {(theme) => {
        if (!theme) return null

        return (
          <div className="fixed bottom-4 right-4 bg-surface border border-bd-default rounded-lg p-4 shadow-lg text-xs font-mono max-w-xs z-50">
            <div className="font-semibold text-fg-default mb-2">Theme Debug</div>
            <div className="space-y-1 text-fg-muted">
              <div>Variant: <span className="text-accent">{theme.theme.variant}</span></div>
              <div>Mode: <span className="text-accent">{theme.theme.mode}</span></div>
              <div>Dark: <span className="text-accent">{theme.isDark.toString()}</span></div>
              <div>System: <span className="text-accent">{theme.isSystemPreference.toString()}</span></div>
              <div>Class: <span className="text-accent">{theme.currentThemeClass}</span></div>
              {theme.customTheme && (
                <div>Custom: <span className="text-accent">{theme.customTheme.name}</span></div>
              )}
            </div>
          </div>
        )
      }}
    </ThemeContext.Consumer>
  )
}