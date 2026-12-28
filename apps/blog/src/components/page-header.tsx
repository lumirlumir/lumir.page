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
  /** Trusted HTML from local post or category data. */
  readonly title: string;
  readonly titleId?: string;
  /** Trusted HTML from local post or category data. */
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
      <span>
        <span>{left}</span>
        <span>{right}</span>
      </span>
      {kicker && <span>{kicker}</span>}
      <h1
        id={titleId}
        className="markdown"
        // eslint-disable-next-line react-x/dom-no-dangerously-set-innerhtml -- Title and prefix come from trusted local content.
        dangerouslySetInnerHTML={{
          __html: titlePrefix ? `<span>${titlePrefix}</span>${title}` : title,
        }}
      />
      <div
        className="markdown"
        // eslint-disable-next-line react-x/dom-no-dangerously-set-innerhtml -- Description comes from trusted local content.
        dangerouslySetInnerHTML={{ __html: description }}
      />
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
