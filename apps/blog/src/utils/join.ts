/**
 * @fileoverview Joins strings for display.
 */

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Joins values with a middle dot and no surrounding spaces.
 */
export function joinWithMiddleDot(...values: string[]): string {
  return values.join('·');
}
