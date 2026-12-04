describe('Admin – create, update and delete', () => {
  const stamp = Date.now()
  const project = `Cypress Project ${stamp}`
  const qualification = `Cypress Certificate ${stamp}`

  beforeEach(() => cy.signInAsAdmin())

  it('manages a project', () => {
    cy.get('.nav-links').contains('a', 'Projects').click()

    // Create
    cy.get('#p-title').type(project)
    cy.get('#p-first').type('Kaelyn')
    cy.get('#p-last').type('James')
    cy.get('#p-email').type('kjames50@my.centennialcollege.ca')
    cy.get('#p-date').type('2026-12-01')
    cy.get('#p-tech').type('React, Node.js, MongoDB')
    cy.get('#p-role').type('Full Stack Developer')
    cy.get('#p-desc').type('Created by the Cypress end-to-end test.')
    cy.get('.admin-panel').contains('button', 'Add').click()
    cy.contains('Project added.').should('be.visible')
    cy.contains('.project-card', project).should('be.visible')

    // Update
    cy.contains('.project-card', project).contains('button', 'Edit').click()
    cy.contains('h3', 'Edit Project').should('be.visible')
    cy.get('#p-title').should('have.value', project)   // form opens filled in
    cy.get('#p-title').clear().type(`${project} (edited)`)
    cy.get('.admin-panel').contains('button', 'Update').click()
    cy.contains('Project updated.').should('be.visible')
    cy.contains('.project-card', `${project} (edited)`).should('be.visible')

    // Delete
    cy.contains('.project-card', `${project} (edited)`).contains('button', 'Delete').click()
    cy.contains(`Deleted "${project} (edited)".`).should('be.visible')
    cy.contains('.project-card', project).should('not.exist')
  })

  it('manages a qualification', () => {
    cy.get('.nav-links').contains('a', 'Education').click()

    cy.get('#q-title').type(qualification)
    cy.get('#q-date').type('2026-12-15')
    cy.get('#q-desc').type('Created by the Cypress end-to-end test.')
    cy.get('.admin-panel').contains('button', 'Add').click()
    cy.contains('Qualification added.').should('be.visible')

    cy.contains('.education-card', qualification).contains('button', 'Edit').click()
    cy.get('#q-title').should('have.value', qualification)   // form opens filled in
    cy.get('#q-desc').clear().type('Updated by Cypress.')
    cy.get('.admin-panel').contains('button', 'Update').click()
    cy.contains('Qualification updated.').should('be.visible')
    cy.contains('.education-card', qualification).should('contain', 'Updated by Cypress.')

    cy.contains('.education-card', qualification).contains('button', 'Delete').click()
    cy.contains(`Deleted "${qualification}".`).should('be.visible')
  })
})
