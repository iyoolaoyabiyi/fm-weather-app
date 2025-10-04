export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface HttpOptions<TBody = unknown> {
  method?: HttpMethod
  headers?: Record<string, string>
  body?: TBody
  timeoutMs?: number
  retries?: number
  retryOn?: number[]
  baseUrl?: string
  signal?: AbortSignal
  cache?: RequestCache
}

export class HttpError extends Error {
  response: Response
  status: number

  constructor(response: Response, message?: string) {
    // To get a more descriptive message from the response body
    const finalMessage = message || `HTTP Error: ${response.status} ${response.statusText}`
    super(finalMessage)
    this.name = 'HttpError'
    this.response = response
    this.status = response.status
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const jitter = (n: number) => Math.random() * n

export default async function http<TResp = unknown, TBody = unknown>(
  url: string,
  {
    method = 'GET',
    headers = {},
    body,
    timeoutMs = 10_000,
    retries = 2,
    retryOn = [408, 425, 429, 500, 502, 503, 504],
    baseUrl,
    signal,
    cache = 'no-store',
  }: HttpOptions<TBody> = {},
): Promise<TResp> {
  const timeoutController = new AbortController()
  const timeoutId = setTimeout(() => timeoutController.abort(), timeoutMs)

  const combinedSignal = signal
    ? AbortSignal.any([signal, timeoutController.signal])
    : timeoutController.signal

  const attempt = async (i: number): Promise<TResp> => {
    try {
      const res = await fetch(baseUrl ? baseUrl + url : url, {
        method,
        headers: {
          ...(body ? { 'content-type': 'application/json' } : {}),
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: combinedSignal,
        cache,
      })
      if (!res.ok) {
        if (i < retries && retryOn.includes(res.status)) {
          const backoff = 2 ** i * 300 + jitter(200)
          await sleep(backoff)
          return attempt(i + 1)
        }
        const text = await res.text().catch(() => '')
        throw new HttpError(res, text)
      }
      // Try JSON, fall back to text
      const contentType = res.headers.get('content-type') || ''
      if (contentType.includes('application/json')) return (await res.json()) as TResp
      return (await res.text()) as unknown as TResp
    } catch (err) {
      if (i < retries && ((err as Error).name === 'AbortError') === false) {
        const backoff = 2 ** i * 300 + jitter(200)
        await sleep(backoff)
        return attempt(i + 1)
      }
      throw err
    }
  }

  try {
    return await attempt(0)
  } finally {
    clearTimeout(timeoutId)
  }
}
