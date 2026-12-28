/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-recess-order'],
  ignoreFiles: ['**/build/**', '**/coverage/**', '**/.next/**'],
  languageOptions: {
    syntax: {
      types: {
        // NOTE: `global()` is a CSS Modules specific syntax
        'keyframes-name': '| <global()>',
        'global()': 'global( <custom-ident> )',
      },
    },
  },
  rules: {
    'custom-property-empty-line-before': null,
    'import-notation': 'string',
    'length-zero-no-unit': true,
    'relative-selector-nesting-notation': 'implicit',
    'property-no-unknown': [
      true,
      {
        // NOTE: `composes` is a CSS Modules specific property
        ignoreProperties: ['composes'],
      },
    ],
    // Enforce specific media feature breakpoints for consistency
    'media-feature-range-notation': 'context',
    'media-feature-name-allowed-list': ['width'],
    'media-feature-name-unit-allowed-list': {
      width: ['px'],
    },
    'media-feature-name-value-allowed-list': {
      width: [
        '640px', // sm
        '768px', // md
        '1024px', // lg
        '1280px', // xl
        '1536px', // 2xl
      ],
    },
  },
  overrides: [
    {
      files: ['apps/blog/src/**/*.css'],
      referenceFiles: [
        'packages/styles/src/variables.css',
        'apps/blog/src/styles/variables.css',
      ],
      reportDescriptionlessDisables: true,
      reportInvalidScopeDisables: true,
      reportNeedlessDisables: true,
      rules: {
        'at-rule-disallowed-list': ['property'],
        'declaration-no-important': true,
        'declaration-property-custom-property-allowed-list': {
          'z-index': [/^--z-index-/],
          '/^(color|[a-z].*-color)$/': [/^--color-/],
          '/^(?:margin|padding|outline-offset$|(?:row-|column-)?gap$)/': [/^--spacing-/],
          '/^(?:animation|transition)-(?:duration|delay)$/': [/^--duration-/],
          animation: [/^--animation-/, /^--duration-/],
          transition: [/^--duration-/],
          '/^border-.*radius$/': [/^--border-radius-/],
          'font-family': [/^--font-stack-/],
          'font-size': [/^--font-size-/],
          'font-weight': [/^--font-weight-/],
          'letter-spacing': [/^--letter-spacing-/],
          'line-height': [/^--line-height-/],
        },
        'declaration-property-value-allowed-list': {
          'z-index': ['auto', /^var\(--[\w-]+\)$/],
          '/^border(?:-(?:top|right|bottom|left|(?:block|inline)(?:-start|-end)?))?$/': [
            '0',
            'none',
            'var(--border-single)',
            'var(--border-double)',
            /^var\(--dimension-border-width-(?:sm|md|lg)\)\s+solid\s+var\(--color-[\w-]+\)$/,
            /^var\(--dimension-border-width-lg\)\s+double\s+var\(--color-[\w-]+\)$/,
            // The spinner inherits its foreground color.
            'var(--dimension-border-width-md) solid',
          ],
          '/^border(?:-(?:top|right|bottom|left|(?:block|inline)(?:-start|-end)?))?-width$/':
            [/^(?:(?:0|var\(--dimension-border-width-(?:sm|md|lg)\))(?:\s+|$)){1,4}$/],
          '/^(?:margin|padding|outline-offset$|(?:row-|column-)?gap$)/': [
            // Allow integer multiples of a single token, including negative offsets.
            /^(?:(?:0|auto|var\(--[\w-]+\)|calc\(\s*[+-]?\d+\s*\*\s*var\(--[\w-]+\)\s*\))(?:\s+|$))+$/,
          ],
          '/^border-.*radius$/': ['0', 'inherit', /^var\(/],
          'font-family': ['inherit', /^var\(/],
          'font-size': [
            'inherit',
            /^var\(--[\w-]+\)$/,
            /^clamp\(\s*var\(--[\w-]+\)\s*,[^,]+,\s*var\(--[\w-]+\)\s*\)$/,
          ],
          'font-weight': ['inherit', /^var\(/],
          'letter-spacing': ['inherit', /^var\(/],
          'line-height': ['inherit', /^var\(/],
        },
        'declaration-property-value-disallowed-list': {
          // Use --border-single and --border-double for these exact combinations.
          '/^border(?:-(?:top|right|bottom|left|(?:block|inline)(?:-start|-end)?))?$/': [
            /^var\(--dimension-border-width-sm\)\s+solid\s+var\(--color-border-muted\)$/,
            /^var\(--dimension-border-width-lg\)\s+double\s+var\(--color-border-default\)$/,
          ],
          '/^transition(?:-property)?$/': [/\ball\b/i],
          // Custom property declarations have no <time> syntax for Stylelint to check.
          '/^--(?:animation|transition)-/': [/(?:^|[\s,(])[+-]?(?:\d*\.)?\d+m?s\b/i],
        },
        'no-unknown-custom-properties': true,
        'property-disallowed-list': [/^--/, 'font'],
        'value-type-custom-property-required-list': [
          ['color', 'length-percentage', 'time'],
          {
            ignoreValues: ['0', 'transparent', 'currentcolor'],
            ignoreProperties: {
              // Check each spacing value, including those in shorthands and calc().
              'length-percentage': [
                /^(?!margin|padding|outline-offset$|(?:row-|column-)?gap$)/,
              ],
            },
          },
        ],
      },
    },
    {
      files: ['apps/blog/src/styles/variables.css'],
      rules: {
        'at-rule-disallowed-list': null,
        'property-disallowed-list': ['font'],
      },
    },
    {
      files: ['**/markdown.css', '**/normalize.css'],
      rules: {
        'declaration-empty-line-before': null,
        'property-no-vendor-prefix': null,
      },
    },
  ],
};
