/**
 * @fileoverview Defines a structured collection of contributions.
 */

// TODO: `contributions.toSorted((a, b) => order.indexOf(a.type) - order.indexOf(b.type))`

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { ContributionType } from '@/data/contribution';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const URL_GITHUB = 'https://github.com';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export default class ContributionCollection {
  // ------------------------------------------------------------------------------
  // Private Properties
  // ------------------------------------------------------------------------------

  // TODO

  // ------------------------------------------------------------------------------
  // Static Methods
  // ------------------------------------------------------------------------------

  /**
   * Returns the URL of a GitHub organization.
   */
  static getOrganizationUrl(organization: string) {
    return `${URL_GITHUB}/${organization}`;
  }

  /**
   * Returns the URL of a GitHub repository. \
   */
  static getRepositoryUrl(organization: string, repository: string) {
    return `${ContributionCollection.getOrganizationUrl(organization)}/${repository}`;
  }

  /**
   * Returns the URL of a GitHub pull request. */
  static getPullRequestUrl(organization: string, repository: string, number: number) {
    return `${ContributionCollection.getRepositoryUrl(organization, repository)}/pull/${number}`;
  }

  /**
   * Links to a pull request comment using its fragment without the leading `#`.
   */
  static getPullRequestCommentUrl(
    organization: string,
    repository: string,
    number: number,
    fragment: string,
  ) {
    return `${ContributionCollection.getPullRequestUrl(organization, repository, number)}#${fragment}`;
  }

  /**
   * Returns the URL of a GitHub issue.
   */
  static getIssueUrl(organization: string, repository: string, number: number) {
    return `${ContributionCollection.getRepositoryUrl(organization, repository)}/issues/${number}`;
  }

  /**
   * Links to an issue comment using its fragment without the leading `#`.
   */
  static getIssueCommentUrl(
    organization: string,
    repository: string,
    number: number,
    fragment: string,
  ) {
    return `${ContributionCollection.getIssueUrl(organization, repository, number)}#${fragment}`;
  }

  /**
   * Returns the URL of a GitHub discussion.
   */
  static getDiscussionUrl(organization: string, repository: string, number: number) {
    return `${ContributionCollection.getRepositoryUrl(organization, repository)}/discussions/${number}`;
  }

  /**
   * Links to a discussion comment using its fragment without the leading `#`.
   */
  static getDiscussionCommentUrl(
    organization: string,
    repository: string,
    number: number,
    fragment: string,
  ) {
    return `${ContributionCollection.getDiscussionUrl(organization, repository, number)}#${fragment}`;
  }

  // ------------------------------------------------------------------------------
  // Public Methods
  // ------------------------------------------------------------------------------

  /* eslint-disable typescript/class-methods-use-this -- Temporarily disable this rule for unimplemented methods */

  /**
   * Get all repositories from all organizations.
   */
  getAllRepositories() {
    // Not implemented yet.
  }

  /**
   * Get all pull requests from all organizations and repositories.
   */
  getAllPullRequests() {
    // Not implemented yet.
  }

  /**
   * Get all issues from all organizations and repositories.
   */
  getAllIssues() {
    // Not implemented yet.
  }

  /**
   * Get all pull request comments from all organizations and repositories.
   */
  getAllPullRequestComments() {
    // Not implemented yet.
  }

  /**
   * Get all issue comments from all organizations and repositories.
   */
  getAllIssueComments() {
    // Not implemented yet.
  }

  /**
   * Get all discussion comments from all organizations and repositories.
   */
  getAllDiscussionComments() {
    // Not implemented yet.
  }

  /**
   * Get all pull requests that are merged from all organizations and repositories.
   */
  getAllMergedPullRequests() {
    // Not implemented yet.
  }

  /**
   * Get all pull requests that are merged from all organizations and repositories by type.
   */
  getAllMergedPullRequestsByType(type: ContributionType) {
    // Not implemented yet.
    return type;
  }

  /**
   * Get all pull requests that are highlighted from all organizations and repositories.
   */
  getAllHighlightedPullRequests() {
    // Not implemented yet.
  }

  // ------------------------------------------------------------------------------

  /**
   * Count all contributed organizations.
   */
  countAllContributedOrganizations(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all contributed repositories from all organizations.
   */
  countAllContributedRepositories(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all merged pull requests from all organizations and repositories.
   */
  countAllMergedPullRequests(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all highlighted pull requests from all organizations and repositories.
   */
  countAllHighlightedPullRequests(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all merged pull requests from all organizations and repositories by type.
   */
  countAllMergedPullRequestsByType(type: ContributionType): number {
    // Not implemented yet.
    return type.length;
  }

  /**
   * Count all issues from all organizations and repositories.
   */
  countAllIssues(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all pull request comments from all organizations and repositories.
   */
  countAllPullRequestComments(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all issue comments from all organizations and repositories.
   */
  countAllIssueComments(): number {
    // Not implemented yet.
    return 0;
  }

  /**
   * Count all discussion comments from all organizations and repositories.
   */
  countAllDiscussionComments(): number {
    // Not implemented yet.
    return 0;
  }

  // ------------------------------------------------------------------------------
  // Getters and Setters
  // ------------------------------------------------------------------------------

  get contributions(): string {
    return 'Not implemented yet.';
  }

  /* eslint-enable typescript/class-methods-use-this -- Re-enable the rule for unimplemented methods */
}
