/**
 * @fileoverview Defines contribution-related data and types.
 */

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * Type of the Pull Request, Issue, etc.
 */
export type ContributionType = (typeof contributionTypes)[number];

/**
 * Represents a GitHub organization.
 */
export interface Organization {
  /**
   * Name of the organization.
   */
  readonly name: string;

  /**
   * Description for the organization.
   */
  readonly description?: string;
}

/**
 * Represents a GitHub repository.
 */
export interface Repository {
  /**
   * Name of the repository.
   */
  readonly name: string;

  /**
   * Description for the repository.
   */
  readonly description?: string;

  /**
   * Role of the user in the repository.
   * @example 'maintainer'
   */
  readonly role?: string;
}

/**
 * Common interface for Pull Request, Issue, etc.
 */
export interface Contribution {
  /**
   * Number of the Pull Request, Issue, etc.
   */
  readonly number: number;

  /**
   * Type of the Pull Request, Issue, etc.
   */
  readonly type?: ContributionType;

  /**
   * Title of the Pull Request, Issue, etc.
   */
  readonly title: string;

  /**
   * Additional description about the Pull Request, Issue, etc.
   */
  readonly description?: string;

  /**
   * Highlight the contribution.
   */
  readonly highlight?: boolean;
}

/**
 * Common interface for comment.
 */
export interface Comment {
  /**
   * Hash fragment of the comment without the leading `#`.
   * For example, `issuecomment-123456789` for issue comments.
   */
  readonly fragment: string;
}

/**
 * Represents a GitHub Pull Request.
 */
export interface PullRequest extends Contribution {
  /**
   * Type of the Pull Request. This field is required for Pull Requests.
   */
  readonly type: ContributionType;

  /**
   * Indicates whether the PR has been merged.
   */
  readonly merged: boolean;

  /**
   * Commit SHA associated with the PR.
   */
  readonly sha?: string;

  /**
   * Release tag version associated with the PR.
   * Often starts with `v` and is followed by a version number.
   */
  readonly releases?: readonly string[];
}

/**
 * Represents a GitHub Issue.
 */
export type Issue = Contribution;

/**
 * Represents a GitHub Discussion.
 */
export type Discussion = Contribution;

/**
 * Represents a GitHub Pull Request comment.
 */
export interface PullRequestComment extends Contribution, Comment {}

/**
 * Represents a GitHub Issue comment.
 */
export interface IssueComment extends Contribution, Comment {}

/**
 * Represents a GitHub Discussion comment.
 */
export interface DiscussionComment extends Contribution, Comment {}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Represents the type of contribution.
 * - NOTE: The order here determines the contribution order, so modify it with care.
 */
export const contributionTypes = [
  'feat',
  'fix',
  'perf',
  'build',
  'chore',
  'ci',
  'docs',
  'refactor',
  'style',
  'test',
] as const;

/**
 * Display titles and GitHub emoji shortcodes for contributions.
 * Use `default` for an unrecognized contribution type.
 */
export const contributionMeta = {
  feat: {
    title: 'Features',
    emoji: ':sparkles:',
  },
  fix: {
    title: 'Bug Fixes',
    emoji: ':bug:',
  },
  perf: {
    title: 'Performance Improvements',
    emoji: ':zap:',
  },
  build: {
    title: 'Builds',
    emoji: ':hammer_and_wrench:',
  },
  chore: {
    title: 'Chores',
    emoji: ':toolbox:',
  },
  ci: {
    title: 'Continuous Integrations',
    emoji: ':arrows_counterclockwise:',
  },
  docs: {
    title: 'Documentation',
    emoji: ':memo:',
  },
  refactor: {
    title: 'Code Refactoring',
    emoji: ':recycle:',
  },
  style: {
    title: 'Styles',
    emoji: ':art:',
  },
  test: {
    title: 'Tests',
    emoji: ':test_tube:',
  },
  default: {
    title: 'Others',
    emoji: ':unicorn:',
  },
} as const satisfies Record<
  ContributionType | 'default',
  { title: string; emoji: `:${string}:` }
>;
