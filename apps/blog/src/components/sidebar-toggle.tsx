/**
 * @fileoverview Sidebar toggle.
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

import { useEffect, useId, useRef, useState, type PropsWithChildren } from 'react';
import { usePreviousDistinct, useScrollProgress } from '@lumir/react-kit/hooks';
import { useSidebarContext } from '@/contexts/sidebar';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import styles from './sidebar-toggle.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: (title: string, visible: boolean) => `${title} ${visible ? '닫기' : '열기'}`,
  en: (title: string, visible: boolean) => `${visible ? 'Close' : 'Open'} ${title}`,
} as const satisfies LangRecord<(title: string, visible: boolean) => string>;

const SWIPE_EDGE_WIDTH_PX = 80;
const MIN_SWIPE_DISTANCE_PX = 50;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function SidebarToggle({
  title,
  lang,
  children,
}: PropsWithLang<PropsWithChildren<{ readonly title: string }>>) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [activeId, setActiveId] = useSidebarContext();
  const [scrollY, setScrollY] = useState<number>(0);
  const scrollingDown = scrollY > usePreviousDistinct<number>(scrollY);
  const visible = activeId === id;

  useScrollProgress(() => setScrollY(Math.max(0, window.scrollY)));

  useEffect(() => {
    const button = buttonRef.current;
    const sidebar = button?.closest('aside');

    if (!button || !sidebar) return undefined;

    const isLeft = sidebar.dataset.side === 'left';
    /**
     * | `isLeft` | `visible` | Action      | Swipe | `direction` |
     * | -------- | --------- | ----------- | ----- | ----------- |
     * | `true`   | `false`   | Open left   | →     | `1`         |
     * | `true`   | `true`    | Close left  | ←     | `-1`        |
     * | `false`  | `false`   | Open right  | ←     | `-1`        |
     * | `false`  | `true`    | Close right | →     | `1`         |
     *
     * For booleans, `isLeft !== visible` acts as XOR. Swipe right when the
     * values differ and left when they match.
     */
    const direction = isLeft !== visible ? 1 : -1;
    let start: Touch | undefined;

    const onTouchStart = ({ target, touches }: TouchEvent) => {
      start = undefined;

      if (touches.length !== 1 || !(target instanceof Element)) return;
      if (!button.offsetWidth || target.closest('header nav, pre, table')) return;

      const [touch] = touches;
      const edge = isLeft ? touch.clientX : window.innerWidth - touch.clientX;

      if (visible ? sidebar.contains(target) : edge <= SWIPE_EDGE_WIDTH_PX) start = touch;
    };

    const onTouchEnd = ({ changedTouches: [end] }: TouchEvent) => {
      if (!start) return;

      const dx = (end.clientX - start.clientX) * direction;
      const dy = Math.abs(end.clientY - start.clientY);
      start = undefined;

      if (dx >= MIN_SWIPE_DISTANCE_PX && dx > dy) setActiveId(visible ? null : id);
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [id, visible, setActiveId]);

  useEffect(() => {
    const sidebar = buttonRef.current?.closest('nav');

    if (!visible || !sidebar) return undefined;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!event.composedPath().includes(sidebar)) {
        setActiveId(null);
      }
    };

    window.addEventListener('click', closeOnOutsideClick, true);

    return () => {
      window.removeEventListener('click', closeOnOutsideClick, true);
    };
  }, [visible, setActiveId]);

  return (
    <span className={styles['sidebar-toggle']} inert={scrollingDown && !visible}>
      <span aria-hidden="true">{children}</span>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={visible}
        aria-label={dictionary[lang](title, visible)}
        onClick={() => setActiveId(visible ? null : id)}
      />
    </span>
  );
}
