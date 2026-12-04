describe('Navigation – every page loads', () => {
  const pages = [
    { link: 'Home', path: '/', heading: "Welcome to Kaelyn James' Portfolio" },
    { link: 'About Me', path: '/about', heading: 'About Me' },
    { link: 'Projects', path: '/projects', heading: 'Academic Projects' },
    { link: 'Education', path: '/education', heading: 'Education & Qualifications' },
    { link: 'Services', path: '/services', heading: 'Services Offered' },
    { link: 'Contact Me', path: '/contact', heading: 'Contact Me' }
  ]

  it('opens each page from the navigation bar', () => {
    cy.visit('/')
    pages.forEach(({ link, path, heading }) => {
      cy.get('.nav-links').contains('a', link).click()
      cy.location('pathname').should('eq', path)
      cy.contains('h1, h2', heading).should('be.visible')
    })
  })

  it('loads projects and qualifications from the database', () => {
    cy.visit('/projects')
    cy.get('.project-card').not('.skeleton').should('have.length.at.least', 1)
    cy.visit('/education')
    cy.get('.education-card').not('.skeleton').should('have.length.at.least', 1)
  })

  it('offers the resume download on the About page', () => {
    cy.visit('/about')
    cy.contains('a', 'Download Resume').should('have.attr', 'href', '/Kaelyn_James_Resume.pdf')
  })
})
