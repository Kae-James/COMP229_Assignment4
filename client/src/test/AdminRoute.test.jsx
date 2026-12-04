import React from 'react'
import { Route } from 'react-router-dom'
import { screen } from '@testing-library/react'
import AdminRoute from '../auth/AdminRoute'
import { renderWithProviders, signInAs } from './utils'

const setup = () => renderWithProviders(
  <AdminRoute><p>Secret admin page</p></AdminRoute>,
  {
    route: '/messages', path: '/messages',
    extraRoutes: (<>
      <Route path="/signin" element={<p>Sign in page</p>} />
      <Route path="/" element={<p>Home page</p>} />
    </>)
  }
)

describe('AdminRoute (protected route)', () => {
  it('sends a visitor who is not signed in to Sign In', () => {
    setup()
    expect(screen.getByText('Sign in page')).toBeInTheDocument()
    expect(screen.queryByText('Secret admin page')).not.toBeInTheDocument()
  })

  it('sends a regular user back to Home', () => {
    signInAs('user')
    setup()
    expect(screen.getByText('Home page')).toBeInTheDocument()
  })

  it('lets an Admin in', () => {
    signInAs('admin')
    setup()
    expect(screen.getByText('Secret admin page')).toBeInTheDocument()
  })
})
