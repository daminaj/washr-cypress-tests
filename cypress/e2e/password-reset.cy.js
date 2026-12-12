describe('Password reset', () => {
  beforeEach(() => cy.visit('/forgot-password'));

  it('requires an email @smoke', () => {
    cy.contains('button', 'Send Reset Link').click();
    cy.get('[aria-invalid="true"]').should('exist');
  });

  it('confirms the request without revealing whether the account exists', () => {
    cy.intercept('POST', '**/auth/v1/recover*', { statusCode: 200, body: {} }).as('recover');
    cy.field('Email Address').type('qa.unknown@example.com');
    cy.contains('button', 'Send Reset Link').click();
    cy.wait('@recover').its('request.body.email').should('eq', 'qa.unknown@example.com');
    cy.contains(/check your email|sent|instructions/i).should('be.visible');
  });
});
