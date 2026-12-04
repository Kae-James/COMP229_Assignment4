// Sign in through the real Sign In page
Cypress.Commands.add('signIn', (email, password) => {
  cy.visit('/signin')
  cy.get('#email').type(email)
  cy.get('#password').type(password, { log: false })
  cy.contains('button', 'Sign In').click()
  cy.contains('Sign Out').should('be.visible')
})

Cypress.Commands.add('signInAsAdmin', () => {
  cy.signIn(Cypress.expose('adminEmail'), Cypress.expose('adminPassword'))
  cy.contains('.role-badge', 'admin').should('be.visible')
})

// Create a regular user through the API (fast setup for tests that need one)
Cypress.Commands.add('createUser', (user) => {
  cy.request({ method: 'POST', url: '/api/users', body: user, failOnStatusCode: false })
})
