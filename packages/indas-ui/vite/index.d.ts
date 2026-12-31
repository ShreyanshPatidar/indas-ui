export interface IndasViteOptions {
  /** Full path to your own module exporting `useRouter` and `usePathname`, to use the app's router. */
  navigation?: string
  /** Full path to your own module whose default export is a link component taking `href`. */
  link?: string
  /** Values for the settings the library reads, e.g. `{ NEXT_PUBLIC_API_BASE_URL: 'https://…' }`. */
  env?: Partial<Record<'NEXT_PUBLIC_API_BASE_URL' | 'NEXT_PUBLIC_FILE_ATTACHMENT_BASE_URL' | 'NEXT_PUBLIC_SHOW_TOKENS' | 'NEXT_PUBLIC_VAPID_PUBLIC_KEY' | 'NEXTAUTH_URL', string>>
}

/** Vite plugin that lets indas-ui run without Next.js: `plugins: [react(), indas()]`. */
export default function indas(options?: IndasViteOptions): { name: string; enforce: 'pre'; config: () => object }
