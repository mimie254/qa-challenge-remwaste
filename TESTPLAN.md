Test Plan – QA Engineer (Automation Specialist) Challenge

## 1. Objective

To verify the functionality of a React frontend and Node.js backend through both UI and API automation testing. The tests focus on authentication and item CRUD operations.

---

## 2. Scope of Testing

### ✅ Included
- **Login Functionality**
  - Valid and invalid credentials
- **CRUD Operations on Items**
  - Create, Read, Update, Delete via UI and API
- **Validation Messages**
  - For missing or incorrect input
- **UI Verification**
  - Presence of success messages and expected data

### ❌ Not Included
- Performance, security, or load testing
- Cross-browser testing

---

## 3. Tools Used

| Area         | Tool        | Reason                            |
|--------------|-------------|-----------------------------------|
| UI Testing   | Cypress     | Easy to use, fast, great for E2E |
| API Testing  | Supertest   | Integrates well with Node.js     |
| Test Runner  | Jest        | Simple and widely supported      |
| Version Ctrl | Git + GitHub| Collaboration, version history   |

---

## 4. Test Data

| Email               | Password     | Role   |
|---------------------|--------------|--------|
| admin@example.com   | password123  | Admin  |
| test@example.com    | wrongpass    | Invalid|

Items are basic objects with `title`, `description`, and unique `id`.

---

## 5. How to Run Tests

### UI (Cypress)
```bash
cd frontend
npx cypress open
Run app.cy.js from the Cypress Test Runner.

API (Supertest)
bash
Copy
Edit
cd backend
npm test
6. Test Coverage Summary
Feature	UI Tested	API Tested
Login	✅	✅
Create Item	✅	✅
Get Items	✅	✅
Edit Item	✅	✅
Delete Item	✅	✅
Input Validations	✅	✅

7. Assumptions and Limitations
React app and backend must be running for UI tests to work.

Only basic authentication is assumed (no token/session handling).

All data is stored in-memory (no database persistence).

Tests assume consistent item structure (title, description, id).