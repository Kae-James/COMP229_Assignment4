import React from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { vi } from 'vitest'
import { AuthProvider } from '../auth/AuthContext'

// Pretend someone is signed in (the app keeps the JWT + user in sessionStorage)
export function signInAs(role = 'user', name = role === 'admin' ? 'Portfolio Admin' : 'Jane Visitor') {
  sessionStorage.setItem('jwt', JSON.stringify({
    token: 'test-token',
    user: { _id: '1', name, email: `${role}@test.com`, role }
  }))
}

// Render a component with routing + auth state, like the real app
export function renderWithProviders(ui, { route = '/', path = '*', extraRoutes = null } = {}) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path={path} element={ui} />
          {extraRoutes}
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  )
}

// Replace window.fetch with a fake backend. handler(url, options) returns [status, body]
export function mockFetch(handler) {
  const fn = vi.fn(async (url, options = {}) => {
    const [status, body] = await handler(url, options)
    return { ok: status >= 200 && status < 300, status, json: async () => body }
  })
  vi.stubGlobal('fetch', fn)
  return fn
}
