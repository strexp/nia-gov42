/** Extracts the public notice id from a Nuxt Content stem. */
export function noticeIdFromStem(stem: string): string {
  return stem.slice(stem.lastIndexOf('/') + 1)
}

/** Builds the content stem for a notice in a language collection. */
export function noticeStem(locale: string, id: string): string {
  return `notices/${locale}/${id}`
}
