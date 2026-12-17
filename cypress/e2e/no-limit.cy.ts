// Same hung test, but with no testTimeout.
function waitUntilShipped(): void {
  cy.get('[data-cy=status]')
    .invoke('text')
    .then((text) => {
      if (text !== 'Shipped') {
        cy.wait(1000)
        waitUntilShipped()
      }
    })
}

describe('Order status', () => {
  it('waits for the order to ship', () => {
    cy.visit('app/index.html')
    waitUntilShipped()
  })

  it('still runs after the hung test', () => {
    cy.visit('app/index.html')
    cy.contains('h1', 'Order 1042').should('be.visible')
  })
})
