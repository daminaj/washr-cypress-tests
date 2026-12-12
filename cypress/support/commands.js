// Page-level helpers. Selectors use accessible names, the same way users and screen readers find things.
const AUTH_URL = '**/auth/v1/token?grant_type=password';

Cypress.Commands.add('field', (label) => cy.findField(label));
Cypress.Commands.add('findField', (label) =>
  cy.contains('label', new RegExp(`^${label}`)).invoke('attr', 'for').then((id) => cy.get(`[id="${id}"]`)));

Cypress.Commands.add('signIn', (email, password) => {
  if (email) cy.field('Email Address').clear().type(email);
  if (password) cy.field('Password').clear().type(password, { log: false });
  cy.contains('button', 'Sign In').click();
});

/** Stub Supabase sign-in so UI behaviour can be tested for any server response. */
Cypress.Commands.add('stubSignIn', (response) => {
  cy.intercept('POST', AUTH_URL, response).as('signIn');
});

