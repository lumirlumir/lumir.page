/**
 * @fileoverview Google Analytics component.
 */

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * Props used by `GoogleAnalytics` to initialize Google Analytics tracking.
 */
export interface GoogleAnalyticsProps {
  /**
   * Google Analytics Measurement ID. (e.g., `'G-XXXXXXXXXX'`)
   */
  gaId: `G-${string}`;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Google Analytics component.
 *
 * NOTE: Include this component in the initial HTML (SSR or SSG), for example in a Server Component layout.
 * If a Client Component mounts it only in the browser, React skips its inline initialization script.
 *
 * @example
 * ```tsx
 * import { GoogleAnalytics } from '@lumir/react-kit/components';
 *
 * <GoogleAnalytics gaId="G-XXXXXXXXXX" />
 * ```
 */
export function GoogleAnalytics({ gaId }: GoogleAnalyticsProps) {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <script>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </script>
    </>
  );
}
