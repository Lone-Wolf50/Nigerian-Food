/**
 * Format a price number to a display string.
 * @param {number} price — e.g. 18.65
 * @returns {string} — e.g. "$18.65"
 */
export function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`;
}
