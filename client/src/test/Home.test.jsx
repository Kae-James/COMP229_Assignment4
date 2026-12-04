import React from 'react'
import { screen } from '@testing-library/react'
import Home from '../pages/Home'
import { renderWithProviders } from './utils'

describe('Home page', () => {
  it('shows the welcome heading and mission statement', () => {
    renderWithProviders(<Home />)
    expect(screen.getByRole('heading', { level: 1, name: /welcome to kaelyn james' portfolio/i })).toBeInTheDocument()
    expect(screen.getByText(/mission statement/i)).toBeInTheDocument()
  })

  it('links to the About and Projects pages', () => {
    renderWithProviders(<Home />)
    expect(screen.getByRole('link', { name: /learn more about me/i })).toHaveAttribute('href', '/about')
    expect(screen.getByRole('link', { name: /view my projects/i })).toHaveAttribute('href', '/projects')
  })
})
