/** Use the archival inline payload, or the same files offered for download. */
export function createReaderExportLoader(
  inlineJson: string | null | undefined,
  fetcher: typeof fetch = fetch,
) {
  const requests = new Map<string, Promise<string>>();
  return async (kind: string, url?: string): Promise<string> => {
    if (kind !== 'text' && kind !== 'markdown')
      throw Error('Unknown reading export');
    if (inlineJson?.trim()) {
      const value = JSON.parse(inlineJson)[kind];
      if (typeof value !== 'string')
        throw Error('Missing inline reading export');
      return value;
    }
    if (!url?.startsWith('/') || url.startsWith('//'))
      throw Error('Missing local reading export URL');
    const existing = requests.get(url);
    if (existing) return existing;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const request = (async () => {
      try {
        const response = await fetcher(url, {
          credentials: 'same-origin',
          signal: controller.signal,
        });
        if (!response.ok) throw Error('Reading export HTTP ' + response.status);
        if (/text\/html/i.test(response.headers.get('content-type') || ''))
          throw Error('Reading export returned an HTML error page');
        return await response.text();
      } finally {
        clearTimeout(timeout);
      }
    })();
    requests.set(url, request);
    // Keep successful values for subsequent copies, including a later loss of
    // connection on this page. Failed preloads must remain retryable on click.
    request.catch(() => {
      if (requests.get(url) === request) requests.delete(url);
    });
    return request;
  };
}
