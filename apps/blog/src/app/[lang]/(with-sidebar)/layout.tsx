/**
 * @fileoverview Shared sidebars for posts and categories.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Sidebar } from '@/components/sidebar';
import { SidebarProvider } from '@/contexts/sidebar';
import { categoryMenuMeta } from '@/data/category';
import type { LangKey } from '@/data/lang';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Layout({
  children,
  categories,
  nav,
  params,
}: LayoutProps<'/[lang]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;

  return (
    <SidebarProvider>
      <Sidebar
        side="left"
        title={categoryMenuMeta.name[lang]}
        icon={categoryMenuMeta.icons}
        lang={lang}
      >
        {categories}
      </Sidebar>
      <main>{children}</main>
      {nav}
    </SidebarProvider>
  );
}
