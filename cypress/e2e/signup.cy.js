describe('Sign up', () => {
  beforeEach(() => cy.visit('/signup'));

  it('shows the password policy @smoke', () => {
    cy.contains('h1', 'Create your account');
    cy.contains('Must be at least 8 characters with uppercase, lowercase, a number, and a special character.');
  });

  const weakPasswords = [
    ['short', 'Ab1!'],
    ['no uppercase', 'abcdefg1!'],
    ['no lowercase', 'ABCDEFG1!'],
    ['no number', 'Abcdefgh!'],
    ['no special character', 'Abcdefg12'],
  ];

  weakPasswords.forEach(([rule, password]) => {
    it(`rejects a password with ${rule}`, () => {
      cy.intercept('POST', '**/auth/v1/signup*').as('signup');
      cy.field('Email Address').type('qa.signup@example.com');
      cy.field('Password').type(password);
      cy.field('Confirm Password').type(password);
      cy.contains('button', 'Create Account').click();
      cy.location('pathname').should('eq', '/signup');
      cy.get('[aria-invalid="true"]').should('exist');
      cy.get('@signup.all').should('have.length', 0);
    });
  });

  it('requires matching passwords', () => {
    cy.field('Email Address').type('qa.signup@example.com');
    cy.field('Password').type('Secret123!');
    cy.field('Confirm Password').type('Secret123?');
    cy.contains('button', 'Create Account').click();
    cy.contains(/match/i).should('be.visible');
  });

  it('links back to sign in', () => {
    cy.contains('a', 'Sign In').click();
    cy.location('pathname').should('eq', '/login');
  });
});
