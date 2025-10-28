import loginPage from '../Pages/loginPage.js';
import garagePage from '../Pages/garagePage.js';
const env = require('../env/valid.env.js');

describe('Create car test', () => {
    beforeEach(() => {
        loginPage.open(env.baseUrl);
        loginPage.login(env.userEmail, env.userPassword);
        });

    it('should create a car and save its ID', () => {
        garagePage.addCar({
            brand: 'BMW',
            model: '5',
            mileage: '105',
        });

        cy.get('@createdCarId').then((id) => {
            cy.log(`Created car ID: ${id}`);
        });
    });

    it('should find the created car in the list', () => {
      cy.wait(1000); 

      cy.fixture('createdCar.json').then((carFixture) => {
        const createdCarId = carFixture.id;
        const expectedBrand = carFixture.brand;
        const expectedModel = carFixture.model;
        const expectedMileage = parseInt(carFixture.mileage);

      cy.request({
        method: 'GET',
        url: `${env.baseUrl}api/cars`,
        failOnStatusCode: false,
      }).then((response) => {
        expect([200, 201]).to.include(response.status);

        const cars = Array.isArray(response.body.data) ? response.body.data : [];

        cy.log(`Looking for car ID: ${createdCarId}`);
        cy.log(`Total cars returned: ${cars.length}`);

        const foundCar = cars.find((car) => car.id === createdCarId);

        expect(foundCar, `Car with ID ${createdCarId} should exist`).to.exist;
        expect(foundCar.brand, 'Brand should match').to.eq(expectedBrand);
        expect(foundCar.model, 'Model should match').to.eq(expectedModel);
        expect(foundCar.mileage, 'Mileage should match').to.eq(expectedMileage);
        });
      });
    });


  it('should create an expense and validate response', () => {
    cy.wait(1000);
    cy.fixture('createdCar.json').then((carFixture) => {
      const carId = carFixture.id;

      const expenseData = {
        reportedAt: '2025-10-28',
        mileage: 2023,
        liters: 105,
        totalCost: 2023,
      };

      const { liters, totalCost } = expenseData;

    cy.createExpense(carId, expenseData);

    cy.get('@createdExpense').then((expense) => {
      cy.log(`Expense created with ID: ${expense.id}`); 
      });
    });
  });


  it('should find the expense in UI for the created car', () => {
    cy.wait(1000);
    cy.fixture('createdCar.json').then((carFixture) => {
      const brand = carFixture.brand;

      cy.fixture('createdExpense.json').then((expense) => {
        cy.get('a[href="/panel/expenses"]')
        .contains('Fuel expenses')
        .click();

        cy.get('table.expenses_table')
          .should('contain', '28.10.2025')
          .and('contain', '105L')
          .and('contain', '2023.00 USD'); 
      });
    });
  });
});