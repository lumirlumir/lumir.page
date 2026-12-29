/**
 * @fileoverview Document shell for the localized blog.
 */

// --------------------------------------------------------------------------------
// Directive
// --------------------------------------------------------------------------------

'use client';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PropsWithChildren } from 'react';
import { useRouter } from 'waku';
import { ErrorBoundary } from 'waku/router/client';
import { cn } from '@lumir/utils';
import { ThemeScript } from '@/components/theme-script';
import { langDefault, langKeys } from '@/data/lang';
import '@/styles/index.css';
import styles from './layout.module.css';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function Root({ children }: PropsWithChildren) {
  const segment = useRouter().path.split('/')[1];
  const lang = langKeys.find(key => key === segment) ?? langDefault;

  return (
    <ErrorBoundary>
      <html
        className={cn(styles.html, 'custom-scrollbar')}
        lang={lang}
        suppressHydrationWarning
      >
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
        </head>
        <body>
          <ThemeScript />
          {children}
        </body>
      </html>
    </ErrorBoundary>
  );
}
