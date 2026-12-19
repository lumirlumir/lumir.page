/**
 * @fileoverview Table of contents linking to post headings.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { VMarkdownHeading } from '@/data/v-markdown';
import styles from './toc.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface TocProps {
  readonly label: string;
  readonly headings: readonly VMarkdownHeading[];
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Toc({ label, headings }: TocProps) {
  return (
    <ul className={styles.toc} aria-label={label}>
      {headings.map(({ id, text, depth }) => (
        <li key={id} data-depth={depth}>
          <a className="custom-hover-effect" href={`#${id}`}>
            {text}
          </a>
        </li>
      ))}
    </ul>
  );
}
