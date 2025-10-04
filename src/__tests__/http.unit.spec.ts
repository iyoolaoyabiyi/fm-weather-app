import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import http, { HttpError } from '@/lib/http'

const buildJsonResponse = (body: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
    ...init,
  })

describe('http client', () => {
  const originalFetch = globalThis.fetch

  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: false })
    globalThis.fetch = vi.fn()
  })

  afterEach(() => {
    vi.useRealTimers()
    globalThis.fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('performs a successful JSON request and parses the response body', async () => {
    const expected = { ok: true }
    vi.mocked(fetch).mockResolvedValueOnce(buildJsonResponse(expected))

    const result = await http<typeof expected>('/test', { baseUrl: 'https://api.example.com' })

    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      'https://api.example.com/test',
      expect.any(Object),
    )
    expect(result).toEqual(expected)
  })

  it('retries on configured status codes before succeeding', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        new Response('Service down', { status: 503, statusText: 'Service Unavailable' }),
      )
      .mockResolvedValueOnce(buildJsonResponse({ ok: true }))

    const promise = http<{ ok: boolean }>('/retry', {
      retries: 1,
      retryOn: [503],
    })

    await vi.runAllTimersAsync()
    const result = await promise

    expect(result).toEqual({ ok: true })
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('propagates HttpError with response text when retries are exhausted', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response('Bad request', { status: 400, statusText: 'Bad Request' }),
    )

    const promise = http('/error', { retries: 0 })

    await expect(promise).rejects.toBeInstanceOf(HttpError)
    await expect(promise).rejects.toMatchObject({ message: 'Bad request', status: 400 })
  })

  it('aborts when exceeding the timeout', async () => {
    vi.mocked(fetch).mockImplementationOnce((_, init) => {
      const signal = init?.signal as AbortSignal
      return new Promise((_, reject) => {
        signal.addEventListener('abort', () => {
          reject(new DOMException('The user aborted a request.', 'AbortError'))
        })
      })
    })

    const promise = http('/slow', { timeoutMs: 1 })
    const rejection = promise.catch((error) => error)

    await vi.advanceTimersByTimeAsync(5)

    const error = await rejection
    expect(error).toBeInstanceOf(DOMException)
    expect(error).toHaveProperty('name', 'AbortError')
    expect(fetch).toHaveBeenCalledTimes(1)
  })
})
