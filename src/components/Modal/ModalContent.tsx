import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useModalContext } from './Modal.context';
import type { ModalContentProps } from './Modal.types';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';
import './ModalContent.css';

/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Custom role-based dialog is intentional; focus behavior is managed explicitly. */
const TABBABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([type="hidden"]):not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function isVisible(element: HTMLElement, container: HTMLElement): boolean {
  for (let current: HTMLElement | null = element; current; current = current.parentElement) {
    const style = window.getComputedStyle(current);

    if (style.display === 'none' || style.visibility === 'hidden') {
      return false;
    }

    if (current === container) {
      return true;
    }
  }

  return false;
}

function getTabbableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR)).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.closest('[hidden], [aria-hidden="true"]') &&
      isVisible(element, container),
  );
}

function focusInitialElement(container: HTMLElement) {
  const firstFocusable = getTabbableElements(container)[0];
  (firstFocusable ?? container).focus();
}

function trapTabKey(event: KeyboardEvent, content: HTMLDivElement) {
  const tabbableElements = getTabbableElements(content);
  const first = tabbableElements[0];
  const last = tabbableElements.at(-1);
  const activeElement = document.activeElement;

  if (!first || !last) {
    event.preventDefault();
    content.focus();
    return;
  }

  if (
    event.shiftKey &&
    (activeElement === first || activeElement === content || !content.contains(activeElement))
  ) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (activeElement === last || !content.contains(activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

function useDialogFocus(
  contentRef: React.RefObject<HTMLDivElement | null>,
  triggerRef: React.RefObject<HTMLButtonElement | null>,
) {
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    const activeElement = document.activeElement;
    previousFocusRef.current =
      triggerRef.current ?? (activeElement instanceof HTMLElement ? activeElement : null);
    focusInitialElement(content);

    return () => {
      const returnTarget = triggerRef.current ?? previousFocusRef.current;

      if (returnTarget?.isConnected) {
        window.setTimeout(() => {
          if (returnTarget.isConnected) {
            returnTarget.focus();
          }
        }, 0);
      }

      triggerRef.current = null;
    };
  }, [contentRef, triggerRef]);
}

function useDialogMaxHeight(contentRef: React.RefObject<HTMLDivElement | null>) {
  const [maxHeight, setMaxHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    function measureContent() {
      const content = contentRef.current;

      if (!content) {
        return;
      }

      const availableHeight = Math.max(0, window.innerHeight - 48);
      setMaxHeight(content.scrollHeight > availableHeight ? availableHeight : null);
    }

    measureContent();
    window.addEventListener('resize', measureContent);

    return () => {
      window.removeEventListener('resize', measureContent);
    };
  }, [contentRef]);

  return maxHeight;
}

function useDialogKeyboard(
  contentRef: React.RefObject<HTMLDivElement | null>,
  setOpen: (open: boolean) => void,
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const content = contentRef.current;

      if (!content) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      trapTabKey(event, content);
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [contentRef, setOpen]);
}

function useDialogScrollLock() {
  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);
}

function ModalContentLayer({ children, className }: ModalContentProps) {
  const { setOpen, titleId, contentId, triggerRef, contentRef } = useModalContext();
  const maxHeight = useDialogMaxHeight(contentRef);

  useDialogFocus(contentRef, triggerRef);
  useDialogKeyboard(contentRef, setOpen);
  useDialogScrollLock();
  useOnClickOutside(contentRef, () => setOpen(false));

  const dialogClassName = ['modal-content', className].filter(Boolean).join(' ');

  return createPortal(
    <div className="modal-backdrop" data-modal-backdrop="">
      <div
        ref={contentRef}
        id={contentId}
        className={dialogClassName}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={{
          maxHeight: maxHeight === null ? undefined : `${maxHeight}px`,
          overflowY: maxHeight === null ? undefined : 'auto',
        }}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function ModalContent(props: ModalContentProps) {
  const { open } = useModalContext();

  return open ? <ModalContentLayer {...props} /> : null;
}
