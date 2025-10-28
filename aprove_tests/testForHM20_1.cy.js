describe('Header and Footer UI elements', () => {
    beforeEach(() => {
        cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/', {
            failOnStatusCode: false,
            timeout: 120000,
        });

        cy.contains('button', 'Sign In').click();
        cy.contains('button, a', 'Registration').click();
    });
    
    it('should show error for invalid and empty email', () => {
        cy.fillValidFieldsExcept({ email: 'invalid-email' });
        cy.get('input[name="email"]').clear();
        cy.contains('Email required').should('be.visible');
        cy.contains('button', 'Register').should('be.disabled');

        cy.fillValidFieldsExcept({ email: 'invalid-email' });
        cy.contains('Email is incorrect').should('be.visible');
        cy.contains('button', 'Register').should('be.disabled');

        cy.get('input[name="email"]')
        .should('have.css', 'border-color')
        .and('eq', 'rgb(220, 53, 69)');
    });


    it('should show error for invalid name and last name', () => {
        cy.fillValidFieldsExcept({ name: 'A', lastName: 'f' });

        cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
        cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');

        cy.get('input[name="name"]')
            .should('have.css', 'border-color')
            .and('eq', 'rgb(220, 53, 69)');

        cy.get('input[name="lastName"]')
            .should('have.css', 'border-color')
            .and('eq', 'rgb(220, 53, 69)');

        cy.contains('button', 'Register').should('be.disabled');
    });

    it('should show error for empty name and last name_v2', () => {
        cy.fillValidFieldsExcept({ name: 'f', lastName: 'ffdfsdsfsdfdssfdfsdfsddfsfsdsffsdsfdsfd' });

        cy.get('input[name="name"]').clear();
        cy.get('input[name="lastName"]').clear();

        cy.contains('Name required').should('be.visible');
        cy.contains('Last name required').should('be.visible');

        cy.get('input[name="name"]')
            .should('have.css', 'border-color')
            .and('eq', 'rgb(220, 53, 69)');

        cy.get('input[name="lastName"]')
            .should('have.css', 'border-color')
            .and('eq', 'rgb(220, 53, 69)');

        cy.contains('button', 'Register').should('be.disabled');
    });

    it('should show error for weak password', () => {
        cy.fillValidFieldsExcept({ password: 'fda', confirmPassword: 'fsa' });
        cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
    });

    it('should show error if passwords do not match', () => {
        cy.fillValidFieldsExcept({ password: '3e404rQ23', confirmPassword: '3e404RQ23' });
        cy.get('.modal-footer').click();
        cy.contains('Passwords do not match').should('be.visible');
    });

    it('should show error if passwords invalid', () => {
        cy.fillValidFieldsExcept({ password: '3e404rQ23', confirmPassword: '3e404RQ23' })
        
        cy.get('input[name="password"]').clear();
        cy.get('input[name="repeatPassword"]').clear();

        cy.get('.modal-footer').click();
        cy.contains('Password required').should('be.visible');

        cy.get('input[name="password"]')
            .should('have.css', 'border-color')
            .and('eq', 'rgb(220, 53, 69)');   
        
        cy.get('input[name="repeatPassword"]')
            .should('have.css', 'border-color')
            .and('eq', 'rgb(220, 53, 69)');
    });

    it('should successfully register a new user', () => {
        const timestamp = Date.now();
        const email = `serhii.qa+${timestamp}@example.com`;
        const password = 'StrongPass1';

        cy.fillValidFieldsExcept({
            name: 'Serhii',
            lastName: 'QA',
            email,
            password,
            confirmPassword: password,
        });

        cy.contains('button', 'Register').should('not.be.disabled').click();

        cy.contains('My profile').should('be.visible'); 
        cy.contains('Garage').should('be.visible'); 

        Cypress.env('registeredUser', { email, password });
    });
});
