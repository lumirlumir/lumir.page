/**
 * @fileoverview Global type declarations.
 */

// --------------------------------------------------------------------------------
// Module Declaration
// --------------------------------------------------------------------------------

/**
 * Allow side-effect imports of global CSS files.
 */
declare module '*.css';

/**
 * Global type declarations for Markdown files.
 *
 * This file allows TypeScript to understand imports of Markdown files,
 * treating them as strings.
 */
declare module '*.md' {
  const content: string;
  export default content;
}
