import type React from 'react';

/** Returns true only for unmodified primary-button clicks safe for SPA navigation. */
export function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
