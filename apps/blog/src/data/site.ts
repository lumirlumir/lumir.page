/**
 * @fileoverview Defines shared constants for the app.
 */

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * The website's domain name without the protocol.
 */
export const websiteName = 'lumir.page';

/**
 * The base URL for absolute links in the website.
 */
export const websiteUrl = `https://${websiteName}`;

/**
 * The GitHub account that owns the website's repository.
 */
export const githubRepoOwner = 'lumirlumir';

/**
 * The repository name without the GitHub owner.
 */
export const githubRepoName = websiteName;

/**
 * The GitHub repository identifier in `owner/repo` format.
 * @see https://docs.github.com/en/rest/repos/repos
 */
export const githubRepoFullName = `${githubRepoOwner}/${githubRepoName}`;

/**
 * The Google Analytics measurement ID for the website.
 */
export const googleGaId = 'G-2G4YHTE048';
