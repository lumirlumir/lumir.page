/**
 * @fileoverview Test for `contribution-collection.ts`
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import ContributionCollection from './contribution-collection.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('contribution-collection', () => {
  describe('static methods', () => {
    describe('getOrganizationUrl', () => {
      it('should link to the organization on GitHub', () => {
        assert.strictEqual(
          ContributionCollection.getOrganizationUrl('octo-org'),
          'https://github.com/octo-org',
        );
      });
    });

    describe('getRepositoryUrl', () => {
      it('should link to the named repository under its organization', () => {
        assert.strictEqual(
          ContributionCollection.getRepositoryUrl('octo-org', 'demo'),
          'https://github.com/octo-org/demo',
        );
      });
    });

    describe('getPullRequestUrl', () => {
      it('should link to the numbered pull request in the repository', () => {
        assert.strictEqual(
          ContributionCollection.getPullRequestUrl('octo-org', 'demo', 42),
          'https://github.com/octo-org/demo/pull/42',
        );
      });
    });

    describe('getPullRequestCommentUrl', () => {
      it('should link to a conversation comment on the pull request', () => {
        assert.strictEqual(
          ContributionCollection.getPullRequestCommentUrl(
            'octo-org',
            'demo',
            42,
            'issuecomment-73',
          ),
          'https://github.com/octo-org/demo/pull/42#issuecomment-73',
        );
      });

      it('should link to an inline review comment on the pull request', () => {
        assert.strictEqual(
          ContributionCollection.getPullRequestCommentUrl(
            'octo-org',
            'demo',
            42,
            'discussion_r85',
          ),
          'https://github.com/octo-org/demo/pull/42#discussion_r85',
        );
      });
    });

    describe('getIssueUrl', () => {
      it('should link to the numbered issue in the repository', () => {
        assert.strictEqual(
          ContributionCollection.getIssueUrl('octo-org', 'demo', 17),
          'https://github.com/octo-org/demo/issues/17',
        );
      });
    });

    describe('getIssueCommentUrl', () => {
      it('should append the comment fragment to the issue URL', () => {
        assert.strictEqual(
          ContributionCollection.getIssueCommentUrl(
            'octo-org',
            'demo',
            17,
            'issuecomment-91',
          ),
          'https://github.com/octo-org/demo/issues/17#issuecomment-91',
        );
      });
    });

    describe('getDiscussionUrl', () => {
      it('should link to the numbered discussion in the repository', () => {
        assert.strictEqual(
          ContributionCollection.getDiscussionUrl('octo-org', 'demo', 23),
          'https://github.com/octo-org/demo/discussions/23',
        );
      });
    });

    describe('getDiscussionCommentUrl', () => {
      it('should append the comment fragment to the discussion URL', () => {
        assert.strictEqual(
          ContributionCollection.getDiscussionCommentUrl(
            'octo-org',
            'demo',
            23,
            'discussioncomment-64',
          ),
          'https://github.com/octo-org/demo/discussions/23#discussioncomment-64',
        );
      });
    });
  });
});
