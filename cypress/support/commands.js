// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

//нова команда для коректного заповнення полів
Cypress.Commands.add('login', () => {
  cy.request('POST', `${Cypress.env('baseUrl')}api/auth/login`, {
    email: ('guest'),
    password: ('welcome2qauto'),
  }).then((resp) => {
    window.localStorage.setItem('token', resp.body.token);
  });
});

Cypress.Commands.add('fillValidFieldsExcept', (overrides = {}) => {
  const timestamp = Date.now();
  const defaultData = {
    name: 'Serhii',
    lastName: 'QA',
    email: `serhii.qa+${timestamp}@example.com`,
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  };

  const data = { ...defaultData, ...overrides };

  cy.get('input[name="name"]').clear().type(data.name);
  cy.get('input[name="lastName"]').clear().type(data.lastName);
  cy.get('input[name="email"]').clear().type(data.email);
  cy.get('input[name="password"]').clear().type(data.password, { sensitive: true });
  cy.get(('#signupRepeatPassword')).clear().type(data.confirmPassword, { sensitive: true });
});

Cypress.Commands.add('login', (email, password) => {
  cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/', {
    failOnStatusCode: false,
    timeout: 120000,
  });

  cy.contains('button', 'Sign In').click();

  cy.get('input[name="email"]').clear().type(email);
  cy.get('input[name="password"]').clear().type(password);

  cy.contains('button', 'Login').should('not.be.disabled').click();
});

Cypress.Commands.overwrite('type', (originalFn, element, text, options) => {
  if (options && options.sensitive) {
    options.log = false; 

    Cypress.log({
      $el: element,
      name: 'type',
      message: '*'.repeat(text.length),
    });
  }

  return originalFn(element, text, options);
});