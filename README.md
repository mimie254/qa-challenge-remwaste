# QA Engineer (Automation Specialist) Challenge – Mercy Wambui

## 📋 Project Overview

This project demonstrates functional UI automation using **Cypress** for a simple **React frontend** and API automation testing using **Supertest** for a **Node.js backend**. The application supports login and CRUD operations on items.

## 🔧 Tech Stack

- Frontend: React
- Backend: Node.js + Express
- UI Tests: Cypress
- API Tests: Supertest + Jest
- Dev Tools: Git, GitHub, VS Code

## ✅ Functionalities Tested

### UI (Cypress)
- Login with valid/invalid credentials
- Create a new item
- Edit an existing item
- Delete an item
- Assert item appears in list

### API (Supertest)
- `POST /login` – login tests (valid & invalid)
- `GET /items` – fetch all items
- `POST /items` – create new item
- `PUT /items/:id` – update item
- `DELETE /items/:id` – delete item

## 🚀 Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/qa-automation-challenge.git
   cd qa-automation-challenge
Start Backend

bash
Copy
Edit
cd backend
npm install
node index.js
Start Frontend
In a new terminal:

bash
Copy
Edit
cd frontend
npm install
npm start
Run Cypress Tests

bash
Copy
Edit
cd frontend
npx cypress open
Then run app.cy.js from the Cypress UI.

Run API Tests

bash
Copy
Edit
cd backend
npm test
📁 Folder Structure
css
Copy
Edit
qa-automation-challenge/
│
├── README.md
├── TESTPLAN.md
├── backend/
│   ├── index.js
│   ├── tests/
│   │   └── api.test.js
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   └── App.js
│   └── cypress/
│       └── e2e/
│           └── app.cy.js
📌 Notes
Credentials: use admin@example.com / password123

All test data is reset on server restart.