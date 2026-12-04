describe('Contact form → Admin Messages', () => {
  const message = `Hello from Cypress ${Date.now()}`

  it('lets a visitor send a message', () => {
    cy.visit('/contact')
    cy.contains('button', 'Send Message').click()
    cy.contains('First Name is required').should('be.visible')

    cy.get('#c-first').type('Cypress')
    cy.get('#c-last').type('Visitor')
    cy.get('#c-phone').type('905-555-0100')
    cy.get('#c-email').type('visitor@example.com')
    cy.get('#c-msg').type(message)
    cy.contains('button', 'Send Message').click()
    cy.contains('Thank you! Your message was sent').should('be.visible')
    cy.location('pathname', { timeout: 6000 }).should('eq', '/')   // redirected home
  })

  it('lets the Admin read, edit and delete that message', () => {
    cy.signInAsAdmin()
    cy.get('.nav-links').contains('a', 'Messages').click()
    cy.contains('.education-card', message).should('be.visible')

    cy.contains('.education-card', message).contains('button', 'Edit').click()
    cy.get('.inline-edit input[name="phone"]').clear().type('905-555-0199')
    cy.get('.inline-edit').contains('button', 'Save').click()
    cy.contains('Message updated.').should('be.visible')
    cy.contains('.education-card', message).should('contain', '905-555-0199')

    cy.contains('.education-card', message).contains('button', 'Delete').click()
    cy.contains('Message deleted.').should('be.visible')
    cy.contains('.education-card', message).should('not.exist')
  })
})
