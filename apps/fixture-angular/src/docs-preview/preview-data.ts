export function localRoute(path: string): string {
  const url = new URL(location.href);
  url.searchParams.set('route', path);
  return url.pathname + url.search;
}
export function localAsset(name: string): string {
  return new URL('local-assets/' + name, document.baseURI).pathname;
}
/**
 * Read from a button handler: the docs iframe sandbox has no allow-forms, so submit events never fire.
 */
export function formResult(form: HTMLFormElement): string {
  return JSON.stringify(Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, typeof value === 'string' ? value : value.name])));
}
