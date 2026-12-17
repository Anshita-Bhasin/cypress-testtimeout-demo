// Each command here finishes quickly, so no command timeout fires.
// The order never ships, so the polling never ends.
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
  it('waits for the order to ship', { testTimeout: 10000 }, () => {
    cy.visit('app/index.html')
    waitUntilShipped()
  })

  it('still runs after the hung test', () => {
    cy.visit('app/index.html')
    cy.contains('h1', 'Order 1042').should('be.visible')
  })
})
