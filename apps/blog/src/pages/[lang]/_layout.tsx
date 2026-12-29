/**
 * @fileoverview Shared layout for localized pages.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { LayoutProps } from 'waku/router';

import { GoogleAnalytics, GoogleFont } from '@lumir/react-kit/components';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import { BackToButtons } from '@/components/back-to-buttons';
import { CursorSplash } from '@/components/cursor-splash';
import { Footer } from '@/components/footer';
import { LangToggle } from '@/components/lang-toggle';
import { LocalSearch } from '@/components/localsearch';
import { Navigation } from '@/components/navigation';
import { ScrollProgress } from '@/components/scroll-progress';
import { Title } from '@/components/title';
import { ThemeToggle } from '@/components/theme-toggle';

import { ConfigProvider } from '@/contexts/config';
import { ThemeProvider } from '@/contexts/theme';

import { langKeys, type LangKey } from '@/data/lang';
import { googleGaId } from '@/data/site';

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export function getConfig() {
  return { render: 'static', staticPaths: langKeys } as const;
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const lang = params.lang as LangKey;

  return (
    <>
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
    </>
  );
}
