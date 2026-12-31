// Runs indas-ui outside Next.js, in any app built with Vite: the components import next/navigation
// and next/link and read NEXT_PUBLIC_* settings, none of which exist there.
import { fileURLToPath } from 'node:url'

const here = (file) => fileURLToPath(new URL(file, import.meta.url))

/** Every setting the library reads. scripts/check-vite-env.mjs fails the build if one is missing. */
export const ENV_NAMES = [
  'NEXT_PUBLIC_API_BASE_URL',
  'NEXT_PUBLIC_FILE_ATTACHMENT_BASE_URL',
  'NEXT_PUBLIC_SHOW_TOKENS',
  'NEXT_PUBLIC_VAPID_PUBLIC_KEY',
  'NEXTAUTH_URL',
]

export default function indas({ navigation = here('./next-navigation.js'), link = here('./next-link.js'), env = {} } = {}) {
  return {
    name: 'indas-ui',
    enforce: 'pre',
    config: () => ({
      resolve: {
        alias: [
          { find: /^next\/navigation$/, replacement: navigation },
          { find: /^next\/link$/, replacement: link },
        ],
      },
      define: Object.fromEntries(
        ENV_NAMES.map((name) => [`process.env.${name}`, env[name] === undefined ? 'undefined' : JSON.stringify(env[name])]),
      ),
      // Server rendering would otherwise load the package with Node, past the aliases above.
      ssr: { noExternal: ['indas-ui'] },
    }),
  }
}
