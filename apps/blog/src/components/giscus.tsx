/**
 * @fileoverview giscus.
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

import GiscusOriginal from '@giscus/react';
import { useThemeContext } from '@/contexts/theme';
import type { PropsWithLang } from '@/data/lang';
import { githubRepoFullName } from '@/data/site';
import type { Theme } from '@/data/theme';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

// The cross-origin iframe can't inherit the blog's CSS variables. Send the resolved
// colors as a stylesheet URL and keep Giscus's theme for everything else.
function getGiscusTheme(theme: Theme) {
  if (typeof document === 'undefined') {
    return theme;
  }

  const styles = getComputedStyle(document.documentElement);
  const fgDefault = styles.getPropertyValue('--color-fg-default');
  const fgMuted = styles.getPropertyValue('--color-fg-muted');
  const fgAccent = styles.getPropertyValue('--color-fg-accent');
  const bgDefault = styles.getPropertyValue('--color-bg-default');
  const bgInset = styles.getPropertyValue('--color-bg-inset');
  const bgMuted = styles.getPropertyValue('--color-bg-muted');
  const bgNeutralMuted = styles.getPropertyValue('--color-bg-neutral-muted');
  const borderMuted = styles.getPropertyValue('--color-border-muted');
  const accentStrong = `color-mix(in srgb, ${fgAccent} 75%, ${fgDefault})`;

  const css = `
    @import "https://giscus.app/themes/${theme}.css";
    main {
      color-scheme: ${theme};
      --color-fg-default: ${fgDefault};
      --color-fg-muted: ${fgMuted};
      --color-fg-subtle: ${fgMuted};
      --color-canvas-default: ${bgDefault};
      --color-canvas-overlay: ${bgDefault};
      --color-canvas-inset: ${bgInset};
      --color-canvas-subtle: ${bgMuted};
      --color-border-default: ${borderMuted};
      --color-border-muted: ${bgNeutralMuted};
      --color-neutral-muted: ${bgNeutralMuted};
      --color-accent-fg: ${fgAccent};
      --color-accent-emphasis: ${fgAccent};
      --color-accent-muted: rgb(from ${fgAccent} r g b / 40%);
      --color-accent-subtle: rgb(from ${fgAccent} r g b / 10%);
      --color-social-reaction-bg-hover: ${bgNeutralMuted};
      --color-social-reaction-bg-reacted-hover: rgb(from ${fgAccent} r g b / 20%);
      --color-action-list-item-default-hover-bg: ${bgNeutralMuted};
      --color-segmented-control-bg: ${bgMuted};
      --color-segmented-control-button-bg: ${bgDefault};
      --color-segmented-control-button-selected-border: ${borderMuted};
      --color-btn-text: ${fgDefault};
      --color-btn-bg: ${bgDefault};
      --color-btn-border: ${borderMuted};
      --color-btn-hover-bg: ${bgMuted};
      --color-btn-hover-border: ${fgAccent};
      --color-btn-active-bg: ${bgInset};
      --color-btn-active-border: ${fgAccent};
      --color-btn-primary-text: ${bgInset};
      --color-btn-primary-bg: ${fgAccent};
      --color-btn-primary-border: ${fgAccent};
      --color-btn-primary-hover-bg: ${accentStrong};
      --color-btn-primary-hover-border: ${accentStrong};
      --color-btn-primary-selected-bg: color-mix(in srgb, ${fgAccent} 50%, ${fgDefault});
      --color-btn-primary-disabled-text: ${fgMuted};
      --color-btn-primary-disabled-bg: ${bgMuted};
      --color-btn-primary-disabled-border: ${borderMuted};
    }
    main textarea::placeholder {
      color: var(--color-fg-muted);
    }
    main .btn-primary:focus-visible {
      outline-color: var(--color-fg-default);
    }
    main .btn-primary:active:not(:disabled) {
      border-color: var(--color-btn-primary-selected-bg);
    }
    main .gsc-comment-box-tabs .color-text-secondary:hover,
    main .gsc-reactions-button:is(:hover, :focus-visible),
    main .gsc-reactions-menu[open] > .gsc-reactions-button {
      color: var(--color-accent-fg);
    }
    main .gsc-social-reaction-summary-item.has-reacted {
      color: ${accentStrong};
    }
  `;

  return `data:text/css;base64,${btoa(css.replaceAll(/\s+/g, ' '))}`;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Giscus component for embedding comments section.
 */
export function Giscus({ lang }: PropsWithLang) {
  const [theme] = useThemeContext();

  return (
    <GiscusOriginal
      repo={githubRepoFullName}
      repoId="R_kgDOLa_QgA"
      category="comments"
      categoryId="DIC_kwDOLa_QgM4ChivI"
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme={getGiscusTheme(theme)}
      lang={lang}
      loading="lazy"
    />
  );
}
