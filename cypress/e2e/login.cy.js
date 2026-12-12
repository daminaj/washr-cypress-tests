describe('Sign in', () => {
  beforeEach(() => cy.visit('/login'));

  it('shows the sign-in form @smoke', () => {
    cy.contains('h1', 'Welcome back');
    cy.field('Email Address').should('have.attr', 'type', 'email');
    cy.field('Password').should('have.attr', 'type', 'password');
  });

  it('requires email and password @smoke', () => {
    cy.contains('button', 'Sign In').click();
    cy.contains('Email is required.').should('be.visible');
    cy.contains('Password is required.').should('be.visible');
  });

  it('rejects a malformed email before calling the server', () => {
    cy.stubSignIn({ statusCode: 500 });
    cy.signIn('not-an-email', 'Secret123!');
    cy.contains('Enter a valid email address.').should('be.visible');
    cy.get('@signIn.all').should('have.length', 0);
  });

  it('shows a clear error for wrong credentials', () => {
    cy.stubSignIn({ statusCode: 400, body: { error: 'invalid_grant', error_description: 'Invalid login credentials' } });
    cy.signIn('qa.nobody@example.com', 'WrongPass123!');
    cy.wait('@signIn');
    cy.contains('Invalid email or password').should('be.visible');
    cy.location('pathname').should('eq', '/login');
  });

  it('sends the typed credentials to the auth service', () => {
    cy.stubSignIn({ statusCode: 400, body: { error: 'invalid_grant' } });
    cy.signIn('qa.check@example.com', 'Secret123!');
    cy.wait('@signIn').its('request.body').should('deep.include', { email: 'qa.check@example.com' });
  });

  it('toggles password visibility', () => {
    cy.field('Password').type('Secret123!');
    cy.contains('label', 'Password').parent().parent().find('button[aria-label="Show password"]').click();
    cy.field('Password').should('have.attr', 'type', 'text');
  });

  it('protects dashboard routes when signed out @smoke', () => {
    cy.visit('/dashboard');
    cy.location('pathname').should('eq', '/login');
  });

  // DEF-006: when the auth service cannot be reached, users are told their password is wrong.
  // Runs only with --env KNOWN_DEFECTS=true (a separate, non-blocking CI job) until the defect is fixed.
  const knownDefect = Cypress.env('KNOWN_DEFECTS') ? it : it.skip;
  knownDefect('tells the user about a network failure, not a wrong password [DEF-006]', () => {
    cy.stubSignIn({ forceNetworkError: true });
    cy.signIn('qa.user@example.com', 'Secret123!');
    cy.contains(/network|connection|try again later|offline/i).should('be.visible');
    cy.contains('Invalid email or password').should('not.exist');
  });

  it('handles a server error without crashing', () => {
    cy.stubSignIn({ statusCode: 500, body: { message: 'Internal error' } });
    cy.signIn('qa.user@example.com', 'Secret123!');
    cy.wait('@signIn');
    cy.contains('h1', 'Welcome back').should('be.visible');
    cy.contains('button', 'Sign In').should('be.enabled');
  });
});
