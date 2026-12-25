/**
 * @fileoverview Root layout.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

import { GoogleAnalytics, GoogleFont } from '@lumir/react-kit/components';
import { cn } from '@lumir/utils';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { BackToButtons } from '@/components/back-to-buttons';
import { CursorSplash } from '@/components/cursor-splash';
import { Footer } from '@/components/footer';
import { LangToggle } from '@/components/lang-toggle';
import { LocalSearch } from '@/components/localsearch';
import { Navigation } from '@/components/navigation';
import { ScrollProgress } from '@/components/scroll-progress';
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
  params,
}: PropsWithChildren<LayoutProps<'/[lang]'>>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;

  return (
    // Use `data-scroll-behavior="smooth"` to let Next.js temporarily
    // disable smooth scrolling during page transitions.
    // https://nextjs.org/docs/messages/missing-data-scroll-behavior
    //
    // Use `suppressHydrationWarning` because `ThemeScript` may change the initial `data-theme`.
    // https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
    <html
      className={cn(styles.html, 'custom-scrollbar')}
      lang={lang}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeScript />
        <GoogleFont
          family={['Noto Serif KR:wght@200..900', 'Nanum Gothic Coding:wght@400;700']}
        />
        <ConfigProvider>
          <ThemeProvider>
            <CursorSplash />
            <ScrollProgress />
            <header>
              <Title lang={lang} />
              <Navigation lang={lang} />
              <div>
                <LocalSearch lang={lang} />
                <LangToggle lang={lang} />
                <ThemeToggle lang={lang} />
              </div>
            </header>
            {children}
            <BackToButtons lang={lang} />
            <Footer lang={lang} />

            <Analytics />
            <SpeedInsights />
            <GoogleAnalytics gaId={googleGaId} />
          </ThemeProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
