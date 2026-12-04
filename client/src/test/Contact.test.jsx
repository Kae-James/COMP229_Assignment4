import React from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contact from '../pages/Contact'
import { renderWithProviders, mockFetch } from './utils'

describe('Contact form', () => {
  it('shows an error for every required field when submitted empty', async () => {
    const fetch = mockFetch(() => [200, {}])
    renderWithProviders(<Contact />)
    await userEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(await screen.findByText('First Name is required')).toBeInTheDocument()
    expect(screen.getByText('Last Name is required')).toBeInTheDocument()
    expect(screen.getByText('Contact number is required')).toBeInTheDocument()
    expect(screen.getByText('Valid email address is required')).toBeInTheDocument()
    expect(screen.getByText('Message is required')).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })

  it('posts the message to /api/contacts and shows a thank-you', async () => {
    const fetch = mockFetch(() => [200, { message: 'Contact successfully created!' }])
    renderWithProviders(<Contact />)
    await userEvent.type(screen.getByLabelText(/first name/i), 'Jane')
    await userEvent.type(screen.getByLabelText(/last name/i), 'Doe')
    await userEvent.type(screen.getByLabelText(/contact number/i), '905-555-0100')
    await userEvent.type(screen.getByLabelText(/email address/i), 'jane@example.com')
    await userEvent.type(screen.getByLabelText(/message/i), 'Hello!')
    await userEvent.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/thank you! your message was sent/i)).toBeInTheDocument()
    const [url, options] = fetch.mock.calls[0]
    expect(url).toBe('/api/contacts')
    expect(JSON.parse(options.body)).toEqual({
      firstname: 'Jane', lastname: 'Doe', phone: '905-555-0100', email: 'jane@example.com', message: 'Hello!'
    })
  })
})
