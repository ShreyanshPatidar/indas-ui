'use client'
// next/navigation for an app without Next.js: the parts indas-ui uses, on the browser's own history.
import { useSyncExternalStore } from 'react'

const router = {
  push: (url) => window.location.assign(url),
  replace: (url) => window.location.replace(url),
  back: () => window.history.back(),
  forward: () => window.history.forward(),
  refresh: () => window.location.reload(),
  prefetch: () => {},
}
export const useRouter = () => router

// The Navigation API also reports a client router's pushState, which popstate does not.
const subscribe = (changed) => {
  window.addEventListener('popstate', changed)
  window.navigation?.addEventListener('currententrychange', changed)
  return () => {
    window.removeEventListener('popstate', changed)
    window.navigation?.removeEventListener('currententrychange', changed)
  }
}
export const usePathname = () => useSyncExternalStore(subscribe, () => window.location.pathname, () => null)
