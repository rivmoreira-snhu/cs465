# Travlr Getaways Full Stack Application

## Overview

This is a full stack MEAN application (MongoDB, Express.js, Angular, Node.js) that delivers a public-facing travel site along with a secure admin panel. The admin interface allows authenticated users to log in and manage trip data. The customer-facing site renders available trips using server-side Express templates, while the admin SPA provides full Create, Read, Update, and Delete (CRUD) functionality for trips.

Admin login is protected using a simple credential check (`admin` / `admin123`), and access to sensitive actions is hidden when not authenticated.

---

## Architecture

### Express HTML & SPA

The project uses both traditional Express rendering and an Angular front end :

- **Customer Side**: The Angular single-page application is responsible for rendering the UI and interacting with the backend via HTTP requests. It dynamically loads and manages data (e.g., trips) from the Express API and provides admin features like login, editing trips, and managing content, all within a responsive, client-driven experience.
- **Admin Side**: The Express server handles API routing and business logic. It serves as the intermediary between the MongoDB database and the Angular frontend. It exposes RESTful endpoints that perform CRUD operations, such as retrieving, adding, editing, or deleting trip records from the database.

### Why MongoDB?

We used **MongoDB**, a NoSQL database, because:

- The trip data is semi-structured and varies slightly between entries.
- It supports flexible schemas, ideal for storing travel-related data like price, dates, descriptions, and images.
- Seamless integration with Mongoose simplifies data access and validation.

---

## Functionality

### JSON vs JavaScript

- **JavaScript** is the programming language used on both the frontend (Angular) and backend (Node.js).
- **JSON (JavaScript Object Notation)** is the lightweight data-interchange format used to pass structured trip data between the backend API and frontend Angular SPA.

### Code Refactoring and Reusability

Throughout development, we:

- **Refactored trip forms** into reusable Angular components.
- Created a shared `TripCardComponent` to render trips cleanly across the SPA.
- Streamlined HTTP logic using Angular services.

This made the UI easier to extend and maintain.

---

## Testing and Endpoints

### API Methods

| Method | Purpose                      | URL                     | Notes |
|--------|------------------------------|--------------------------|-------|
| GET    | List all trips               | `/api/trips`            | Returns an array of trips |
| GET    | Get single trip              | `/api/trips/:tripCode`  | Get trip by `code` |
| POST   | Add new trip                 | `/api/trips`            | Admin only |
| PUT    | Update trip by code          | `/api/trips/:tripCode`  | Admin only |
| DELETE | Delete trip by code          | `/api/trips/:tripCode`  | Admin only |

### Testing Approach

- Manual testing was used to validate all CRUD operations in the Angular SPA.
- Admin login flow was tested for proper hide/show behavior of buttons and route guards.
- After logging in, the logout button appears, and editing functions are enabled.
- Without login, add/edit/delete buttons are hidden to ensure frontend security.

---

## Security Features

- Admin login form created with Angular reactive forms.
- LocalStorage is used to store login state (`isAdmin` flag).
- Routes and UI components adjust dynamically based on authentication state.
- **Only logged-in users can add/edit/delete trips** in the SPA.
- Credentials: `admin` / `admin123`.

---

## Screenshots

These screenshots are embedded in the design document:

1. **Admin Login Screen**
2. **Trips Admin View with Edit/Delete**
3. **Trip Edit Form**
4. **Updated Trip Preview after Logout**

---

## Reflection

This course helped solidify my understanding of how frontend and backend systems integrate in a real-world web application. I learned:

- How to build a secure full stack system using the MEAN stack.
- The advantages of component-based development using Angular.
- Proper use of MongoDB schemas and API routing.
- How to document system architecture through diagrams and a design document.

These skills directly contribute to my professional goals in full stack development and position me well for more advanced work involving client-driven applications and scalable web services.

---

## Run Instructions

To run the full stack app locally, follow these steps **in two separate terminal windows**:

### 1. Start the Backend (Express + MongoDB)
```bash
cd server
npm install
npm start
```
> Ensure MongoDB is running locally or configure your `.env` file to use a cloud DB.

### 2. Start the Frontend (Angular SPA)
```bash
cd client
npm install
ng serve
```
> This starts the SPA on `http://localhost:4200`. Keep both terminals open.

---
