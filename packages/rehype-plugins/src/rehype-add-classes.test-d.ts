/**
 * @fileoverview Type test for `rehype-add-classes.ts`
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { rehypeAddClasses, type RehypeAddClassesOptions } from './rehype-add-classes.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

// --------------------------------------------------------------------------------
// #region RehypeAddClassesOptions

let options: RehypeAddClassesOptions;

options = { tagName: 'pre', classNames: [] };
options = { tagName: 'pre', classNames: ['custom-scrollbar'] };
options = { tagName: 'pre', classNames: ['custom-scrollbar', 'highlight'] as const };

// @ts-expect-error - `tagName` should be a string.
options = { tagName: 123, classNames: [] };
// @ts-expect-error - `classNames` should be an array of strings.
options = { tagName: 'pre', classNames: 'custom-scrollbar' };
// @ts-expect-error - Each class name should be a string.
options = { tagName: 'pre', classNames: [123] };
// @ts-expect-error - `classNames` should be a readonly array.
options.classNames.push('highlight');
// @ts-expect-error - `tagName` is required.
options = { classNames: [] };
// @ts-expect-error - `classNames` is required.
options = { tagName: 'pre' };
// @ts-expect-error - `unknown` is not a valid property of `RehypeAddClassesOptions`.
options = { tagName: 'pre', classNames: [], unknown: 'unknown' };

// #endregion RehypeAddClassesOptions
// --------------------------------------------------------------------------------

// --------------------------------------------------------------------------------
// #region rehypeAddClasses

({}) as typeof rehypeAddClasses satisfies Function;
({}) as Parameters<typeof rehypeAddClasses>[0] satisfies RehypeAddClassesOptions;
({}) as ReturnType<typeof rehypeAddClasses> satisfies Function;

// @ts-expect-error - `rehypeAddClasses` requires options.
rehypeAddClasses();
// @ts-expect-error - `rehypeAddClasses` should be a function.
({}) as typeof rehypeAddClasses satisfies boolean;
// @ts-expect-error - `rehypeAddClasses` should be a function.
({}) as typeof rehypeAddClasses satisfies string;

// #endregion rehypeAddClasses
// --------------------------------------------------------------------------------
