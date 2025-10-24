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

  verifyFuelExpenseError(initialMileage) {
    cy.contains(
        'First expense mileage must not be less or equal to car initial mileage. Car initial mileage is ' + initialMileage
    ).should('be.visible');
    }
}

export default new GaragePage();