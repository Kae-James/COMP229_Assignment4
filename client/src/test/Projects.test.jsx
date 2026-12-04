import React from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Projects from '../pages/Projects'
import { renderWithProviders, mockFetch, signInAs } from './utils'

const sample = [
  { _id: 'p1', title: 'Restaurant Online Ordering Platform', technologies: 'HTML, CSS, JavaScript', role: 'Frontend Developer', completion: '2025-12-15', description: 'Menus and orders.' },
  { _id: 'p2', title: 'Retail Inventory Database System', technologies: 'SQL', role: 'Team Lead', completion: '2025-12-10', description: 'Inventory tracking.' }
]

describe('Projects page', () => {
  it('loads projects from the API and shows them read-only to visitors', async () => {
    mockFetch(() => [200, sample])
    renderWithProviders(<Projects />)
    expect(await screen.findByText('Restaurant Online Ordering Platform')).toBeInTheDocument()
    expect(screen.getByText('Retail Inventory Database System')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /add project/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /delete/i })).not.toBeInTheDocument()
  })

  it('gives an Admin the Add Project form and Edit/Delete buttons', async () => {
    signInAs('admin')
    mockFetch(() => [200, sample])
    renderWithProviders(<Projects />)
    expect(await screen.findByText('Restaurant Online Ordering Platform')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /add project/i })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Edit' })).toHaveLength(2)
    expect(screen.getAllByRole('button', { name: 'Delete' })).toHaveLength(2)
  })

  it('lets an Admin add a project (POST with the JWT) and refreshes the list', async () => {
    signInAs('admin')
    let list = [...sample]
    const fetch = mockFetch((url, options) => {
      if (options.method === 'POST') {
        const body = JSON.parse(options.body)
        list = [...list, { _id: 'p3', ...body }]
        return [200, { message: 'Project successfully created!' }]
      }
      return [200, list]
    })
    renderWithProviders(<Projects />)
    await screen.findByText('Restaurant Online Ordering Platform')
    await userEvent.type(screen.getByLabelText(/^title/i), 'Full Stack Portfolio')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(await screen.findByText('Project added.')).toBeInTheDocument()
    expect(screen.getByText('Full Stack Portfolio')).toBeInTheDocument()
    const post = fetch.mock.calls.find(([, o]) => o && o.method === 'POST')
    expect(post[1].headers.Authorization).toBe('Bearer test-token')
  })

  it('opens the Edit form already filled in with the chosen project', async () => {
    signInAs('admin')
    mockFetch(() => [200, sample])
    renderWithProviders(<Projects />)
    await screen.findByText('Retail Inventory Database System')
    await userEvent.click(screen.getAllByRole('button', { name: 'Edit' })[1])
    expect(screen.getByRole('heading', { name: /edit project/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^title/i)).toHaveValue('Retail Inventory Database System')
    expect(screen.getByLabelText(/completion date/i)).toHaveValue('2025-12-10')
  })

  it('shows the server error if the API refuses', async () => {
    mockFetch(() => [500, { error: 'Database unavailable' }])
    renderWithProviders(<Projects />)
    expect(await screen.findByText('Database unavailable')).toBeInTheDocument()
  })
})
