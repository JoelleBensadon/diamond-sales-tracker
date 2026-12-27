import { describe, it, expect, vi } from 'vitest'
import { api } from '../services/api'

describe('API service', () => {
  it('returns API data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, shape: 'Round' }]
    }))

    expect(await api('/diamonds')).toEqual([
      { id: 1, shape: 'Round' }
    ])
  })

  it('includes the authentication token', async () => {
    localStorage.setItem('token', 'test-token')

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => []
    })

    vi.stubGlobal('fetch', mockFetch)
    await api('/diamonds')

    const headers = new Headers(mockFetch.mock.calls[0][1].headers)
    expect(headers.get('Authorization')).toBe('Bearer test-token')
  })

  it('handles API errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ message: 'Server error' })
    }))

    await expect(api('/diamonds')).rejects.toThrow('Server error')
  })
})
