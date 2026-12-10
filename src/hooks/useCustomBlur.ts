import { useCallback, useEffect } from 'react';

const useCustomBlur = (isOpen: boolean, closeMenu: () => void, autocompleteClassName: string) => {
  const containerSelector = autocompleteClassName.trim()
    ? `.${autocompleteClassName.trim().split(/\s+/).join('.')}`
    : null;

  const handleDocumentClick = useCallback(
    (event: MouseEvent) => {
      if (isOpen && !(event.target as HTMLElement)?.closest(containerSelector || '.cio-form')) {
        closeMenu();
      }
    },
    [closeMenu, isOpen, containerSelector]
  );

  // Keyboard users Tab out of the input without any mousedown, so the
  // mousedown handler above never fires for them. Close on blur when focus
  // moves outside the autocomplete container (e.g. Tab past the submit
  // button); blur to internal controls (clear/submit/items) keeps it open.
  const handleDocumentBlur = useCallback(
    (event: FocusEvent) => {
      const relatedTarget = event.relatedTarget as HTMLElement | null;
      const selector = containerSelector || '.cio-form';
      if (isOpen && (!relatedTarget || !relatedTarget.closest(selector))) {
        closeMenu();
      }
    },
    [closeMenu, isOpen, containerSelector]
  );

  useEffect(() => {
    document.addEventListener('mousedown', handleDocumentClick);
    document.addEventListener('blur', handleDocumentBlur, true);
    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
      document.removeEventListener('blur', handleDocumentBlur, true);
    };
  }, [handleDocumentClick, handleDocumentBlur]);
};

export default useCustomBlur;
