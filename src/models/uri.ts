// "/people/nm0634240" -> "nm0634240"
export function idFromUri(uri: string): string {
  return decodeURIComponent(uri.slice(uri.lastIndexOf("/") + 1));
}
