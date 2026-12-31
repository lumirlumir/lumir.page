/**
 * @fileoverview Next.js configuration file.
 */

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const isProd = process.env.NODE_ENV === 'production';
const isTypegen = process.argv.includes('typegen');
const isAnalyze = process.argv.includes('experimental-analyze');
const allowedDevOrigins = (process.env.allowedDevOrigins ?? '').split(',');

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/** @type {import('next').NextConfig} */
export default {
  agentRules: false, // The repository root already provides Next.js agent rules.
  pageExtensions: ['js', 'mjs', 'jsx', 'ts', 'mts', 'tsx', 'md', 'mdx'],
  images: {
    unoptimized: true, // For static export, we need to disable image optimization.
    remotePatterns: [
      {
        hostname: 'avatars.githubusercontent.com', // Allow GitHub profile image.
      },
    ],
  },
  reactCompiler: true,
  experimental: {
    agentUpgrade: false, // Prevent next dev from adding upgrade reminders to AGENTS.md.
    globalNotFound: true, // The redirect and localized routes have separate root layouts.
    turbopackRustReactCompiler: true,
  },
  ...(isProd && {
    // In dev, export mode throws for unknown dynamic params before the 404 can render.
    output: 'export',
    // Remove `console.*` output except `console.warn` and `console.error` only in production.
    compiler: {
      removeConsole: {
        exclude: ['warn', 'error'],
      },
    },
  }),
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: true, // Typecheck will be handled separately.
  },
  trailingSlash: false, // For static export, we don't want trailing slashes.
  skipTrailingSlashRedirect: true, // For static export, we don't want to redirect to trailing slashes.
  distDir: isTypegen || isAnalyze ? '.next' : 'build', // For static export, use a separate dist directory to prevent type generation conflicts.
  turbopack: {
    rules: {
      '*.md': { type: 'text' },
    },
    // Suppress this warning until Turbopack recognizes the valid `:target-current` pseudo-class.
    ignoreIssue: [
      {
        path: '**/src/components/sidebar.module.css',
        description: /'target-current' is not recognized as a valid pseudo-class/,
      },
    ],
  },
  allowedDevOrigins,
};
