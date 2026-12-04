import React from 'react'
import { screen } from '@testing-library/react'
import Navbar from '../components/Navbar'
import { renderWithProviders, signInAs } from './utils'

describe('Navbar', () => {
  it('shows Sign In and Sign Up when nobody is signed in', () => {
    renderWithProviders(<Navbar />)
    expect(screen.getByRole('link', { name: 'Sign In' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign Up' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /sign out/i })).not.toBeInTheDocument()
  })

  it('shows the user name, role and Sign Out for a regular user, but no Messages link', () => {
    signInAs('user')
    renderWithProviders(<Navbar />)
    expect(screen.getByText(/jane visitor · user/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument()
  })

  it('shows the admin-only Messages link for an Admin', () => {
    signInAs('admin')
    renderWithProviders(<Navbar />)
    expect(screen.getByRole('link', { name: 'Messages' })).toHaveAttribute('href', '/messages')
    expect(screen.getByText(/portfolio admin · admin/i)).toBeInTheDocument()
  })
})
