/**
 * @fileoverview Defines the helper functions for converting markdown content to HTML.
 * @see https://github.com/remarkjs/remark-gfm#readme (`remark-gfm`)
 * @see https://github.com/remarkjs/remark-github#readme (`remark-github`)
 * @see https://github.com/remarkjs/remark-math#readme (`remark-math`)
 * @see https://github.com/remarkjs/remark/tree/main/packages/remark-parse#remark-parse (`remark-parse`)
 * @see https://github.com/remarkjs/remark-rehype#readme (`remark-rehype`)
 * @see https://github.com/rehypejs/rehype-raw#readme (`rehype-raw`)
 * @see https://github.com/rehypejs/rehype-github/tree/main/packages/alert#rehype-github-alert (`rehype-github-alert`)
 * @see https://github.com/rehypejs/rehype-github/tree/main/packages/color#rehype-github-color (`rehype-github-color`)
 * @see https://github.com/rehypejs/rehype-github/tree/main/packages/emoji#rehype-github-emoji (`rehype-github-emoji`)
 * @see https://github.com/rehypejs/rehype-slug#rehype-slug (`rehype-slug`)
 * @see https://github.com/rehypejs/rehype-autolink-headings#rehype-autolink-headings (`rehype-autolink-headings`)
 * @see https://github.com/remarkjs/remark-math/tree/main/packages/rehype-katex#rehype-katex (`rehype-katex`)
 * @see https://github.com/rehypejs/rehype-starry-night (`rehype-starry-night`)
 * @see https://github.com/rehypejs/rehype/tree/main/packages/rehype-stringify#rehype-stringify (`rehype-stringify`)
 * @see https://github.com/unifiedjs/unified#readme (`unified`)
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import {
  rehypeAddClasses,
  rehypeCommentRemover,
  rehypeImageLazyLoading,
  rehypeImageUrlReplace,
  rehypeLocalizeGitHubAlertTitle,
  type RehypeLocalizeGitHubAlertTitleOptions,
} from '@lumir/rehype-plugins';
import {
  remarkAppendReferences,
  remarkBlockquoteFromDescription,
  remarkCustomHeadingId,
  remarkHeadingFromTitle,
  type RemarkAppendReferencesOptions,
  type RemarkBlockquoteFromDescriptionOptions,
  type RemarkHeadingFromTitleOptions,
} from '@lumir/remark-plugins';
import type { FootnoteBackLabelTemplate } from 'mdast-util-to-hast';
import remarkGfm from 'remark-gfm';
import remarkGitHub from 'remark-github';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeGitHubAlert from 'rehype-github-alert';
import rehypeGitHubColor, { defaultBuild } from 'rehype-github-color';
import rehypeGitHubEmoji from 'rehype-github-emoji';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';
import rehypeStarryNight from 'rehype-starry-night';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';
import { frontmatterMeta } from '@/data/frontmatter';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import { githubRepoFullName } from '@/data/site';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

type MarkdownToHtmlOptions = PropsWithLang<
  RemarkHeadingFromTitleOptions &
    RemarkBlockquoteFromDescriptionOptions &
    Pick<RemarkAppendReferencesOptions, 'references'>
>;

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    alertTitles: {
      note: '참고',
      tip: '팁',
      important: '중요',
      warning: '경고',
      caution: '주의',
    },
    footnoteLabel: '각주',
    footnoteBackLabel: (referenceIndex, rereferenceIndex) =>
      `각주 참조 ${referenceIndex + 1}${rereferenceIndex > 1 ? `-${rereferenceIndex}` : ''}로 돌아가기`,
  },
  en: {
    alertTitles: {},
    footnoteLabel: 'Footnotes',
    footnoteBackLabel: (referenceIndex, rereferenceIndex) =>
      `Back to reference ${referenceIndex + 1}${rereferenceIndex > 1 ? `-${rereferenceIndex}` : ''}`,
  },
} as const satisfies LangRecord<{
  alertTitles: RehypeLocalizeGitHubAlertTitleOptions;
  footnoteLabel: string;
  footnoteBackLabel: FootnoteBackLabelTemplate;
}>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Converts markdown content to HTML asynchronously using `unified` with `remark` and `rehype`.
 * @param markdown The markdown content to convert.
 * @param options Optional settings for the conversion process.
 * @example
 * ```ts
 * import { markdownToHtml } from '@/utils/markdown-to-html';
 *
 * const markdown = 'Foo Bar Baz';
 * const html = await markdownToHtml(markdown, {
 *   lang: 'en',
 *   title: 'Awesome Title',
 *   description: 'A brief summary.',
 * });
 *
 * console.log(html);
 * // Output:
 * // <h1 id="awesome-title"><a aria-hidden="true" tabindex="-1" href="#awesome-title"></a>Awesome Title</h1>
 * // <blockquote>
 * // <p>A brief summary.</p>
 * // </blockquote>
 * // <p>Foo Bar Baz</p>
 * ```
 */
export async function markdownToHtml(
  markdown: string,
  { lang, title, description, references }: MarkdownToHtmlOptions,
): Promise<string> {
  const { alertTitles, ...footnotes } = dictionary[lang];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkBlockquoteFromDescription, { description })
    .use(remarkHeadingFromTitle, { title })
    .use(remarkCustomHeadingId)
    .use(remarkAppendReferences, {
      references,
      referencesHeading: frontmatterMeta.references.name[lang],
    })
    .use(
      remarkGitHub, // Use after `remarkCustomHeadingId` to avoid converting issue/PR references syntax (e.g., `#1`) used in custom heading IDs into links by mistake.
      { repository: githubRepoFullName },
    )
    .use(remarkRehype, {
      allowDangerousHtml: true,
      ...footnotes,
    })
    .use(rehypeRaw)
    .use(rehypeCommentRemover)
    .use(rehypeGitHubAlert)
    .use(rehypeLocalizeGitHubAlertTitle, alertTitles)
    .use(rehypeGitHubColor, {
      build: value => {
        const node = defaultBuild(value);

        if (node.type === 'element') {
          node.properties.className = ['rehype-github-color'];
        }

        return node;
      },
    })
    .use(rehypeGitHubEmoji)
    .use(rehypeSlug) // Use before `rehype-katex` to ensure heading IDs are generated correctly.
    .use(
      rehypeAutolinkHeadings, // Use before `rehype-katex` and after `rehype-slug` to ensure autolink anchors are generated correctly.
      {
        behavior: 'append',
        content: [],
      },
    )
    .use(rehypeKatex)
    .use(rehypeStarryNight)
    .use(rehypeAddClasses, { tagName: 'pre', classNames: ['custom-scrollbar'] })
    .use(rehypeImageLazyLoading)
    .use(rehypeImageUrlReplace, {
      searchValue: /^\/apps\/blog\/public/,
      replaceValue: '',
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return String(file);
}

/**
 * Converts markdown content to HTML asynchronously using `unified` with `remark` and `rehype`, without any additional plugins or transformations.
 * @param markdown The markdown content to convert.
 * @example
 * ```ts
 * import { markdownToHtmlLite } from '@/utils/markdown-to-html';
 *
 * const markdown = 'Foo Bar Baz';
 * const html = await markdownToHtmlLite(markdown);
 *
 * console.log(html);
 * // Output:
 * // <p>Foo Bar Baz</p>
 * ```
 */
export async function markdownToHtmlLite(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return String(file);
}
