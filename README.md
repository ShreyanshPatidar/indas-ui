# indas-ui

React component library for business applications. Built with Tailwind CSS design tokens, Radix UI primitives, Lucide icons, and an advanced DataGrid.

- **Docs site:** https://shreyanshpatidar.github.io/indas-ui
- **npm:** https://www.npmjs.com/package/indas-ui

---

## Monorepo Structure

```
indas-ui/
├── packages/
│   └── indas-ui/        # The library (published to npm)
├── apps/
│   └── docs/            # Next.js docs site (deployed to GitHub Pages)
└── .github/workflows/
```

## Using the library

Install, setup for Next.js and Vite, components, and use without React are in
[packages/indas-ui/README.md](packages/indas-ui/README.md), which is also the npm page.

## Local Development

```bash
git clone https://github.com/ShreyanshPatidar/indas-ui.git
cd indas-ui
npm install                # installs all workspaces
npm run dev:docs           # docs site at http://localhost:4000
npm run dev:lib            # rebuild library on changes
npm run build              # build the library
npm run build:docs         # build docs (includes library build first)
```

## Publishing

Only CI publishes, so npm never holds a version git does not. A `v*` tag on main publishes
`packages/indas-ui` through npm Trusted Publishing (no token) and makes the GitHub release.
`npm publish` anywhere else refuses to run.

```bash
cd packages/indas-ui
npm version patch --no-git-tag-version   # bump packages/indas-ui/package.json
cd ../..
git commit -am "indas-ui <version>: what changed"
git tag v<version>
git push origin main --tags
```

## License

MIT
