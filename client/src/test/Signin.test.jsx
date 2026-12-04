import React from 'react'
import { Route } from 'react-router-dom'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Signin from '../pages/Signin'
import { renderWithProviders, mockFetch } from './utils'

describe('Sign In form', () => {
  it('requires email and password', async () => {
    mockFetch(() => [200, {}])
    renderWithProviders(<Signin />)
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
  })

  it('shows the error message from the server on a wrong password', async () => {
    mockFetch(() => [401, { error: "Email and password don't match." }])
    renderWithProviders(<Signin />)
    await userEvent.type(screen.getByLabelText(/email/i), 'admin@portfolio.com')
    await userEvent.type(screen.getByLabelText(/password/i), 'wrong')
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText(/don't match/i)).toBeInTheDocument()
    expect(sessionStorage.getItem('jwt')).toBeNull()
  })

  it('stores the token and goes to the home page after a successful sign in', async () => {
    mockFetch(() => [200, { token: 'abc', user: { _id: '1', name: 'Portfolio Admin', email: 'admin@portfolio.com', role: 'admin' } }])
    renderWithProviders(<Signin />, {
      route: '/signin', path: '/signin',
      extraRoutes: <Route path="/" element={<p>Home page</p>} />
    })
    await userEvent.type(screen.getByLabelText(/email/i), 'admin@portfolio.com')
    await userEvent.type(screen.getByLabelText(/password/i), 'Admin@12345')
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText('Home page')).toBeInTheDocument()
    expect(JSON.parse(sessionStorage.getItem('jwt')).user.role).toBe('admin')
  })
})
