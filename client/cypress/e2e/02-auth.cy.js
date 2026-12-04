describe('Sign Up, Sign In and Sign Out', () => {
  const email = `cypress.${Date.now()}@example.com`

  it('validates the Sign Up form', () => {
    cy.visit('/signup')
    cy.contains('button', 'Sign Up').click()
    cy.contains('Name is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
    cy.contains('Password is required').should('be.visible')
  })

  it('creates a new account', () => {
    cy.visit('/signup')
    cy.get('#name').type('Cypress Tester')
    cy.get('#email').type(email)
    cy.get('#password').type('cypress123')
    cy.get('#confirm').type('cypress123')
    cy.contains('button', 'Sign Up').click()
    cy.contains('New account successfully created').should('be.visible')
  })

  it('rejects a wrong password', () => {
    cy.visit('/signin')
    cy.get('#email').type(email)
    cy.get('#password').type('wrong-password')
    cy.contains('button', 'Sign In').click()
    cy.get('.alert-error').should('contain', "don't match")
  })

  it('signs in as the new user (role "user") and signs out', () => {
    cy.signIn(email, 'cypress123')
    cy.contains('.role-badge', 'Cypress Tester · user').should('be.visible')
    cy.contains('button', 'Sign Out').click()
    cy.get('.nav-links').contains('a', 'Sign In').should('be.visible')
  })
})
