describe('Filtro de busca na tela de Usuários', () => {
  it('Filtro de busca de usuários', () => {
    cy.visit('/usuarios')
    cy.get('#filtro-nome').type('Maria{enter}')
    cy.get('.usuario').each(($usuario) => {
      cy.wrap($usuario).should('contain.text', 'Maria')
    })
  })
})
