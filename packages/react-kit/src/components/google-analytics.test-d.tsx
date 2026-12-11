/**
 * @fileoverview Type test for `google-analytics.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { ReactElement } from 'react';
import { GoogleAnalytics, type GoogleAnalyticsProps } from './index.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

// --------------------------------------------------------------------------------
// #region GoogleAnalyticsProps

let props: GoogleAnalyticsProps;

props = { gaId: 'G-EXAMPLE' };

// @ts-expect-error - `gaId` is required.
props = {};
// @ts-expect-error - `gaId` should be a string.
props = { gaId: 123 };
// @ts-expect-error - `gaId` should start with `G-`.
props = { gaId: 'EXAMPLE' };

// #endregion GoogleAnalyticsProps
// --------------------------------------------------------------------------------

// --------------------------------------------------------------------------------
// #region GoogleAnalytics

({}) as typeof GoogleAnalytics satisfies Function;
({}) as Parameters<typeof GoogleAnalytics>[0] satisfies GoogleAnalyticsProps;
({}) as ReturnType<typeof GoogleAnalytics> satisfies ReactElement;

// @ts-expect-error - `GoogleAnalytics` should be a function.
({}) as typeof GoogleAnalytics satisfies boolean;
// @ts-expect-error - `GoogleAnalytics` should be a function.
({}) as typeof GoogleAnalytics satisfies string;

function GoogleAnalyticsTypeTest(validProps: GoogleAnalyticsProps) {
  return [
    <GoogleAnalytics key="measurement-id" gaId="G-EXAMPLE" />,
    <GoogleAnalytics key="spread-props" {...validProps} />,

    // @ts-expect-error - A measurement ID is required.
    <GoogleAnalytics key="missing" />,
    // @ts-expect-error - The measurement ID must be a string.
    <GoogleAnalytics key="invalid" gaId={123} />,
    // @ts-expect-error - The measurement ID must start with `G-`.
    <GoogleAnalytics key="missing-prefix" gaId="EXAMPLE" />,
  ];
}

// #endregion GoogleAnalytics
// --------------------------------------------------------------------------------
