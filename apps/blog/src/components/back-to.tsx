/**
 * @fileoverview Scroll to the top or bottom of the page.
 */

// --------------------------------------------------------------------------------
// Directive
// --------------------------------------------------------------------------------

'use client';

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'client-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PropsWithChildren } from 'react';
import { useScroll } from '@lumir/react-kit/hooks';
import type { LangRecord, PropsWithLang } from '@/data/lang';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface BackToProps extends PropsWithLang {
  readonly to: 'top' | 'bottom';
}

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: { top: '맨 위로', bottom: '맨 아래로' },
  en: { top: 'Back to top', bottom: 'Go to bottom' },
} as const satisfies LangRecord<Record<BackToProps['to'], string>>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function BackTo({ lang, to, children }: PropsWithChildren<BackToProps>) {
  const [, scroll] = useScroll();

  return (
    <button
      type="button"
      aria-label={dictionary[lang][to]}
      onClick={() =>
        scroll.to({ top: to === 'top' ? 0 : document.documentElement.scrollHeight })
      }
    >
      {children}
    </button>
  );
}
