import loginPage from '../Pages/loginPage';
import garagePage from '../Pages/garagePage';
const env = require('../env/broken.env.js');

describe('Fuel expense test', () => {
  beforeEach(() => {
    loginPage.open(env.baseUrl);

    loginPage.loginWithForce('guest', 'welcome2qauto');

    cy.contains('Sign In', { timeout: 10000 }).should('be.visible');

    loginPage.login(env.userEmail, env.userPassword);

  });

  it('should add fuel expense to BMW', () => {
    garagePage.openAddFuelExpenseModal();
    garagePage.fillFuelExpenseForm({ liters: '40', totalCost: '1200' });
    garagePage.submitFuelExpenseForm();
    garagePage.verifyFuelExpenseError(60000);
  });
});