import auth from '../auth/auth-helper'
import { toInputDate, toDisplayDate } from '../lib/format'

describe('auth-helper', () => {
  it('stores, reads and clears the JWT in sessionStorage', () => {
    expect(auth.isAuthenticated()).toBe(false)
    auth.authenticate({ token: 't', user: { name: 'A', role: 'user' } })
    expect(auth.isAuthenticated().token).toBe('t')
    auth.clearJWT()
    expect(auth.isAuthenticated()).toBe(false)
  })
})

describe('date formatting', () => {
  it('formats dates for <input type="date">', () => {
    expect(toInputDate('2025-12-15T00:00:00.000Z')).toBe('2025-12-15')
    expect(toInputDate(null)).toBe('')
  })
  it('formats dates for display', () => {
    expect(toDisplayDate('2025-12-15T00:00:00.000Z')).toMatch(/december 2025/i)
    expect(toDisplayDate(undefined)).toBe('')
  })
})
