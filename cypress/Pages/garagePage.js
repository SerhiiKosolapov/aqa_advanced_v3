class GaragePage {
  openAddCarModal() {
    cy.contains('button', 'Add car').click();
  }

  fillCarForm({ brand, model, mileage }) {
    cy.get('select[name="carBrandId"]').select(brand);
    cy.get('select[name="carModelId"]').select(model);
    cy.get('input[name="mileage"]').type(mileage);
  }

  submitCarForm() {
    cy.get('ngb-modal-window')
      .find('button.btn-primary')
      .contains('Add')
      .click();
  }

  verifyCarAdded({ brand, model, mileage }) {
    cy.contains(brand).should('exist');
    cy.contains(model).should('exist');
    cy.contains('Car added').should('be.visible');
    cy.get('input[name="miles"]');
  }

  openAddFuelExpenseModal() {
    cy.get('button.car_add-expense').click();
  }

  fillFuelExpenseForm({ liters, totalCost }) {
    cy.get('input[formcontrolname="liters"]').type(liters);
    cy.get('input[formcontrolname="totalCost"]').type(totalCost);
  }

  submitFuelExpenseForm() {
    cy.get('ngb-modal-window').find('button.btn-primary').contains('Add').click();
  }

  verifyFuelExpenseError({ liters, totalCost, date }) {
    cy.contains(
        'First expense mileage must not be less or equal to car initial mileage. Car initial mileage is ' + initialMileage
    ).should('be.visible');
    cy.get('#addExpenseCar').select(`0: ${carId}`);

    cy.get('#addExpenseDate').clear().type(reportedAt); // формат: '27.10.2025'

    cy.get('#addExpenseMileage').clear().type(mileage.toString());

    cy.get('#addExpenseLiters').clear().type(liters.toString());

    cy.get('#addExpenseTotalCost').clear().type(totalCost.toString());
  }
  
  verifyFuelExpense({ liters, totalCost, date }) {
  cy.contains('.fuel-expense-row', liters).should('exist');
  cy.contains('.fuel-expense-row', totalCost).should('exist');
  cy.contains('.fuel-expense-row', date).should('exist');
  }


  addCar({ brand, model, mileage }) {
    cy.intercept('POST', '**api/cars').as('createCar');

    this.openAddCarModal();
    this.fillCarForm({ brand, model, mileage });
    this.submitCarForm();

    cy.wait('@createCar').then((interception) => {
      expect(interception.response.statusCode).to.eq(201);

      const createdCar = interception.response.body.data;

      expect(createdCar).to.have.property('id');
      expect(createdCar.brand).to.eq(brand);
      expect(createdCar.model).to.eq(model);
      expect(createdCar.mileage).to.eq(parseInt(mileage));

      const carId = createdCar.id;
      cy.wrap(carId).as('createdCarId');

      cy.writeFile('cypress/fixtures/createdCar.json', {
        id: carId,
        brand,
        model,
        mileage,
      });
    });
  }
}

export default new GaragePage();