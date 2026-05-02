export class NativeUrl {
  private baseUrl: string;
  private params: { key: string; value: string | number | boolean }[];
  private options: { debug: boolean };

  constructor(
    baseUrl: string,
    options: {
      debug: boolean;
    } = {
      debug: false,
    }
  ) {
    this.baseUrl = baseUrl;
    this.params = [];
    this.options = options;
  }

  addParam(key: string, value: string | number | boolean) {
    this.params.push({ key, value });
    return this;
  }

  private buildUrl(): string {
    if (this.params.length === 0) return this.baseUrl;

    const query = this.params
      .map(
        ({ key, value }) => `${encodeURIComponent(key)}=${encodeURIComponent(value?.toString())}`
      )
      .join('&');

    return `${this.baseUrl}?${query}`;
  }

  getUrl() {
    const url = this.buildUrl();
    if (this.options.debug) console.log('[URL BUILT]: ', url);
    return url;
  }

  getBaseUrl() {
    return this.baseUrl;
  }
}
