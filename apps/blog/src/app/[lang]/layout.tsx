/**
 * @fileoverview Root layout.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { AsideToggle } from '@/components/aside-toggle';
import { Categories } from '@/components/categories';
import { CursorSplash } from '@/components/cursor-splash';
import { GoogleAnalytics } from '@/components/google-analytics';
import { LangToggle } from '@/components/lang-toggle';
import { Links } from '@/components/links';
import { LocalSearch } from '@/components/localsearch';
import { Profile } from '@/components/profile';
import { ScrollProgress } from '@/components/scroll-progress';
import { SiteFooter } from '@/components/site-footer';
import { SiteNavigation } from '@/components/site-navigation';
import { ThemeScript } from '@/components/theme-script';
import { Title } from '@/components/title';
import { ThemeToggle } from '@/components/theme-toggle';

import { ConfigProvider } from '@/contexts/config';
import { ThemeProvider } from '@/contexts/theme';

import { author } from '@/data/author';
import { langKeys, type LangKey } from '@/data/lang';
import { googleGaId } from '@/data/site';

import '@/styles/index.css';
import styles from './layout.module.css';

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

/**
 * Control what happens when a dynamic segment is visited that was not generated with `generateStaticParams`.
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams
 */
export const dynamicParams = false;

/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 */
export function generateStaticParams(): Awaited<PageProps<'/[lang]'>['params']>[] {
  return langKeys.map(lang => ({
    lang,
  }));
}

export const metadata: Metadata = {
  title: {
    template: `%s | ${author.lumirlumir.name}`,
    default: author.lumirlumir.name,
  },
  description: author.lumirlumir.bio,
};

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function RootLayout({
  children,
  nav,
  params,
}: PropsWithChildren<LayoutProps<'/[lang]'>>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;

  return (
    // Use `suppressHydrationWarning` because `ThemeScript` may change the initial `data-theme`.
    // https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
    <html
      className={`${styles.html} custom-scrollbar-y`}
      lang={lang}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line next/no-page-custom-font -- This root layout loads the font for every localized page. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@200..900&display=swap"
        />
      </head>
      <body className={styles.body}>
        <ThemeScript />
        <ConfigProvider>
          <ThemeProvider>
            <CursorSplash />
            <ScrollProgress className={styles['scroll-progress']} />
            <header>
              <Title lang={lang} />
              <SiteNavigation lang={lang} />
              <div>
                <LocalSearch lang={lang} />
                <LangToggle lang={lang} />
                <ThemeToggle lang={lang} />
              </div>
            </header>
            <aside>
              <div className="custom-scrollbar-y">
                <div className={styles['sidebar-profile']}>
                  <Profile lang={lang} size={96} />
                  <Title lang={lang} />
                </div>
                <Links lang={lang} />
                <Categories lang={lang} />
              </div>
            </aside>
            <AsideToggle className={styles['aside-toggle']} lang={lang} />
            <aside>{nav}</aside>
            <main>
              <article>{children}</article>
            </main>
            <SiteFooter lang={lang} />

            <Analytics />
            <SpeedInsights />
            <GoogleAnalytics gaId={googleGaId} />
          </ThemeProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
