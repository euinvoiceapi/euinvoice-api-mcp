const marketsBase = 'https://euinvoiceapi.com/v1/markets';
const mediaTypes = {
  json: 'application/json',
  xml: 'application/xml',
  pdf: 'application/pdf',
} as const;

export interface InvoiceRequest {
  market: 'de' | 'fr' | 'be';
  path: string;
  contentType: (typeof mediaTypes)[keyof typeof mediaTypes] | 'text/xml';
  body: string | Uint8Array<ArrayBuffer>;
  output: keyof typeof mediaTypes;
}

type InvoiceApiResult =
  | {
      ok: true;
      value: {
        contentType: string;
        data: unknown;
        creditsCost: string | null;
        creditsRemaining: string | null;
      };
    }
  | { ok: false; value: { error: string; status?: number; details?: unknown } };

export class InvoiceApiClient {
  private readonly apiKey: string;
  private readonly fetchApi: typeof fetch;

  constructor(apiKey: string, fetchApi: typeof fetch = fetch) {
    if (!apiKey || /[\r\n]/.test(apiKey)) {
      throw new Error('Set a valid EUINVOICE_API_KEY.');
    }
    this.apiKey = apiKey;
    this.fetchApi = fetchApi;
  }

  async execute(request: InvoiceRequest): Promise<InvoiceApiResult> {
    let response: Response;
    try {
      response = await this.fetchApi(`${marketsBase}/${request.market}/invoices${request.path}`, {
        method: 'POST',
        headers: {
          'X-API-Key': this.apiKey,
          'Content-Type': request.contentType,
        },
        body: request.body,
        redirect: 'error',
        signal: AbortSignal.timeout(90_000),
      });
    } catch {
      return {
        ok: false,
        value: {
          error:
            'API request failed or timed out. Its outcome and credit charge may be uncertain; check before retrying.',
        },
      };
    }

    if (!response.ok) {
      const failure = { error: 'API request failed.', status: response.status };
      try {
        const details: unknown = await response.json();
        return { ok: false, value: { ...failure, details } };
      } catch {
        return { ok: false, value: failure };
      }
    }

    const contentType = mediaTypes[request.output];
    const actualType = response.headers
      .get('content-type')
      ?.split(';', 1)[0]
      ?.trim()
      .toLowerCase();
    if (
      actualType !== contentType &&
      !(request.output === 'xml' && actualType === 'text/xml')
    ) {
      return {
        ok: false,
        value: {
          error:
            'Unexpected API response content type. The operation may have consumed credits; check before retrying.',
        },
      };
    }

    try {
      const data: unknown =
        request.output === 'pdf'
          ? Buffer.from(await response.arrayBuffer()).toString('base64')
          : request.output === 'json'
            ? await response.json()
            : await response.text();
      return {
        ok: true,
        value: {
          contentType,
          data,
          creditsCost: response.headers.get('x-credits-cost'),
          creditsRemaining: response.headers.get('x-credits-remaining'),
        },
      };
    } catch {
      return {
        ok: false,
        value: {
          error:
            'Unable to read the API response. The operation may have consumed credits; check before retrying.',
        },
      };
    }
  }
}
