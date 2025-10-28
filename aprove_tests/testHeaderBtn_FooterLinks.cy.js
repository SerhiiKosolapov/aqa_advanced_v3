describe('Header and Footer UI elements', () => {
  beforeEach(() => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/', {
     failOnStatusCode: false,
     timeout: 120000,
    });
});

  it('should display all 6 header buttons', () => {
    cy.get('div.header_inner').within(() => {
      cy.get('a.header_logo').find('svg').should('be.visible');
      cy.contains('a', 'Home').should('be.visible');
      cy.contains('button', 'About').should('be.visible');
      cy.contains('button', 'Contacts').should('be.visible');
      cy.contains('button', 'Guest log in').should('be.visible');
      cy.contains('button', 'Sign In').should('be.visible');
    });
  });

  it('should display all 7 footer links', () => {
    cy.get('#contactsSection').within(() => {
      cy.get('a[href*="https://www.facebook.com/Hillel.IT.School"]').should('be.visible');
      cy.get('a[href="https://t.me/ithillel_kyiv"]').should('be.visible');
      cy.get('a[href="https://www.youtube.com/user/HillelITSchool?sub_confirmation=1"]').should('be.visible');
      cy.get('a[href="https://www.linkedin.com/school/ithillel/"]').should('be.visible');
      cy.get('a[href="https://www.instagram.com/hillel_itschool/"]').should('be.visible');
      cy.contains('ithillel.ua').should('have.attr', 'href').and('include', 'ithillel.ua');
      cy.contains('support@ithillel.ua').should('have.attr', 'href').and('include', 'mailto');
    });
  });
});