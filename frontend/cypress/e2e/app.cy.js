// cypress/e2e/app.cy.js

describe('Login Flow', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login');
  });

  it('logs in with valid credentials', () => {
    cy.get('input[name="email"]').type('admin@example.com');
    cy.get('input[name="password"]').type('password');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });

  it('fails to log in with invalid credentials', () => {
    cy.get('input[name="email"]').type('wrong@example.com');
    cy.get('input[name="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid email or password');
  });
});

describe('CRUD Flow', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login');
    cy.get('input[name="email"]').type('admin@example.com');
    cy.get('input[name="password"]').type('password');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });

  it('creates a new item successfully', () => {
    cy.contains('Create').click();
    cy.url().should('include', '/create');
    cy.get('input[name="name"]').type('Test User');
    cy.get('textarea[name="description"]').type('A test description');
    cy.get('button[type="submit"]').click();
    cy.contains('Item created successfully');
    cy.contains('Test User');
  });

  it('edits an existing item', () => {
    cy.contains('Edit').first().click(); // assumes Edit buttons exist
    cy.get('input[name="name"]').clear().type('Updated User');
    cy.get('textarea[name="description"]').clear().type('Updated description');
    cy.get('button[type="submit"]').click();
    cy.contains('Item updated successfully');
    cy.contains('Updated User');
  });

  it('deletes an item', () => {
    cy.contains('Delete').first().click(); // assumes Delete buttons exist
    cy.on('window:confirm', () => true); // confirm deletion if there's a popup
    cy.contains('Item deleted successfully');
  });
});
