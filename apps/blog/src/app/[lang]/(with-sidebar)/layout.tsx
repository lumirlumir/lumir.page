/**
 * @fileoverview Shared sidebars for posts and categories.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { AsideToggle } from '@/components/aside-toggle';
import { Categories } from '@/components/categories';
import { Sidebar } from '@/components/sidebar';
import { categoryMenuMeta } from '@/data/category';
import type { LangKey } from '@/data/lang';
import styles from '../layout.module.css';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Layout({ children, nav, params }: LayoutProps<'/[lang]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;

  return (
    <>
      <aside>
        <Sidebar title={categoryMenuMeta.name[lang]} icon={categoryMenuMeta.icons}>
          <Categories lang={lang} />
        </Sidebar>
      </aside>
      <AsideToggle className={styles['aside-toggle']} lang={lang} />
      <main className={styles['with-sidebar']}>
        <article>{children}</article>
      </main>
      <aside className={styles.nav}>{nav}</aside>
    </>
  );
}
