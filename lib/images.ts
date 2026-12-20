/**
 * Centralised Unsplash URL builder. Keeping photo IDs in one place makes it
 * easy to swap imagery later and guarantees consistent optimisation params.
 */
export function photo(id: string, width = 1200): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=${width}`;
}
