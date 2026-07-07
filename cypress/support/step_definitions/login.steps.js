import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que eu estou na página de login', () => {
    cy.visit('login.html');
});

When('eu informo um e-mail válido', () => {
    cy.get('#email').type('admin@biblioteca.com');
});

When('informo uma senha válida', () => {
    cy.get('#password').type('admin123');
});

When('informo uma senha inválida', () => {
    cy.get('#password').type('senhaIncorreta');
});

When('clico no botão Entrar', () => {
    cy.get('#login-btn').click();
});

Then('devo acessar a página inicial', () => {
    cy.url().should('eq', 'http://localhost:3000/admin-dashboard.html');
});

Then('deve aparecer a mensagem {string}', (mensagem) => {
    cy.get('#alert-container').should('contain', mensagem);
});