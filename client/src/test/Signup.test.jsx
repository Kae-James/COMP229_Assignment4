import React from 'react'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Signup from '../pages/Signup'
import { renderWithProviders, mockFetch } from './utils'

describe('Sign Up form', () => {
  it('shows validation errors when submitted empty', async () => {
    const fetch = mockFetch(() => [200, {}])
    renderWithProviders(<Signup />)
    await userEvent.click(screen.getByRole('button', { name: /sign up/i }))
    expect(await screen.findByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })

  it('rejects a short password and mismatched confirmation', async () => {
    mockFetch(() => [200, {}])
    renderWithProviders(<Signup />)
    await userEvent.type(screen.getByLabelText(/^name/i), 'Jane')
    await userEvent.type(screen.getByLabelText(/^email/i), 'jane@example.com')
    await userEvent.type(screen.getByLabelText(/^password/i), '123')
    await userEvent.type(screen.getByLabelText(/confirm password/i), '999')
    await userEvent.click(screen.getByRole('button', { name: /sign up/i }))
    expect(await screen.findByText(/at least 6 characters/i)).toBeInTheDocument()
    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument()
  })

  it('sends name, email and password (never a role) and shows success', async () => {
    const fetch = mockFetch(() => [200, { message: 'Successfully signed up!' }])
    renderWithProviders(<Signup />)
    await userEvent.type(screen.getByLabelText(/^name/i), 'Jane Visitor')
    await userEvent.type(screen.getByLabelText(/^email/i), 'jane@example.com')
    await userEvent.type(screen.getByLabelText(/^password/i), 'jane123')
    await userEvent.type(screen.getByLabelText(/confirm password/i), 'jane123')
    await userEvent.click(screen.getByRole('button', { name: /sign up/i }))

    expect(await screen.findByText(/new account successfully created/i)).toBeInTheDocument()
    const [url, options] = fetch.mock.calls[0]
    expect(url).toBe('/api/users')
    expect(options.method).toBe('POST')
    expect(JSON.parse(options.body)).toEqual({ name: 'Jane Visitor', email: 'jane@example.com', password: 'jane123' })
  })

  it('shows the server error when the email is already taken', async () => {
    mockFetch(() => [400, { error: 'Email already exists' }])
    renderWithProviders(<Signup />)
    await userEvent.type(screen.getByLabelText(/^name/i), 'Jane')
    await userEvent.type(screen.getByLabelText(/^email/i), 'jane@example.com')
    await userEvent.type(screen.getByLabelText(/^password/i), 'jane123')
    await userEvent.type(screen.getByLabelText(/confirm password/i), 'jane123')
    await userEvent.click(screen.getByRole('button', { name: /sign up/i }))
    await waitFor(() => expect(screen.getByText('Email already exists')).toBeInTheDocument())
  })
})
