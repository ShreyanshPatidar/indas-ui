// Providers entry: `import { ThemeProvider } from 'indas-ui/providers'`
export { ThemeProvider, ThemeScript, ThemeContext } from './contexts/ThemeContext'
export { useTheme } from './hooks/useTheme'
export type { Theme, ThemeContextValue } from './lib/theme/types'
export { GlobalAlertProvider, useGlobalAlert, useQuickAlert } from './contexts/GlobalAlertContext'
export { AppConfigProvider, useAppConfig } from './contexts/AppConfigContext'
export { LanguageProvider, useLanguage } from './contexts/LanguageContext'
export { DeviceProvider, useDevice } from './contexts/DeviceContext'
export { SearchPreferencesProvider, useSearchPreferences } from './contexts/SearchPreferencesContext'
export { PageTitleProvider, usePageTitle } from './contexts/PageTitleContext'
export { CurrencyProvider, useCurrency } from './contexts/CurrencyContext'
export { SessionAdapterProvider, useSessionAdapter } from './contexts/SessionAdapterContext'
export type { SessionUser, SessionStatus, SessionAdapterValue, SessionAdapterProviderProps } from './contexts/SessionAdapterContext'
// AuthSessionProvider is in 'indas-ui/auth': it is the one part built on next-auth, which apps
// install only when they use it.
export { APIProvider, useAPI } from './components/providers/api-provider'
export { QueryProvider } from './components/providers/query-provider'
export { cn } from './lib/utils'
