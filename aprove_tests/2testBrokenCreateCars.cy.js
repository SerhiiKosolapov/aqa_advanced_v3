import loginPage from '../Pages/loginPage.js';
import garagePage from '../Pages/garagePage.js';
const env = require('../env/broken.env.js');

describe('Create car test (broken version)', () => {
  beforeEach(() => {
    loginPage.open(env.baseUrl);
    loginPage.login(env.userEmail, env.userPassword);
  });

  it('should create a car and verify it appears in the list', () => {
    garagePage.openAddCarModal();
    garagePage.fillCarForm({ brand: 'BMW', model: '5', mileage: '60000' });
    garagePage.submitCarForm();
    garagePage.verifyCarAdded({ brand: 'BMW', model: '5', mileage: '60000' });
  });
});
