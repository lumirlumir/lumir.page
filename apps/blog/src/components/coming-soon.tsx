/**
 * @fileoverview Shared placeholder for pages awaiting content.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Loading } from '@/components/loading';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import styles from './coming-soon.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    message: '아직 이 페이지는 준비 중입니다.',
  },
  en: {
    message: 'This page is coming soon.',
  },
} as const satisfies LangRecord<{ message: string }>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function ComingSoon({ lang }: PropsWithLang) {
  return <Loading className={styles['coming-soon']}>{dictionary[lang].message}</Loading>;
}
