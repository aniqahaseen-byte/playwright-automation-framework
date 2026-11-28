/**
 * Thin wrapper around Playwright's APIRequestContext.
 * Returns status, headers, parsed body and response time for easy assertions.
 */
class ApiClient {
  constructor(request, log) {
    this.request = request;
    this.log = log;
  }

  async send(method, endpoint, payload) {
    const options = {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (PlaywrightAutomationFramework)',
      },
    };
    if (payload !== undefined) options.data = payload;

    const started = Date.now();
    const response = await this.request.fetch(endpoint, { method, ...options });
    const timeMs = Date.now() - started;

    let body;
    const text = await response.text();
    try { body = text ? JSON.parse(text) : undefined; } catch { body = text; }

    this.log?.info(`${method} ${endpoint} -> ${response.status()} (${timeMs} ms)`);
    return { status: response.status(), headers: response.headers(), body, timeMs };
  }

  get(endpoint) { return this.send('GET', endpoint); }
  post(endpoint, payload) { return this.send('POST', endpoint, payload); }
  put(endpoint, payload) { return this.send('PUT', endpoint, payload); }
  patch(endpoint, payload) { return this.send('PATCH', endpoint, payload); }
  delete(endpoint) { return this.send('DELETE', endpoint); }
}

module.exports = { ApiClient };
