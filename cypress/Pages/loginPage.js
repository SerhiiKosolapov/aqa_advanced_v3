class LoginPage {
  open(baseUrl) {
    cy.visit(baseUrl, {
      failOnStatusCode: false,
      timeout: 120000,
    });
  }

  loginWithForce(username, password) {
    cy.get('input[name="username"]').type(username, { force: true });
    cy.get('input[name="password"]').type(password, { force: true });
    cy.contains('button', 'Войти').click();
  }


  login(email, password) {
    cy.contains('button', 'Sign In').click();
    cy.get('input[formcontrolname="email"]').type(email);
    cy.get('input[formcontrolname="password"]').type(password);
    cy.contains('button', 'Login').click();
  }
}

export default new LoginPage();