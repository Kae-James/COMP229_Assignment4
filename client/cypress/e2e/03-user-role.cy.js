describe('Regular user – view only', () => {
  const user = { name: 'Read Only User', email: `reader.${Date.now()}@example.com`, password: 'reader123' }

  before(() => cy.createUser(user))
  beforeEach(() => cy.signIn(user.email, user.password))

  it('sees projects and education but no add/edit/delete controls', () => {
    cy.get('.nav-links').contains('a', 'Projects').click()
    cy.get('.project-card').not('.skeleton').should('have.length.at.least', 1)
    cy.get('.admin-panel').should('not.exist')
    cy.contains('button', 'Delete').should('not.exist')

    cy.get('.nav-links').contains('a', 'Education').click()
    cy.get('.education-card').not('.skeleton').should('have.length.at.least', 1)
    cy.get('.admin-panel').should('not.exist')
  })

  it('has no Messages link and is sent away from the admin page', () => {
    cy.get('.nav-links').contains('a', 'Messages').should('not.exist')
    cy.visit('/messages')                          // try to open the admin page directly
    cy.location('pathname').should('eq', '/')      // protected route sends a user back Home
    cy.contains('h2', 'Contact Messages').should('not.exist')
  })
})
