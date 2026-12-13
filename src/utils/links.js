/**
 * Checks whether a configured link or value is real (non-empty and not a [PLACEHOLDER]).
 */
export function isConfiguredValue(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !(trimmed.startsWith('[') && trimmed.endsWith(']'));
}

/**
 * Checks whether a URL is a valid external HTTP(S) link ready to open.
 */
export function isExternalUrl(value) {
  return isConfiguredValue(value) && /^https?:\/\//i.test(value.trim());
}
