/**
 * @fileoverview Google Fonts component.
 * @see https://developers.google.com/fonts/docs/css2
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { preconnect } from 'react-dom';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * Props used by `GoogleFont` to request a Google Fonts stylesheet.
 */
export interface GoogleFontProps {
  /**
   * One or more Google Fonts CSS2 family names with optional axes and ranges.
   * Spaces and `+` are both accepted in family names.
   */
  family: string | readonly string[];

  /**
   * How the browser displays text while the font loads.
   * @default 'swap'
   */
  display?: 'auto' | 'block' | 'swap' | 'fallback' | 'optional';

  /**
   * Limit all requested fonts to the characters in this text.
   */
  text?: string;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Loads Google Fonts on the server or client. Apply the fonts with CSS `font-family`.
 *
 * Render in the root layout to include the connection hints and stylesheet in
 * the initial HTML. React may keep the stylesheet after the component unmounts.
 *
 * @example
 * ```tsx
 * import { GoogleFont } from '@lumir/react-kit/components';
 *
 * <GoogleFont family="Noto Serif KR:wght@200..900" />
 * <GoogleFont family={['Nanum Gothic Coding', 'Audiowide', 'Pacifico']} display="optional" />
 * ```
 */
export function GoogleFont({ family, display = 'swap', text }: GoogleFontProps) {
  const families = typeof family === 'string' ? [family] : family;
  const params = new URLSearchParams();

  for (const name of families) {
    const value = name.replaceAll('+', ' ').trim();

    if (value) {
      params.append('family', value);
    }
  }

  if (params.size === 0) {
    return null;
  }

  if (text) {
    params.set('text', text);
  }

  params.set('display', display);

  preconnect('https://fonts.googleapis.com');
  preconnect('https://fonts.gstatic.com', { crossOrigin: 'anonymous' });

  return (
    <link
      rel="stylesheet"
      href={`https://fonts.googleapis.com/css2?${params}`}
      precedence="default"
    />
  );
}
