describe('Theme and accessibility', () => {
  it('switches to dark theme and remembers it', () => {
    cy.visit('/login');
    cy.get('button[aria-label="Dark theme"]').click();
    cy.get('button[aria-label="Dark theme"]').should('have.attr', 'aria-pressed', 'true');
    cy.reload();
    cy.get('button[aria-label="Dark theme"]').should('have.attr', 'aria-pressed', 'true');
  });

  ['/login', '/signup', '/forgot-password'].forEach((path) => {
    it(`has no serious WCAG violations on ${path}`, () => {
      cy.visit(path);
      cy.injectAxe();
      cy.checkA11y(null, { includedImpacts: ['serious', 'critical'], runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } },
        (violations) => cy.task('table', violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }))));
    });
  });

  it('works on a phone-sized screen', () => {
    cy.viewport('iphone-x');
    cy.visit('/login');
    cy.field('Email Address').should('be.visible');
    cy.window().then((win) => expect(win.document.documentElement.scrollWidth).to.be.at.most(win.innerWidth + 1));
  });
});
