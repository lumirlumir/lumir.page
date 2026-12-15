/**
 * @fileoverview Test for `join.ts`
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { joinWithMiddleDot } from './join.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('join', () => {
  describe('joinWithMiddleDot', () => {
    it('should return an empty string when no values are provided', () => {
      assert.strictEqual(joinWithMiddleDot(), '');
    });

    it('should return a single value unchanged', () => {
      assert.strictEqual(joinWithMiddleDot('lumir'), 'lumir');
    });

    it('should separate values with a middle dot and one space on each side', () => {
      assert.strictEqual(joinWithMiddleDot('HTML', 'CSS', 'JS'), 'HTML · CSS · JS');
    });
  });
});
