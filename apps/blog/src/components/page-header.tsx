/**
 * @fileoverview Shared header for posts and category archives.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { ReactNode } from 'react';
import styles from './page-header.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface MetadataItem {
  readonly label: string;
  readonly value: string;
}

interface PageHeaderProps {
  readonly rail: readonly [left: string, right: string];
  readonly kicker: ReactNode;
  readonly titlePrefix?: string;
  readonly title: string;
  readonly titleId?: string;
  readonly description: string;
  readonly metadata: readonly [
    left: MetadataItem,
    center: MetadataItem,
    right: MetadataItem,
  ];
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function PageHeader({
  rail: [left, right],
  kicker,
  titlePrefix,
  title,
  titleId,
  description,
  metadata,
}: PageHeaderProps) {
  return (
    <header className={styles['page-header']}>
      <div>
        <span>{left}</span>
        <span>{right}</span>
      </div>
      {kicker && <div>{kicker}</div>}
      <h1 id={titleId}>
        {titlePrefix && <span>{titlePrefix}</span>}
        {title}
      </h1>
      <p>{description}</p>
      <dl>
        {metadata.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
