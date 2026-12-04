// AI-assisted E2E test written in plain English with cy.prompt().
// Requirements: Cypress 15.13+ (this project uses 16), a free Cypress Cloud account
// (log in from the Cypress app, or run with --record --key <key>), and Chrome or Edge.
// Run with:  npm run cy:ai      (or pick this spec in "npm run cy:open")
// Cypress shows the real Cypress code it generates for every step in the Command Log.

describe('AI (cy.prompt) – visitor and admin journey', () => {
  it('visitor browses the portfolio', () => {
    cy.prompt([
      'visit /',
      'verify the heading "Welcome to Kaelyn James\' Portfolio" is visible',
      'click the "View My Projects" link',
      'the current URL should include "/projects"',
      'verify the heading "Academic Projects" is visible',
      'click the "Education" link in the navigation bar',
      'verify the heading "Education & Qualifications" is visible'
    ])
  })

  it('admin signs in and adds a project', () => {
    const title = `AI Prompt Project ${Date.now()}`
    cy.signInAsAdmin()   // regular Cypress command: the page has two "Sign In" controls
    cy.prompt(
      [
        'click the "Projects" link in the navigation bar',
        'verify the heading "Add Project" is visible',
        'type {{title}} in the Title field',
        'type "Added by cy.prompt" in the Description field',
        'click the "Add" button',
        'verify the text "Project added." is visible',
        'click the "Sign Out" button'
      ],
      { placeholders: { title } }
    )
    // Clean up the project the AI test created
    cy.request('POST', '/auth/signin', { email: Cypress.expose('adminEmail'), password: Cypress.expose('adminPassword') })
      .then(({ body }) => {
        const headers = { Authorization: `Bearer ${body.token}` }
        cy.request('/api/projects').then(({ body: projects }) => {
          projects.filter((p) => p.title === title).forEach((p) =>
            cy.request({ method: 'DELETE', url: `/api/projects/${p._id}`, headers }))
        })
      })
  })
})
