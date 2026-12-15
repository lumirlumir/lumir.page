/**
 * @fileoverview Joins strings for display.
 */

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Joins values with a single space on each side of the middle dot.
 */
export function joinWithMiddleDot(...values: string[]): string {
  return values.join(' · ');
}
