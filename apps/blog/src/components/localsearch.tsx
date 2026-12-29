/**
 * @fileoverview Local search.
 */

// --------------------------------------------------------------------------------
// Directive
// --------------------------------------------------------------------------------

'use client';

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'client-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Dialog, type DialogHandle } from '@lumir/react-kit/components';
import { useOs, useShortcut, useSpeechRecognition } from '@lumir/react-kit/hooks';
import { CiMicrophoneOn, GrPowerReset, LmSearch } from '@lumir/react-kit/svgs';
import { cn, Search, type Match } from '@lumir/utils';
import Link from 'next/link';
import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Spinner } from '@/components/spinner';
import { useConfigContext } from '@/contexts/config';
import { categoryMeta } from '@/data/category';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import type { VMarkdownFileMetaWithHeadings } from '@/data/v-markdown';
import styles from './localsearch.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const ellipsis = '...';
const icon = <LmSearch aria-hidden="true" size={28} strokeWidth="1.5" />;
const dictionary = {
  ko: {
    search: '검색',
    voiceSearch: '음성 검색',
    loading: '검색 데이터를 불러오는 중입니다.',
    error: '검색 데이터를 불러오지 못했습니다.',
    retry: '다시 시도',
    title: '문서 검색',
    noResults: '검색 결과가 없습니다.',
    select: '선택',
    enter: '엔터',
    navigate: '이동',
    arrowUp: '위쪽 화살표',
    arrowDown: '아래쪽 화살표',
    close: '닫기',
    escape: '이스케이프',
  },
  en: {
    search: 'Search',
    voiceSearch: 'Voice search',
    loading: 'Loading search data.',
    error: 'Failed to load search data.',
    retry: 'Retry',
    title: 'Search docs',
    noResults: 'No search results.',
    select: 'Select',
    enter: 'Enter',
    navigate: 'Navigate',
    arrowUp: 'Arrow up',
    arrowDown: 'Arrow down',
    close: 'Close',
    escape: 'Escape',
  },
} as const satisfies LangRecord<
  Record<
    | 'search'
    | 'voiceSearch'
    | 'loading'
    | 'error'
    | 'retry'
    | 'title'
    | 'noResults'
    | 'select'
    | 'enter'
    | 'navigate'
    | 'arrowUp'
    | 'arrowDown'
    | 'close'
    | 'escape',
    string
  >
>;

let searchPromiseCache: Promise<readonly VMarkdownFileMetaWithHeadings[]> | undefined;

function renderHighlight(text: string, range?: Match, excerpt = false) {
  // Keep up to 60 preceding characters and 220 total, excluding ellipses.
  const start = excerpt ? Math.max(0, (range?.[0] ?? 0) - 60) : 0;
  const end = excerpt ? start + 220 : text.length;
  const { before, match, after } = Search.highlight(
    text.slice(start, end),
    range && [range[0] - start, range[1] - start],
  );

  return (
    <>
      {start > 0 && ellipsis}
      {before}
      {match && <mark>{match}</mark>}
      {after}
      {end < text.length && ellipsis}
    </>
  );
}

function VoiceSearchButton({
  lang,
  onResult,
}: PropsWithLang<{ readonly onResult: (query: string) => void }>) {
  const { isSupported, listening, transcript, resetTranscript, toggleListening } =
    useSpeechRecognition({ lang: lang === 'ko' ? 'ko-KR' : 'en-US' });

  useEffect(() => {
    if (transcript) {
      onResult(transcript);
      resetTranscript();
    }
  }, [onResult, resetTranscript, transcript]);

  if (!isSupported) return null;

  return (
    <button
      type="button"
      className={cn(styles['icon-button'], 'custom-hover-effect')}
      onClick={toggleListening}
      aria-label={dictionary[lang].voiceSearch}
      aria-pressed={listening}
      title={dictionary[lang].voiceSearch}
    >
      <CiMicrophoneOn aria-hidden="true" size={28} />
    </button>
  );
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function LocalSearch({ lang }: PropsWithLang) {
  const [{ cursorSplash }, setConfig] = useConfigContext();
  const dialogRef = useRef<DialogHandle | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultsPanelRef = useRef<HTMLDivElement | null>(null);
  const cursorSplashBeforeOpenRef = useRef<boolean>(cursorSplash);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [searchData, setSearchData] = useState<
    readonly VMarkdownFileMetaWithHeadings[] | null
  >(null);
  const [failed, setFailed] = useState<boolean>(false);
  const deferredQuery = useDeferredValue(query);
  const os = useOs();
  const search = useMemo(
    () =>
      new Search(
        (searchData ?? []).flatMap(({ headings, ...meta }) =>
          headings.map(heading => ({ meta, heading })),
        ),
        {
          fields: { text: 1.5, content: 1 },
          extractField: (item, field) => item.heading[field],
        },
      ),
    [searchData],
  );
  const results = useMemo(() => search.search(deferredQuery), [search, deferredQuery]);
  const labels = dictionary[lang];

  // ------------------------------------------------------------------------------
  // Callback
  // ------------------------------------------------------------------------------

  async function loadSearch() {
    if (searchData !== null) {
      return;
    }

    setFailed(false);

    try {
      searchPromiseCache ??= (async () => {
        const response = await fetch(`/${lang}/search.json`);

        if (!response.ok) {
          throw new Error('Failed to load search data.');
        }

        return (await response.json()) as readonly VMarkdownFileMetaWithHeadings[];
      })();

      setSearchData(await searchPromiseCache);
    } catch {
      searchPromiseCache = undefined;
      setFailed(true);
    }
  }

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);
    setActiveIndex(0);
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) {
      return;
    }

    const links = resultsPanelRef.current?.querySelectorAll<HTMLAnchorElement>('li > a');

    if (!links?.length) {
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();

      links[activeIndex]?.click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();

      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const index = (activeIndex + direction + links.length) % links.length;

      setActiveIndex(index);

      links[index].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
    }
  }

  // ------------------------------------------------------------------------------
  // Hook
  // ------------------------------------------------------------------------------

  useShortcut('/', () => dialogRef.current?.open());
  useShortcut('k', () => dialogRef.current?.toggle(), {
    ctrlKey: true,
    ignoreEditable: false,
  });
  useShortcut('k', () => dialogRef.current?.toggle(), {
    metaKey: true,
    ignoreEditable: false,
  });

  // ------------------------------------------------------------------------------
  // Return
  // ------------------------------------------------------------------------------

  return (
    <>
      <link rel="prefetch" href={`/${lang}/search.json`} as="fetch" />
      <Dialog.Root
        ref={dialogRef}
        initialFocusRef={inputRef}
        onOpenChange={open => {
          setIsOpen(open);
          if (open) {
            cursorSplashBeforeOpenRef.current = cursorSplash;
            loadSearch();
            setConfig(config => ({
              ...config,
              cursorSplash: false,
            }));
          } else {
            updateQuery('');
            setConfig(config => ({
              ...config,
              cursorSplash: cursorSplashBeforeOpenRef.current,
            }));
          }
        }}
      >
        <Dialog.Open
          className={cn(styles.open, 'custom-hover-effect')}
          aria-label={labels.search}
        >
          {icon}
          <span className="markdown" aria-hidden="true">
            <kbd>{os === 'macos' || os === 'ios' ? 'Cmd' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </span>
        </Dialog.Open>

        <Dialog.Content className={styles.content} aria-label={labels.search}>
          <div>
            <div>
              <div>
                {icon}
                <input
                  ref={inputRef}
                  type="search"
                  spellCheck={false}
                  value={query}
                  onChange={event => updateQuery(event.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={labels.search}
                  aria-label={labels.search}
                />
                {isOpen && (
                  <VoiceSearchButton
                    lang={lang}
                    onResult={text => {
                      updateQuery(text);
                      inputRef.current?.focus();
                    }}
                  />
                )}
              </div>
              <Dialog.Close aria-label={labels.close}>{labels.close}</Dialog.Close>
            </div>

            <div className="custom-scrollbar" ref={resultsPanelRef}>
              {searchData === null ? (
                <>
                  <h3>
                    {failed ? labels.error : <Spinner aria-label={labels.loading} />}
                  </h3>
                  {failed ? (
                    <button
                      type="button"
                      className={cn(styles['icon-button'], 'custom-hover-effect')}
                      onClick={loadSearch}
                      aria-label={labels.retry}
                      title={labels.retry}
                    >
                      <GrPowerReset
                        aria-hidden="true"
                        size={24}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </button>
                  ) : null}
                </>
              ) : query.length === 0 ? (
                <h3>{labels.title}</h3>
              ) : results.length === 0 ? (
                <h3>{labels.noResults}</h3>
              ) : (
                <ul>
                  {results.map(({ item: { meta, heading }, matches }, index) => (
                    <li key={meta.id + heading.id}>
                      <Link
                        href={`${meta.url}#${heading.id}` as const}
                        data-active={index === activeIndex}
                        onMouseMove={() => setActiveIndex(index)}
                        onNavigate={() => dialogRef.current?.close()}
                      >
                        <span>
                          <span>
                            {heading.id !== meta.slug && <>{meta.data.title} / </>}
                            {renderHighlight(heading.text, matches.text)}
                          </span>
                          <span>
                            {renderHighlight(heading.content, matches.content, true)}
                          </span>
                          <span>
                            <span>{meta.data.created}</span>
                            <span>{meta.data.updated}</span>
                            {meta.data.categories.map(category => (
                              <span key={category}>
                                {categoryMeta[category].name[lang]}
                              </span>
                            ))}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="markdown">
              <span>
                <kbd aria-label={labels.enter}>Enter</kbd>
                <span>{labels.select}</span>
              </span>
              <span>
                <kbd aria-label={labels.arrowUp}>↑</kbd>
                <kbd aria-label={labels.arrowDown}>↓</kbd>
                <span>{labels.navigate}</span>
              </span>
              <span>
                <kbd aria-label={labels.escape}>Esc</kbd>
                <span>{labels.close}</span>
              </span>
            </footer>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
