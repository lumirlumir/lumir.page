/**
 * @fileoverview sidebar-context.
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

import {
  createContext,
  use,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from 'react';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * The active sidebar ID and its setter. A `null` ID closes both sidebars.
 */
export type SidebarContextValue = readonly [
  activeId: string | null,
  setActiveId: Dispatch<SetStateAction<string | null>>,
];

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const SidebarContext = createContext<SidebarContextValue | undefined>(undefined);
SidebarContext.displayName = 'SidebarContext';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Returns the shared sidebar state.
 *
 * @throws {Error} Throws when called outside of `SidebarProvider`.
 */
export function useSidebarContext(): SidebarContextValue {
  const context = use(SidebarContext);

  if (!context) {
    throw new Error('`useSidebarContext` must be used within a `SidebarProvider`.');
  }

  return context;
}

/**
 * Shares the active sidebar across the navigation panels in the sidebar layout.
 */
export function SidebarProvider({ children }: PropsWithChildren) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // eslint-disable-next-line react-x/no-unstable-context-value -- React Compiler automatically optimizes context values.
  return <SidebarContext value={[activeId, setActiveId]}>{children}</SidebarContext>;
}
