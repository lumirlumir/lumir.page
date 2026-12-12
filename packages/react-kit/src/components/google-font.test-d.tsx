/**
 * @fileoverview Type test for `google-font.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { ReactElement } from 'react';
import { GoogleFont, type GoogleFontProps } from './index.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

// --------------------------------------------------------------------------------
// #region GoogleFontProps

let props: GoogleFontProps;

props = { family: 'Noto Serif KR:wght@200..900' };
props = { family: ['Inter', 'Roboto'] as const, display: 'optional', text: 'Hello' };

// @ts-expect-error - `family` is required.
props = {};
// @ts-expect-error - Each family must be a string.
props = { family: ['Inter', 123] };
// @ts-expect-error - `display` must be a font-display value.
props = { family: 'Inter', display: 'hidden' };
// @ts-expect-error - `text` must be a string.
props = { family: 'Inter', text: 123 };

// #endregion GoogleFontProps
// --------------------------------------------------------------------------------

// --------------------------------------------------------------------------------
// #region GoogleFont

({}) as Parameters<typeof GoogleFont>[0] satisfies GoogleFontProps;
({}) as ReturnType<typeof GoogleFont> satisfies ReactElement | null;

function GoogleFontTypeTest(validProps: GoogleFontProps) {
  return [
    <GoogleFont key="single" family="Noto Serif KR:wght@200..900" />,
    <GoogleFont key="multiple" family={['Inter', 'Roboto']} display="fallback" />,
    <GoogleFont key="spread-props" {...validProps} />,

    // @ts-expect-error - A font family is required.
    <GoogleFont key="missing" />,
    // @ts-expect-error - A family must be a string or a list of strings.
    <GoogleFont key="invalid" family={123} />,
  ];
}

// #endregion GoogleFont
// --------------------------------------------------------------------------------
