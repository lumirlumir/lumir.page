/**
 * @fileoverview Defines the author information for the blog.
 */

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * Represents the blog author's public profile information.
 */
export interface Author {
  /**
   * The URL of the author's avatar image.
   */
  readonly avatarUrl: string;

  /**
   * The author's public profile bio.
   */
  readonly bio: string;

  /**
   * The URL of the author's GitHub profile.
   */
  readonly htmlUrl: string;

  /**
   * The author's public profile name.
   */
  readonly name: string;

  /**
   * The author's public profile email.
   */
  readonly email: string;

  /**
   * The author's public profile country.
   */
  readonly country: string;

  /**
   * The author's public profile city.
   */
  readonly city: string;
}

/**
 * Identifies a registered blog author by their key in `author`.
 */
export type AuthorKey = (typeof authorKeys)[number];

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Author keys accepted in the `authors` field of post frontmatter.
 */
export const authorKeys = ['lumirlumir'] as const;

/**
 * The blog author's public profile information.
 */
export const author = {
  lumirlumir: {
    avatarUrl: 'https://avatars.githubusercontent.com/u/119669540',
    bio: 'PLAY KEYBOARD, STRIKE A CODE',
    htmlUrl: 'https://github.com/lumirlumir',
    name: 'lumir',
    email: 'yonghyeon0324@gmail.com',
    country: 'Korea',
    city: 'Seoul',
  },
} as const satisfies Record<AuthorKey, Author>;
