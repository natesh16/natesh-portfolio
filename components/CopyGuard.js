'use client';

import { useEffect } from 'react';

const isFormField = (target) =>
  target instanceof Element && Boolean(target.closest('input, textarea, [contenteditable="true"]'));

// Prevents standard browser text selection, copying, cutting, right-click
// context menus, image dragging, and copy/save/print shortcuts across the app,
// while still allowing visitors to type into Contact and Comment form inputs.
export default function CopyGuard() {
  useEffect(() => {
    const blockCopy = (e) => {
      e.preventDefault();
    };

    const blockSelect = (e) => {
      if (!isFormField(e.target)) {
        e.preventDefault();
      }
    };

    const blockContext = (e) => {
      e.preventDefault();
    };

    const blockDrag = (e) => {
      e.preventDefault();
    };

    const blockKeys = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();

      if (key === 'c' || key === 'x' || key === 's' || key === 'u' || key === 'p') {
        e.preventDefault();
        return;
      }

      if (key === 'a' && !isFormField(e.target)) {
        e.preventDefault();
      }
    };

    document.addEventListener('copy', blockCopy, true);
    document.addEventListener('cut', blockCopy, true);
    document.addEventListener('selectstart', blockSelect, true);
    document.addEventListener('contextmenu', blockContext, true);
    document.addEventListener('dragstart', blockDrag, true);
    document.addEventListener('keydown', blockKeys, true);

    return () => {
      document.removeEventListener('copy', blockCopy, true);
      document.removeEventListener('cut', blockCopy, true);
      document.removeEventListener('selectstart', blockSelect, true);
      document.removeEventListener('contextmenu', blockContext, true);
      document.removeEventListener('dragstart', blockDrag, true);
      document.removeEventListener('keydown', blockKeys, true);
    };
  }, []);

  return null;
}
