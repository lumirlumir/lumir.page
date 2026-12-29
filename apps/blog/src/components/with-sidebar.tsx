/**
 * @fileoverview Shared sidebars for posts and categories.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PropsWithChildren, ReactNode } from 'react';
import { Categories } from '@/components/categories';
import { Sidebar } from '@/components/sidebar';
import { SidebarProvider } from '@/contexts/sidebar';
import { categoryMenuMeta, type CategoryKey } from '@/data/category';
import type { PropsWithLang } from '@/data/lang';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function WithSidebar({
  children,
  activeCategories,
  nav,
  lang,
}: PropsWithChildren<
  PropsWithLang<{
    readonly activeCategories?: readonly CategoryKey[];
    readonly nav?: ReactNode;
  }>
>) {
  return (
    <SidebarProvider>
      <main>{children}</main>
      <Sidebar
        side="left"
        title={categoryMenuMeta.name[lang]}
        icon={categoryMenuMeta.icons}
        lang={lang}
      >
        <Categories lang={lang} activeCategories={activeCategories ?? []} />
      </Sidebar>
      {nav}
    </SidebarProvider>
  );
}
