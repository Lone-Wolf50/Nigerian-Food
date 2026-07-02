import { useEffect } from 'react';

/**
 * Custom hook to set the page title dynamically.
 * @param {string} title - The title of the page (e.g., "Menu")
 */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `Huff & Puff | ${title}` : 'Huff & Puff — Premium Food Experience';
  }, [title]);
}
